import { RuntimePage, withDataToggle, withErrorTypeFilter } from "#e2e/fixtures/runtime.ts";
import { parsingDataTypeProps } from "#src/routes/_benchmarks/_runtime/-constants";

export class StandardSchemaPage extends withErrorTypeFilter(withDataToggle(RuntimePage)) {
  url = "/standard";
  override dataTypeProps = parsingDataTypeProps;
  title = /Standard Schema/;
}
