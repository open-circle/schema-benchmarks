import type {
  BaseBenchmarkConfig,
  BenchmarksConfig,
  ErrorType,
  JsonSchemaDirection,
  JsonSchemaConversionTarget,
  OptimizeType,
  StringFormat,
} from "@schema-benchmarks/schemas";
import type { Compute, DistributiveOmit, OneOf, Satisfies } from "@schema-benchmarks/utils";
import * as v from "valibot";

import type { DataType, ParsingDataType } from "#src/results/types.ts";

export const benchmarkTypeSchema = v.picklist([
  "initialization",
  "validation",
  "parsing",
  "standard",
  "string",
  "codec",
] satisfies ReadonlyArray<Exclude<keyof BenchmarksConfig, "library" | "stack" | "jsonSchema">>);
export type BenchmarkType = v.InferOutput<typeof benchmarkTypeSchema>;

export const optionalBenchmarkTypeSchema = v.optional(benchmarkTypeSchema);

interface BaseBenchInfo extends DistributiveOmit<BaseBenchmarkConfig, "optimizeType"> {
  libraryName: string;
  version: string;
}

/** Every case but the JSON schema one, where how a library validates says nothing. */
interface RuntimeBenchInfo {
  optimizeType: OptimizeType;
}

type BenchInfoByType = Satisfies<
  {
    initialization: RuntimeBenchInfo;
    validation: RuntimeBenchInfo & { dataType: DataType };
    parsing: RuntimeBenchInfo & {
      dataType: ParsingDataType;
      errorType: ErrorType;
      sameObj?: boolean;
    };
    standard: RuntimeBenchInfo & { dataType: ParsingDataType; errorType: ErrorType };
    string: RuntimeBenchInfo & { stringFormat: StringFormat; dataType: DataType };
    codec: RuntimeBenchInfo & {
      codecType: "encode" | "decode";
      codecId: string;
      acceptsUnknown?: boolean;
    };
  },
  Record<BenchmarkType, unknown>
>;

export type BenchmarkConfigEntry = OneOf<
  {
    [Type in BenchmarkType]: Compute<{ type: Type } & BaseBenchInfo & BenchInfoByType[Type]>;
  }[BenchmarkType]
>;

export type JsonSchemaBenchmarkType = keyof NonNullable<BenchmarksConfig["jsonSchema"]>;

export type JsonSchemaInfoByType = Satisfies<
  {
    conversion:
      | {
          conversionType: "toJson";
          target: JsonSchemaConversionTarget;
          direction: JsonSchemaDirection;
          jsonSchema: string;
        }
      | {
          conversionType: "fromJson";
        };
    compliance: {};
  },
  Record<JsonSchemaBenchmarkType, unknown>
>;

export type JsonSchemaBenchmarkConfigEntry = OneOf<
  {
    [Type in JsonSchemaBenchmarkType]: Compute<
      { type: Type } & BaseBenchInfo & JsonSchemaInfoByType[Type]
    >;
  }[JsonSchemaBenchmarkType]
>;

export class Registry<Entry> extends Map<string, Entry> {
  add(entry: Entry) {
    const id = crypto.randomUUID();
    this.set(id, entry);
    return id;
  }
}
