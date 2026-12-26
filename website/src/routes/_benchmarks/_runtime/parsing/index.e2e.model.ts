import { RuntimePage, withDataToggle, withErrorTypeFilter } from "#e2e/fixtures/runtime.ts";
import { parsingDataTypeProps } from "#src/routes/_benchmarks/_runtime/-constants";

export class ParsingPage extends withErrorTypeFilter(withDataToggle(RuntimePage)) {
  url = "/parsing";
  override dataTypeProps = parsingDataTypeProps;
  title = /Parsing/;
}
