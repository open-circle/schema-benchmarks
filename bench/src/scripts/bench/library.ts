import { parseArgs } from "node:util";

import {
  errorData,
  invalidStrings,
  singleErrorData,
  stringFormatSchema,
  successData,
  validStrings,
} from "@schema-benchmarks/schemas";
import type { ErrorType } from "@schema-benchmarks/schemas";
import { libraries } from "@schema-benchmarks/schemas/libraries";
import { ensureArray, partition, unsafeEntries } from "@schema-benchmarks/utils";
import { getSigintSignal } from "@schema-benchmarks/utils/node";
import { Bench, type Task, type TaskResultCompleted } from "tinybench";
import * as v from "valibot";

import { addBatched } from "#src/bench/batch.ts";
import type { BenchmarkConfigEntry, BenchmarkType } from "#src/bench/registry.ts";
import { optionalBenchmarkTypeSchema, Registry } from "#src/bench/registry.ts";
import { getTiming } from "#src/bench/timing.ts";
import type { ParsingDataType, Timing } from "#src/results/types.ts";
import { getEmptyResults } from "#src/results/types.ts";

const {
  values: { lib, type, format: formats },
} = parseArgs({
  options: {
    lib: {
      type: "string",
      short: "l",
    },
    type: {
      type: "string",
      short: "t",
    },
    format: {
      type: "string",
      short: "f",
      multiple: true,
    },
  },
});

if (!lib || !libraries[lib]) {
  throw new Error(`Library not found: ${lib}`);
}
if (!v.is(optionalBenchmarkTypeSchema, type)) {
  throw new Error(`Benchmark type not found: ${type}`);
}
if (!v.is(v.optional(v.array(stringFormatSchema)), formats)) {
  throw new Error(`String format not found: ${formats?.join(", ")}`);
}

const getParsingData = (
  errorType: ErrorType,
): Array<[dataType: ParsingDataType, data: unknown]> => [
  ["valid", successData],
  ["invalid", singleErrorData],
  ...(errorType === "allErrors" ? [["manyErrors", errorData] as [ParsingDataType, unknown]] : []),
];

const shouldRun = (candidate: BenchmarkType) => !type || type === candidate;

const libraryConfig = await libraries[lib]();

const sigintSignal = getSigintSignal();

const results = getEmptyResults();

const caseRegistry = new Registry<BenchmarkConfigEntry>();

const { library, initialization, validation, parsing, standard, string, codec } = libraryConfig;
const { name: libraryName, optimizeType: libraryOptimizeType, version } = library;

console.log(`\nBenchmarking: ${libraryName}`);

// Create a fresh Bench for this library
const bench = new Bench({ signal: sigintSignal });
bench.addEventListener("start", () => {
  console.log("Starting bench...");
});
bench.addEventListener("cycle", (event) => {
  console.log("Starting cycle", caseRegistry.get(event.task?.name ?? ""));
});
bench.addEventListener("complete", () => {
  console.log("Bench complete");
});
if (shouldRun("initialization") && initialization) {
  for (const benchConfig of ensureArray(initialization)) {
    const { run, snippet, note, optimizeType = libraryOptimizeType, throws } = benchConfig;
    addBatched(
      bench,
      caseRegistry.add({
        type: "initialization",
        optimizeType,
        libraryName,
        version,
        snippet,
        note,
        throws,
      }),
      () => run(),
    );
  }
}
if (shouldRun("validation") && validation) {
  for (const [dataType, data] of [
    ["valid", successData],
    ["invalid", singleErrorData],
  ] as const) {
    for (const benchConfig of ensureArray(validation)) {
      const { run, snippet, note, optimizeType = libraryOptimizeType, throws } = benchConfig;
      addBatched(
        bench,
        caseRegistry.add({
          type: "validation",
          optimizeType,
          dataType,
          libraryName,
          version,
          snippet,
          note,
          throws,
        }),
        () => run(data),
      );
    }
  }
}
if (shouldRun("parsing") && parsing) {
  for (const [errorType, benchConfigs] of unsafeEntries(parsing)) {
    if (!benchConfigs) continue;
    for (const benchConfig of ensureArray(benchConfigs)) {
      const {
        run,
        snippet,
        note,
        optimizeType = libraryOptimizeType,
        throws,
        getData,
      } = benchConfig;
      for (const [dataType, data] of getParsingData(errorType)) {
        const id = caseRegistry.add({
          type: "parsing",
          optimizeType,
          dataType,
          errorType,
          libraryName,
          version,
          snippet,
          note,
          throws,
        });
        addBatched(bench, id, () => run(data), {
          // Run after this task's own iterations so it can't skew its timing.
          afterAll:
            dataType === "valid"
              ? async () => {
                  const entry = caseRegistry.get(id);
                  if (entry?.type === "parsing") {
                    entry.sameObj = getData(await run(successData)) === successData;
                  }
                }
              : undefined,
        });
      }
    }
  }
}
if (shouldRun("standard") && standard) {
  for (const [errorType, benchConfigs] of unsafeEntries(standard)) {
    if (!benchConfigs) continue;
    for (const [dataType, data] of getParsingData(errorType)) {
      for (const benchConfig of ensureArray(benchConfigs)) {
        const {
          schema,
          snippet = "upfetch(url, { schema })",
          note,
          optimizeType = libraryOptimizeType,
        } = benchConfig;
        addBatched(
          bench,
          caseRegistry.add({
            type: "standard",
            optimizeType,
            errorType,
            dataType,
            libraryName,
            version,
            snippet,
            note,
          }),
          () => schema["~standard"].validate(data),
        );
      }
    }
  }
}
if (shouldRun("string") && string) {
  for (const [dataType, data] of [
    ["valid", validStrings],
    ["invalid", invalidStrings],
  ] as const) {
    for (const [stringFormat, benchConfigs] of unsafeEntries(string)) {
      if (!benchConfigs || (formats && !formats.includes(stringFormat))) continue;
      for (const benchConfig of ensureArray(benchConfigs)) {
        const { create, snippet, note, optimizeType = libraryOptimizeType, throws } = benchConfig;
        const run = await create();
        addBatched(
          bench,
          caseRegistry.add({
            type: "string",
            optimizeType,
            dataType,
            stringFormat,
            libraryName,
            version,
            snippet,
            note,
            throws,
          }),
          () => run(data[stringFormat]),
        );
      }
    }
  }
}
if (shouldRun("codec") && codec) {
  const bigint = 1_234_567_890_123_456_789n;
  const str = bigint.toString();
  for (const benchConfig of ensureArray(codec)) {
    const {
      encode,
      decode,
      note,
      optimizeType = libraryOptimizeType,
      acceptsUnknown,
    } = benchConfig;
    const id = crypto.randomUUID();
    addBatched(
      bench,
      caseRegistry.add({
        type: "codec",
        optimizeType,
        libraryName,
        version,
        note,
        snippet: encode.snippet,
        codecType: "encode",
        codecId: id,
        acceptsUnknown,
      }),
      () => encode.run(bigint),
    );
    addBatched(
      bench,
      caseRegistry.add({
        type: "codec",
        optimizeType,
        libraryName,
        version,
        note,
        snippet: decode.snippet,
        codecType: "decode",
        codecId: id,
        acceptsUnknown,
      }),
      () => decode.run(str),
    );
  }
}

