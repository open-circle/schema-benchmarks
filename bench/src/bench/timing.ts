import type { Statistics } from "tinybench";

import type { Timing } from "#src/results/types.ts";

export const getTiming = ({ mean, p50, rme, samplesCount }: Statistics): Required<Timing> => ({
  mean,
  p50,
  rme,
  samplesCount,
});
