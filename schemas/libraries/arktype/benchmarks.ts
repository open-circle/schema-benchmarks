import { jsonSchemaToType } from "@ark/json-schema";
import type { ComplianceTarget } from "@schema-benchmarks/json-schema-tests/types";
import { getVersion } from "@schema-benchmarks/utils/node" with { type: "macro" };
import { type } from "arktype";
import { codec } from "arktype/codecs";
import ts from "dedent";

import type { StringBenchmarkConfig } from "#src";
import { assertJsonSchemaTarget, assertNotReached, defineBenchmarks } from "#src";

import { getArkTypeSchema } from ".";

type Format =
  | Exclude<keyof typeof type.keywords.string, ` ${string}`>
  | `ip.v${4 | 6}`
  | "date.iso";

const createStringBenchmark = (format: Format): StringBenchmarkConfig => ({
  create() {
    return type(`string.${format}`).allows;
  },
  snippet: ts`type("string.${format}")`,
});

const schema = getArkTypeSchema();
const bigintStringCodec = codec("string", "bigint", {
  decode: (value) => BigInt(value),
  encode: (value) => value.toString(),
});
const jsonSchemaSubject = type({
  id: "number",
  name: "string",
  // `string.numeric.parse` would also validate the string, which no other subject does. The output
  // type has to be declared, or it's unknown - and so is the JSON schema of the output
  price: type("string").pipe(Number, type("number")),
});

const arktypeTargets: Partial<Record<ComplianceTarget, string>> = {
  "draft2020-12": "draft-2020-12",
  draft7: "draft-07",
};

export default defineBenchmarks({
  library: {
    name: "arktype",
    optimizeType: "jit",
    version: await getVersion("arktype"),
  },
  initialization: {
    run() {
      return getArkTypeSchema();
    },
    snippet: ts`type(def)`,
  },
  validation: {
    run(data) {
      return schema.allows(data);
    },
    snippet: ts`schema.allows(data)`,
  },
  parsing: {
    abortEarly: {
      run(data) {
        return schema(data);
      },
      validateResult: (result) => !(result instanceof type.errors),
      getData: (result) => (result instanceof type.errors ? undefined : result),
      snippet: ts`schema(data)`,
      note: "lazy",
    },
    allErrors: {
      run(data) {
        const result = schema(data);
        if (result instanceof type.errors) void result.issues;
        return result;
      },
      validateResult: (result) => !(result instanceof type.errors),
      getData: (result) => (result instanceof type.errors ? undefined : result),
      snippet: ts`
        const result = schema(data);
        if (result instanceof type.errors) result.issues;
      `,
    },
  },
  standard: {
    allErrors: { schema },
  },
  jsonSchema: {
    conversion: {
      toJson: {
        generate: ({ target, direction }) => {
          return (
            direction === "input" ? jsonSchemaSubject.in : jsonSchemaSubject.out
          ).toJsonSchema({
            target,
          });
        },
        snippet: ({ target, direction }) =>
          ts`schema.${direction === "input" ? "in" : "out"}.toJsonSchema({ target: "${target}" })`,
        source: { type: "native" },
        standardJsonSchema: { type: "native", schema: jsonSchemaSubject },
      },
      fromJson: {
        generate: (jsonSchema) => jsonSchemaToType(jsonSchema),
        snippet: ts`jsonSchemaToType(jsonSchema)`,
      },
    },
    compliance: {
      semantics: {
        run(schema, data) {
          return jsonSchemaToType(schema).allows(data);
        },
        snippet: () => ts`jsonSchemaToType(schema).allows(data)`,
        source: { type: "package", package: "@ark/json-schema" },
      },
      roundtrip: {
        run(schema, { target: complianceTarget }) {
          const target = arktypeTargets[complianceTarget] ?? complianceTarget;
          assertJsonSchemaTarget(target, ["draft-2020-12", "draft-07"]);
          return jsonSchemaToType(schema).toJsonSchema({ target });
        },
        snippet: (complianceTarget) =>
          ts`jsonSchemaToType(schema).toJsonSchema({ target: "${arktypeTargets[complianceTarget] ?? complianceTarget}" })`,
        source: { type: "package", package: "@ark/json-schema" },
      },
    },
  },
  string: {
    "date-time": createStringBenchmark("date.iso"),
    email: createStringBenchmark("email"),
    url: createStringBenchmark("url"),
    uuid: createStringBenchmark("uuid"),
    ipv4: createStringBenchmark("ip.v4"),
    ipv6: createStringBenchmark("ip.v6"),
  },
  stack: {
    throw: (data) => {
      schema.assert(data);
      assertNotReached();
    },
    snippet: ts`schema.assert(data)`,
  },
  codec: [
    {
      encode: {
        run: (data) => bigintStringCodec.encode.assert(data),
        snippet: ts`
          // setup-start
          const bigintStringCodec = codec("string", "bigint", {
            decode: (value) => BigInt(value),
            encode: (value) => value.toString(),
          });
          // setup-end
          bigintStringCodec.encode.assert(data)
        `,
      },
      decode: {
        run: (data) => bigintStringCodec.assert(data),
        snippet: ts`
          // setup-start
          const bigintStringCodec = codec("string", "bigint", {
            decode: (value) => BigInt(value),
            encode: (value) => value.toString(),
          });
          // setup-end
          bigintStringCodec.assert(data)
        `,
      },
      acceptsUnknown: true,
    },
  ],
});
