import type { JsonComplianceResult } from "@schema-benchmarks/bench";
import type { ComplianceTarget } from "@schema-benchmarks/json-schema-tests/types";
import type { ComplianceType } from "@schema-benchmarks/schemas";
import { compareNumbers, numFormatter, percentFormatter, uniqueBy } from "@schema-benchmarks/utils";
import { barX, defineChart } from "@tanstack/charts";
import type { ChartSpec } from "@tanstack/charts";
import { decorative } from "@tanstack/charts/mark/decorative";
import { Chart } from "@tanstack/charts/react/tooltip";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { tooltip } from "@tanstack/charts/tooltip";
import { portal } from "@tanstack/charts/tooltip/portal";
import { useSuspenseQuery } from "@tanstack/react-query";
import { scaleQuantize } from "d3";
import { useMemo, useState } from "react";

import { getJsonSchemaBenchResults } from "#src/routes/json-schema/-query.ts";
import { complianceTypeLabels, processCount } from "#src/routes/json-schema/compliance/-constants";
import { Checkbox, ControlLabel } from "#src/shared/components/checkbox";
import { ColorDisplay } from "#src/shared/components/color";
import { getGroupedRows } from "#src/shared/components/plot/rows";
import { ChartTooltipBody, getRank } from "#src/shared/components/plot/tooltip";
import { color } from "#src/shared/data/scale";
import { useNumberFormatter } from "#src/shared/hooks/format/use-number-formatter";

/** The colors used when comparing types, instead of coloring by compliance. */
export const complianceTypeColors: Record<ComplianceType, string> = {
  validation: "var(--scale5)",
  semantics: "var(--link)",
  roundtrip: "var(--button)",
};

interface CompliancePoint extends JsonComplianceResult {
  key: string;
  type: ComplianceType;
  compliance: number;
}

const getPoints = (
  results: BaseCompliancePlotProps["results"],
  types: ReadonlyArray<ComplianceType>,
): Array<CompliancePoint> =>
  types.flatMap((type) =>
    (results[type] ?? []).map((result) => ({
      ...result,
      key: `${type}:${result.libraryName}:${result.note ?? ""}`,
      type,
      compliance: processCount(result.results.count).pct,
    })),
  );

export interface BaseCompliancePlotProps {
  results: Partial<Record<ComplianceType, Array<JsonComplianceResult>>>;
  /** With more than one type, each library has a bar per type. */
  types: ReadonlyArray<ComplianceType>;
}

export function BaseCompliancePlot({ results, types }: BaseCompliancePlotProps) {
  const [showAllVariants, setShowAllVariants] = useState(false);
  const formatPercentage = useNumberFormatter(percentFormatter);
  const formatNumber = useNumberFormatter(numFormatter);
  const isComparison = types.length > 1;

  // When collapsed, show only the best variant per library
  const sortedData = useMemo(
    () => getPoints(results, types).toSorted(compareNumbers((point) => -point.compliance)),
    [results, types],
  );
  const collapsedData = useMemo(
    () => uniqueBy(sortedData, (point) => `${point.type}:${point.libraryName}`),
    [sortedData],
  );
  const displayData = showAllVariants ? sortedData : collapsedData;
  const hasVariants = sortedData.length > collapsedData.length;

  const rows = useMemo(() => {
    // libraries are ordered by their best result, but types are in the same order for each library
    const grouped = Array.from(
      Map.groupBy(displayData, (point) => point.libraryName).values(),
      (points) => points.toSorted(compareNumbers((point) => types.indexOf(point.type))),
    ).flat();
    return getGroupedRows(
      grouped,
      (point) => point.libraryName,
      (point) => point.key,
    );
  }, [displayData, types]);
  const height = Math.max(176, rows.height + 52);
  const definition = useMemo(() => {
    const maxThickness = showAllVariants || isComparison ? 10 : 14;
    const marks = [
      decorative(
        barX(displayData, {
          id: "compliance-track",
          key: "key",
          x1: 0,
          x2: 1,
          y: "key",
          fill: "currentColor",
          fillOpacity: 0.1,
          maxThickness,
        }),
      ),
      barX(displayData, {
        id: "compliance-results",
        key: "key",
        x1: 0,
        x2: "compliance",
        y: "key",
        ...(isComparison
          ? { fill: (point: CompliancePoint) => complianceTypeColors[point.type] }
          : { color: "compliance" as const }),
        maxThickness,
        states: [{ when: { focus: "primary" }, style: { fill: "currentColor" } }],
      }),
    ] as const;
    const spec = {
      marks,
      scales: {
        x: {
          scale: scaleLinear().domain([0, 1]),
          grid: true,
          axis: {
            label: "Compliance",
            ticks: { format: (value: number) => formatPercentage(value) },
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
              format: (key: string) => rows.labels.get(key)?.group ?? "",
            },
            tickLabels: { dy: ({ value }) => rows.labels.get(value)?.dy },
          },
        },
      },
      color: {
        scale: () => scaleQuantize(color),
        domain: [0, 1],
      },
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
  }, [displayData, formatPercentage, isComparison, rows, showAllVariants]);

  const controls = (
    <ControlLabel>
      <Checkbox
        asLabel={false}
        checked={showAllVariants}
        onChange={(e) => setShowAllVariants(e.currentTarget.checked)}
      />
      Show all variants
    </ControlLabel>
  );

  return (
    <div className="plot-scroll-container">
      {hasVariants && <div className="plot-controls">{controls}</div>}
      <Chart
        ariaLabel="JSON Schema compliance results"
        className="plot-container"
        definition={definition}
        height={height}
        renderTooltipBody={({ points }) => {
          const point = points[0];
          if (!point) return null;
          const result = point.datum;
          const sameType = displayData.filter((candidate) => candidate.type === result.type);
          return (
            <ChartTooltipBody subhead={result.libraryName}>
              <dl>
                <div>
                  <dt>{isComparison ? complianceTypeLabels[result.type].label : "Compliance"}</dt>
                  <dd>
                    <ColorDisplay color={point.color} size="small" />
                    {formatPercentage(result.compliance)}
                  </dd>
                </div>
                <div>
                  <dt>Rank</dt>
                  <dd>
                    {formatNumber(
                      getRank(sameType, result, (candidate) => candidate.compliance, false),
                    )}{" "}
                    / {formatNumber(sameType.length)}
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

export interface CompliancePlotProps {
  types: ReadonlyArray<ComplianceType>;
  target: ComplianceTarget;
}

export function CompliancePlot({ types, target }: CompliancePlotProps) {
  const { data } = useSuspenseQuery(getJsonSchemaBenchResults());
  const results = useMemo(
    () => Object.fromEntries(types.map((type) => [type, data.compliance[type]?.[target] ?? []])),
    [data, types, target],
  );
  return <BaseCompliancePlot results={results} types={types} />;
}
