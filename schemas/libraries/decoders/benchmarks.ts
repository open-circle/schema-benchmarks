import { getVersion } from "@schema-benchmarks/utils/node" with { type: "macro" };
import type { Annotation } from "decoders";
import ts from "dedent";

import type { ProductData } from "#src";
import { assertNotReached, defineBenchmarks } from "#src";

import { getDecoderSchema } from ".";

const schema = getDecoderSchema();

function collectErrors(annotation: Annotation): void {
  if (annotation.type === "object") {
    for (const child of annotation.fields.values()) collectErrors(child);
  } else if (annotation.type === "array") {
    for (const child of annotation.items) collectErrors(child);
  }
}

export default defineBenchmarks({
  library: {
    name: "decoders",
    optimizeType: "none",
    version: await getVersion("decoders"),
  },
  initialization: {
    run() {
      return getDecoderSchema();
    },
    snippet: ts`object(decoders)`,
  },
  parsing: {
    allErrors: [
      {
        // manually annotate return type, as inferred return type is not portable
        run(data): { ok: boolean; value?: ProductData } {
          const result = schema.decode(data);
          if (!result.ok) collectErrors(result.error);
          return result;
        },
        validateResult: (result) => result.ok,
        getData: (result) => result.value,
        snippet: ts`
          // setup-start
          function collectErrors(annotation: Annotation): void {
            if (annotation.type === "object") {
              for (const child of annotation.fields.values()) collectErrors(child);
            } else if (annotation.type === "array") {
              for (const child of annotation.items) collectErrors(child);
            }
          }
          // setup-end
          const result = schema.decode(data);
          if (!result.ok) collectErrors(result.error);
        `,
      },
      {
        run(data): { ok: boolean; value?: ProductData } {
          return schema.decode(data);
        },
        validateResult: (result) => result.ok,
        getData: (result) => result.value,
        snippet: ts`schema.decode(data)`,
        note: "lazy",
      },
    ],
  },
  standard: {
    allErrors: { schema },
  },
  stack: {
    throw: (data) => {
      schema.verify(data);
      assertNotReached();
    },
    snippet: ts`schema.verify(data)`,
  },
});
