import { getSigintSignal } from "@schema-benchmarks/utils/node";
import { Bench } from "tinybench";

import { addBatched } from "#src/bench/batch.ts";
import { referenceWorkloads } from "#src/bench/reference.ts";
import { getTiming } from "#src/bench/timing.ts";
import type { ReferenceTimings } from "#src/results/types.ts";

// Kept short, as this runs several times in every benchmark job.
const bench = new Bench({
  signal: getSigintSignal(),
  throws: true,
  time: 200,
  warmupTime: 100,
});
for (const [name, run] of Object.entries(referenceWorkloads)) addBatched(bench, name, run);

const timings: Partial<Record<string, number>> = {};
for (const { name, result } of await bench.run()) {
  if (result.state !== "completed") throw new Error(`Reference ${name} did not complete`);
  timings[name] = getTiming(result.latency).p50;
}

console.log(JSON.stringify(timings satisfies Partial<ReferenceTimings>));
