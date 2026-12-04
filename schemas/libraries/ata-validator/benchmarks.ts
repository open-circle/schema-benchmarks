import remotes from "@schema-benchmarks/json-schema-tests/remotes";
import { getVersion } from "@schema-benchmarks/utils/node" with { type: "macro" };
import type { JSONSchemaType } from "ajv";
import type { FormatName } from "ajv-formats";
import { Validator } from "ata-validator";
import ts from "dedent";

import type { ProductData, StringBenchmarkConfig } from "#src";
import { defineBenchmarks, makeResultEnum } from "#src";

import { getAtaValidatorSchema } from ".";

const createStringBenchmark = (format: FormatName): StringBenchmarkConfig => ({
  create() {
    const schema = new Validator({ type: "string", format } satisfies JSONSchemaType<string>);
    return (testString) => schema.isValidObject(testString);
  },
  snippet: ts`new Validator({ type: "string", format: "${format}" })`,
});

const schema = getAtaValidatorSchema();

const remotesWithIds = Object.entries(remotes).flatMap(([uri, s]) =>
  typeof s === "object" ? [{ ...s, $id: uri }] : [],
);

const valid = makeResultEnum({ valid: false }, (data) => ({ valid: true, data }));

export default defineBenchmarks<{ valid: boolean; data?: ProductData }>({
  library: {
    name: "ata-validator",
    optimizeType: "jit",
    version: await getVersion("ata-validator"),
  },
  initialization: {
    run() {
      return getAtaValidatorSchema();
    },
    snippet: ts`new Validator(schema)`,
  },
  validation: {
    run(data) {
      return schema.isValidObject(data);
    },
    snippet: ts`schema.isValidObject(data)`,
  },
  parsing: {
    abortEarly: {
      run(data) {
        return schema.validate(data);
      },
      validateResult: (result) => result.valid,
      getData: (result) => result.data,
      snippet: ts`schema.validate(data)`,
      note: "lazy",
    },
    allErrors: [
      {
        run(data) {
          try {
            return valid.true(schema.parse(data));
          } catch {
            return valid.false;
          }
        },
        snippet: ts`schema.parse(data)`,
        validateResult: (result) => result.valid,
        getData: (result) => result.data,
        note: "parse",
        throws: true,
      },
      {
        run(data) {
          const result = schema.validate(data);
          if (!result.valid) void result.errors;
          return result;
        },
        validateResult: (result) => result.valid,
        getData: (result) => result.data,
        snippet: ts`
          const result = schema.validate(data);
          if (!result.valid) result.errors;
        `,
      },
    ],
  },
  standard: {
    allErrors: { schema },
  },
  string: {
    "date-time": createStringBenchmark("date-time"),
    date: createStringBenchmark("date"),
    time: createStringBenchmark("time"),
    duration: createStringBenchmark("duration"),
    email: createStringBenchmark("email"),
    uuid: createStringBenchmark("uuid"),
    ipv4: createStringBenchmark("ipv4"),
    ipv6: createStringBenchmark("ipv6"),
  },
  jsonSchema: {
    compliance: {
      validation: [
        {
          run(schema, data) {
            return new Validator(schema, { schemas: remotesWithIds }).isValidObject(data);
          },
          snippet: () => ts`new Validator(schema, { schemas }).isValidObject(data)`,
          source: { type: "native" },
        },
      ],
    },
  },
});
