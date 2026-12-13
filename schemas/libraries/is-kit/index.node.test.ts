import { successData } from "@schema-benchmarks/schemas";
import { expect, it } from "vite-plus/test";

import { getIsKitSchema } from ".";

const schema = getIsKitSchema();

it("accepts maximum-length titles in ratings and their images", () => {
  const title = "a".repeat(100);
  const ratings = successData.ratings.map((rating) => ({
    ...rating,
    title,
    images: rating.images.map((image) => ({ ...image, title })),
  }));

  expect(schema({ ...successData, ratings })).toBe(true);
});

it("rejects NaN and only accepts infinity for unbounded numbers", () => {
  expect(schema({ ...successData, id: NaN })).toBe(false);
  expect(schema({ ...successData, id: Infinity })).toBe(true);
  expect(schema({ ...successData, price: Infinity })).toBe(false);
});

it("rejects invalid Date instances, sparse arrays, and undefined discounts", () => {
  expect(schema({ ...successData, created: new Date(NaN) })).toBe(false);
  expect(schema({ ...successData, tags: Array<string>(1) })).toBe(false);
  expect(schema({ ...successData, discount: undefined })).toBe(false);
});