// Run benchmarks for this library and process results immediately
const tasks = await bench.run();

const [successTasks, errorTasks] = partition(
  tasks,
  (task): task is Task & { result: TaskResultCompleted } => task.result.state === "completed",
);
if (errorTasks.length) {
  console.error(
    "Errors:",
    errorTasks.map((task) => (task.result.state === "errored" ? task.result.error : task.result)),
  );
}
const codecResults: Record<
  string,
  Partial<Record<"encode" | "decode", { snippet: string } & Timing>>
> = {};
for (const task of successTasks) {
  const entry = caseRegistry.get(task.name);
  if (!entry) continue;
  const { libraryName, note, version, snippet, throws } = entry;
  switch (entry.type) {
    case "initialization": {
      results.initialization.push({
        type: "initialization",
        id: task.name,
        libraryName,
        version,
        snippet,
        note,
        throws,
        ...getTiming(task.result.latency),
        optimizeType: entry.optimizeType,
      });
      break;
    }
    case "validation": {
      results.validation[entry.dataType].push({
        type: "validation",
        id: task.name,
        libraryName,
        version,
        snippet,
        note,
        throws,
        ...getTiming(task.result.latency),
        optimizeType: entry.optimizeType,
      });
      break;
    }
    case "parsing": {
      results.parsing[entry.dataType].push({
        type: "parsing",
        id: task.name,
        libraryName,
        version,
        snippet,
        note,
        throws,
        ...getTiming(task.result.latency),
        optimizeType: entry.optimizeType,
        errorType: entry.errorType,
        sameObj: entry.sameObj,
      });
      break;
    }
    case "standard": {
      results.standard[entry.dataType].push({
        type: "standard",
        id: task.name,
        libraryName,
        version,
        snippet,
        note,
        ...getTiming(task.result.latency),
        optimizeType: entry.optimizeType,
        errorType: entry.errorType,
      });
      break;
    }
    case "string": {
      results.string[entry.stringFormat][entry.dataType].push({
        type: "string",
        id: task.name,
        libraryName,
        version,
        snippet,
        note,
        ...getTiming(task.result.latency),
        optimizeType: entry.optimizeType,
      });
      break;
    }
    case "codec": {
      codecResults[entry.codecId] ??= {};
      const codecResult = codecResults[entry.codecId]!;
      codecResult[entry.codecType] = {
        snippet,
        ...getTiming(task.result.latency),
      };
      if (codecResult.encode && codecResult.decode) {
        results.codec.push({
          type: "codec",
          id: entry.codecId,
          libraryName,
          version,
          note: entry.note,
          encode: codecResult.encode,
          decode: codecResult.decode,
          optimizeType: entry.optimizeType,
          acceptsUnknown: entry.acceptsUnknown,
        });
      }
      break;
    }
  }
}

console.log(`  Completed: ${tasks.length} benchmarks`);

console.log(JSON.stringify(results));
