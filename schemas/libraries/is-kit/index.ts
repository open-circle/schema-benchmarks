import {
  and,
  arrayOf,
  isDate,
  isNumberPrimitive,
  isString,
  nullable,
  oneOfValues,
  predicateToRefine,
  struct,
} from "is-kit";

function stringWithLength(min: number, max: number) {
  return and(
    isString,
    predicateToRefine((value) => value.length >= min && value.length <= max),
  );
}

function numberInRange(min: number, max: number) {
  return and(
    isNumberPrimitive,
    predicateToRefine((value) => value >= min && value <= max),
  );
}

export function getIsKitUrlGuard() {
  return and(
    isString,
    predicateToRefine((value) => URL.canParse(value)),
  );
}

export function getIsKitSchema() {
  const number = and(
    isNumberPrimitive,
    predicateToRefine((value) => !Number.isNaN(value)),
  );

  const image = struct({
    id: number,
    created: isDate,
    title: stringWithLength(1, 100),
    type: oneOfValues("jpg", "png"),
    size: number,
    url: getIsKitUrlGuard(),
  });

  const rating = struct({
    id: number,
    stars: numberInRange(1, 5),
    title: stringWithLength(1, 100),
    text: stringWithLength(1, 1_000),
    images: arrayOf(image),
  });

  return struct({
    id: number,
    created: isDate,
    title: stringWithLength(1, 100),
    brand: stringWithLength(1, 30),
    description: stringWithLength(1, 500),
    price: numberInRange(1, 10_000),
    discount: nullable(numberInRange(1, 100)),
    quantity: numberInRange(0, 10),
    tags: arrayOf(stringWithLength(1, 30)),
    images: arrayOf(image),
    ratings: arrayOf(rating),
  });
}
