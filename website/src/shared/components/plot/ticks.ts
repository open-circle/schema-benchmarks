import { extent, range } from "d3";

/**
 * Gets every power of ten needed to cover the values, for use on a log scale.
 *
 * By default log scales also have ticks between each power, which are too crowded to label evenly.
 */
export function getLogTicks(values: Iterable<number>) {
  const [min, max] = extent(values);
  if (min === undefined || max === undefined) return [];
  return range(Math.floor(Math.log10(min)), Math.ceil(Math.log10(max)) + 1).map((power) =>
    Number(`1e${power}`),
  );
}
