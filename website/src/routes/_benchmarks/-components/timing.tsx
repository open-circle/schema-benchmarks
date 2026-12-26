import type { Timing } from "@schema-benchmarks/bench";
import { formatDuration, numFormatter, shortNumFormatter } from "@schema-benchmarks/utils";

import { ToggleButton } from "#src/shared/components/button/toggle";
import { MdSymbol } from "#src/shared/components/symbol";
import { useNumberFormatter } from "#src/shared/hooks/format/use-number-formatter";

/** The relative margin of error, as a percentage, above which a result is marked as noisy. */
const noisyThreshold = 5;

export interface TimingProps {
  timing: Timing;
}

/** Rows for a `<dl>`, for use where the mean is already shown. */
export function TimingStats({ timing: { p50, rme, samplesCount } }: TimingProps) {
  const formatNumber = useNumberFormatter(numFormatter);
  const formatShortNumber = useNumberFormatter(shortNumFormatter);
  return (
    <>
      {p50 !== undefined && (
        <div>
          <dt>Median</dt>
          <dd>{formatDuration(p50, 2)}</dd>
        </div>
      )}
      {rme !== undefined && (
        <div>
          <dt>Margin of error</dt>
          <dd>
            ±{formatNumber(rme)}%{rme > noisyThreshold && " (noisy)"}
          </dd>
        </div>
      )}
      {samplesCount !== undefined && (
        <div>
          <dt>Samples</dt>
          <dd>{formatShortNumber(samplesCount)}</dd>
        </div>
      )}
    </>
  );
}

/** Renders nothing for older results, which only have a mean. */
export function TimingButton({ timing }: TimingProps) {
  if (timing.rme === undefined) return null;
  const noisy = timing.rme > noisyThreshold;
  return (
    <ToggleButton
      color={noisy ? "warning" : undefined}
      tooltip={{
        subhead: noisy ? "Noisy result" : "Timing details",
        supporting: (
          <div style={{ maxWidth: "16rem" }}>
            {noisy && "Timings varied a lot during this run, so treat this result with caution."}
            <dl>
              <div>
                <dt>Mean</dt>
                <dd>{formatDuration(timing.mean, 2)}</dd>
              </div>
              <TimingStats timing={timing} />
            </dl>
            The margin of error only covers this run. Results also vary between runs.
          </div>
        ),
      }}
    >
      {noisy ? <MdSymbol>grain</MdSymbol> : <MdSymbol>info</MdSymbol>}
    </ToggleButton>
  );
}
