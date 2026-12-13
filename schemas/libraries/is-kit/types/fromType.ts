import { isNumber, isString, typedStruct } from "is-kit";

import type { FromTypeStyle, JsonSchemaOutputData as Product } from "#src";

export const style: FromTypeStyle = "builder";

export const schema = typedStruct<Product>()({
  id: isNumber,
  name: isString,
  price: isNumber,
});
