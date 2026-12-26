import { numFormatter } from "@schema-benchmarks/utils";

import { ToggleButton } from "#src/shared/components/button/toggle";
import { Scaler } from "#src/shared/components/scaler";
import { MdSymbol } from "#src/shared/components/symbol";
import { useNumberFormatter } from "#src/shared/hooks/format/use-number-formatter";

/**
 * The difference, as a percentage, up to which two results are shown as about the same. Results
 * typically vary by 4-7% between runs, so smaller differences are often just noise.
 */
const similarThreshold = 5;

/** How many times slower `a` is than `b`, or negative if it is faster. */
export const getRatio = (a: number, b: number) => {
  // constants aren't timed, so there's no ratio to show against them
  if (!a || !b) return a === b ? 0 : undefined;
  if (a === b) return 0;
  if (a < b) return -(b / a);
  return a / b;
};

export interface ComparisonProps {
  /** From `getRatio`. */
  ratio: number | undefined;
  compareResult: { libraryName: string; note?: string };
  ratioScaler: ReturnType<typeof Scaler.getScale>;
}

export function Comparison({ ratio, compareResult, ratioScaler }: ComparisonProps) {
  const formatNumber = useNumberFormatter(numFormatter);
  const name = `${compareResult.libraryName}${compareResult.note ? ` (${compareResult.note})` : ""}`;
  if (ratio === undefined) return <span aria-label="Not comparable">n/a</span>;
  const size = Math.abs(ratio);
  if (size <= 1 + similarThreshold / 100) {
    return (
      <Scaler
        icon={<MdSymbol>stat_0</MdSymbol>}
        color="var(--yellow)"
        symbolLabel={ratio ? `About the same as ${name}` : "Equal"}
      >
        {ratio ? "~1x" : "1x"}
      </Scaler>
    );
  }
  return (
    <Scaler {...ratioScaler(ratio)} symbolLabel={`${ratio > 0 ? "Slower" : "Faster"} than ${name}`}>
      <span aria-label={`${numFormatter.format(size)}x`}>{`${formatNumber(size)}x`}</span>
    </Scaler>
  );
}

export function ComparisonInfo() {
  return (
    <ToggleButton
      tooltip={{
        subhead: "Comparing results",
        supporting: (
          <div style={{ maxWidth: "16rem" }}>
            Select a result to compare the others with it. Results within {similarThreshold}% are
            shown as ~1x, as differences that small are often just noise.
          </div>
        ),
      }}
    >
      <MdSymbol>info</MdSymbol>
    </ToggleButton>
  );
}
