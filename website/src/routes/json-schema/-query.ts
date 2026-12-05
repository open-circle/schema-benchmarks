import { jsonSchemaBenchResultsSchema } from "@schema-benchmarks/bench";
import { queryOptions } from "@tanstack/react-query";
import { createIsomorphicFn } from "@tanstack/react-start";

import { upfetch } from "#src/shared/lib/fetch";
import { parseDefault } from "#src/shared/lib/import";

export const getJsonSchemaBenchResultsFn = createIsomorphicFn()
  .client(({ signal }: { signal: AbortSignal }) =>
    upfetch("/json-schema.json", { schema: jsonSchemaBenchResultsSchema, signal }),
  )
  .server(() =>
    parseDefault(
      import("@schema-benchmarks/bench/json-schema.json", { with: { type: "json" } }),
      jsonSchemaBenchResultsSchema,
    ),
  );

export const getJsonSchemaBenchResults = () =>
  queryOptions({
    queryKey: ["json-schema"],
    queryFn: ({ signal }) => getJsonSchemaBenchResultsFn({ signal }),
  });
