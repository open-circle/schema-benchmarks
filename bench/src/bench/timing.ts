import type { Statistics } from "tinybench";

import type { Timing } from "#src/results/types.ts";

// Significant digits rather than decimal places, as results range from nanoseconds to milliseconds.
const round = (value: number, digits: number) => Number(value.toPrecision(digits));

/** Rounded well below the variation between runs, as the remaining digits are only noise. */
export const getTiming = ({
  mean,
  p50,
  rme,
  samplesCount,
}: Pick<Statistics, keyof Timing>): Required<Timing> => ({
  mean: round(mean, 4),
  p50: round(p50, 4),
  rme: round(rme, 3),
  samplesCount,
});
