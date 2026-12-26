import { getVersion } from "@schema-benchmarks/utils/node" with { type: "macro" };
import ts from "dedent";
import Joi from "joi";
import parse from "joi-to-json";

import type { JsonSchemaConversionTarget, StringBenchmarkConfig } from "#src";
import { assertJsonSchemaDirection, assertJsonSchemaTarget, defineBenchmarks } from "#src";

import { getJoiSchema } from ".";

type FormatMethod = {
  [M in keyof Joi.StringSchema]-?: Joi.StringSchema[M] extends () => Joi.StringSchema ? M : never;
}[keyof Joi.StringSchema];

const createStringBenchmark = <Format extends FormatMethod>(
  method: Format,
  snippet = `${method}()`,
  ...args: Parameters<Joi.StringSchema[Format]>
): StringBenchmarkConfig => ({
  create() {
    const schema = Joi.string()[method](...(args as []));
    return (testString) => !schema.validate(testString).error;
  },
  snippet: ts`Joi.string().${snippet}`,
});

const schema = getJoiSchema();

// joi's keys are optional unless required, and every other library's are required
const jsonSchemaSubject = Joi.object({
  id: Joi.number().required(),
  name: Joi.string().required(),
  price: Joi.string().required(),
});

// joi-to-json names the targets differently, and has no draft 2020-12
const jsonSchemaModes = {
  "draft-07": "json",
  "openapi-3.0": "open-api",
} as const satisfies Partial<Record<JsonSchemaConversionTarget, string>>;
const getJsonSchemaMode = (target: JsonSchemaConversionTarget) => {
  assertJsonSchemaTarget(target, ["draft-07", "openapi-3.0"]);
  return jsonSchemaModes[target];
};

export default defineBenchmarks({
  library: {
    name: "joi",
    optimizeType: "none",
    version: await getVersion("joi"),
  },
  initialization: {
    run() {
      return getJoiSchema();
    },
    snippet: ts`object(schema)`,
  },
  parsing: {
    allErrors: [
      {
        run(data) {
          return schema.validate(data, { abortEarly: false });
        },
        validateResult: (result) => !result.error,
        getData: (result) => (result.error ? undefined : result.value),
        snippet: ts`schema.validate(data, { abortEarly: false })`,
      },
      {
        run(data) {
          return schema.validate(data, { abortEarly: false, convert: false });
        },
        note: "no convert",
        validateResult: (result) => !result.error,
        getData: (result) => (result.error ? undefined : result.value),
        snippet: ts`schema.validate(data, { abortEarly: false, convert: false })`,
      },
    ],
    abortEarly: [
      {
        run(data) {
          return schema.validate(data, { abortEarly: true });
        },
        validateResult: (result) => !result.error,
        getData: (result) => (result.error ? undefined : result.value),
        snippet: ts`schema.validate(data, { abortEarly: true })`,
      },
      {
        run(data) {
          return schema.validate(data, { abortEarly: true, convert: false });
        },
        note: "no convert",
        validateResult: (result) => !result.error,
        getData: (result) => (result.error ? undefined : result.value),
        snippet: ts`schema.validate(data, { abortEarly: true, convert: false })`,
      },
    ],
  },
  standard: {
    allErrors: {
      schema: schema.prefs({ abortEarly: false }),
      snippet: ts`
        // setup-start
        const standardSchema = schema.prefs({ abortEarly: false });
        // setup-end
        upfetch(url, { schema: standardSchema });
      `,
    },
    abortEarly: { schema },
  },
  jsonSchema: {
    conversion: {
      toJson: {
        generate: ({ target, direction }) => {
          assertJsonSchemaDirection(direction, ["input"]);
          return parse(jsonSchemaSubject, getJsonSchemaMode(target)) as object;
        },
        snippet: ({ target }) => ts`parse(schema, "${getJsonSchemaMode(target)}")`,
        source: { type: "package", package: "joi-to-json" },
      },
    },
  },
  string: {
    "date-time": createStringBenchmark("isoDate"),
    duration: createStringBenchmark("isoDuration"),
    email: createStringBenchmark("email"),
    url: createStringBenchmark("uri"),
    uuid: createStringBenchmark("uuid"),
    ipv4: createStringBenchmark("ip", ts`ip({ version: "ipv4" })`, { version: "ipv4" }),
    ipv6: createStringBenchmark("ip", ts`ip({ version: "ipv6" })`, { version: "ipv6" }),
  },
  stack: {
    throw: (data) => {
      throw schema.validate(data).error;
    },
    snippet: ts`throw schema.validate(data).error`,
  },
});
