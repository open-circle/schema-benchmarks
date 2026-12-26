import type { DownloadResult, MinifyType } from "@schema-benchmarks/bench";
import { compareNumbers, formatBytes, numFormatter, uniqueBy } from "@schema-benchmarks/utils";
import { barX, defineChart } from "@tanstack/charts";
import type { ChartSpec } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react/tooltip";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { tooltip } from "@tanstack/charts/tooltip";
import { portal } from "@tanstack/charts/tooltip/portal";
import { useSuspenseQuery } from "@tanstack/react-query";
import { max, scaleQuantize, ticks } from "d3";
import { useMemo, useState } from "react";

import { getCompiledPath, getDownloadResults } from "#src/routes/_benchmarks/download/-query";
import { InternalLinkToggleButton } from "#src/shared/components/button/toggle";
import { Checkbox, ControlLabel } from "#src/shared/components/checkbox";
import { ColorDisplay } from "#src/shared/components/color";
import { ChartTooltipBody, getRank } from "#src/shared/components/plot/tooltip";
import { MdSymbol } from "#src/shared/components/symbol";
import { color } from "#src/shared/data/scale";
import { useNumberFormatter } from "#src/shared/hooks/format/use-number-formatter";

const getSizeTicks = (maxBytes: number) => ticks(0, maxBytes / 1_024, 4).map((kb) => kb * 1_024);

const rowHeight = 14;

/**
 * Lays out one row per result, with an empty row between libraries.
 *
 * A band scale gives every library the same height, so using rows instead lets libraries with more
 * variants take up more space.
 */
const getRows = (results: Array<DownloadResult>) => {
  const domain: Array<string> = [];
  // keyed by the row closest to the middle of each library
  const labels = new Map<string, { libraryName: string; dy: number }>();
  for (const [libraryName, variants] of Map.groupBy(results, (result) => result.libraryName)) {
    const middle = variants[Math.floor((variants.length - 1) / 2)]!;
    labels.set(middle.fileName, {
      libraryName,
      dy: variants.length % 2 === 0 ? rowHeight / 2 : 0,
    });
    domain.push(...variants.map((variant) => variant.fileName), `gap:${libraryName}`);
  }
  return { domain, labels };
};

export function BaseDownloadPlot({
  data,
  minify,
}: {
  data: Array<DownloadResult>;
  minify: MinifyType;
}) {
  const [showAllVariants, setShowAllVariants] = useState(false);
  const formatNumber = useNumberFormatter(numFormatter);

  // When collapsed, show only the best variant per library
  const sortedData = useMemo(
    () => data.toSorted(compareNumbers((result) => result.gzipBytes)),
    [data],
  );
  const collapsedData = useMemo(() => uniqueBy(sortedData, (d) => d.libraryName), [sortedData]);
  const displayData = showAllVariants ? sortedData : collapsedData;
  const isCheckboxDisabled = data.length === collapsedData.length;
  const rows = useMemo(() => getRows(displayData), [displayData]);
  const height = Math.max(176, rows.domain.length * rowHeight + 52);
  const definition = useMemo(() => {
    const maxBytes = max(displayData, (result) => result.gzipBytes) ?? 0;
    const marks = [
      barX(displayData, {
        id: "download-results",
        key: "fileName",
        x1: 0,
        x2: "gzipBytes",
        y: "fileName",
        color: "gzipBytes",
        maxThickness: showAllVariants ? 10 : 14,
        states: [{ when: { focus: "primary" }, style: { fill: "currentColor" } }],
      }),
    ] as const;
    const spec = {
      marks,
      scales: {
        x: {
          scale: scaleLinear().domain([0, maxBytes]),
          grid: true,
          axis: {
            label: "Size (gzipped)",
            ticks: {
              values: getSizeTicks(maxBytes),
              format: (bytes: number) =>
                bytes === 0 ? "0" : formatBytes(bytes, { maximumFractionDigits: 1 }),
            },
          },
        },
        y: {
          scale: scaleBand().domain(rows.domain).paddingOuter(0.5),
          axis: {
            label: "Library",
            ticks: {
              size: 0,
              padding: 8,
              values: Array.from(rows.labels.keys()),
              format: (fileName: string) => rows.labels.get(fileName)?.libraryName ?? "",
            },
            tickLabels: { dy: ({ value }) => rows.labels.get(value)?.dy },
          },
        },
      },
      color: { scale: () => scaleQuantize(color.toReversed()) },
    } satisfies ChartSpec<typeof marks>;

    return defineChart(() => spec, {
      focus: "nearest-y",
      focusRing: false,
      svgAnimation: { duration: 200, easing: "ease-out", respectReducedMotion: true },
      tooltip: {
        use: tooltip,
        portal,
        className: "chart-tooltip",
        placement: ["right", "left", "bottom", "top"],
      },
    });
  }, [displayData, rows, showAllVariants]);

  const controls = (
    <ControlLabel>
      <Checkbox
        asLabel={false}
        checked={showAllVariants}
        onChange={(e) => setShowAllVariants(e.currentTarget.checked)}
        disabled={isCheckboxDisabled}
      />
      Show all variants
    </ControlLabel>
  );

  return (
    <div className="plot-scroll-container">
      <div className="plot-controls">{controls}</div>
      <Chart
        ariaLabel="Download benchmark results"
        className="plot-container"
        definition={definition}
        height={height}
        renderTooltipBody={({ pinned, points }) => {
          const point = points[0];
          if (!point) return null;
          const result = point.datum;
          if (!result) return null;
          return (
            <ChartTooltipBody
              subhead={result.libraryName}
              actionsLabel="Links to files used"
              actions={
                pinned && (
                  <>
                    <InternalLinkToggleButton
                      to="/repo/raw/$"
                      params={{ _splat: `schemas/libraries/${result.fileName}` }}
                      search={{ formatted: true }}
                      preload={false}
                      target="_blank"
                      rel="noreferrer noopener"
                      tooltip="Open source"
                    >
                      <MdSymbol>code</MdSymbol>
                    </InternalLinkToggleButton>
                    <InternalLinkToggleButton
                      to="/repo/raw/$"
                      params={{
                        _splat: `schemas/libraries/${getCompiledPath(result.fileName, minify)}`,
                      }}
                      preload={false}
                      target="_blank"
                      rel="noreferrer noopener"
                      tooltip="Open compiled"
                    >
                      <MdSymbol>deployed_code</MdSymbol>
                    </InternalLinkToggleButton>
                  </>
                )
              }
            >
              <dl>
                <div>
                  <dt>Size (gzipped)</dt>
                  <dd>
                    <ColorDisplay color={point.color} size="small" />
                    {formatBytes(result.gzipBytes, { maximumFractionDigits: 1 })}
                  </dd>
                </div>
                <div>
                  <dt>Rank</dt>
                  <dd>
                    {formatNumber(
                      getRank(displayData, result, (candidate) => candidate.gzipBytes, true),
                    )}{" "}
                    / {formatNumber(displayData.length)}
                  </dd>
                </div>
                {result.note && (
                  <div>
                    <dt>Note</dt>
                    <dd>{result.note}</dd>
                  </div>
                )}
              </dl>
            </ChartTooltipBody>
          );
        }}
      />
    </div>
  );
}

export function DownloadPlot({ minify }: { minify: MinifyType }) {
  const { data } = useSuspenseQuery({
    ...getDownloadResults(),
    select: (results) => results[minify],
  });
  return <BaseDownloadPlot data={data} minify={minify} />;
}
