import type { CodecResult } from "@schema-benchmarks/bench";
import {
  durationFormatter,
  formatDuration,
  getDuration,
  getTransitionName,
} from "@schema-benchmarks/utils";
import bem from "react-bem-helper";
import { ErrorBoundary } from "react-error-boundary";

import { DownloadCount } from "#src/routes/_benchmarks/-components/count";
import { TimingStats } from "#src/routes/_benchmarks/-components/timing";
import { optimizeTypeProps } from "#src/routes/_benchmarks/_runtime/-constants";
import { ToggleButton } from "#src/shared/components/button/toggle";
import { ResponsiveCodeBlock } from "#src/shared/components/code";
import { List, ListItem, ListItemContent } from "#src/shared/components/list";
import { MdSymbol } from "#src/shared/components/symbol";
import { Bar } from "#src/shared/components/table/bar";

export interface CodecListProps {
  results: Array<CodecResult>;
  encodeScaler: ReturnType<typeof Bar.getScale>;
  decodeScaler: ReturnType<typeof Bar.getScale>;
}

const cls = bem("codec-list");

function hasSetup(code: string) {
  return code.includes("// setup-start");
}

export function CodecList({ results, encodeScaler, decodeScaler }: CodecListProps) {
  return (
    <List aria-label="Results" {...cls()}>
      {results.map((result) => {
        const encodeMean = durationFormatter.format(getDuration(result.encode.mean));
        const decodeMean = durationFormatter.format(getDuration(result.decode.mean));
        const optimizeLabel = optimizeTypeProps.labels[result.optimizeType].label;
        const id = getTransitionName("codec-list-item", {
          libraryName: result.libraryName,
          note: result.note,
        });

        return (
          <ListItem key={result.id} id={id} style={{ viewTransitionName: id }}>
            <details {...cls("item")}>
              <summary {...cls("summary")}>
                <ListItemContent
                  lines={3}
                  overline={<code className="language-text">{result.version}</code>}
                  primary={
                    <>
                      <code className="language-text">{result.libraryName}</code>
                      {result.note ? ` (${result.note})` : null}
                    </>
                  }
                  supporting={`${encodeMean} enc | ${decodeMean} dec | ${optimizeLabel}`}
                  leading={
                    <MdSymbol>{optimizeTypeProps.labels[result.optimizeType].icon}</MdSymbol>
                  }
                  trailing={
                    <span {...cls("summary-trailing")}>
                      <span {...cls("bar")}>
                        <Bar {...encodeScaler(result.encode.mean)} />
                      </span>
                      <span {...cls("bar")}>
                        <Bar {...decodeScaler(result.decode.mean)} />
                      </span>
                    </span>
                  }
                />
              </summary>

              <div {...cls("details")}>
                <div {...cls("code")}>
                  <h6 className="typo-subtitle2">Encode</h6>
                  <ResponsiveCodeBlock>{result.encode.snippet}</ResponsiveCodeBlock>
                  {hasSetup(result.encode.snippet) && (
                    <p className="typo-caption">(Setup code is not benchmarked)</p>
                  )}
                  <dl {...cls("metrics")}>
                    <div>
                      <dt>Mean</dt>
                      <dd>{formatDuration(result.encode.mean, 2)}</dd>
                    </div>
                    <TimingStats timing={result.encode} />
                  </dl>
                </div>

                <div {...cls("code")}>
                  <h6 className="typo-subtitle2">Decode</h6>
                  <ResponsiveCodeBlock>{result.decode.snippet}</ResponsiveCodeBlock>
                  {hasSetup(result.decode.snippet) && (
                    <p className="typo-caption">(Setup code is not benchmarked)</p>
                  )}
                  <dl {...cls("metrics")}>
                    <div>
                      <dt>Mean</dt>
                      <dd>{formatDuration(result.decode.mean, 2)}</dd>
                    </div>
                    <TimingStats timing={result.decode} />
                  </dl>
                </div>

                <dl {...cls("metrics")}>
                  <div>
                    <dt>Downloads / wk</dt>
                    <dd>
                      <ErrorBoundary fallback={null}>
                        <span {...cls("downloads")}>
                          <DownloadCount libraryName={result.libraryName} />
                        </span>
                      </ErrorBoundary>
                    </dd>
                  </div>
                  <div>
                    <dt>Optimizations</dt>
                    <dd>
                      <span {...cls("group")}>
                        <MdSymbol>{optimizeTypeProps.labels[result.optimizeType].icon}</MdSymbol>
                        {optimizeLabel}
                      </span>
                    </dd>
                  </div>
                </dl>

                <div {...cls("actions")}>
                  {result.acceptsUnknown && (
                    <ToggleButton
                      tooltip={{
                        subhead: "Accepts unknown values",
                        supporting: "This codec allows unknown input, requiring extra validation.",
                      }}
                    >
                      <MdSymbol>warning</MdSymbol>
                    </ToggleButton>
                  )}
                </div>
              </div>
            </details>
          </ListItem>
        );
      })}
    </List>
  );
}
