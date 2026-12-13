import { getVersion } from "@schema-benchmarks/utils/node" with { type: "macro" };
import ts from "dedent";
import { toStandardSchema } from "is-kit";

import { defineBenchmarks } from "#src";

import { getIsKitSchema, getIsKitUrlGuard } from ".";

const schema = getIsKitSchema();

export default defineBenchmarks({
  library: {
    name: "is-kit",
    optimizeType: "none",
    version: await getVersion("is-kit"),
  },
  initialization: {
    run() {
      return getIsKitSchema();
    },
    snippet: ts`struct(fields)`,
  },
  validation: {
    run(data) {
      return schema(data);
    },
    snippet: ts`schema(data)`,
  },
  standard: {
    abortEarly: {
      schema: toStandardSchema(schema),
      snippet: ts`toStandardSchema(schema)`,
    },
  },
  string: {
    url: {
      create: getIsKitUrlGuard,
      snippet: ts`and(isString, predicateToRefine((value) => URL.canParse(value)))`,
    },
  },
});
