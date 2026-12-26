export const rowHeight = 14;

/**
 * Lays out one row per datum, with an empty row between groups.
 *
 * A band scale gives every group the same height, so using rows instead lets groups with more items
 * take up more space.
 */
export function getGroupedRows<T>(
  data: ReadonlyArray<T>,
  getGroup: (datum: T) => string,
  getKey: (datum: T) => string,
) {
  const domain: Array<string> = [];
  // keyed by the row closest to the middle of each group
  const labels = new Map<string, { group: string; dy: number }>();
  for (const [group, items] of Map.groupBy(data, getGroup)) {
    const keys = items.map(getKey);
    labels.set(keys[Math.floor((keys.length - 1) / 2)]!, {
      group,
      dy: keys.length % 2 === 0 ? rowHeight / 2 : 0,
    });
    domain.push(...keys, `gap:${group}`);
  }
  return { domain, labels, height: domain.length * rowHeight };
}
