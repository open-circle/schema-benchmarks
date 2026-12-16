// ../node_modules/.pnpm/is-kit@1.18.0/node_modules/is-kit/dist/index.mjs
function define(fn) {
	return (value) => !!fn(value);
}
/**
* Checks whether an object has an own property key.
*
* @param value Object-like value already narrowed by callers.
* @param key Property key to check.
* @returns Whether `key` is present directly on `value`.
*/
const hasOwnPropertyKey = (value, key) => Object.hasOwn(value, key);
const OBJECT_CONSTRUCTOR_SOURCE = Function.prototype.toString.call(Object);
/**
* Checks whether an object is `Object.prototype` from any realm.
*
* @param prototype Object to check.
* @returns Whether `prototype` is an `Object.prototype`.
*/
const isObjectPrototype = (prototype) => {
	const constructor = Object.getOwnPropertyDescriptor(prototype, "constructor")?.value;
	return typeof constructor === "function" && constructor.prototype === prototype && Function.prototype.toString.call(constructor) === OBJECT_CONSTRUCTOR_SOURCE;
};
const BUILTIN_BRAND_SENTINEL = Object.freeze({});
Error.isError;
const getIntrinsicGetter = (prototype, key) => {
	return Object.getOwnPropertyDescriptor(prototype, key)?.get ?? (() => {
		throw new TypeError(`Missing intrinsic getter: ${String(key)}`);
	});
};
const defineIntrinsicBrandGuard = (checkBrand) => define((value) => {
	try {
		checkBrand(value);
		return true;
	} catch {
		return false;
	}
});
const dateGetTime = Date.prototype.getTime;
const mapHas = Map.prototype.has;
const setHas = Set.prototype.has;
const weakMapHas = WeakMap.prototype.has;
const weakSetHas = WeakSet.prototype.has;
const regExpSource = getIntrinsicGetter(RegExp.prototype, "source");
const arrayBufferByteLength = getIntrinsicGetter(ArrayBuffer.prototype, "byteLength");
const dataViewBuffer = getIntrinsicGetter(DataView.prototype, "buffer");
Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), Symbol.toStringTag)?.get;
const defineOptionalInstanceGuard = (constructor) => constructor === void 0 ? define(() => false) : define((value) => typeof constructor === "function" && value instanceof constructor);
/**
* Checks whether a value is a function.
*
* @returns Predicate narrowing to a callable value.
*/
const isFunction = define((value) => typeof value === "function");
/**
* Checks for non-null objects (including arrays, dates, etc.).
*
* @returns Predicate narrowing to `Record<PropertyKey, unknown>`.
*/
const isObject = define((value) => typeof value === "object" && value !== null);
/**
* Checks for plain objects created by object literals or `Object.create(null)`.
*
* @returns Predicate narrowing to `Record<string, unknown>`.
*/
const isPlainObject = define((value) => {
	if (!isObject(value)) return false;
	const proto = Object.getPrototypeOf(value);
	if (proto === null || proto === Object.prototype) return true;
	return Object.getPrototypeOf(proto) === null && isObjectPrototype(proto);
});
Array.isArray;
/**
* Checks whether a value is a valid `Date` instance (not `Invalid Date`).
*
* @returns Predicate narrowing to `Date`.
*/
const isDate = define((value) => {
	try {
		return !Number.isNaN(dateGetTime.call(value));
	} catch {
		return false;
	}
});
defineIntrinsicBrandGuard((value) => regExpSource.call(value));
defineIntrinsicBrandGuard((value) => mapHas.call(value, BUILTIN_BRAND_SENTINEL));
defineIntrinsicBrandGuard((value) => setHas.call(value, BUILTIN_BRAND_SENTINEL));
defineIntrinsicBrandGuard((value) => weakMapHas.call(value, BUILTIN_BRAND_SENTINEL));
defineIntrinsicBrandGuard((value) => weakSetHas.call(value, BUILTIN_BRAND_SENTINEL));
defineIntrinsicBrandGuard((value) => arrayBufferByteLength.call(value));
defineIntrinsicBrandGuard((value) => dataViewBuffer.call(value));
defineOptionalInstanceGuard(typeof URL === "undefined" ? void 0 : URL);
defineOptionalInstanceGuard(typeof Blob === "undefined" ? void 0 : Blob);
defineOptionalInstanceGuard(typeof File === "undefined" ? void 0 : File);
function and(precondition, condition) {
	return (input) => !!(precondition(input) && condition(input));
}
function nullable(fn) {
	return (value) => value === null || fn(value);
}
/**
* Exposes a boolean predicate as a two-sided refinement to its own input type.
* The callback must satisfy both branches of the type predicate. Use
* {@link constraint} if a value of type A can fail the test.
*
* @param fn Boolean-returning function over a value of type A.
* @returns Refinement with input and successful type A.
*/
const predicateToRefine = (fn) => (value) => fn(value);
/**
* Checks whether a value is a string.
*
* @returns Predicate narrowing to `string`.
*/
const isString = define((value) => typeof value === "string");
/**
* Checks whether a value is a number primitive (may include NaN/±Infinity).
*
* @returns Predicate narrowing to `number` (primitive-only).
*/
const isNumberPrimitive = define((value) => typeof value === "number");
Number.isNaN;
/**
* Checks whether a value is a finite number.
*
* Rejects `NaN`, `Infinity`, and `-Infinity`, so it is stricter than
* `typeof value === 'number'`. Use {@link isNumberPrimitive} for the full
* `number` primitive domain.
* @returns Predicate narrowing to finite `number`.
*/
const isNumber = and(isNumberPrimitive, predicateToRefine(Number.isFinite));
Number.isInteger;
Number.isSafeInteger;
/**
* Checks whether a value is a finite number that equals zero (including `-0`).
*
* @returns Predicate narrowing to zero `number`.
*/
const isZero = and(isNumber, predicateToRefine((n) => n === 0));
Map.prototype.entries;
Set.prototype.values;
/**
* Checks built-in Array data without invoking an instance-provided iterator.
* WHY: Indexed reads preserve hole-as-undefined semantics while avoiding iterator
* allocation on this hot path. They also bypass iterator overrides on subclasses.
*/
const everyBrandedArrayValue = (values, predicate) => {
	for (let index = 0; index < values.length; index += 1) if (!predicate(values[index])) return false;
	return true;
};
/**
* Validates an array where every element satisfies the provided guard.
*
* @param elementGuard Guard applied to each array element.
* @returns Predicate narrowing to a readonly array of the guarded element type.
*/
function arrayOf(elementGuard) {
	return define((input) => Array.isArray(input) && everyBrandedArrayValue(input, elementGuard));
}
const ONE_OF_VALUES_LINEAR_SCAN_MAX = 8;
const isSingleArrayArg = define((value) => Array.isArray(value) && value.length === 1 && Array.isArray(value[0]));
const normalizeValues = (args) => isSingleArrayArg(args) ? args[0] : args;
const createLinearPredicate = (items) => {
	return define((input) => {
		return items.some((value) => Object.is(value, input));
	});
};
const createSetPredicate = (items) => {
	let hasPositiveZero = false;
	let hasNegativeZero = false;
	const valueSet = /* @__PURE__ */ new Set();
	for (const literalValue of items) if (isZero(literalValue)) {
		if (Object.is(literalValue, -0)) hasNegativeZero = true;
		else hasPositiveZero = true;
	} else valueSet.add(literalValue);
	return define((input) => {
		if (isZero(input)) return Object.is(input, -0) ? hasNegativeZero : hasPositiveZero;
		return valueSet.has(input);
	});
};
function oneOfValues(...args) {
	const items = [...normalizeValues(args)];
	return items.length <= ONE_OF_VALUES_LINEAR_SCAN_MAX ? createLinearPredicate(items) : createSetPredicate(items);
}
const hasOnlyEnumerableOwnStringKeys = (schema) => Object.getOwnPropertyNames(schema).every((key) => Object.prototype.propertyIsEnumerable.call(schema, key));
const hasInheritedStringKeys = (schema) => {
	let prototype = Object.getPrototypeOf(schema);
	while (prototype !== null && !isObjectPrototype(prototype)) {
		if (Object.getOwnPropertyNames(prototype).some((key) => {
			if (key !== "constructor") return true;
			const descriptor = Object.getOwnPropertyDescriptor(prototype, key);
			return !(typeof descriptor?.value === "function" && descriptor.value.prototype === prototype);
		})) return true;
		prototype = Object.getPrototypeOf(prototype);
	}
	return false;
};
const hasInheritedSymbolKeys = (schema) => {
	let prototype = Object.getPrototypeOf(schema);
	while (prototype !== null && !isObjectPrototype(prototype)) {
		if (Object.getOwnPropertySymbols(prototype).length > 0) return true;
		prototype = Object.getPrototypeOf(prototype);
	}
	return false;
};
const assertValidSchemaKeys = (schema) => {
	if (Object.getOwnPropertySymbols(schema).length > 0 || hasInheritedSymbolKeys(schema)) throw new TypeError("struct schema fields cannot use symbol keys");
	if (!hasOnlyEnumerableOwnStringKeys(schema) || hasInheritedStringKeys(schema)) throw new TypeError("struct schema fields must be own enumerable string keys");
};
const isOptionalSchemaField = define((field) => isObject(field) && field.optional === true && isFunction(field.guard));
const hasRequiredKeys = (obj, entries) => {
	for (const entry of entries) {
		const key = entry[0];
		const guard = entry[1];
		if (!hasOwnPropertyKey(obj, key) || !guard(obj[key])) return false;
	}
	return true;
};
const hasValidOptionalKeys = (obj, entries) => {
	for (const entry of entries) {
		const key = entry[0];
		const guard = entry[1];
		if (hasOwnPropertyKey(obj, key)) {
			if (!guard(obj[key])) return false;
		} else if (key in obj) return false;
	}
	return true;
};
const hasOnlyAllowedKeys = (obj, allowed) => Object.keys(obj).every((key) => allowed.has(key));
const hasOnlyRequiredKeys = (obj, schemaKeys, allowed) => {
	const keys = Object.keys(obj);
	return keys.length <= schemaKeys.length && keys.every((key, index) => key === schemaKeys[index] || allowed.has(key));
};
/**
* Validates an object against a field-to-guard schema with own enumerable string
* keys. Numeric schema keys are normalized to strings by JavaScript; symbol,
* non-enumerable, and inherited fields are not supported. Keys are required unless
* wrapped with `optionalKey`; optionally rejects extra keys when `exact: true`.
* Optional keys may be absent, but inherited-only values are rejected and own
* values must pass their guards. `typedStruct` uses the same ownership rules.
*
* @param schema Record of string- or numeric-keyed property guards.
* @param options When `{ exact: true }`, disallows own enumerable string-key
* properties not in `schema`.
* @returns Predicate that narrows to the inferred struct type.
* @throws {TypeError} If `schema` has symbol-keyed, non-enumerable, or inherited
* string-keyed fields.
*/
function struct(schema, options) {
	return createStruct(schema, options);
}
/** @internal Shared implementation for string-keyed schema builders. */
function createStruct(schema, options) {
	assertValidSchemaKeys(schema);
	const requiredEntries = [];
	const optionalEntries = [];
	const schemaKeys = [];
	for (const key in schema) {
		if (!hasOwnPropertyKey(schema, key)) continue;
		const field = schema[key];
		schemaKeys.push(key);
		if (isOptionalSchemaField(field)) {
			optionalEntries.push([key, field.guard]);
			continue;
		}
		requiredEntries.push([key, field]);
	}
	const allowed = options?.exact ? new Set(schemaKeys) : null;
	const requiredOnly = optionalEntries.length === 0;
	return define((input) => {
		if (!isPlainObject(input)) return false;
		const obj = input;
		if (!hasRequiredKeys(obj, requiredEntries)) return false;
		if (allowed && requiredOnly) return hasOnlyRequiredKeys(obj, schemaKeys, allowed);
		if (!hasValidOptionalKeys(obj, optionalEntries)) return false;
		if (!allowed) return true;
		return hasOnlyAllowedKeys(obj, allowed);
	});
}
// ../schemas/libraries/is-kit/download/index.ts
function stringWithLength(min, max) {
	return and(isString, predicateToRefine((value) => value.length >= min && value.length <= max));
}
function numberInRange(min, max) {
	return and(isNumberPrimitive, predicateToRefine((value) => value >= min && value <= max));
}
const url = and(isString, predicateToRefine((value) => URL.canParse(value)));
const number = and(isNumberPrimitive, predicateToRefine((value) => !Number.isNaN(value)));
const image = struct({
	id: number,
	created: isDate,
	title: stringWithLength(1, 100),
	type: oneOfValues("jpg", "png"),
	size: number,
	url
});
const rating = struct({
	id: number,
	stars: numberInRange(1, 5),
	title: stringWithLength(1, 100),
	text: stringWithLength(1, 1e3),
	images: arrayOf(image)
});
struct({
	id: number,
	created: isDate,
	title: stringWithLength(1, 100),
	brand: stringWithLength(1, 30),
	description: stringWithLength(1, 500),
	price: numberInRange(1, 1e4),
	discount: nullable(numberInRange(1, 100)),
	quantity: numberInRange(0, 10),
	tags: arrayOf(stringWithLength(1, 30)),
	images: arrayOf(image),
	ratings: arrayOf(rating)
})({});
