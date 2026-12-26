import { useTable as createTableHandle } from "@rickcedwhat/playwright-smart-table";
import type { ParsingDataType } from "@schema-benchmarks/bench";
import type { OptimizeType, ErrorType } from "@schema-benchmarks/schemas";
import { assert, lazy } from "@schema-benchmarks/utils";

import { PageObjectModel, withFilters } from "#e2e/fixtures/base";
import { expect } from "#e2e/fixtures/expect";
import { trimSortLabels } from "#e2e/utils";
import {
  dataTypeProps,
  errorTypeProps,
  optimizeTypeProps,
} from "#src/routes/_benchmarks/_runtime/-constants";

export abstract class RuntimePage extends withFilters(PageObjectModel) {
  optimizeFilter = this.filters.getByRole("list", { name: "Optimizations" });

  getOptimizeTypeLabel(type: OptimizeType) {
    return optimizeTypeProps.labels[type].label;
  }

  getOptimizeTypeLink(type: OptimizeType) {
    return this.optimizeFilter.getByRole("link", {
      name: this.getOptimizeTypeLabel(type),
      exact: true,
    });
  }

  async selectOptimizeType(type: OptimizeType) {
    const link = this.getOptimizeTypeLink(type);

    await link.click();

    await expect(this.page).toHaveURL((url) => url.searchParams.get("optimizeType") === type, {
      timeout: 15_000,
    });

    await expect(link).toBeCurrent("page", { timeout: 15_000 });
  }

  @lazy
  get desktop() {
    const table = this.main.getByRole("table", { name: "Results" });
    return {
      table,
      tableHandle: createTableHandle(table, {
        headerTransformer: ({ text }) => trimSortLabels(text),
      }),
    };
  }

  @lazy
  get mobile() {
    const list = this.main.getByRole("list", { name: "Results" });
    const items = list.getByRole("listitem");
    return {
      list,
      items,
      getListItemByLibraryName: (libraryName: string | RegExp) =>
        items.filter({ hasText: libraryName }),
      getDetailsByLibraryName: (libraryName: string | RegExp) =>
        items.filter({ hasText: libraryName }).locator("details"),
    };
  }
}

export function withDataToggle<
  Constructor extends abstract new (...args: Array<any>) => RuntimePage,
>(Base: Constructor) {
  abstract class DataToggleMixin extends Base {
    dataTypeProps: {
      options: ReadonlyArray<ParsingDataType>;
      labels: Partial<Record<ParsingDataType, { label: string }>>;
    } = dataTypeProps;

    dataToggle = this.filters.getByRole("list", { name: "Data" });

    getDataTypeLabel(dataType: ParsingDataType) {
      const props = this.dataTypeProps.labels[dataType];
      assert(props, `No label for ${dataType} data`);
      return props.label;
    }

    getDataTypeLink(dataType: ParsingDataType) {
      return this.dataToggle.getByRole("link", {
        name: this.getDataTypeLabel(dataType),
        exact: true,
      });
    }
  }
  return DataToggleMixin;
}

export function withErrorTypeFilter<
  Constructor extends abstract new (...args: Array<any>) => RuntimePage,
>(Base: Constructor) {
  abstract class ErrorTypeFilterMixin extends Base {
    errorTypeFilter = this.filters.getByRole("list", { name: "Abort early" });

    getErrorTypeLabel(errorType: ErrorType) {
      return errorTypeProps.labels[errorType].label;
    }

    getErrorTypeLink(errorType: ErrorType) {
      return this.errorTypeFilter.getByRole("link", {
        name: this.getErrorTypeLabel(errorType),
        exact: true,
      });
    }

    async selectErrorType(errorType: ErrorType) {
      const link = this.getErrorTypeLink(errorType);

      await link.click();

      await expect(this.page).toHaveURL((url) => url.searchParams.get("errorType") === errorType, {
        timeout: 15_000,
      });

      await expect(link).toBeCurrent("page", { timeout: 15_000 });
    }
  }
  return ErrorTypeFilterMixin;
}

export type MixinInstanceType<Mixin extends (...args: Array<any>) => any> = InstanceType<
  ReturnType<Mixin>
>;
