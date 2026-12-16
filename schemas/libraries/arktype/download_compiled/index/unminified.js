// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-XMSEXUB7.js
var liftArray = (data) => Array.isArray(data) ? data : [data];
var spliterate = (arr, predicate) => {
	const result = [[], []];
	for (const item of arr) if (predicate(item)) result[0].push(item);
	else result[1].push(item);
	return result;
};
var includes = (array, element) => array.includes(element);
var range = (length, offset = 0) => [...new Array(length)].map((_, i) => i + offset);
var append = (to, value, opts) => {
	if (to === void 0) return value === void 0 ? [] : Array.isArray(value) ? value : [value];
	if (opts?.prepend) {
		if (Array.isArray(value)) to.unshift(...value);
		else to.unshift(value);
	} else if (Array.isArray(value)) to.push(...value);
	else to.push(value);
	return to;
};
var conflatenate = (to, elementOrList) => {
	if (elementOrList === void 0 || elementOrList === null) return to ?? [];
	if (to === void 0 || to === null) return liftArray(elementOrList);
	return to.concat(elementOrList);
};
var conflatenateAll = (...elementsOrLists) => elementsOrLists.reduce(conflatenate, []);
var appendUnique = (to, value, opts) => {
	if (to === void 0) return Array.isArray(value) ? value : [value];
	const isEqual = opts?.isEqual ?? ((l, r) => l === r);
	for (const v of liftArray(value)) if (!to.some((existing) => isEqual(existing, v))) to.push(v);
	return to;
};
var arrayEquals = (l, r, opts) => l.length === r.length && l.every(opts?.isEqual ? (lItem, i) => opts.isEqual(lItem, r[i]) : (lItem, i) => lItem === r[i]);
var hasDomain = (data, kind) => domainOf(data) === kind;
var domainOf = (data) => {
	const builtinType = typeof data;
	return builtinType === "object" ? data === null ? "null" : "object" : builtinType === "function" ? "object" : builtinType;
};
var domainDescriptions = {
	boolean: "boolean",
	null: "null",
	undefined: "undefined",
	bigint: "a bigint",
	number: "a number",
	object: "an object",
	string: "a string",
	symbol: "a symbol"
};
var InternalArktypeError = class extends Error {};
var throwInternalError = (message) => throwError(message, InternalArktypeError);
var throwError = (message, ctor = Error) => {
	throw new ctor(message);
};
var ParseError = class extends Error {
	name = "ParseError";
};
var throwParseError = (message) => throwError(message, ParseError);
var noSuggest = ((s) => ` ${s}`);
var arkKind = " arkKind";
var arkKindOf = (value) => value?.[arkKind];
var isStandardSchema = (o) => "~standard" in o;
var isDate = (value) => value instanceof Date;
var isInstanceOf = (o, ctor) => o instanceof ctor;
var prototypeOf = (o) => Object.getPrototypeOf(o);
var arityOf = (fn) => {
	const proto = Object.getPrototypeOf(fn);
	return proto && Object.prototype.hasOwnProperty.call(proto, "traverse") ? 2 : fn.length;
};
var returnsReports = /* @__PURE__ */ new WeakSet();
var functionNameOf = (fn) => fn.name;
var constructorNameOf = (o, opts) => {
	if (opts?.onAccessor) {
		if (typeof o === "function") return o.constructor?.name;
		const proto = Object.getPrototypeOf(o);
		if (proto === Object.prototype) return "Object";
		if (proto === Array.prototype) return "Array";
		if (proto === null) return void 0;
		const ownDesc = Object.getOwnPropertyDescriptor(o, "constructor");
		if (ownDesc && !("value" in ownDesc)) return proto.constructor?.name;
	}
	return o.constructor?.name;
};
var expressionOf$1 = (o) => "expression" in o && typeof o.expression === "string" ? o.expression : void 0;
var toJsonMethodOf = (o) => {
	const toJson = o.toJSON;
	return typeof toJson === "function" ? toJson : void 0;
};
var constructorExtends = (ctor, base) => {
	let current = ctor.prototype;
	while (current !== null) {
		if (current === base.prototype) return true;
		current = Object.getPrototypeOf(current);
	}
	return false;
};
var ownEntriesOf = (o, opts) => {
	const result = [];
	for (const k of Reflect.ownKeys(o)) {
		const descriptor = Object.getOwnPropertyDescriptor(o, k);
		if (!descriptor.enumerable) continue;
		result.push([k, "value" in descriptor ? descriptor.value : opts.onAccessor ? opts.onAccessor(descriptor) : o[k]]);
	}
	return result;
};
var nonFiniteNumbers = {
	NaN: NaN,
	Infinity: 1e400,
	"-Infinity": -1e400
};
var numericStringMatcher = /^(?:(?:0|[1-9]\d*)(?:\.\d+)?|\.\d+|-(?:[1-9]\d*(?:\.\d+)?|0?\.\d*[1-9]\d*))(?:[Ee][+-]?\d+)?$/;
var isDigitCode = (code) => code >= 48 && code <= 57;
var isNumericTail = (s, i, code) => {
	const isNegative = i === 0 && code === 45;
	let isZero = true;
	if (isNegative) {
		code = s.charCodeAt(++i);
		if (code === 48) code = s.charCodeAt(++i);
		else if (code > 48 && code <= 57) {
			isZero = false;
			do
				code = s.charCodeAt(++i);
			while (isDigitCode(code));
		} else if (code !== 46) return false;
	}
	if (code === 46) {
		code = s.charCodeAt(++i);
		if (!isDigitCode(code)) return false;
		do {
			if (code !== 48) isZero = false;
			code = s.charCodeAt(++i);
		} while (isDigitCode(code));
	}
	if (code === 69 || code === 101) {
		code = s.charCodeAt(++i);
		if (code === 43 || code === 45) code = s.charCodeAt(++i);
		if (!isDigitCode(code)) return false;
		do
			code = s.charCodeAt(++i);
		while (isDigitCode(code));
	}
	return i === s.length && !(isNegative && isZero);
};
var isNumericString = (s) => {
	const len = s.length;
	const code = s.charCodeAt(0);
	if (len === 1) return code - 48 >>> 0 < 10;
	if (code > 48 && code <= 57) {
		for (let i = 1; i < len; i++) {
			const c = s.charCodeAt(i);
			if (c - 48 >>> 0 > 9) return isNumericTail(s, i, c);
		}
		return true;
	}
	if (code === 48) return isNumericTail(s, 1, s.charCodeAt(1));
	return (code === 45 || code === 46) && isNumericTail(s, 0, code);
};
var numberLikeMatcher = /^-?\d*\.?\d*$/;
var isNumberLike = (s) => s.length !== 0 && numberLikeMatcher.test(s);
var wellFormedIntegerMatcher = /^(?:0|-?[1-9]\d*)$/;
var isWellFormedInteger = (s) => {
	const length = s.length;
	let i = s.charCodeAt(0) === 45 ? 1 : 0;
	const code = s.charCodeAt(i);
	if (code === 48) return length === 1;
	if (!(code > 48 && code <= 57)) return false;
	while (++i < length) if (!isDigitCode(s.charCodeAt(i))) return false;
	return true;
};
var integerLikeMatcher = /^-?\d+$/;
var isIntegerLike = (s) => integerLikeMatcher.test(s);
var numericLiteralDescriptions = {
	number: "a number",
	bigint: "a bigint",
	integer: "an integer"
};
var writeMalformedNumericLiteralMessage = (def, kind) => `'${def}' was parsed as ${numericLiteralDescriptions[kind]} but could not be narrowed to a literal value. Avoid unnecessary leading or trailing zeros and other abnormal notation`;
var parseKind = (def, kind) => kind === "number" ? Number(def) : Number.parseInt(def);
var isKindLike = (def, kind) => kind === "number" ? isNumberLike(def) : isIntegerLike(def);
var tryParseNumber = (token, options) => parseNumeric$1(token, "number", options);
var tryParseWellFormedNumber = (token, options) => {
	const value = Number(token);
	if (token === "" || !Number.isFinite(value)) return parseNumeric$1(token, "number", options);
	return printDecimal(value) === token ? value : throwParseError(writeMalformedNumericLiteralMessage(token, "number"));
};
var tryParseInteger = (token, options) => parseNumeric$1(token, "integer", options);
var parseNumeric$1 = (token, kind, options) => {
	const value = parseKind(token, kind);
	if (!Number.isNaN(value) && isKindLike(token, kind)) return value;
	return options?.errorOnFail ? throwParseError(options?.errorOnFail === true ? `Failed to parse ${numericLiteralDescriptions[kind]} from '${token}'` : options?.errorOnFail) : void 0;
};
var tryParseWellFormedBigint = (def) => {
	if (def[def.length - 1] !== "n") return;
	const maybeIntegerLiteral = def.slice(0, -1);
	let value;
	try {
		value = BigInt(maybeIntegerLiteral);
	} catch {
		return;
	}
	if (wellFormedIntegerMatcher.test(maybeIntegerLiteral)) return value;
	if (integerLikeMatcher.test(maybeIntegerLiteral) || /^0[box]/i.test(maybeIntegerLiteral)) return throwParseError(writeMalformedNumericLiteralMessage(def, "bigint"));
};
var printDecimal = (n) => {
	const [mantissa, exponent] = `${n}`.split("e");
	if (exponent === void 0) return mantissa;
	const sign = mantissa[0] === "-" ? "-" : "";
	const [whole, fraction = ""] = mantissa.slice(sign.length).split(".");
	const digits = whole + fraction;
	const point = whole.length + Number(exponent);
	return sign + (point <= 0 ? `0.${"0".repeat(-point)}${digits}` : point >= digits.length ? digits + "0".repeat(point - digits.length) : `${digits.slice(0, point)}.${digits.slice(point)}`);
};
var entriesOf = /* @__PURE__ */ (() => Object.entries)();
var isKeyOf = (k, o) => k in o;
var hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
var hasKey = (o, k) => k in o;
var DynamicBase = class {
	constructor(properties) {
		Object.assign(this, properties);
	}
};
var NoopBase = class {};
var CastableBase = class extends NoopBase {};
var splitByKeys = (o, leftKeys) => {
	const l = {};
	const r = {};
	let k;
	for (k in o) if (hasOwn(o, k)) defineValue(hasOwn(leftKeys, k) ? l : r, k, o[k]);
	return [l, r];
};
var omit = (o, keys) => splitByKeys(o, keys)[1];
var isEmptyObject = (o) => {
	for (const k in o) if (hasOwn(o, k)) return false;
	return true;
};
var stringAndSymbolicEntriesOf = (o) => [...Object.entries(o), ...Object.getOwnPropertySymbols(o).map((k) => [k, o[k]])];
var defineProperties = ((base, merged) => Object.defineProperties(base, Object.getOwnPropertyDescriptors(merged)));
var defineProperty = /* @__PURE__ */ (() => Object.defineProperty)();
var setPrototypeOf = /* @__PURE__ */ (() => Object.setPrototypeOf)();
var defineValue = (o, k, value) => (defineProperty(o, k, {
	value,
	writable: true,
	enumerable: true,
	configurable: true
}), value);
var withAlphabetizedKeys = (o) => {
	const keys = Object.keys(o).sort();
	const result = {};
	for (let i = 0; i < keys.length; i++) defineValue(result, keys[i], o[keys[i]]);
	return result;
};
var unset = /* @__PURE__ */ noSuggest("unset​");
var enumValues = (tsEnum) => Object.values(tsEnum).filter((v) => {
	if (typeof v === "number") return true;
	return typeof tsEnum[v] !== "number";
});
var flatMorph = (o, flatMapEntry) => {
	const result = {};
	const inputIsArray = Array.isArray(o);
	let outputShouldBeArray;
	const entries = Object.entries(o);
	for (let i = 0; i < entries.length; i++) {
		const entry = entries[i];
		const mapped = inputIsArray ? flatMapEntry(i, entry[1]) : flatMapEntry(entry[0], entry[1], i);
		const flattenedEntries = Array.isArray(mapped[0]) || mapped.length === 0 ? mapped : [mapped];
		for (let j = 0; j < flattenedEntries.length; j++) {
			const k = flattenedEntries[j][0];
			const v = flattenedEntries[j][1];
			outputShouldBeArray = outputShouldBeArray !== false && typeof k === "number";
			if (typeof k === "object") {
				const existing = hasOwn(result, k.group) ? result[k.group] : void 0;
				defineValue(result, k.group, append(existing, v));
			} else if (k === "__proto__") defineValue(result, k, v);
			else result[k] = v;
		}
	}
	return outputShouldBeArray ? Object.values(result) : result;
};
var ecmascriptConstructorsOf = () => ({
	Array,
	Boolean,
	Date,
	Error,
	Function,
	Map,
	Number,
	Promise,
	RegExp,
	Set,
	String,
	WeakMap,
	WeakSet
});
var ecmascriptConstructors = /* @__PURE__ */ ecmascriptConstructorsOf();
var FileConstructor = /* @__PURE__ */ (() => globalThis.File ?? globalThis.Blob)();
var platformConstructorsOf = () => ({
	ArrayBuffer,
	Blob: globalThis.Blob,
	get File() {
		return globalThis.File ?? globalThis.Blob;
	},
	get FormData() {
		return globalThis.FormData;
	},
	get Headers() {
		return globalThis.Headers;
	},
	get Request() {
		return globalThis.Request;
	},
	get Response() {
		return globalThis.Response;
	},
	URL: globalThis.URL
});
var platformConstructors = /* @__PURE__ */ platformConstructorsOf();
var typedArrayConstructorsOf = () => ({
	Int8Array,
	Uint8Array,
	Uint8ClampedArray,
	Int16Array,
	Uint16Array,
	Int32Array,
	Uint32Array,
	Float32Array,
	Float64Array,
	BigInt64Array,
	BigUint64Array
});
var typedArrayConstructors = /* @__PURE__ */ typedArrayConstructorsOf();
var builtins;
var builtinsOf = () => builtins ??= defineProperties(defineProperties(Object.assign({}, ecmascriptConstructorsOf()), platformConstructorsOf()), typedArrayConstructorsOf());
var builtinConstructors = /* @__PURE__ */ builtinsOf();
var objectKindOf = (data) => {
	if (Array.isArray(data)) return "Array";
	let prototype = prototypeOf(data);
	if (prototype === Object.prototype) return void 0;
	const constructors = builtinsOf();
	while (prototype?.constructor && (!hasOwn(constructors, prototype.constructor.name) || constructors[prototype.constructor.name]?.prototype !== prototype)) prototype = Object.getPrototypeOf(prototype);
	const name = prototype?.constructor?.name;
	if (name === void 0 || name === "Object") return void 0;
	return name;
};
var objectKindOrDomainOf = (data) => typeof data === "object" && data !== null ? objectKindOf(data) ?? "object" : domainOf(data);
var isArray = /* @__PURE__ */ (() => Array.isArray)();
var dateGetTime = /* @__PURE__ */ (() => Date.prototype.getTime)();
var timeOf = (date) => {
	try {
		return date.getTime === dateGetTime ? date.getTime() : dateGetTime.call(date);
	} catch {
		return;
	}
};
var getTimeOk = (date) => {
	try {
		const t = date.getTime();
		return t === t;
	} catch {
		return false;
	}
};
var isValidDateFallback = (date) => {
	try {
		const t = dateGetTime.call(date);
		return t === t;
	} catch {
		return false;
	}
};
var isValidDate = (date) => date.getTime === dateGetTime ? getTimeOk(date) : isValidDateFallback(date);
var writeInvalidDateMessage = (source) => `Date literal '${source}' must be an ISO date like 2025-01-01, an ISO date-time with Z or an offset like 2025-01-01T12:00Z, or epoch milliseconds`;
var tryParseDate = (source, errorOnFail) => {
	const isoParts = isoInstantMatcher.exec(source);
	if (isoParts) {
		const [, year, month = "01", day = "01"] = isoParts;
		const stringParsedDate = new Date(source);
		if (isValidDate(stringParsedDate) && isDayOfMonth(+year, +month, +day)) return stringParsedDate;
	} else {
		const epochMillis = tryParseNumber(source);
		if (epochMillis !== void 0) {
			const numberParsedDate = new Date(epochMillis);
			if (isValidDate(numberParsedDate)) return numberParsedDate;
		}
	}
	return errorOnFail ? throwParseError(errorOnFail === true ? writeInvalidDateMessage(source) : errorOnFail) : void 0;
};
var isoInstantMatcher = /^((?!-0{6})[+-]\d{6}|\d{4})(?:-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?)?(?:T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{3})?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d))?$/;
var isDayOfMonth = (year, month, day) => {
	const date = /* @__PURE__ */ new Date(0);
	date.setUTCFullYear(year, month - 1, day);
	return date.getUTCDate() === day;
};
var objectKindDescriptions = /* @__PURE__ */ Object.assign({}, {
	Array: "an array",
	Function: "a function",
	Date: "a Date",
	RegExp: "a RegExp",
	Error: "an Error",
	Map: "a Map",
	Set: "a Set",
	String: "a String object",
	Number: "a Number object",
	Boolean: "a Boolean object",
	Promise: "a Promise",
	WeakMap: "a WeakMap",
	WeakSet: "a WeakSet"
}, {
	ArrayBuffer: "an ArrayBuffer instance",
	Blob: "a Blob instance",
	File: "a File instance",
	FormData: "a FormData instance",
	Headers: "a Headers instance",
	Request: "a Request instance",
	Response: "a Response instance",
	URL: "a URL instance"
}, {
	Int8Array: "an Int8Array",
	Uint8Array: "a Uint8Array",
	Uint8ClampedArray: "a Uint8ClampedArray",
	Int16Array: "an Int16Array",
	Uint16Array: "a Uint16Array",
	Int32Array: "an Int32Array",
	Uint32Array: "a Uint32Array",
	Float32Array: "a Float32Array",
	Float64Array: "a Float64Array",
	BigInt64Array: "a BigInt64Array",
	BigUint64Array: "a BigUint64Array"
});
var getBuiltinNameOfConstructor = (ctor) => {
	const constructorName = functionNameOf(Object(ctor)) ?? null;
	return constructorName && hasOwn(builtinConstructors, constructorName) && builtinConstructors[constructorName] === ctor ? constructorName : null;
};
var isPlainObjectOrArray = (o) => {
	const proto = Object.getPrototypeOf(o);
	return proto === Object.prototype || proto === null || Array.isArray(o);
};
var isNonArray = (data) => typeof data !== "function" && !Array.isArray(data);
var cached = (thunk) => {
	let result = unset;
	return () => result === unset ? result = thunk() : result;
};
var isThunk = (value) => typeof value === "function" && arityOf(value) === 0;
var DynamicFunction = class extends Function {
	constructor(...args) {
		const params = args.slice(0, -1);
		const body = args[args.length - 1];
		try {
			super(...params, body);
		} catch (e) {
			if (e instanceof EvalError) throw e;
			return throwInternalError(`Encountered an unexpected error while compiling your definition:
                Message: ${e} 
                Source: (${args.slice(0, -1)}) => {
                    ${args[args.length - 1]}
                }`);
		}
	}
};
var Callable = class {
	constructor(fn, ...args) {
		const opts = args[0];
		const callable = Object.setPrototypeOf(opts?.bind === null ? fn : fn.bind(opts?.bind ?? this), new.target.prototype);
		return opts?.attach ? Object.assign(callable, opts.attach) : callable;
	}
};
var envHasCsp = /* @__PURE__ */ cached(() => {
	try {
		return new Function("return false")();
	} catch {
		return true;
	}
});
var lastString;
var lastSerialized;
var serializePrimitive = (value) => typeof value === "string" ? value === lastString ? lastSerialized : lastSerialized = JSON.stringify(lastString = value) : typeof value === "bigint" ? `${value}n` : `${value}`;
var snapshot = (data, opts = {}) => _serialize(data, {
	onUndefined: `$ark.undefined`,
	onBigInt: (n) => `$ark.bigint-${n}`,
	...opts
}, []);
var printable = (data, opts) => {
	switch (domainOf(data)) {
		case "object":
			const o = data;
			const serializationOpts = opts?.ownDataOnly ? ownDataPrintableOpts : printableOpts;
			const ctorName = constructorNameOf(o, serializationOpts) ?? "Object";
			return ctorName === "Object" || ctorName === "Array" ? opts?.quoteKeys === false ? stringifyUnquoted(o, opts?.indent ?? 0, "", serializationOpts, []) : JSON.stringify(_serialize(o, serializationOpts, []), null, opts?.indent).replace(quotedMarkedValue, "$1") : stringifyUnquoted(o, opts?.indent ?? 0, "", serializationOpts, []);
		case "symbol": return printableOpts.onSymbol(data);
		default: return serializePrimitive(data);
	}
};
var printKind = (data) => typeof data === "function" ? "a function" : typeof data === "symbol" ? printSymbol(data) : typeof data !== "object" || data === null ? serializePrimitive(data) : isArray(data) ? "an array" : "an object";
var stringifyUnquoted = (value, indent, currentIndent, opts, seen) => {
	if (typeof value === "function") return printableOpts.onFunction(value);
	if (typeof value === "symbol") return printableOpts.onSymbol(value);
	if (typeof value !== "object" || value === null) return serializePrimitive(value);
	if (seen.includes(value)) return (opts.onCycle ?? printableOpts.onCycle)(value);
	const nextIndent = currentIndent + " ".repeat(indent);
	const nextSeen = [...seen, value];
	if (isArray(value)) {
		if (value.length === 0) return "[]";
		const items = value.map((item) => stringifyUnquoted(item, indent, nextIndent, opts, nextSeen)).join(indent ? ",\n" + nextIndent : ", ");
		return indent ? `[
${nextIndent}${items}
${currentIndent}]` : `[${items}]`;
	}
	const ctorName = constructorNameOf(value, opts) ?? "Object";
	if (ctorName === "Object") {
		const keyValues = ownEntriesOf(value, opts).map(([key, val]) => {
			const stringifiedKey = typeof key === "symbol" ? printableOpts.onSymbol(key) : isDotAccessible(key) ? key : JSON.stringify(key);
			const stringifiedValue = stringifyUnquoted(val, indent, nextIndent, opts, nextSeen);
			return `${nextIndent}${stringifiedKey}: ${stringifiedValue}`;
		});
		if (keyValues.length === 0) return "{}";
		return indent ? `{
${keyValues.join(",\n")}
${currentIndent}}` : `{${keyValues.join(", ")}}`;
	}
	if (isDate(value)) return describeCollapsibleDate(value);
	return expressionOf$1(value) ?? ctorName;
};
var printSymbol = (symbol) => `Symbol(${baseNameOfSymbol(symbol)})`;
var printableOpts = {
	onCycle: () => "(cycle)",
	onSymbol: printSymbol,
	onFunction: (v) => `Function(${baseNameOf(v)})`,
	onBigInt: (n) => `${n}n`,
	onUndefined: "undefined"
};
var ownDataPrintableOpts = /* @__PURE__ */ Object.assign({}, printableOpts, { onAccessor: (descriptor) => descriptor.get ? "(getter)" : "(setter)" });
var quotedMarkedValue = /"\uE000(-?\d+n|undefined)"/g;
var _serialize = (data, opts, seen) => {
	switch (domainOf(data)) {
		case "object": {
			const o = data;
			const toJson = !opts.onAccessor || isDate(o) ? toJsonMethodOf(o) : void 0;
			if (toJson) return Reflect.apply(toJson, o, []);
			if (typeof o === "function") return opts.onFunction?.(o) ?? printableOpts.onFunction(o);
			if (seen.includes(o)) return opts.onCycle?.(o) ?? "(cycle)";
			const nextSeen = [...seen, o];
			if (isArray(o)) return o.map((item) => _serialize(item, opts, nextSeen));
			if (isDate(o)) return o.toDateString();
			const result = {};
			for (const [k, v] of ownEntriesOf(o, opts)) defineValue(result, typeof k === "symbol" ? opts.onSymbol?.(k) ?? k.toString() : k, _serialize(v, opts, nextSeen));
			return result;
		}
		case "symbol": return opts.onSymbol?.(data) ?? printableOpts.onSymbol(data);
		case "bigint": return opts.onBigInt?.(data) ?? `${data}n`;
		case "undefined": return opts.onUndefined ?? "undefined";
		case "string": return data.replace(/\\/g, "\\\\");
		default: return data;
	}
};
var describeCollapsibleDate = (date) => {
	if (!isValidDate(date)) return "Invalid Date";
	const year = date.getUTCFullYear();
	const month = date.getUTCMonth();
	const dayOfMonth = date.getUTCDate();
	const hours = date.getUTCHours();
	const minutes = date.getUTCMinutes();
	const seconds = date.getUTCSeconds();
	const milliseconds = date.getUTCMilliseconds();
	if (hours === 0 && minutes === 0 && seconds === 0 && milliseconds === 0) return `${months[month]} ${dayOfMonth}, ${year}`;
	const h = hours % 12 || 12;
	const suffix = hours < 12 ? " AM" : " PM";
	let timePortion = seconds || milliseconds ? `${h}:${pad(minutes, 2)}:${pad(seconds, 2)}` : `${h}:${pad(minutes, 2)}`;
	if (milliseconds) timePortion += `.${pad(milliseconds, 3)}`;
	return `${months[month]} ${dayOfMonth}, ${year}, ${timePortion + suffix} UTC`;
};
var months = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
var pad = (value, length) => String(value).padStart(length, "0");
var dotAccessibleKeys = /* @__PURE__ */ new Map();
var isDotAccessible = (keyName) => {
	let accessible = dotAccessibleKeys.get(keyName);
	if (accessible === void 0) {
		accessible = /^[$A-Z_a-z][\w$]*$/.test(keyName);
		if (keyName.length <= 64) {
			if (dotAccessibleKeys.size === 1024) dotAccessibleKeys.clear();
			dotAccessibleKeys.set(keyName, accessible);
		}
	}
	return accessible;
};
var baseNameOf = (value) => {
	switch (typeof value) {
		case "object": {
			if (value === null) break;
			const prefix = objectKindOf(value) ?? "object";
			return prefix[0].toLowerCase() + prefix.slice(1);
		}
		case "function":
			const name = functionNameOf(value);
			return isDotAccessible(name) ? name : "fn";
		case "symbol": return baseNameOfSymbol(value);
	}
	return throwInternalError(`Unexpected attempt to register serializable value of type ${domainOf(value)}`);
};
var baseNameOfSymbol = (symbol) => symbol.description && isDotAccessible(symbol.description) ? symbol.description : "symbol";
var keySuffixes = /* @__PURE__ */ new Map();
var keySuffixOf = (key) => {
	let suffix = keySuffixes.get(key);
	if (suffix === void 0) {
		suffix = isDotAccessible(key) ? `.${key}` : `[${JSON.stringify(key)}]`;
		if (key.length <= 64) {
			if (keySuffixes.size === 1024) keySuffixes.clear();
			keySuffixes.set(key, suffix);
		}
	}
	return suffix;
};
var indexSuffixes = [];
var appendStringifiedKey = ((path, prop, opts) => {
	switch (typeof prop) {
		case "string": {
			const suffix = keySuffixOf(prop);
			return path === "" && suffix.charCodeAt(0) === 46 ? prop : path + suffix;
		}
		case "number": return path + (prop >>> 0 === prop && prop < 256 ? indexSuffixes[prop] ??= `[${prop}]` : `[${prop}]`);
		case "symbol": return `${path}[${(opts?.stringifySymbol ?? String)(prop)}]`;
	}
	return opts?.stringifyNonKey ? `${path}[${opts.stringifyNonKey(prop)}]` : throwParseError(`${typeof prop} must be a PropertyKey or stringifyNonKey must be passed to options`);
});
var stringifyPath = ((path, opts) => {
	const len = path.length;
	if (len === 0) return "";
	if (len === 1 && typeof path[0] === "string") {
		const suffix = keySuffixOf(path[0]);
		return suffix.charCodeAt(0) === 46 ? path[0] : suffix;
	}
	let s = "";
	for (let i = 0; i < len; i++) s = appendStringifiedKey(s, path[i], opts);
	return s;
});
var pathAt = (path, key) => {
	if (key !== void 0) path.push(key);
	const copy = path.length === 1 ? [path[0]] : path.length === 2 ? [path[0], path[1]] : path.slice();
	if (key !== void 0) path.pop();
	return copy;
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-5ELWZIU6.js
var InternalFnParser = class extends Callable {
	constructor($) {
		const parse = (...signature) => {
			const returnOperatorIndex = signature.indexOf(":");
			const lastParamIndex = returnOperatorIndex === -1 ? signature.length - 1 : returnOperatorIndex - 1;
			const paramDefs = signature.slice(0, lastParamIndex + 1);
			const paramTuple = $.parse(paramDefs);
			let returnType = $.intrinsic.unknown;
			if (returnOperatorIndex !== -1) {
				if (returnOperatorIndex !== signature.length - 2) return throwParseError(badFnReturnTypeMessage);
				returnType = $.parse(signature[returnOperatorIndex + 1]);
			}
			return (impl) => new InternalTypedFn(impl, paramTuple, returnType);
		};
		super(parse, { attach: {
			$,
			raw: parse
		} });
	}
};
var InternalTypedFn = class extends Callable {
	raw;
	params;
	returns;
	constructor(raw, params, returns) {
		const typedName = `typed ${functionNameOf(raw)}`;
		const typed = { [typedName](...args) {
			const validatedArgs = params.assert(args);
			const returned = raw.apply(this, validatedArgs);
			return returns.assert(returned);
		} }[typedName];
		super(typed, { bind: null });
		this.raw = raw;
		this.params = params;
		this.returns = returns;
	}
	get expression() {
		let argsExpression = this.params.expression;
		if (argsExpression === void 0) return argsExpression;
		const returnExpression = this.returns?.expression;
		if (returnExpression === void 0) return returnExpression;
		if (typeof this.params.is === "function" ? this.params.is("union") : hasTopLevelUnion(argsExpression)) argsExpression = `...(${argsExpression})`;
		else if (argsExpression[0] === "[" && argsExpression[argsExpression.length - 1] === "]") argsExpression = argsExpression.slice(1, -1);
		else if (argsExpression.endsWith("[]")) argsExpression = `...${argsExpression}`;
		return `(${argsExpression}) => ${returnExpression ?? "unknown"}`;
	}
};
var hasTopLevelUnion = (expression) => {
	let depth = 0;
	let quote = "";
	let inRegex = false;
	let inRegexClass = false;
	for (let i = 0; i < expression.length; i++) {
		const ch = expression[i];
		if (quote) {
			if (ch === "\\") i++;
			else if (ch === quote) quote = "";
		} else if (inRegex) {
			if (ch === "\\") i++;
			else if (inRegexClass) {
				if (ch === "]") inRegexClass = false;
			} else if (ch === "[") inRegexClass = true;
			else if (ch === "/") inRegex = false;
		} else if (ch === "\"" || ch === "'") quote = ch;
		else if (ch === "/") inRegex = true;
		else if (ch === "(" || ch === "[" || ch === "{") depth++;
		else if (ch === ")" || ch === "]" || ch === "}") depth--;
		else if (ch === "|" && depth === 0) return true;
	}
	return false;
};
var badFnReturnTypeMessage = `":" must be followed by exactly one return type e.g:
fn("string", ":", "number")(s => s.length)`;
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-TACLEIDM.js
var capitalize$1 = (s) => s.length === 0 ? s : s[0].toUpperCase() + s.slice(1);
var whitespaceChars = {
	" ": 1,
	"\n": 1,
	"	": 1
};
var hashOf = (input) => {
	let h1 = 0xdeadbeef;
	let h2 = 0x41c6ce57;
	for (let i = 0; i < input.length; i++) {
		const code = input.charCodeAt(i);
		h1 = Math.imul(h1 ^ code, 0x9e3779b1);
		h2 = Math.imul(h2 ^ code, 0x5f356495);
	}
	h1 = Math.imul(h1 ^ h1 >>> 16, 0x85ebca6b);
	h1 ^= Math.imul(h2 ^ h2 >>> 13, 0xc2b2ae35);
	h2 = Math.imul(h2 ^ h2 >>> 16, 0x85ebca6b);
	h2 ^= Math.imul(h1 ^ h1 >>> 13, 0xc2b2ae35);
	return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36).padStart(7, "0");
};
var editsBetween = (a, b) => {
	if (Math.abs(a.length - b.length) > 2) return 3;
	let twoBack = [];
	let last = Array.from({ length: b.length + 1 }, (_, j) => j);
	for (let i = 1; i <= a.length; i++) {
		const row = [i];
		for (let j = 1; j <= b.length; j++) row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? twoBack[j - 2] + 1 : 3);
		twoBack = last;
		last = row;
	}
	return Math.min(last[b.length], 3);
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-MPRKTPZ3.js
var Hkt = class {
	constructor() {}
};
var namedControlEscapes = {
	b: "\b",
	f: "\f",
	n: "\n",
	r: "\r",
	t: "	"
};
var controlEscapes = {
	"0000": "\0",
	"0001": "",
	"0002": "",
	"0003": "",
	"0004": "",
	"0005": "",
	"0006": "",
	"0007": "\x07",
	"0008": "\b",
	"0009": "	",
	"000a": "\n",
	"000b": "\v",
	"000c": "\f",
	"000d": "\r",
	"000e": "",
	"000f": "",
	"0010": "",
	"0011": "",
	"0012": "",
	"0013": "",
	"0014": "",
	"0015": "",
	"0016": "",
	"0017": "",
	"0018": "",
	"0019": "",
	"001a": "",
	"001b": "\x1B",
	"001c": "",
	"001d": "",
	"001e": "",
	"001f": ""
};
var Scanner = class {
	chars;
	i;
	def;
	constructor(def) {
		this.def = def;
		this.chars = [...def];
		this.i = 0;
	}
	/** the next character, advancing past it */
	shift() {
		return this.chars[this.i++] ?? "";
	}
	/** the next character, or "" at the end */
	get peek() {
		return this.chars[this.i] ?? "";
	}
	/** the character after the next, or "" past the end */
	get peekNext() {
		return this.chars[this.i + 1] ?? "";
	}
	get length() {
		return this.chars.length;
	}
	shiftUntil(condition) {
		let shifted = "";
		while (this.peek) if (condition(this, shifted)) break;
		else shifted += this.shift();
		return shifted;
	}
	/**
	* shifts until condition holds, reading `\` before the terminator as the
	* terminator and `\\` as escapeEscape followed by a backslash. Where
	* escapeEscape is "", as in a literal, the escapes JSON writes for a
	* control character are read as that character, so a literal's expression
	* parses back to it
	*/
	shiftUntilEscapable(condition, escapeEscape = "") {
		let shifted = "";
		while (this.peek) if (this.peek === "\\") {
			this.shift();
			if (!this.peek) {
				shifted += "\\";
				break;
			}
			if (condition(this, shifted)) shifted += this.shift();
			else if (this.peek === "\\") shifted += `${escapeEscape}${this.shift()}`;
			else if (escapeEscape === "") shifted += this.shiftControlEscape();
			else shifted += `\\${this.shift()}`;
		} else if (condition(this, shifted)) break;
		else shifted += this.shift();
		return shifted;
	}
	/** the control character escaped after a backslash, or the backslash as written */
	shiftControlEscape() {
		const peek = this.peek;
		if (peek in namedControlEscapes) {
			this.shift();
			return namedControlEscapes[peek];
		}
		if (peek === "u") {
			const code = this.chars.slice(this.i + 1, this.i + 5).join("");
			if (code.toLowerCase() in controlEscapes) {
				this.jumpForward(5);
				return controlEscapes[code.toLowerCase()];
			}
		}
		return `\\${this.shift()}`;
	}
	shiftUntilNext(charOrSet) {
		return typeof charOrSet === "string" ? this.shiftUntil((s) => s.peek === charOrSet) : this.shiftUntil((s) => s.peek in charOrSet);
	}
	/** shifts past whitespace, returning what it shifted */
	skipSpace() {
		return this.shiftUntil(() => !(this.peek in whitespaceChars));
	}
	jumpForward(count) {
		this.i += count;
	}
	get location() {
		return this.i;
	}
	get unscanned() {
		return this.chars.slice(this.i, this.length).join("");
	}
	get scanned() {
		return this.chars.slice(0, this.i).join("");
	}
	sliceChars(start, end) {
		return this.chars.slice(start, end).join("");
	}
	peekIs(char) {
		return this.peek === char;
	}
	peekIsIn(tokens) {
		return this.peek in tokens;
	}
};
var writeUnmatchedGroupCloseMessage = (char, unscanned) => `Unmatched ${char}${unscanned === "" ? "" : ` before ${unscanned}`}`;
var writeUnclosedGroupMessage = (missingChar) => `Missing ${missingChar}`;
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-TTFBRO6H.js
var isHexCode = (code) => code - 48 >>> 0 < 10 || (code | 32) - 97 >>> 0 < 6;
var uuidMatcher = /^(?:[\dA-Fa-f]{8}-[\dA-Fa-f]{4}-[1-8][\dA-Fa-f]{3}-[89ABab][\dA-Fa-f]{3}-[\dA-Fa-f]{12}|0{8}-(?:0{4}-){3}0{12}|[Ff]{8}-(?:[Ff]{4}-){3}[Ff]{12})$/;
var uuidWrittenOut = /^(?:[\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f]-[\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f]-[1-8][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f]-[89ABab][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f]-[\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f][\dA-Fa-f]|0{8}-(?:0{4}-){3}0{12}|[Ff]{8}-(?:[Ff]{4}-){3}[Ff]{12})$/;
var uuidMainCompact = /^[\da-f]{3}[\da-f]{3}[\da-f]{2}-[\da-f]{3}[\da-f]-[1-8][\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{3}[\da-f]{3}[\da-f]{3}[\da-f]{3}$/i;
var uuidSentinelCompact = /^([0f])\1{7}-(?:\1{4}-){3}\1{12}$/i;
var isUuid = (s) => s.length === 36 && uuidWrittenOut.test(s);
var isUuidCompact = (s) => s.length === 36 && (uuidMainCompact.test(s) || uuidSentinelCompact.test(s));
var ipv4Matcher = /^((?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])\.){3}(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])$/;
var ipv4SegmentEnd = (s, i, length) => {
	const first = s.charCodeAt(i++) - 48;
	if (!(first >= 0 && first <= 9)) return -1;
	if (first === 0 || i === length) return i;
	const second = s.charCodeAt(i) - 48;
	if (!(second >= 0 && second <= 9) || ++i === length) return i;
	const third = s.charCodeAt(i) - 48;
	if (!(third >= 0 && third <= 9)) return i;
	return first * 100 + second * 10 + third <= 255 ? i + 1 : -1;
};
var ipv4AddressEnd = (s, i, length) => {
	i = ipv4SegmentEnd(s, i, length);
	for (let dots = 0; dots < 3; dots++) {
		if (s.charCodeAt(i) !== 46) return -1;
		i = ipv4SegmentEnd(s, i + 1, length);
	}
	return i;
};
var isIpv4 = (s) => ipv4AddressEnd(s, 0, s.length) === s.length;
var isIpv4Compact = (s) => {
	const len = s.length;
	if (len < 7 || len > 15) return false;
	let i = 0;
	let c;
	for (let seg = 4; seg--;) {
		if (i && s.charCodeAt(i++) !== 46) return false;
		let v = s.charCodeAt(i++) - 48;
		if (!(v >= 0 && v <= 9)) return false;
		if (v) {
			while ((c = s.charCodeAt(i) - 48) >= 0 && c <= 9) {
				v = v * 10 + c;
				i++;
			}
			if (v > 255) return false;
		}
	}
	return i === len;
};
var ipv6Matcher = /^(?:(?:(?:[\dA-Fa-f]{1,4}:){6}|::(?:[\dA-Fa-f]{1,4}:){0,5}|[\dA-Fa-f]{1,4}::(?:[\dA-Fa-f]{1,4}:){0,4}|([\dA-Fa-f]{1,4}:){2}:([\dA-Fa-f]{1,4}:){0,3}|([\dA-Fa-f]{1,4}:){3}:([\dA-Fa-f]{1,4}:){0,2}|(?:[\dA-Fa-f]{1,4}:){4}:([\dA-Fa-f]{1,4}:)?|(?:[\dA-Fa-f]{1,4}:){5}:)(?:[\dA-Fa-f]{1,4}:[\dA-Fa-f]{1,4}|((?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])\.){3}(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5]))|(?:([\dA-Fa-f]{1,4}:){1,6}|:):[\dA-Fa-f]{0,4}|(?:[\dA-Fa-f]{1,4}:){7}:)(%[\d.A-Za-z]+)?$/;
var v6CompactPattern = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?!(?:[\da-f]+:+){7}[\da-f])(?:(?:[\da-f]{1,4}:){1,7}|:):(?:(?:[\da-f]{1,4}:){0,6}[\da-f]{1,4})?)(?:%[\d.a-z]+)?$/i;
var isIpv6Compact = (s) => {
	const h = s.charCodeAt(0) | 32;
	if (h < 48 || h > 58 && h < 97 || h > 102) return false;
	if (v6CompactPattern.test(s)) return true;
	if (!s.includes(".")) return false;
	const p = s.indexOf("%");
	const addr = ~p ? s.slice(0, p) : s;
	const colon = addr.lastIndexOf(":") + 1;
	return !!colon && isIpv4Compact(addr.slice(colon)) && v6CompactPattern.test(addr.slice(0, colon) + "0:0" + (~p ? s.slice(p) : ""));
};
var isZoneFrom = (s, i, length) => {
	if (i === length) return false;
	while (i < length) {
		const code = s.charCodeAt(i++);
		if (!(isDigitCode(code) || code === 46 || (code | 32) - 97 >>> 0 < 26)) return false;
	}
	return true;
};
var isIpv6 = (s) => {
	const length = s.length;
	let segments = 0;
	let isCompressed = false;
	let start = 0;
	let end = 0;
	for (; end < length; end++) {
		const code = s.charCodeAt(end);
		if (code === 58) {
			if (end !== start) {
				if (end - start > 4) return false;
				segments++;
			} else if (end === 0) {
				if (s.charCodeAt(1) !== 58) return false;
			} else if (isCompressed) return false;
			else isCompressed = true;
			start = end + 1;
		} else if (!isHexCode(code)) {
			if (code === 46) {
				end = ipv4AddressEnd(s, start, length);
				if (end === -1 || end !== length && s.charCodeAt(end) !== 37) return false;
				segments += 2;
				start = end;
			} else if (code !== 37) return false;
			break;
		}
	}
	if (start !== end) {
		if (end - start > 4) return false;
		segments++;
	} else if (s.charCodeAt(end - 1) === 58 && s.charCodeAt(end - 2) !== 58) return false;
	return (isCompressed ? segments < 8 : segments === 8) && (end === length || isZoneFrom(s, end + 1, length));
};
var iso8601Matcher = /^(?:[+-]?(?:\d{4}(?:-(?:(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|1\d|2[0-8]))?|(?:0[13-9]|1[0-2])-(?:29|30)|(?:0[13578]|1[02])-31)|(?:(?:0[1-9]|1[0-2])(?:0[1-9]|1\d|2[0-8])|(?:0[13-9]|1[0-2])(?:29|30)|(?:0[13578]|1[02])31)|-?(?:W(?:0[1-9]|[1-4]\d|5[0-2])(?:-?[1-7])?|00[1-9]|0[1-9]\d|[12]\d\d|3(?:[0-5]\d|6[0-5])))?|(?:\d\d(?:0[48]|[2468][048]|[13579][26])|(?:[02468][048]|[13579][26])00)(?:-02-29|0229|-?366))|\+?(?:(?:[02468][048]|[13579][26])(?:0[49]|15|2[06]|3[27]|4[38]|54|6[05]|7[16]|8[28]|9[39])|(?:[02468][159]|[13579][37])(?:05|1[16]|2[28]|3[39]|44|5[06]|6[17]|7[28]|8[49]|95)|(?:[02468][26]|[13579][048])(?:0[17]|1[28]|2[49]|35|4[06]|5[27]|6[38]|74|8[05]|9[16])|(?:[02468][37]|[13579][159])(?:[27]0|[38]1|[49]2|[05]3|[16]4|25|[37]6|87|[049]8|59))-?W53(?:-?[1-7])?)(?:T(?:(?:[01]\d|2[0-3])(?:(?::[0-5]\d){1,2}|(?:[0-5]\d){1,2})?(?:[,.]\d+)?|24(?::00(?::00)?|00(?:00)?)(?:[,.]0+)?)(?:[Zz]|[+-](?:[01]\d|2[0-3])(?::?[0-5]\d)?)?)?$/;
var iso8601Structure = /^[+-]?(\d{4})(?:-(\d\d)(?:-(\d\d))?|(\d\d)(\d\d)|-?(?:W(\d\d)(?:-?[1-7])?|(\d{3})))?(?:T(?:(?:[01]\d|2[0-3])(?:(?::[0-5]\d){1,2}|(?:[0-5]\d){1,2})?(?:[,.]\d+)?|24(?::00(?::00)?|00(?:00)?)(?:[,.]0+)?)(?:[Zz]|[+-](?:[01]\d|2[0-3])(?::?[0-5]\d)?)?)?$/;
var commonIso8601Subset = /^\d{4}-(?!00|1[3-9])[01]\d-(?!00|29)[0-2]\d(?:T(?!2[4-9])[0-2]\d:[0-5]\d:[0-5]\d(?:\.\d+)?Z?)?$/;
var startsIso8601 = (s) => {
	const code = s.charCodeAt(0);
	return isDigitCode(code) || code === 43 || code === 45;
};
var isIso8601Compact = (s) => {
	const c = s.charCodeAt(0);
	if (!(c > 47 && c < 58 || c === 43 || c === 45)) return false;
	if (commonIso8601Subset.test(s)) return true;
	const m = iso8601Structure.exec(s);
	if (!m) return false;
	const y = +m[1];
	const mo = +(m[2] || m[4]);
	const d = +(m[3] || m[5]);
	const w = +m[6];
	const ord = +m[7];
	const leap = +!(y & (y % 100 ? 3 : 15));
	return !(mo < 1 || mo > 12 || d < 1 || d > (mo - 2 ? 30 | mo + (mo >> 3) & 1 : 28 + leap) || w < 1 || w > 52 && (w > 53 || c === 45 || (y + (y >> 2) - (y / 100 | 0) + (y / 400 | 0)) % 7 - 4 >>> 0 > leap) || ord < 1 || ord > 365 + leap);
};
var commonIso8601 = /^\d\d\d\d-(?:0[1-9]|1[0-2])-(?:1\d|0[1-9]|2[0-8])(?:T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:[,.]\d+)?(?:[Zz]|[+-](?:[01]\d|2[0-3]):[0-5]\d)?)?$/;
var isIso8601 = (s) => startsIso8601(s) && (commonIso8601.test(s) || isIso8601Compact(s));
var iso8601DateMatcher = /^(?:\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|02-(?:0[1-9]|1\d|2[0-8]))|(?:\d\d(?:0[48]|[2468][048]|[13579][26])|(?:[02468][048]|[13579][26])00)-02-29)$/;
var isIso8601Date = (s) => {
	if (s.length !== 10 || s.charCodeAt(4) !== 45 || s.charCodeAt(7) !== 45) return false;
	const y0 = s.charCodeAt(0) - 48;
	const y1 = s.charCodeAt(1) - 48;
	const y2 = s.charCodeAt(2) - 48;
	const y3 = s.charCodeAt(3) - 48;
	const m0 = s.charCodeAt(5) - 48;
	const m1 = s.charCodeAt(6) - 48;
	const d0 = s.charCodeAt(8) - 48;
	const d1 = s.charCodeAt(9) - 48;
	if ((y0 | y1 | y2 | y3 | m0 | m1 | d0 | d1) < 0 || y0 > 9 || y1 > 9 || y2 > 9 || y3 > 9 || m0 > 9 || m1 > 9 || d0 > 9 || d1 > 9) return false;
	const month = m0 * 10 + m1;
	const day = d0 * 10 + d1;
	if (month < 1 || month > 12 || day < 1) return false;
	if (day <= 28) return true;
	if (month === 2) {
		if (day > 29) return false;
		const year = y0 * 1e3 + y1 * 100 + y2 * 10 + y3;
		return (year & 3) === 0 && (year % 100 !== 0 || year % 400 === 0);
	}
	return day <= (month === 4 || month === 6 || month === 9 || month === 11 ? 30 : 31);
};
var emailMatcher = /^[\w%'+-]+(?:\.[\w%'+-]+)*@[\dA-Za-z]+(?:(?:\.|-+)[\dA-Za-z]+)*\.[A-Za-z]{2,}$/;
var isEmail = (s) => {
	const len = s.length;
	if (len > 16) return emailMatcher.test(s);
	if (len < 6) return false;
	let i = 0;
	let prevDot = 1;
	let c;
	while (i < len - 4) {
		c = s.charCodeAt(i++);
		if ((c | 32) - 97 >>> 0 < 26) {
			prevDot = 0;
			continue;
		}
		if (c === 64) {
			if (prevDot) return false;
			let ls = i;
			let ok = 0;
			while (i < len) {
				c = s.charCodeAt(i++);
				if ((c | 32) - 97 >>> 0 < 26) continue;
				if (c === 46) {
					if (i - 1 === ls || s.charCodeAt(i - 2) === 45) return false;
					ls = i;
					ok = 1;
					continue;
				}
				if (c - 48 >>> 0 < 10) {
					ok = 0;
					continue;
				}
				if (c === 45 && i - 1 !== ls) {
					ok = 0;
					continue;
				}
				return false;
			}
			return ok === 1 && len - ls >= 2;
		}
		if (c === 46) {
			if (prevDot) return false;
			prevDot = 1;
			continue;
		}
		if (c === 95 || c - 37 >>> 0 < 21 && 2095429 >>> c - 37 & 1) {
			prevDot = 0;
			continue;
		}
		return false;
	}
	return false;
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-U7QTT2PT.js
var keywordError = (alias, description) => ({
	code: "predicate",
	description,
	meta: { keyword: alias }
});
var integerParseError = /* @__PURE__ */ keywordError("string.integer.parse", "an integer in the range Number.MIN_SAFE_INTEGER to Number.MAX_SAFE_INTEGER");
var parseInteger = (s, ctx, says) => {
	const parsed = Number.parseInt(s);
	return Number.isSafeInteger(parsed) ? parsed : ctx.error({
		...integerParseError,
		...says
	});
};
var parseBoolean = (s) => s === "true";
var parseNumeric = (s) => Number(s);
var parsesFinite = (s) => s.length < 5 || Number.isFinite(Number(s));
var capitalizeString = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var lowercaseString = (s) => s.toLowerCase();
var uppercaseString = (s) => s.toUpperCase();
var trimString = (s) => s.trim();
var isLuhnValid = (creditCardInput) => {
	const sanitized = creditCardInput.replace(/[ -]+/g, "");
	let sum = 0;
	let digit;
	let tmpNum;
	let shouldDouble = false;
	for (let i = sanitized.length - 1; i >= 0; i--) {
		digit = sanitized.substring(i, i + 1);
		tmpNum = Number.parseInt(digit, 10);
		if (shouldDouble) {
			tmpNum *= 2;
			sum += tmpNum >= 10 ? tmpNum % 10 + 1 : tmpNum;
		} else sum += tmpNum;
		shouldDouble = !shouldDouble;
	}
	return !!(sum % 10 === 0 ? sanitized : false);
};
var isParsableDate = (s) => readDate(s) !== void 0;
var dateParseError = /* @__PURE__ */ keywordError("string.date.parse", "a parsable date");
var parseDate = (s, ctx, says) => readDate(s) ?? ctx.error({
	...dateParseError,
	...says
});
var isoDateParseError = /* @__PURE__ */ keywordError("string.date.iso", "an ISO 8601 date or date-time");
var isoDateParts = /^([+-]?\d{4})(?:-?(?:(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?([1-7]))?|(\d{3})))?(?:T(\d{2})(?::?(\d{2})(?::?(\d{2}))?)?(?:[,.](\d+))?(?:[Zz]|([+-])(\d{2})(?::?(\d{2}))?)?)?$/;
var isoDateOf = (parts) => {
	const [, yearPart, month, day, week, weekday, ordinal, hour, minute, second, fraction, offsetSign, offsetHours, offsetMinutes] = parts;
	const year = +yearPart;
	const date = /* @__PURE__ */ new Date(0);
	date.setUTCFullYear(year, +(month ?? 1) - 1, week ? 4 : +(ordinal ?? day ?? 1));
	if (week) date.setUTCDate(7 * +week - (date.getUTCDay() + 6) % 7);
	if (week || ordinal ? date.getUTCFullYear() !== year : date.getUTCDate() !== +(day ?? 1)) return;
	if (week) date.setUTCDate(date.getUTCDate() + +(weekday ?? 1) - 4);
	const unit = second ? 1e3 : minute ? 6e4 : 36e5;
	const ms = fraction ? Math.floor(+fraction.slice(0, 9).padEnd(9, "0") * unit / 1e9) : 0;
	if (hour === "24" && (+(minute ?? 0) || +(second ?? 0) || ms)) return;
	const offset = offsetSign ? (+offsetHours * 60 + +(offsetMinutes ?? 0)) * (offsetSign === "+" ? -1 : 1) : 0;
	date.setUTCHours(+(hour ?? 0), +(minute ?? 0) + offset, +(second ?? 0), ms);
	return date;
};
var lateDay = /^([+-]?\d{4}(-?)(?:0[1-9]|1[0-2])\2)(?:29|3[01])(?=T|$)/;
var readDate = (s) => {
	if (isIso8601(s)) {
		const parts = isoDateParts.exec(s);
		return parts ? isoDateOf(parts) : void 0;
	}
	const on28th = s.replace(lateDay, (_, monthOf) => `${monthOf}28`);
	if (on28th !== s && isIso8601(on28th)) return;
	const date = new Date(s);
	return Number.isNaN(date.valueOf()) ? void 0 : date;
};
var parseIsoDate = (s, ctx, says) => {
	const parts = isoDateParts.exec(s);
	return (parts && isoDateOf(parts)) ?? ctx.error({
		...isoDateParseError,
		...says
	});
};
var parseEpoch = (s) => new Date(Number.parseInt(s));
var maxEpoch = 864e13;
var epochDescriptions = {
	domain: "a number representing a Unix timestamp",
	min: "a Unix timestamp after -8640000000000000",
	max: "a Unix timestamp before 8640000000000000"
};
var epochMeta = { keyword: "number.epoch" };
var isEpochString = (s, ctx, says) => {
	const n = Number.parseInt(s);
	return !Number.isFinite(n) ? ctx.reject({
		code: "domain",
		data: n,
		description: epochDescriptions.domain,
		meta: epochMeta,
		domain: "number",
		...says
	}) : n < -864e13 ? ctx.reject({
		code: "min",
		data: n,
		description: epochDescriptions.min,
		meta: epochMeta,
		rule: -maxEpoch,
		...says
	}) : n > 864e13 ? ctx.reject({
		code: "max",
		data: n,
		description: epochDescriptions.max,
		meta: epochMeta,
		rule: maxEpoch,
		...says
	}) : true;
};
var jsonString = "a JSON string";
var jsonError = /* @__PURE__ */ keywordError("string.json", jsonString);
var isJsonString = (s, ctx, says) => {
	try {
		JSON.parse(s);
		return true;
	} catch (e) {
		if (!(e instanceof SyntaxError)) throw e;
		return ctx.reject({
			...jsonError,
			cause: e,
			...says
		});
	}
};
var jsonParseError = /* @__PURE__ */ keywordError("string.json.parse", jsonString);
var mayOverflow = (s) => {
	if (positiveExponent.test(s)) return true;
	for (let i = 308; i < s.length; i += 309) {
		if (!isDigitCode(s.charCodeAt(i))) continue;
		let start = i;
		while (isDigitCode(s.charCodeAt(start - 1))) start--;
		let end = i;
		while (isDigitCode(s.charCodeAt(end + 1))) end++;
		if (end - start >= 308) return true;
	}
	return false;
};
var positiveExponent = /\d[Ee]\+?\d/;
var rejectInfinity = (k, v) => {
	if (v === 1e400 || v === -1e400) throw new SyntaxError("Number is out of range");
	return v;
};
var parseJson = (s, ctx, says) => {
	if (s.length === 0) return ctx.error({
		...jsonParseError,
		...says
	});
	try {
		return JSON.parse(s, !ctx.config.numberAllowsInfinity && mayOverflow(s) ? rejectInfinity : void 0);
	} catch (e) {
		if (!(e instanceof SyntaxError)) throw e;
		return ctx.error({
			...jsonParseError,
			cause: e,
			...says
		});
	}
};
var jsonSerializable = "a JSON-serializable value";
var jsonStringifyError = /* @__PURE__ */ keywordError("object.json.stringify", jsonSerializable);
var stringifyJson = (data, ctx) => {
	try {
		const result = JSON.stringify(data);
		if (result !== void 0) return result;
		if (!ctx) throw new TypeError("Value is not JSON-serializable");
		return ctx.error(jsonStringifyError);
	} catch (e) {
		if (!ctx || !(e instanceof TypeError)) throw e;
		return ctx.error({
			...jsonStringifyError,
			cause: e
		});
	}
};
var normalizationsByForm = {
	NFC: {
		predicate: (s) => s.normalize("NFC") === s,
		morphs: (s) => s.normalize("NFC")
	},
	NFD: {
		predicate: (s) => s.normalize("NFD") === s,
		morphs: (s) => s.normalize("NFD")
	},
	NFKC: {
		predicate: (s) => s.normalize("NFKC") === s,
		morphs: (s) => s.normalize("NFKC")
	},
	NFKD: {
		predicate: (s) => s.normalize("NFKD") === s,
		morphs: (s) => s.normalize("NFKD")
	}
};
var emptyCollectionDefaults = {
	"[]": () => [],
	"{}": () => ({})
};
var arrayDefault = (elements) => elements.some((e) => e instanceof Date) ? () => elements.map((e) => e instanceof Date ? new Date(e) : e) : () => [...elements];
var regexPattern = "a regex pattern";
var regexError = /* @__PURE__ */ keywordError("string.regex", regexPattern);
var isRegexPattern = (s, ctx, says) => {
	try {
		new RegExp(s);
		return true;
	} catch (e) {
		return ctx.reject({
			...regexError,
			cause: e,
			...says
		});
	}
};
var raisedErrorPhrases = {
	"object.json.stringify": jsonSerializable,
	"string.json": jsonString,
	"string.json.parse": jsonString,
	"string.regex": regexPattern
};
var plainUrl = /^https?:\/\/[a-z]+(?:\.[a-z]+){0,2}(?:[#/?]|$)/;
var isParsableUrlFallback = (s) => s.includes(":") && URL.canParse(s);
var isParsableUrl = ((s) => plainUrl.test(s) || isParsableUrlFallback(s));
var urlParseError = /* @__PURE__ */ keywordError("string.url.parse", "a URL string");
var parseUrl = (s, ctx, says) => {
	try {
		return new URL(s);
	} catch {
		return ctx.error({
			...urlParseError,
			...says
		});
	}
};
var parseFormData = (data) => {
	const result = {};
	for (const [k, v] of data) if (hasOwn(result, k)) {
		const existing = result[k];
		if (typeof existing === "string" || existing instanceof FileConstructor) result[k] = [existing, v];
		else existing.push(v);
	} else if (k === "__proto__") Object.defineProperty(result, k, {
		value: v,
		writable: true,
		enumerable: true,
		configurable: true
	});
	else result[k] = v;
	return result;
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-CPC4RXSI.js
var arrayIndexSource = `^(?:0|[1-9]\\d*)$`;
var arrayIndexMatcher = /* @__PURE__ */ new RegExp(arrayIndexSource);
var maxArrayLength = 0xffffffff;
var arrayPathKeyOf = (k) => typeof k === "string" && `${k >>> 0}` === k && +k < 0xffffffff ? +k : k;
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-RGDPXBC4.js
var defineLazily = (o, k, thunk, isFinal) => {
	let result = unset;
	Object.defineProperty(o, k, {
		get() {
			if (result === unset) {
				const computed = thunk(k);
				if (isFinal && !isFinal(computed)) return computed;
				result = computed;
			}
			if (Object.getOwnPropertyDescriptor(this, k)?.configurable) defineValue(this, k, result);
			return result;
		},
		enumerable: true,
		configurable: true
	});
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-7CQALNXE.js
var ToJsonSchemaError = class extends Error {
	name = "ToJsonSchemaError";
	code;
	context;
	constructor(code, context, path = "", message = `Can't convert "${code}"${path && ` at ${path}`} to JSON Schema. Configure fallback.${code} to write it:
${printable(context, {
		quoteKeys: false,
		indent: 4
	})}`) {
		super(message);
		this.code = code;
		this.context = context;
	}
	hasCode(code) {
		return this.code === code;
	}
};
var supportedJsonSchemaTargets = [
	"draft-2020-12",
	"draft-07",
	"openapi-3.0"
];
var toJsonSchemaTargets = [
	"draft-2020-12",
	"draft-07",
	"openapi-3.0",
	"openapi-3.1"
];
var writeInvalidJsonSchemaTargetMessage = (target, targets = supportedJsonSchemaTargets) => {
	const quoted = targets.map((t) => `"${t}"`);
	return `JSONSchema target '${target}' is not supported (must be ${quoted.slice(0, -1).join(", ")} or ${quoted[quoted.length - 1]})`;
};
var validateStandardJsonSchemaTarget = (target) => {
	if (!includes(supportedJsonSchemaTargets, target)) throwParseError(writeInvalidJsonSchemaTargetMessage(target));
	return target;
};
var validateToJsonSchemaTarget = (target) => {
	if (!includes(toJsonSchemaTargets, target)) throwParseError(writeInvalidJsonSchemaTargetMessage(target, toJsonSchemaTargets));
	return target;
};
var openApiNull = () => ({
	type: "string",
	nullable: true,
	enum: [null]
});
var writeUnionJsonSchema = (branches, target, meta, metaJson, discriminant) => {
	if (!branches.length) return { not: {} };
	if (branches.length === 1) return branches[0];
	const unitKey = target === "openapi-3.0" ? "enum" : "const";
	if (branches.every((branch) => Object.entries(branch).every(([k, v]) => k === unitKey || k === "type" || v === meta[k] || v === metaJson[k]) && hasKey(branch, unitKey))) {
		const values = branches.flatMap((branch) => unitKey === "enum" ? branch.enum : [branch.const]);
		const { type } = branches[0];
		return type && branches.every((branch) => branch.type === type) ? {
			type,
			enum: values
		} : { enum: values };
	}
	return discriminant && branches.every(requiresKeyOf(discriminant.key)) ? writeOneOf(branches, discriminant) : { anyOf: branches };
};
var requiresKeyOf = (key) => (branch) => "$ref" in branch || !!branch.required?.includes(key);
var writeOneOf = (branches, { key, values, writesKeyword }) => {
	if (!writesKeyword) return { oneOf: branches };
	const mapping = {};
	for (let i = 0; i < branches.length; i++) {
		const ref = branches[i].$ref;
		if (ref) for (const value of values[i]) defineValue(mapping, value, ref);
	}
	return {
		oneOf: branches,
		discriminator: isEmptyObject(mapping) ? { propertyName: key } : {
			propertyName: key,
			mapping
		}
	};
};
var writeDefaultJsonSchema = (schema, value) => {
	if (value === void 0) return schema;
	if (typeof schema === "object" && schema !== null && "$ref" in schema) return {
		allOf: [schema],
		default: value
	};
	schema.default = value;
	return schema;
};
var writeNullableJsonSchema = (schema, isUnion, target) => {
	if (target === "openapi-3.0" && typeof schema.type === "string") return Object.assign(schema, { nullable: true }, "enum" in schema && { enum: [...schema.enum, null] });
	return { anyOf: [...isUnion && "anyOf" in schema ? schema.anyOf : [schema], target === "openapi-3.0" ? openApiNull() : { type: "null" }] };
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-3SH2BQ4T.js
var listPattern = (or, and) => (items, type) => {
	const pattern = type === "or" ? or : and;
	if (items.length < 2) return items[0] ?? "";
	if (items.length === 2) return `${items[0]}${pattern.two}${items[1]}`;
	return `${items.slice(0, -1).join(pattern.middle)}${pattern.end}${items[items.length - 1]}`;
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-RAUJETK2.js
var Stamp = class {
	constructor(o) {
		return o;
	}
};
var DescribedActual = class DescribedActual extends Stamp {
	#described;
	constructor(o, described = true) {
		super(o);
		this.#described = described;
	}
	static has(o) {
		return #described in o && o.#described;
	}
	static mark(o) {
		if (#described in o) o.#described = true;
		else new DescribedActual(o, true);
	}
};
var initDescribedActual = (ctx) => {
	new DescribedActual(ctx, false);
};
var describeUnwrittenActual = (ctx) => {
	DescribedActual.mark(ctx);
};
var printedActualOf = (ctx) => DescribedActual.has(ctx) ? "" : ctx.actual;
var writeMessage = (ctx) => {
	const actual = printedActualOf(ctx);
	return `must be ${ctx.expected}${actual ? ` (was ${actual})` : ""}`;
};
var writeLine = (ctx) => `${ctx.propString}${ctx.custom ? ":" : ""} ${ctx.message}`;
var writeUnitMessage = (ctx) => {
	const actual = printedActualOf(ctx);
	return !actual ? `must be ${ctx.expected}` : ctx.expected === actual ? `must be reference equal to ${ctx.expected} (serialized to the same value)` : `must be ${ctx.expected} (was ${actual})`;
};
var writeUnitActual = (data) => data instanceof Date && isValidDate(data) ? describeCollapsibleDate(data) : printKind(data);
var writeRangeActual = (data, e) => (e.meta?.description !== void 0 || e.meta?.expected !== void 0) && e.unit ? `${data} ${data === 1 ? e.unit.singular : e.unit.plural}` : printKind(data);
var writeNotEqualActual = (data, e) => data instanceof Date ? describeCollapsibleDate(data) : (e.meta?.description !== void 0 || e.meta?.expected !== void 0) && e.unit ? `${data} ${data === 1 ? e.unit.singular : e.unit.plural}` : printKind(data);
var writeDomainActual = (data) => typeof data === "number" && !Number.isFinite(data) ? String(data) : domainDescriptions[domainOf(data)];
var writeLengthActual = (data, e) => e.meta?.description === void 0 && e.meta?.expected === void 0 ? `${data.length}` : e.unit ? `${data.length} ${data.length === 1 ? e.unit.singular : e.unit.plural}` : `length ${data.length}`;
var writeProtoActual = (data) => {
	if (data instanceof Date && !isValidDate(data)) return timeOf(data) === void 0 ? domainDescriptions.object : "an invalid Date";
	const kind = objectKindOrDomainOf(data);
	return isKeyOf(kind, domainDescriptions) ? domainDescriptions[kind] : kind;
};
var enInfo = /* @__PURE__ */ Object.freeze({
	tag: "en",
	list: /* @__PURE__ */ listPattern({
		two: " or ",
		middle: ", ",
		end: " or "
	}, {
		two: " and ",
		middle: ", ",
		end: " and "
	}),
	plural: (n) => n === 1 ? "one" : "other",
	number: String,
	date: describeCollapsibleDate,
	verbatim: (text) => text
});
var copyPath = (p) => p.length === 0 ? [] : p.length === 1 ? [p[0]] : p.length === 2 ? [p[0], p[1]] : p.length === 3 ? [
	p[0],
	p[1],
	p[2]
] : p.slice();
var emptyList = () => new Array();
var addIssue = (list, path, data, code, expected, message, text, stop) => {
	const issue = {
		code,
		path,
		data,
		expected,
		message
	};
	list.push(issue);
	text?.(issue);
	return stop ? true : void 0;
};
var dotCache = /* @__PURE__ */ new Map();
var indexSegs = [];
var segOf = (k, dot) => {
	if (typeof k === "number") return k >= 0 && k < 64 ? indexSegs[k] ??= `[${k}]` : `[${k}]`;
	if (typeof k === "string") {
		let s = dotCache.get(k);
		if (s === void 0) {
			s = identifierMatcher.test(k) ? "." + k : `[${JSON.stringify(k)}]`;
			if (dotCache.size < 256) dotCache.set(k, s);
		}
		return dot ? s : s.charCodeAt(0) === 46 ? k : s;
	}
	return `[${String(k)}]`;
};
var tails = /* @__PURE__ */ new Map();
var missingTails = /* @__PURE__ */ new Map();
var tailOf = (issue) => {
	const expected = issue.expected;
	if (expected === void 0) return " " + messageOf(issue);
	const cache = issue.code === "required" ? missingTails : tails;
	let tail = cache.get(expected);
	if (tail === void 0) {
		tail = " " + messageOf(issue);
		if (cache.size < 256) cache.set(expected, tail);
	}
	return tail;
};
var pathNode = (s) => ({
	s,
	i: void 0,
	k: void 0,
	c: void 0,
	e: void 0,
	r: false,
	l: "",
	n: ""
});
var rootPath = /* @__PURE__ */ pathNode("");
var pathNodes = 0;
var addPathNode = (node, k, top) => {
	if (pathNodes >= 256) return;
	let child;
	if (typeof k === "string") {
		if (node.k && node.k.length >= 32) return;
		child = pathNode(top ? segOf(k, false) : node.s + segOf(k, true));
		if (node.k) {
			node.k.push(k);
			node.c.push(child);
		} else {
			node.k = [k];
			node.c = [child];
		}
	} else if (typeof k === "number" && k >= 0 && k < 64 && k % 1 === 0) {
		child = pathNode(top ? segOf(k, false) : node.s + segOf(k, true));
		(node.i ??= [])[k] = child;
	} else return;
	pathNodes++;
	return child;
};
var pathNodeOf = (p) => {
	let node = rootPath;
	for (let j = 0; j < p.length; j++) {
		const k = p[j];
		let child;
		if (typeof k === "string") {
			const keys = node.k;
			if (keys !== void 0) {
				const n = keys.length;
				let i = 0;
				while (i < n && keys[i] !== k) i++;
				if (i < n) child = node.c[i];
			}
		} else if (typeof k === "number" && node.i !== void 0 && k < node.i.length) child = node.i[k];
		if (!child && !(child = addPathNode(node, k, j === 0))) return;
		node = child;
	}
	return node;
};
var summaryLines = [];
var unkeptLine = {
	k: [],
	e: void 0,
	c: "predicate",
	m: void 0,
	b: void 0,
	t: ""
};
var linesOf = (0, (issues) => {
	let out = "";
	let prev;
	for (let idx = 0; idx < issues.length; idx++) {
		const issue = issues[idx];
		const p = issue.path;
		const last = summaryLines[idx];
		if (last !== void 0 && last.b === prev && last.e === issue.expected && last.c === issue.code && (last.m === void 0 ? issue.message === void 0 : last.m === issue.message) && last.k.length === p.length && issue._l === void 0 && issue._n === void 0) {
			const k = last.k;
			let j = 0;
			for (; j < p.length; j++) {
				const key = p[j];
				if (typeof key === "number" ? key !== k[j] : k[j] !== key) break;
			}
			if (j === p.length) {
				out = last.t;
				prev = last;
				continue;
			}
		}
		if (issue._l !== void 0 || issue.message !== void 0) {
			if (idx) out += "\n";
			out += issueLineOf(issue);
		} else if (p.length) {
			const node = pathNodeOf(p);
			if (node) {
				const missing = issue.code === "required";
				if (node.e === void 0 || node.e !== issue.expected || node.r !== missing) {
					node.e = issue.expected;
					node.r = missing;
					node.l = node.s + tailOf(issue);
					node.n = "\n" + node.l;
				}
				out += idx ? node.n : node.l;
			} else {
				if (idx) out += "\n";
				out += segOf(p[0], false);
				for (let i = 1; i < p.length; i++) out += segOf(p[i], true);
				out += tailOf(issue);
			}
		} else {
			if (idx) out += "\n";
			out += messageOf(issue);
		}
		if (idx < 64 && prev !== unkeptLine && issue._l === void 0 && issue._n === void 0) summaryLines[idx] = prev = {
			k: copyPath(p),
			e: issue.expected,
			c: issue.code,
			m: issue.message,
			b: prev,
			t: out
		};
		else prev = unkeptLine;
	}
	return out;
});
var onlyLineOf = (issue) => {
	const last = summaryLines[0];
	if (last === void 0 || last.e !== issue.expected || last.c !== issue.code || last.m !== void 0 || issue.message !== void 0 || issue._l !== void 0 || issue._n !== void 0) return;
	const p = issue.path;
	const k = last.k;
	if (k.length !== p.length) return;
	for (let j = 0; j < p.length; j++) {
		const key = p[j];
		if (typeof key === "number" ? key !== k[j] : k[j] !== key) return;
	}
	return last.t;
};
var summaryOf = (issues) => issues.length === 1 && onlyLineOf(issues[0]) || linesOf(issues);
var stopKey = Symbol.for("ark.s");
var seeded = (Ctx) => {
	return Ctx;
};
var Issues = /* @__PURE__ */ seeded(class ArkIssues {
	constructor() {
		this._ = emptyList();
		this._p = emptyList();
		this[stopKey] = 0;
	}
	get failFast() {
		return this[stopKey] ? true : void 0;
	}
	get count() {
		return this._.length;
	}
	get issues() {
		return serializableIssues(this._);
	}
	_e(data, code, expected, message, text) {
		return addIssue(this._, copyPath(this._p), data, code, expected, message, text, this[stopKey]);
	}
	_k(apply, data, key, expected, message, text) {
		this._p.push(key);
		const value = data[key];
		const stops = value === void 0 && arguments.length > 3 && !(key in data) ? this._e(data, "required", expected, message, text) : !apply(value, this);
		this._p.pop();
		return stops;
	}
	get summary() {
		return summaryOf(this._);
	}
	summaryIn(locale) {
		if (locale !== void 0) throw Error(typeof locale !== "object" || !locale || Array.isArray(locale) ? "Expected a Locale object" : "import \"arktype/i18n\" to write errors in locales other than en");
		return this.summary;
	}
	throw() {
		throw new ThrownIssues(this);
	}
	toJSON() {
		return this.issues.map(jsonIssueOf$1);
	}
	[Symbol.iterator]() {
		return this.issues[Symbol.iterator]();
	}
	toString() {
		return this.summary;
	}
});
var jsonIssueOf$1 = (issue) => ({
	code: issue.code,
	path: issue.path.map((k) => typeof k === "symbol" ? String(k) : k),
	...issue.expected !== void 0 && { expected: issue.expected },
	message: issue.message ?? messageOf(issue),
	...issue.errors?.length ? { errors: issue.errors.map(jsonIssueOf$1) } : {}
});
var issuesToJson$1 = {
	value() {
		return this.map(jsonIssueOf$1);
	},
	writable: true,
	configurable: true
};
var serializableIssues = (issues) => {
	for (const issue of issues) issue.message ??= messageOf(issue);
	return issues.toJSON ? issues : defineProperty(issues, "toJSON", issuesToJson$1);
};
var issueAt = (path, site, data, key) => {
	let context = site.v ?? site;
	if (key !== void 0) {
		if (site.m && !(key in data)) context = site.m;
		else data = data[key];
	}
	const issue = {
		code: context.code,
		path: pathAt(path, key),
		data,
		expected: context.description,
		message: context.x
	};
	context.text?.(issue);
	return issue;
};
var throwOnDefault = (errors) => errors.throw();
var mergeIssues = (errors, merged, prefix) => {
	for (const issue of merged.issues) errors._.push(issue._m ? issue._m(prefix) : movedIssue(issue, [...prefix, ...issue.path]));
};
var isCustomIssue = (issue) => issue._l !== void 0 || issue._n !== void 0 ? false : issue.message !== void 0 && !issue.message.startsWith(messageOf(issue));
var codedIssue = (issue) => defineProperty(issue, "_c", { value: 2 });
var notedAs = (issue, copy) => issue._n !== void 0 ? labeledIssue(copy, issue._n) : issue._c ? codedIssue(copy) : copy;
var movedIssue = (issue, path) => notedAs(issue, {
	code: issue.code,
	path,
	data: issue.data,
	expected: issue.expected,
	message: issue.message
});
var pathOf = (issue) => {
	const p = issue.path;
	if (!p.length) return "";
	const node = pathNodeOf(p);
	if (node) return node.s;
	let path = segOf(p[0], false);
	for (let i = 1; i < p.length; i++) path += segOf(p[i], true);
	return path;
};
var identifierMatcher = /^[$_a-z][\w$]*$/i;
var isLabeledIssue = (issue, message, defaultMessage) => {
	if (issue._n !== void 0) return true;
	const meta = issue.code === "required" ? issue.valueMeta : issue.meta;
	if (typeof meta?.label === "string" && meta.message === void 0 && message.startsWith(meta.label + " ")) return true;
	return !("data" in issue) && (issue.expected !== void 0 || issue.code === "required") && message.length > defaultMessage.length + 1 && (message.endsWith(" " + defaultMessage) || message.includes(" " + defaultMessage + " "));
};
var issueLineOf = (issue) => {
	if (issue._l !== void 0) return issue._l;
	const path = pathOf(issue);
	const msg = issue.message;
	if (msg !== void 0) {
		const defaultMessage = messageOf(issue);
		if (isLabeledIssue(issue, msg, defaultMessage)) return labeledPathOf(issue) + msg;
		if (path && !(msg === "is invalid" && issue.expected === "valid") && !msg.startsWith(defaultMessage)) return path + ": " + msg;
	}
	const message = msg ?? messageOf(issue);
	return path ? path + " " + message : message;
};
var messageOf = (issue) => issue.expected !== void 0 ? issue.code === "required" ? `must be ${issue.expected} (was missing)` : `must be ${issue.expected}` : issue.code === "required" ? "is missing" : "is invalid";
var ThrownIssues = /* @__PURE__ */ (() => class TraversalError extends Error {
	constructor(errors) {
		super(errors.summary);
		this.name = "TraversalError";
		defineProperty(this, "arkErrors", { value: errors });
	}
})();
var labeledIssue = (issue, label) => defineProperty(issue, "_n", {
	value: label,
	configurable: true
});
var labeledPathOf = (issue) => {
	const { path } = issue;
	const prefix = pathOf(typeof path[path.length - 1] === "string" ? { path: path.slice(0, -1) } : issue);
	return prefix && prefix + ": ";
};
var writeBranches = (alternatives) => {
	const unique = [...new Set(alternatives)];
	if ([...unique].sort().join() === "false,true") return "boolean";
	const last = unique.pop();
	return unique.length ? `${unique.join(", ")} or ${last}` : last;
};
var alternativesOf = (issues) => issues.flatMap(({ code, expected = "valid" }) => issues.length > 1 && /^(req|disc|union)/.test(code) ? expected.split(/(?:, | or )(?=(?:[^"]*"[^"]*")*[^"]*$)/) : [expected]);
var writeListed = (errors) => {
	const atSubject = {};
	for (const error of errors) {
		error.message ??= messageOf(error);
		const subject = error._n !== void 0 ? labeledPathOf(error) + error._n : pathOf(error);
		(atSubject[(subject && subject + " ") + "must be "] ??= []).push(error);
	}
	return writeBranches(Object.entries(atSubject).map(([subject, same]) => subject + writeBranches(alternativesOf(same))));
};
var labelSharedBy = (errors) => {
	const label = errors[0]?._n;
	for (const error of errors) if (error._n !== label) return;
	return label;
};
var makeRootAndArrayPropertiesMutable = (o) => flatMorph(o, (k, v) => [k, isArray(v) ? [...v] : v]);
var hasArkKind = (value, kind) => arkKindOf(value) === kind;
var isNode = (value) => {
	const kind = arkKindOf(value);
	return kind === "root" || kind === "constraint";
};
var inProgress = {
	definitions: 0,
	resolutions: 0,
	ioReads: 0,
	compositions: 0,
	cyclic: 0
};
var isResolutionFinal = () => !inProgress.definitions && !inProgress.resolutions;
var isIoFinal = () => !inProgress.definitions && inProgress.resolutions === inProgress.ioReads;
var uncheckedAssertions = [];
var uncheckedKeys = {};
var uncheckedSeq = 0;
var uncheckedQueued = () => uncheckedSeq;
var queueUnchecked = (assert, key) => {
	uncheckedSeq++;
	if (key !== void 0) {
		if (uncheckedKeys[key]) return;
		uncheckedKeys[key] = true;
	}
	uncheckedAssertions.push(assert);
};
var markUnchecked = (node) => {
	node.c.unchecked = (node.c.unchecked ?? 0) + 1;
	queueUnchecked(() => {
		node.c.unchecked--;
	});
};
var uncheckedOwners = [];
var uncheckedPending = () => uncheckedAssertions.length;
var ownUnchecked = (fail, from = 0, to = 1e400, unrun = fail) => {
	const owner = [
		fail,
		from,
		to,
		unrun
	];
	uncheckedOwners.push(owner);
	return owner;
};
var assertingUnchecked = false;
var assertUnchecked = () => {
	if (!isResolutionFinal() || assertingUnchecked || !uncheckedAssertions.length && !uncheckedOwners.length) return;
	assertingUnchecked = true;
	let passed = false;
	let i = 0;
	try {
		for (; i < uncheckedAssertions.length; i++) uncheckedAssertions[i]();
		passed = true;
	} catch (e) {
		for (const [fail, from, to, unrun] of uncheckedOwners) if (from <= i && i < to) fail(e);
		else if (i < from && from < to) unrun();
		uncheckedOwners.length = 0;
		throw e;
	} finally {
		assertingUnchecked = false;
		discardUnchecked(passed);
	}
};
var discards = 0;
var uncheckedDiscards = () => discards;
var discardUnchecked = (passed) => {
	if (!uncheckedAssertions.length && !uncheckedOwners.length) return;
	if (!passed && uncheckedAssertions.length) {
		discards++;
		for (const [, from, to, unrun] of uncheckedOwners) if (from < to) unrun();
	}
	uncheckedAssertions.length = 0;
	uncheckedOwners.length = 0;
	uncheckedKeys = {};
};
var resolving = (resolve) => {
	inProgress.resolutions++;
	inProgress.cyclic++;
	let result;
	let resolved = false;
	try {
		result = resolve();
		resolved = true;
	} finally {
		leaveResolution(resolved);
	}
	assertUnchecked();
	return result;
};
var leaveResolution = (resolved) => {
	inProgress.resolutions--;
	inProgress.cyclic--;
	if (!resolved && isResolutionFinal()) discardUnchecked();
};
var defining = (define) => {
	if (isResolutionFinal()) discardUnchecked();
	inProgress.definitions++;
	inProgress.cyclic++;
	let defined = false;
	try {
		const result = define();
		defined = true;
		return result;
	} finally {
		inProgress.definitions--;
		inProgress.cyclic--;
		if (!defined && isResolutionFinal()) discardUnchecked();
	}
};
var composing = (compose) => {
	inProgress.compositions++;
	try {
		return compose();
	} finally {
		inProgress.compositions--;
	}
};
var holeNameSuffix = /\$hole_[\da-z]+/g;
var withoutHoleNames = (s) => s.includes("$hole_") ? s.replace(holeNameSuffix, "") : s;
var maxNestedLength = 1e3;
var elided = (nested) => nested.length > maxNestedLength && withoutHoleNames(nested).length > maxNestedLength ? "..." : nested;
var printSelfAsThis = (node, printedWithThis) => {
	const { expression } = node;
	return Object.defineProperties(node, {
		expression: { get: () => inProgress.compositions ? expression : printedWithThis.expression },
		description: { get: () => inProgress.compositions ? Reflect.get(Object.getPrototypeOf(node), "description", node) : printedWithThis.description }
	});
};
var valueAtPath = (path, data, end = path.length) => {
	let value = data;
	for (let i = 0; i < end; i++) value = value?.[path[i]];
	return value;
};
var isAbsent = (path, data) => path.length !== 0 && !(path[path.length - 1] in valueAtPath(path, data, path.length - 1));
var removedProblemMessage = "problem was removed in 3.0; write message";
var removedCloneMessage = "clone was removed in 3.0; remove it, or set mutatesInput to write into the input";
var writeInvalidMetaMessage = (meta) => `Meta must be a string, an object or a function (was ${meta})`;
var authoredDescriptionOf = (meta) => meta?.keyword === void 0 && meta?.expected === void 0 ? meta?.description : void 0;
var describeBranches = (descriptions, opts) => {
	const delimiter = opts?.delimiter ?? ", ";
	const finalDelimiter = opts?.finalDelimiter ?? " or ";
	if (descriptions.length === 0) return "never";
	if (descriptions.length === 1) return descriptions[0];
	if (descriptions.length === 2 && (descriptions[0] === "false" && descriptions[1] === "true" || descriptions[0] === "true" && descriptions[1] === "false")) return "boolean";
	const seen = /* @__PURE__ */ Object.create(null);
	const unique = descriptions.filter((s) => seen[s] ? false : seen[s] = true);
	const last = unique.pop();
	return `${unique.join(delimiter)}${unique.length ? finalDelimiter : ""}${last}`;
};
var describeExpressionOptions = {
	delimiter: " | ",
	finalDelimiter: " | "
};
var expressBranches = (expressions) => describeBranches(expressions, describeExpressionOptions);
var describeCases = ({ discriminantKind, cases }) => describeBranches(discriminantKind === "domain" ? cases.map((domain) => domain === "Array" ? objectKindDescriptions.Array : domainDescriptions[domain]) : cases.map((unit) => unit === "" ? "empty" : printable(unit, { ownDataOnly: true })));
var TransformErrors = class TransformErrors {
	constructor(result, data) {
		const errors = setPrototypeOf(() => {}, TransformErrors.prototype);
		errors.entries = [{
			reversedPath: [],
			result,
			data
		}];
		return errors;
	}
	addTo(gathered, key) {
		if (key !== void 0) for (const entry of this.entries) entry.reversedPath.push(key);
		if (!gathered) return this;
		gathered.entries.push(...this.entries);
		return gathered;
	}
};
var holdsOnlyIndices = (data) => {
	const keys = Object.keys(data);
	return keys.length === data.length && (!keys.length || keys[keys.length - 1] === `${keys.length - 1}`) && !Object.getOwnPropertySymbols(data).length;
};
var copiedInPlace;
var deletableKeysOf = (data) => [...Object.keys(data), ...Object.getOwnPropertySymbols(data)];
var isDeletableKeyOf = (data, k) => typeof k === "symbol" ? hasOwn(data, k) : Object.prototype.propertyIsEnumerable.call(data, k);
var copyOf = (data) => {
	if (isArray(data)) {
		const copy = Array.prototype.slice.call(data);
		const keys = Object.keys(data);
		return keys.length !== copy.length || keys[copy.length - 1] !== `${copy.length - 1}` || Object.getOwnPropertySymbols(data).length ? Object.defineProperties(copy, Object.getOwnPropertyDescriptors({ ...data })) : copy;
	}
	const prototype = Object.getPrototypeOf(data);
	if (prototype === Object.prototype) return { ...data };
	if (copiedInPlace?.has(data)) return data;
	if (Object.prototype.toString.call(data) === "[object Object]") return setPrototypeOf({ ...data }, prototype);
	if (copiedInPlace) {
		const copy = /* @__PURE__ */ Object.create(null);
		for (const k of deletableKeysOf(data)) copy[k] = data[k];
		copiedInPlace.set(copy, data);
		return copy;
	}
	return data;
};
var setOwnValue = (out, k, value) => {
	"use strict";
	if (k in out && !hasOwn(out, k)) defineValue(out, k, value);
	else out[k] = value;
};
var transformKept = (data, ctx, transforms, nodes) => {
	if (transforms.length === 1) return transforms[0].call(nodes?.[0], data, ctx);
	const outer = copiedInPlace;
	const copied = copiedInPlace ??= /* @__PURE__ */ new Map();
	try {
		let out = data;
		for (let i = 0; i < transforms.length; i++) {
			const kept = transforms[i].call(nodes?.[i], data, ctx);
			if (kept === data) return data;
			out = i === 0 ? kept : joinKept(data, out, kept);
		}
		return outer || !copied.size ? out : writeCopied(data, out, copied);
	} finally {
		copiedInPlace = outer;
	}
};
var writeCopied = (data, out, copied) => {
	const inPlace = copied.get(out);
	if (inPlace) data = inPlace;
	for (const k of deletableKeysOf(out)) {
		const held = data[k];
		let made = out[k];
		if (Object.is(made, held)) continue;
		if (hasDomain(made, "object") && hasDomain(held, "object")) {
			const written = writeCopied(held, made, copied);
			if (written !== made) setOwnValue(out, k, made = written);
		}
		if (inPlace && k in inPlace && !Object.is(made, held) && Object.is(held, inPlace[k])) setOwnValue(inPlace, k, made);
	}
	if (!inPlace) return out;
	for (const k of deletableKeysOf(inPlace)) if (!hasOwn(out, k)) delete inPlace[k];
	return inPlace;
};
var joinKept = (data, l, r) => {
	if (l === data || r === data) return data;
	if (!hasDomain(l, "object") || !hasDomain(r, "object")) return l;
	const inPlace = copiedInPlace?.get(l);
	for (const k of deletableKeysOf(r)) {
		const kept = r[k];
		if (!hasOwn(l, k)) {
			if (inPlace && !isDeletableKeyOf(inPlace, k)) continue;
			if (k in l) defineValue(l, k, kept);
			else l[k] = kept;
			continue;
		}
		const held = l[k];
		if (Object.is(held, kept)) continue;
		const joined = joinKept(data[k], held, kept);
		if (joined !== held) setOwnValue(l, k, joined);
	}
	if (inPlace) {
		for (const k of deletableKeysOf(l)) if (!hasOwn(r, k) && !isDeletableKeyOf(inPlace, k)) delete l[k];
	}
	return l;
};
function keepOwn(out, data) {
	for (let i = 2; i < arguments.length; i++) {
		const k = arguments[i];
		if (!hasOwn(out, k) && hasOwn(data, k)) setOwnValue(out, k, data[k]);
	}
}
var copyDeclared = (data, declared, changes) => {
	"use strict";
	let out = data;
	if (changes) for (let i = 0; i < changes.length; i += 3) {
		if (Object.is(changes[i + 2], changes[i + 1])) continue;
		if (out === data) out = copyOf(data);
		setOwnValue(out, changes[i], changes[i + 2]);
	}
	for (const k of [...Object.keys(data), ...Object.getOwnPropertySymbols(data)]) {
		if (declared.includes(k)) continue;
		if (out === data) out = copyOf(data);
		delete out[k];
	}
	if (out !== data) for (const k of declared) keepOwn(out, data, k);
	return out;
};
var mergeTransformed = (input, l, r) => {
	if (Object.is(r, input)) return l;
	if (!hasDomain(input, "object") || !hasDomain(l, "object") || !hasDomain(r, "object") || r instanceof TransformErrors) return r;
	const merged = copyOf(l);
	for (const k in input) if (!hasOwn(r, k)) delete merged[k];
	for (const k of Object.getOwnPropertySymbols(input)) if (!hasOwn(r, k)) delete merged[k];
	for (const k in r) if (!(k in input) || !Object.is(r[k], input[k])) setOwnValue(merged, k, r[k]);
	for (const k of Object.getOwnPropertySymbols(r)) if (!(k in input) || !Object.is(r[k], input[k])) setOwnValue(merged, k, r[k]);
	return merged;
};
var noBranches = [];
var InternalTraversal = class {
	constructor(root, config) {
		this.context = callContext;
		if (onContextRead) Object.defineProperty(this, "context", { get: onContextRead });
		this.path = [];
		this._errors = void 0;
		this.root = root;
		this.config = config;
		this.branches = noBranches;
		this.res = void 0;
		this.allowRes = void 0;
		this.isTree = true;
		this.tfdById = void 0;
		this.recv = root;
		this.recvAt = 0;
		this.chkOnly = false;
		this.retFrom = void 0;
	}
	/**
	* #### whether {@link currentBranch} (or the traversal root, outside a union) has one or more errors
	*/
	hasError() {
		return this.errN !== 0;
	}
	get currentBranch() {
		return this.branches.length === 0 ? void 0 : this.branches[this.branches.length - 1];
	}
	/** its result: the data, or its errors passed to `onFail` if it has any */
	fin(onFail) {
		if (this.hasError()) return onFail ? onFail(this._errors) : this._errors;
		return this.root;
	}
	/** how many errors the current union branch has, or the traversal has outside a union */
	get errN() {
		const branches = this.branches;
		return branches.length === 0 ? this._errors?.count ?? 0 : branches[branches.length - 1].errN;
	}
	get failFast() {
		return this.branches.length !== 0;
	}
	/** starts counting a union branch's errors */
	pushBr() {
		const branch = {
			error: void 0,
			errN: 0
		};
		if (this.branches === noBranches) this.branches = [branch];
		else this.branches.push(branch);
	}
	/** stops counting the innermost union branch's errors, returning it */
	popBr() {
		return this.branches.pop();
	}
	/**
	* @internal
	* Convenience for casting from InternalTraversal to Traversal
	* for cases where the extra methods on the external type are expected, e.g.
	* a morph or predicate.
	*/
	get external() {
		return this;
	}
	nodeError(input, data) {
		return this.addError({
			code: input.code,
			path: this.path.slice(),
			data,
			expected: input.description
		});
	}
	/** @internal a validator's failure, as its errors take one */
	_e(data, code, expected, message, text) {
		const issue = {
			code,
			path: this.path.slice(),
			data,
			expected,
			message
		};
		text?.(issue);
		this.addError(issue);
		return this.failFast;
	}
	/** @internal a validator's key, as its errors enter one */
	_k(apply, data, key, expected, message, text) {
		this.path.push(key);
		const value = data[key];
		const stops = value === void 0 && arguments.length > 3 && !(key in data) ? this._e(data, "required", expected, message, text) : !apply(value, this);
		this.path.pop();
		return stops;
	}
	/** @internal */
	failsUnion(branches, site, data) {
		this.addError(issueAt(this.path, site, data, void 0));
		return this.failFast;
	}
	/** @internal */
	addError(error) {
		if (this.currentBranch) this.failBranch(error);
		else {
			const errors = errorsOf(this);
			if (errors._.length) errors._.push(error);
			else errors._ = [error];
		}
		return error;
	}
	/**
	* @internal adds the errors of a validator called with this traversal,
	* returning its own
	*/
	piped(errors) {
		const target = errorsOf(this);
		if (target._merge) target._merge(errors, this.path);
		else for (const issue of errors._) target._.push(issue._m ? issue._m(this.path) : notedAs(issue, {
			...issue,
			path: [...this.path, ...issue.path]
		}));
		return target;
	}
	/** @internal */
	createErrors() {
		return new Issues();
	}
	failBranch(error) {
		const branch = this.currentBranch;
		branch.error = error;
		branch.errN++;
	}
};
var Traversal = class extends InternalTraversal {
	/**
	* #### {@link ArkErrors} that will be part of this traversal's finalized result
	*
	* ✅ will always be empty for a valid traversal
	*/
	get errors() {
		return errorsOf(this);
	}
	/**
	* #### the data being validated or morphed
	*
	* ✅ the value at {@link path}, as transformed by any morphs that have already run
	*/
	get data() {
		let result = this.recv;
		for (let i = this.recvAt; i < this.path.length; i++) result = result?.[this.path[i]];
		return result;
	}
	/**
	* #### a string representing {@link path}
	*
	* @propString
	*/
	get propString() {
		return pathOf(this);
	}
	/**
	* #### add an {@link ArkError} and return `false`
	*
	* ✅ useful for predicates like `.narrow`
	* ✅ `{ message: "Enter a valid email" }` is the whole sentence an issue says
	* 🔗 to say what the value must be, as `must be even`, pass `"even"` to {@link mustBe}
	*/
	reject(input) {
		this.raise(input);
		return false;
	}
	/**
	* #### add an {@link ArkError} from a description and return `false`
	*
	* ✅ useful for predicates like `.narrow`
	* 🔗 equivalent to {@link reject}({ expected })
	*/
	mustBe(expected) {
		this.raise(expected);
		return false;
	}
	error(input) {
		this.retFrom ??= errorsOf(this).count;
		return this.raise(input);
	}
	raise(input) {
		throwOnProblem(input);
		const supplied = typeof input === "object" ? input : { expected: input };
		const code = supplied.code ?? "predicate";
		const issue = {
			code,
			path: [
				...supplied.prefixPath ?? [],
				...supplied.path ?? this.path,
				...supplied.relativePath ?? []
			],
			data: "data" in supplied ? supplied.data : this.data,
			expected: supplied.expected ?? supplied.description ?? (code === "predicate" || supplied.morph ? describePredicate(supplied) : "valid")
		};
		if (supplied.message !== void 0) issue.message = supplied.message;
		else if (supplied.cause !== void 0 && supplied.morph) try {
			issue.message = `must be ${issue.expected} (${String(supplied.cause)})`;
		} catch {}
		else if (supplied.actual) issue.message = `must be ${issue.expected} (was ${supplied.actual})`;
		if (raisesLabeled(this, supplied)) {
			issue.message = `${this.lbl} ${issue.message ?? messageOf(issue)}`;
			labeledIssue(issue, this.lbl);
		}
		return this.addError(issue);
	}
};
var raisesLabeled = (ctx, supplied) => ctx.lbl !== void 0 && (supplied.code ?? "predicate") === "predicate" && supplied.message === void 0 && supplied.path === void 0 && supplied.relativePath === void 0 && supplied.prefixPath === void 0;
var raisesAsNode = /* @__PURE__ */ new WeakSet();
var saysOf = (meta, callback) => {
	if (!raisesAsNode.has(callback)) return;
	const says = typeof meta.message === "string" ? { message: meta.message } : void 0;
	return meta.keyword === void 0 && meta.description !== void 0 ? {
		...says,
		description: meta.description,
		meta: {}
	} : says;
};
var throwOnProblem = (input) => {
	if (typeof input === "object" && "problem" in input) throwError(removedProblemMessage);
};
var errorsOf = (ctx) => ctx._errors ??= ctx.createErrors();
var applyRejected = (node, data, config, onFail, ctor) => {
	const ctx = new ctor(data, config);
	node.tApply(data, ctx);
	return ctx.fin(onFail);
};
var receive = (ctx, data) => {
	ctx.recv = data;
	ctx.recvAt = ctx.path.length;
};
var describePredicate = (ctx) => {
	const fn = ctx.predicate ?? ctx.morph;
	return `valid according to ${fn && functionNameOf(fn) || "an anonymous predicate"}`;
};
var tryMorph = (morph) => (In, ctx) => {
	try {
		return morph(In, ctx);
	} catch (cause) {
		return ctx.error({
			code: "predicate",
			morph,
			cause
		});
	}
};
var execMorph = (regex) => (s) => regex.exec(s);
var callMorph = (ctx, morph, data, label) => {
	const { recv, recvAt, lbl } = ctx;
	receive(ctx, data);
	ctx.retFrom = void 0;
	if (label !== void 0) ctx.lbl = label;
	let result;
	try {
		result = morph(data, ctx);
	} finally {
		ctx.recv = recv;
		ctx.recvAt = recvAt;
		if (label !== void 0) ctx.lbl = lbl;
	}
	return ctx.retFrom === void 0 ? result : returned(ctx, result);
};
var returned = (ctx, result) => typeof result === "object" && ctx._errors._.includes(result, ctx.retFrom) ? ctx._errors : result;
var transform = (ctx, node, data) => node.tfsById ? transformResolution(ctx, node.id, data, node.tTransform, node) : transformAcyclic(ctx, node, data);
var transformAcyclic = (ctx, node, data) => transformed(ctx, node.tTransform(data, ctx), data);
var transformed = (ctx, result, data) => {
	if (!(result instanceof TransformErrors)) return result;
	addMorphErrs(ctx, result);
	return data;
};
var pipeOf = (node) => node.hasAlias ? pipe : pipeAcyclicOf(node);
var pipeAcyclicOf = (node) => node.tfs ? pipeTransformed : node.allowsCtx || node.reportsPred ? pipeChecked : pipeApplied;
var pipeChecked = (ctx, node, data) => allowsPiped(ctx, node, data) ? data : errorsOf(ctx);
var pipeApplied = (ctx, node, data) => {
	if (node.allows(data)) return data;
	node.tApply(data, ctx);
	return errorsOf(ctx);
};
var pipeTransformed = (ctx, node, data) => allowsPiped(ctx, node, data) ? transformPiped(ctx, node, data, transformAcyclic) : errorsOf(ctx);
var pipe = (ctx, node, data) => {
	if (!node.hasAlias) return pipeAcyclicOf(node)(ctx, node, data);
	if (!node.allows(data)) {
		applyPipedResolution(ctx, node, data);
		return errorsOf(ctx);
	}
	if (!node.tfs) return data;
	const { tfdById, isTree } = ctx;
	ctx.tfdById = void 0;
	ctx.isTree = true;
	const result = transformPiped(ctx, node, data, transform);
	ctx.tfdById = tfdById;
	ctx.isTree = isTree;
	return result;
};
var allowsPiped = (ctx, node, data) => {
	if (node.allowsCtx || node.reportsPred) return applyPiped(ctx, node, data);
	if (node.allows(data)) return true;
	applyPiped(ctx, node, data);
	return false;
};
var transformPiped = (ctx, node, data, transformNode) => {
	const { recv, recvAt } = ctx;
	const errN = ctx.errN;
	const result = transformNode(ctx, node, data);
	ctx.recv = recv;
	ctx.recvAt = recvAt;
	return ctx.errN > errN ? errorsOf(ctx) : result;
};
var applyPiped = (ctx, node, data) => {
	const errN = ctx.errN;
	const { recv, recvAt, chkOnly } = ctx;
	receive(ctx, data);
	ctx.chkOnly = true;
	node.tApply(data, ctx);
	ctx.chkOnly = chkOnly;
	ctx.recv = recv;
	ctx.recvAt = recvAt;
	return ctx.errN === errN;
};
var applyPipedResolution = (ctx, node, data) => {
	const { recv, recvAt, chkOnly } = ctx;
	receive(ctx, data);
	ctx.chkOnly = true;
	const piped = traversalOf(ctx, data);
	piped.chkOnly = true;
	const { _errors } = applyCyclic(node, data, piped);
	if (_errors) addErrors(ctx, _errors);
	ctx.chkOnly = chkOnly;
	ctx.recv = recv;
	ctx.recvAt = recvAt;
};
var transformsValid = (ctx) => ctx.branches.length === 0 && !ctx.chkOnly;
var transformedInApply = (ctx, result) => {
	if (result instanceof TransformErrors) addMorphErrs(ctx, result);
};
var transformIfAllowed = (ctx, node, data) => {
	if (!transformsValid(ctx)) return false;
	if (node.hasAlias) {
		const untracked = allowsAcyclic(node, data);
		if (!(untracked ?? allowsInTraversal(node, data, traversalOf(ctx, data)))) return false;
		ctx.isTree = untracked === void 0;
		ctx.tfdById = void 0;
	} else if (!allowsInBranch(ctx, node, data)) return false;
	transformedInApply(ctx, transform(ctx, node, data));
	return true;
};
var allowsInBranch = (ctx, node, data) => node.checksCtx ? allowsInBranchBy(ctx, node.tAllows, data, node) : node.allows(data);
var silentCtx = {
	mustBe: () => false,
	reject: () => false,
	get context() {
		return onContextRead ? onContextRead() : callContext;
	}
};
var callContext;
var inContext = (context, run) => {
	const outer = callContext;
	callContext = context;
	try {
		return run();
	} finally {
		callContext = outer;
	}
};
var onContextRead;
var readingContextWith = (onRead, run) => {
	const outer = onContextRead;
	onContextRead = onRead;
	try {
		return run();
	} finally {
		onContextRead = outer;
	}
};
var withContextOf = (t, context) => {
	const standard = t["~standard"];
	const bound = Object.assign((data) => inContext(context, () => t(data)), {
		assert: (data) => inContext(context, () => t.assert(data)),
		allows: (data) => inContext(context, () => t.allows(data))
	});
	if (standard) Object.defineProperty(bound, "~standard", {
		value: Object.defineProperties({}, {
			...Object.getOwnPropertyDescriptors(standard),
			validate: {
				value: (value, options) => inContext(context, () => standard.validate(value, options)),
				enumerable: true
			}
		}),
		enumerable: true
	});
	return bound;
};
var allowsInBranchBy = (ctx, allows, data, node) => {
	const pathLength = ctx.path.length;
	const outerAllowRes = ctx.allowRes;
	ctx.pushBr();
	try {
		const allowed = allows.call(node, data, ctx);
		return ctx.currentBranch.errN === 0 && allowed;
	} finally {
		ctx.popBr();
		if (ctx.path.length !== pathLength) ctx.path.length = pathLength;
		if (!outerAllowRes) ctx.allowRes = void 0;
	}
};
var disallowed = () => false;
var rejectedBy;
var rejectedValue;
var rejected = (allows, value) => {
	if (typeof value === "string") {
		rejectedBy = allows;
		rejectedValue = value;
	}
	return false;
};
var rejects = (allows, value) => {
	if (value !== rejectedValue || allows !== rejectedBy) return !allows(value);
	rejectedBy = rejectedValue = void 0;
	return true;
};
var minStickyLength = 16;
var maxShortAsciiLength = 12;
var minSwarLength = 256;
var swarChunkBytes = 16380;
var swarWasmChunkBytes = 65532;
var swarSignMask = -0x7f7f7f80;
var swarWasmBytes = /* @__PURE__ */ new Uint8Array([
	0,
	97,
	115,
	109,
	1,
	0,
	0,
	0,
	1,
	8,
	1,
	96,
	3,
	127,
	127,
	127,
	1,
	127,
	3,
	2,
	1,
	0,
	5,
	3,
	1,
	0,
	1,
	7,
	9,
	2,
	1,
	109,
	2,
	0,
	1,
	102,
	0,
	0,
	10,
	157,
	2,
	1,
	154,
	2,
	2,
	2,
	127,
	2,
	123,
	32,
	1,
	253,
	15,
	33,
	5,
	32,
	2,
	253,
	15,
	33,
	6,
	32,
	0,
	65,
	128,
	1,
	79,
	4,
	64,
	32,
	0,
	65,
	255,
	0,
	107,
	33,
	4,
	3,
	64,
	32,
	3,
	253,
	0,
	4,
	0,
	32,
	5,
	253,
	113,
	32,
	6,
	253,
	40,
	32,
	3,
	253,
	0,
	4,
	16,
	32,
	5,
	253,
	113,
	32,
	6,
	253,
	40,
	253,
	80,
	32,
	3,
	253,
	0,
	4,
	32,
	32,
	5,
	253,
	113,
	32,
	6,
	253,
	40,
	32,
	3,
	253,
	0,
	4,
	48,
	32,
	5,
	253,
	113,
	32,
	6,
	253,
	40,
	253,
	80,
	253,
	80,
	32,
	3,
	253,
	0,
	4,
	64,
	32,
	5,
	253,
	113,
	32,
	6,
	253,
	40,
	32,
	3,
	253,
	0,
	4,
	80,
	32,
	5,
	253,
	113,
	32,
	6,
	253,
	40,
	253,
	80,
	32,
	3,
	253,
	0,
	4,
	96,
	32,
	5,
	253,
	113,
	32,
	6,
	253,
	40,
	32,
	3,
	253,
	0,
	4,
	112,
	32,
	5,
	253,
	113,
	32,
	6,
	253,
	40,
	253,
	80,
	253,
	80,
	253,
	80,
	253,
	83,
	4,
	64,
	65,
	0,
	15,
	11,
	32,
	3,
	65,
	128,
	1,
	106,
	34,
	3,
	32,
	4,
	73,
	13,
	0,
	11,
	11,
	32,
	3,
	65,
	16,
	106,
	32,
	0,
	77,
	4,
	64,
	32,
	0,
	65,
	15,
	107,
	33,
	4,
	3,
	64,
	32,
	3,
	253,
	0,
	4,
	0,
	32,
	5,
	253,
	113,
	32,
	6,
	253,
	40,
	253,
	83,
	4,
	64,
	65,
	0,
	15,
	11,
	32,
	3,
	65,
	16,
	106,
	34,
	3,
	32,
	4,
	73,
	13,
	0,
	11,
	11,
	32,
	3,
	32,
	0,
	73,
	4,
	64,
	3,
	64,
	32,
	3,
	45,
	0,
	0,
	32,
	1,
	107,
	32,
	2,
	75,
	4,
	64,
	65,
	0,
	15,
	11,
	32,
	3,
	65,
	1,
	106,
	34,
	3,
	32,
	0,
	73,
	13,
	0,
	11,
	11,
	65,
	1,
	11
]);
var repeatedPlans = /* @__PURE__ */ new WeakMap();
var asciiRangeOf = (atom, pattern) => {
	if (pattern.ignoreCase) return;
	if (atom === "\\d") return [48, 57];
	if (atom.length === 1) {
		if (atom === ".") return;
		const c = atom.charCodeAt(0);
		return c < 128 ? [c, c] : void 0;
	}
	if (!atom.startsWith("[") || !atom.endsWith("]") || atom[1] === "^") return;
	for (let i = 1; i < atom.length - 1; i++) {
		const c = atom.charCodeAt(i);
		if (c >= 128) return;
		if (c === 92) {
			const next = atom[++i];
			if (next !== "\\" && next !== "-" && next !== "]" && next !== "d") return;
		}
	}
	const single = new RegExp(`^${atom}$`, pattern.flags);
	let lo = -1;
	let hi = -1;
	for (let c = 0; c < 128; c++) if (single.test(String.fromCharCode(c))) {
		if (lo === -1) lo = c;
		else if (hi !== c - 1) return;
		hi = c;
	}
	return lo !== -1 ? [lo, hi] : void 0;
};
var makeRepeatedPlan = (pattern) => {
	const body = pattern.source.slice(1, -1);
	const flags = `${pattern.flags}y`;
	let atom;
	let min;
	if (body.endsWith("*")) {
		atom = body.slice(0, -1);
		min = 0;
	} else if (body.endsWith("+")) {
		atom = body.slice(0, -1);
		min = 1;
	} else {
		const brace = body.lastIndexOf("{");
		atom = body.slice(0, brace);
		min = +body.slice(brace + 1, -2);
	}
	const sticky = min > minStickyLength || pattern.unicode && min > 1 || atom.length > 32 ? new RegExp(body, flags) : new RegExp(`(?:${atom.repeat(16)})*${atom}*`, flags);
	const range = typeof TextEncoder === "function" ? asciiRangeOf(atom, pattern) : void 0;
	const lo = range ? range[0] : -1;
	const hi = range ? range[1] : -1;
	return {
		sticky,
		min,
		lo,
		hi,
		loM: lo >= 0 ? lo * 16843009 | 0 : 0,
		hiM: hi >= 0 ? (127 - hi) * 16843009 | 0 : 0
	};
};
var swarScan;
var initSwarScan = () => {
	const te = new TextEncoder();
	const wasm = globalThis.WebAssembly;
	if (wasm) try {
		const exports = new wasm.Instance(new wasm.Module(swarWasmBytes)).exports;
		const mem = new Uint8Array(exports.m.buffer);
		const scanWasm = exports.f;
		const scanWasmChunk = (s, len, lo, span) => te.encodeInto(s, mem).written === len && scanWasm(len, lo, span) === 1;
		return swarScan = (s, len, lo, hi) => {
			const span = hi - lo;
			if (len <= swarWasmChunkBytes) return scanWasmChunk(s, len, lo, span);
			for (let off = 0; off < len; off += swarWasmChunkBytes) {
				const chunk = s.slice(off, off + swarWasmChunkBytes);
				if (!scanWasmChunk(chunk, chunk.length, lo, span)) return false;
			}
			return true;
		};
	} catch {}
	const buf = /* @__PURE__ */ new Uint8Array(16384);
	const a = new Int32Array(buf.buffer);
	const scanSwarChunk = (s, len, lo, hi, loM, hiM) => {
		if (te.encodeInto(s, buf).written !== len) return false;
		const n32 = len >> 2;
		const end = n32 - 7;
		let i = 0;
		for (; i < end; i += 8) {
			const w0 = a[i];
			const w1 = a[i + 1];
			const w2 = a[i + 2];
			const w3 = a[i + 3];
			const w4 = a[i + 4];
			const w5 = a[i + 5];
			const w6 = a[i + 6];
			const w7 = a[i + 7];
			const b0 = w0 - loM | w0 + hiM | (w1 - loM | w1 + hiM);
			const b1 = w2 - loM | w2 + hiM | (w3 - loM | w3 + hiM);
			const b2 = w4 - loM | w4 + hiM | (w5 - loM | w5 + hiM);
			const b3 = w6 - loM | w6 + hiM | (w7 - loM | w7 + hiM);
			if ((b0 | b1 | (b2 | b3)) & swarSignMask) return false;
		}
		for (; i < n32; i++) {
			const w = a[i];
			if ((w - loM | w + hiM) & swarSignMask) return false;
		}
		for (let j = n32 << 2; j < len; j++) {
			const c = buf[j];
			if (c < lo || c > hi) return false;
		}
		return true;
	};
	return swarScan = (s, len, lo, hi, loM, hiM) => {
		if (len <= swarChunkBytes) return scanSwarChunk(s, len, lo, hi, loM, hiM);
		for (let off = 0; off < len; off += swarChunkBytes) {
			const chunk = s.slice(off, off + swarChunkBytes);
			if (!scanSwarChunk(chunk, chunk.length, lo, hi, loM, hiM)) return false;
		}
		return true;
	};
};
var matchesAsciiRangeSwar = (data, len, plan) => {
	const { lo, hi, loM, hiM } = plan;
	const c0 = data.charCodeAt(0);
	if (c0 < lo || c0 > hi) return false;
	return (swarScan ?? initSwarScan())(data, len, lo, hi, loM, hiM);
};
var lastRepeatedPat;
var lastRepeatedPlan;
var matchesRepeated = (pattern, data) => {
	const len = data.length;
	let plan;
	if (pattern === lastRepeatedPat) plan = lastRepeatedPlan;
	else {
		plan = repeatedPlans.get(pattern);
		if (!plan) {
			plan = makeRepeatedPlan(pattern);
			repeatedPlans.set(pattern, plan);
		}
		lastRepeatedPat = pattern;
		lastRepeatedPlan = plan;
	}
	if (plan.lo >= 0) {
		if (len < maxShortAsciiLength) {
			if (len < plan.min) return false;
			const { lo, hi } = plan;
			for (let i = 0; i < len; i++) {
				const c = data.charCodeAt(i);
				if (c < lo || c > hi) return false;
			}
			return true;
		}
		if (len >= minSwarLength) return len >= plan.min && matchesAsciiRangeSwar(data, len, plan);
	}
	if (len < minStickyLength) return pattern.test(data);
	const sticky = plan.sticky;
	sticky.lastIndex = 0;
	return sticky.test(data) && sticky.lastIndex === len;
};
var addErrors = (ctx, errors) => {
	if (errors === ctx._errors) return;
	const target = errorsOf(ctx);
	if (target._merge) target._merge(errors, ctx.path);
	else mergeIssues(target, errors, ctx.path);
};
var addMorphErrs = (ctx, errors, key) => {
	const { path, recv, recvAt } = ctx;
	for (const { reversedPath, result, data } of errors.entries) {
		ctx.path = [...path];
		if (key !== void 0) ctx.path.push(key);
		for (let i = reversedPath.length - 1; i >= 0; i--) ctx.path.push(reversedPath[i]);
		receive(ctx, data);
		addErrors(ctx, result);
	}
	ctx.path = path;
	ctx.recv = recv;
	ctx.recvAt = recvAt;
};
var transformResolution = (ctx, id, data, transform2, node) => {
	if (!ctx.isTree || !hasDomain(data, "object")) return transformed(ctx, transform2.call(node, data, ctx), data);
	const transformedByData = (ctx.tfdById ??= {})[id] ??= /* @__PURE__ */ new Map();
	if (transformedByData.has(data)) {
		const result2 = transformedByData.get(data);
		if (result2 !== transforming) return result2;
		const placeholder2 = isArray(data) ? [] : {};
		transformedByData.set(data, placeholder2);
		return placeholder2;
	}
	transformedByData.set(data, transforming);
	const result = transformed(ctx, transform2.call(node, data, ctx), data);
	const placeholder = transformedByData.get(data);
	if (placeholder === transforming || !canFill(placeholder, result)) {
		transformedByData.set(data, result);
		if (hasDomain(result, "object")) transformedByData.set(result, result);
		return result;
	}
	Object.defineProperties(placeholder, Object.getOwnPropertyDescriptors(result));
	transformedByData.set(placeholder, placeholder);
	return Object.setPrototypeOf(placeholder, Object.getPrototypeOf(result));
};
var Resolutions = class {
	seen = {};
	tracked = true;
	frames = void 0;
	depth = 0;
	/** how many nodes were entered while untracked, bounded so a cycle can't run forever */
	visits = 0;
	/** whether a failure was recorded, so untracked lookups still find it */
	hasFailed = false;
	/** how many resolutions were entered, numbering each */
	nEntered = 0;
	assumedFrom = Number.POSITIVE_INFINITY;
	assumed = void 0;
	/** the first reported invalid resolution reached */
	invalid = void 0;
};
var resolutionsOf = (ctx) => ctx.res ??= new Resolutions();
var allowResolutionsOf = (ctx) => ctx.allowRes ??= new Resolutions();
var enterResolution = (ctx, id, data) => enterResolutionIn(allowResolutionsOf(ctx), ctx, id, data);
var enterResolutionIn = (res, ctx, id, data) => {
	const states = res.tracked || res.hasFailed ? res.seen[id] : void 0;
	const state = states?.get(data);
	if (state !== void 0) {
		if (typeof state === "number") {
			if (state < res.assumedFrom) res.assumedFrom = state;
			return true;
		}
		if (typeof state === "boolean") return state;
		if (ctx.currentBranch) {
			ctx.failBranch(state.error);
			return false;
		}
		if (state.reported) {
			res.invalid ??= state;
			return false;
		}
	}
	if (!res.tracked && (res.depth >= 64 || ++res.visits > 1e3)) throw untrackedBound;
	const frame = (res.frames ??= [])[res.depth++] ??= {
		id,
		data,
		entered: 0,
		errN: 0,
		outerInvalid: void 0,
		assumedOuter: 0,
		assumedLength: 0
	};
	frame.id = id;
	frame.data = data;
	frame.errN = ctx.errN;
	if (!res.tracked) return;
	(states ?? (res.seen[id] = /* @__PURE__ */ new Map())).set(data, ++res.nEntered);
	frame.entered = res.nEntered;
	frame.outerInvalid = res.invalid;
	res.invalid = void 0;
	frame.assumedOuter = res.assumedFrom;
	frame.assumedLength = (res.assumed ??= []).length;
	res.assumedFrom = Number.POSITIVE_INFINITY;
};
var exitResolution = (ctx, allowed) => exitResolutionIn(ctx.allowRes, ctx, allowed);
var exitResolutionIn = (res, ctx, allowed) => {
	const frame = res.frames[--res.depth];
	if (!res.tracked) return allowed ?? exitUntracked(res, ctx, frame);
	const invalid = res.invalid;
	res.invalid = frame.outerInvalid;
	const valid = (allowed ?? invalid === void 0) && ctx.errN === frame.errN;
	const data = frame.data;
	const states = res.seen[frame.id];
	if (typeof data === "object" ? data === null : typeof data !== "function") {
		res.assumedFrom = frame.assumedOuter;
		states.delete(data);
		return valid;
	}
	const state = valid || allowed === false ? valid : invalidResolution(ctx, invalid?.error);
	const assumedFrom = res.assumedFrom;
	res.assumedFrom = frame.assumedOuter;
	const assumed = res.assumed;
	if (valid && assumedFrom < frame.entered) {
		assumed.push(states, data);
		if (assumedFrom < res.assumedFrom) res.assumedFrom = assumedFrom;
		return true;
	}
	if (assumed.length !== frame.assumedLength) {
		for (let i = frame.assumedLength; i < assumed.length; i += 2) {
			const assumedStates = assumed[i];
			if (valid) assumedStates.set(assumed[i + 1], true);
			else assumedStates.delete(assumed[i + 1]);
		}
		assumed.length = frame.assumedLength;
	}
	states.set(data, state);
	if (typeof state === "object" && state.reported) res.invalid ??= state;
	return valid;
};
var exitUntracked = (res, ctx, frame) => {
	if (ctx.errN === frame.errN) return true;
	if (!hasDomain(frame.data, "object")) return false;
	(res.seen[frame.id] ??= /* @__PURE__ */ new Map()).set(frame.data, invalidResolution(ctx));
	res.hasFailed = true;
	return false;
};
var invalidResolution = (ctx, error = ctx.currentBranch?.error ?? lastOf(ctx._errors._i ?? ctx._errors._)) => ({
	error,
	reported: !ctx.currentBranch
});
var traversalOf = (ctx, data) => new ctx.constructor(data, ctx.config);
var lastOf = (array) => array[array.length - 1];
var transforming = /* @__PURE__ */ noSuggest("transforming");
var maxAliasVisits = 1e3;
var continuation;
var continuationConfig;
var aliasVisits = {
	count: 0,
	tracked: false,
	cfg: void 0,
	clear: () => {
		aliasVisits.tracked = false;
		continuation = void 0;
	},
	exceed: (data) => {
		aliasVisits.count += 64;
		if (aliasVisits.count > 1e3) {
			aliasVisits.count = Number.POSITIVE_INFINITY;
			return false;
		}
		aliasVisits.tracked = true;
		return continuation ??= new InternalTraversal(data, continuationConfig ?? aliasVisits.cfg);
	}
};
var untrackedBound = /* @__PURE__ */ noSuggest("untrackedBound");
var applyCyclic = (node, data, ctx) => {
	if (node.tfs) {
		applyResolution(node.trackedId, node, data, ctx);
		return ctx;
	}
	resolutionsOf(ctx).tracked = false;
	try {
		node.tApply(data, ctx);
	} catch (e) {
		if (e !== untrackedBound) throw e;
		ctx = traversalOf(ctx, data);
		applyResolution(node.trackedId, node, data, ctx);
	}
	return ctx;
};
var applyResolution = (id, node, data, ctx) => {
	const res = resolutionsOf(ctx);
	if (enterResolutionIn(res, ctx, id, data) !== void 0) return;
	node.tApply(data, ctx);
	exitResolutionIn(res, ctx);
};
var enterApplied = (ctx, id, data) => {
	const entered = enterResolutionIn(resolutionsOf(ctx), ctx, id, data);
	return entered === void 0 ? void 0 : entered || !ctx.failFast;
};
var exitApplied = (ctx, continues) => {
	exitResolutionIn(ctx.res, ctx);
	return continues;
};
var applyMember = (node, data, ctx, member = node) => member.hasAlias ? applyResolution(member.id, node, data, ctx) : node.tApply(data, ctx);
var applyValue = (node, data, ctx, tfs = true) => {
	if (node.tfs && (tfs && (node.hasMorph || node.hasAlias) ? transformIfAllowed(ctx, node, data) : allowsInBranch(ctx, node, data))) return;
	if (node.entersAlias) applyResolution(node.id, node, data, ctx);
	else node.tApply(data, ctx);
};
var inPlaceShapeOf = (node) => {
	const { applyInPlace, transformInPlace } = node.c;
	if (!applyInPlace && !transformInPlace) return node;
	const shape = Object.create(node);
	if (applyInPlace) Object.defineProperty(shape, "tApply", { value: applyInPlace });
	if (transformInPlace) Object.defineProperty(shape, "tTransform", { value: transformInPlace });
	return shape;
};
var allowsUntracked = (node, data) => {
	if (inProgress.definitions || inProgress.resolutions || node.checksCtx) return;
	const outerVisits = aliasVisits.count;
	const outerContinuation = continuation;
	const outerConfig = continuationConfig;
	aliasVisits.count = 0;
	continuation = void 0;
	continuationConfig = node.$.cfg;
	inProgress.cyclic++;
	try {
		const allowed = node.tAllows(data, 0);
		return aliasVisits.count > 1e3 ? void 0 : allowed;
	} finally {
		inProgress.cyclic--;
		aliasVisits.count = outerVisits;
		continuation = outerContinuation;
		continuationConfig = outerConfig;
	}
};
var allowsAcyclic = (node, data) => {
	if (inProgress.definitions || inProgress.resolutions || node.checksCtx) return;
	const outerTracked = aliasVisits.tracked;
	const outerVisits = aliasVisits.count;
	const outerContinuation = continuation;
	const outerConfig = continuationConfig;
	aliasVisits.tracked = false;
	aliasVisits.count = 0;
	continuation = void 0;
	continuationConfig = node.$.cfg;
	inProgress.cyclic++;
	try {
		const allowed = node.tAllows(data, 0);
		return aliasVisits.count > 1e3 || aliasVisits.tracked ? void 0 : allowed;
	} finally {
		inProgress.cyclic--;
		aliasVisits.tracked ||= outerTracked;
		aliasVisits.count = outerVisits;
		continuation = outerContinuation;
		continuationConfig = outerConfig;
	}
};
var allowsInContext = (node, data, config, ctor = Traversal) => allowsInTraversal(node, data, new ctor(data, config));
var allowsInTraversal = (node, data, ctx) => node.tAllows(data, ctx) && !ctx.hasError();
var canFill = (placeholder, result) => typeof result === "object" && result !== null && (isArray(placeholder) ? isArray(result) : objectKindOf(result) === void 0);
var travKey = (key, fn, ctx) => {
	if (!ctx || typeof ctx === "number") return fn();
	ctx.path.push(key);
	const result = fn();
	ctx.path.pop();
	return result;
};
var computeDefaultValueMorph = (key, value, defaultInput, node = value, isThunkInput = isThunk(defaultInput)) => {
	const thunk = isThunkInput ? defaultInput : void 0;
	const write = (data, v) => {
		setOwnValue(data, key, v);
		return data;
	};
	if (!thunk && !node.alters && !node.hasAlias) return (data) => write(data, defaultInput);
	if (!node.allowsCtx && !node.ctxMorph) return (data) => {
		const input = thunk ? thunk() : defaultInput;
		const output = value.traverse(input);
		if (output instanceof Issues) return new TransformErrors(output, input).addTo(void 0, key);
		return write(data, output);
	};
	let transformingDefault = false;
	return (data, ctx) => {
		if (transformingDefault) return data;
		if (!thunk && !node.tfs) return write(data, defaultInput);
		transformingDefault = true;
		try {
			write(data, travKey(key, () => value(thunk ? thunk() : defaultInput, ctx), ctx));
		} finally {
			transformingDefault = false;
		}
		return data;
	};
};
var registry = {
	version: "3.0.8",
	FileConstructor,
	inPlace: void 0,
	errorModes: void 0,
	encode: void 0,
	sets: void 0,
	kw: void 0,
	config: void 0,
	cfg: void 0,
	defaultConfig: void 0,
	ambient: void 0,
	nodesById: void 0,
	reached: void 0,
	deferDefaultCheck: void 0,
	eagerTypes: void 0,
	typeAttachments: void 0
};
var namesByResolution = /* @__PURE__ */ new Map();
var namesByUnregisteredObject = /* @__PURE__ */ new WeakMap();
var namesByUnregisteredSymbol = /* @__PURE__ */ new Map();
var nameCounts = /* @__PURE__ */ Object.create(null);
var register = (value) => {
	const existingName = namesByResolution.get(value);
	if (existingName) return existingName;
	const name = unregisteredNameOf(value) ?? nextName(value);
	registry[name] = value;
	namesByResolution.set(value, name);
	return name;
};
var registeredNameOf = (value) => namesByResolution.get(value);
var nameOf = (value) => {
	const existingName = namesByResolution.get(value) ?? unregisteredNameOf(value);
	if (existingName) return existingName;
	const name = nextName(value);
	try {
		namesByUnregisteredObject.set(value, name);
	} catch {
		namesByUnregisteredSymbol.set(value, name);
	}
	return name;
};
var unregisteredNameOf = (value) => namesByUnregisteredObject.get(value) ?? namesByUnregisteredSymbol.get(value);
var nextName = (value) => {
	const baseName = baseNameOf(value);
	let name = baseName;
	let count = nameCounts[baseName] ?? 0;
	while (isNameTaken(name) || name in registry) name = `${baseName}$${++count}`;
	nameCounts[baseName] = count;
	return name;
};
var isNameTaken = (name) => {
	if (name in nameCounts) return true;
	const counted = /^(.+)\$([1-9]\d*)$/.exec(name);
	return !!counted && Number(counted[2]) <= (nameCounts[counted[1]] ?? 0);
};
var holdsWeakly = typeof WeakRef === "function" && typeof FinalizationRegistry === "function";
var WeakCache = class {
	refs = /* @__PURE__ */ new Map();
	cleanup = holdsWeakly ? new FinalizationRegistry((key) => {
		if (!this.refs.get(key)?.deref()) this.refs.delete(key);
	}) : void 0;
	get(key) {
		return this.refs.get(key)?.deref();
	}
	set(key, value) {
		if (!this.cleanup) return this.pin(key, value);
		this.refs.set(key, new WeakRef(value));
		this.cleanup.register(value, key);
		return value;
	}
	pin(key, value) {
		this.refs.set(key, { deref: () => value });
		return value;
	}
	delete(key) {
		return this.refs.delete(key);
	}
	get size() {
		return this.refs.size;
	}
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-JTZQRDUE.js
var errorWriters = {
	actual: printKind,
	message: writeMessage
};
var errorWritersByCode = {
	after: { actual: describeCollapsibleDate },
	before: { actual: describeCollapsibleDate },
	divisor: {},
	domain: { actual: writeDomainActual },
	exactLength: { actual: writeLengthActual },
	max: { actual: writeRangeActual },
	maxLength: { actual: writeLengthActual },
	min: { actual: writeRangeActual },
	minLength: { actual: writeLengthActual },
	notEqual: { actual: writeNotEqualActual },
	notEqualLength: { actual: writeLengthActual },
	pattern: {},
	predicate: {
		expected: (ctx) => ctx.description ?? describePredicate(ctx),
		actual: (data, ctx) => ctx.morph ? `aborted due to error:
    ${describeCause(ctx.cause)}
` : printKind(data),
		message: function(ctx, info) {
			const locale = info;
			if (ctx.morph && ctx.cause !== void 0) try {
				return `must be ${ctx.expected} (${String(ctx.cause)})`;
			} catch {
				return `must be ${ctx.expected}`;
			}
			const message = ctx.cause === void 0 ? void 0 : keywordWriterOf(ctx, locale, "message");
			return message === void 0 ? locale.message(ctx, locale) : typeof message === "string" ? message : message(ctx, locale);
		}
	},
	proto: { actual: writeProtoActual },
	required: {
		expected: (ctx) => ctx.missingValueDescription,
		actual: () => "missing"
	},
	union: {
		expected: (ctx) => ctx.description ?? (ctx.errors.length ? writeListed(ctx.errors) : "never"),
		actual: (data, ctx) => actualAtPathOf(ctx) ?? printKind(data),
		message: (ctx, info) => listsErrors(ctx) ? ctx.expected : writeMessage(ctx, info)
	},
	unit: {
		actual: writeUnitActual,
		message: writeUnitMessage
	},
	undeclared: { expected: "removed" },
	discriminant: {
		expected: (e) => e.description ?? describeCases(e),
		actual: (data, e) => e.absent ? "missing" : e.discriminantKind === "domain" ? domainDescriptions[domainOf(data)] : printKind(data)
	}
};
var dataDescribers = /* @__PURE__ */ (function() {
	const describers = /* @__PURE__ */ new Set([errorWriters.actual]);
	for (const [code, writers] of Object.entries(errorWritersByCode)) {
		const actual = writers.actual;
		if (code !== "required" && typeof actual === "function") describers.add(actual);
	}
	return describers;
})();
var registerDescriber = (writer) => {
	dataDescribers.add(writer);
};
var describesData = (writer) => dataDescribers.has(writer);
var listsErrors = (ctx) => ctx.errors.length !== 0 && ctx.description === void 0 && ctx.meta?.expected === void 0;
var writtenKey = Symbol("written");
var localeKey = Symbol("locale");
var configKey = Symbol("config");
var writeIssues = function(errors) {
	const issues = errors._;
	if (errors[writtenKey] < issues.length) {
		const locale = selectedLocaleOf(errors);
		const config = errors[configKey];
		while (errors[writtenKey] < issues.length) writeError(issues[errors[writtenKey]++], config, locale);
	}
	return issues;
};
var hasInstance$1 = Function.prototype[Symbol.hasInstance];
var ArkErrors = class ArkErrors extends Issues {
	constructor(config) {
		super();
		this._init(config);
	}
	/** @internal resets the fields its constructor sets */
	_init(config) {
		this[writtenKey] = 0;
		this[localeKey] = void 0;
		this[configKey] = config;
	}
	get " arkKind"() {
		return "errors";
	}
	/**
	* Each error, in the order it was added, with its text written in the
	* locale selected when they were first read.
	*/
	get issues() {
		return serializableErrors(writeIssues(this));
	}
	/** @internal the first of issues, its text written alone */
	get _first() {
		return this._firstGrouped();
	}
	/**
	* @internal the first of issues, found with the rest. Counted as written,
	* so reading the rest doesn't write it again, which would note the line of
	* a union listing its errors from the message already written from its own
	* path, dropping the path before each error's
	*/
	_firstGrouped() {
		const first = this._[0];
		if (first && this[writtenKey] === 0) {
			writeError(first, this[configKey], selectedLocaleOf(this));
			this[writtenKey] = 1;
		}
		return first;
	}
	/**
	* A human-readable summary of all errors.
	*/
	get summary() {
		return summarize(writeIssues(this), selectedLocaleOf(this));
	}
	/**
	* Each error's JSON: what it says and where, without its data or any other
	* value only JavaScript holds, like its Type's `meta`.
	*/
	toJSON() {
		return this.issues.map(jsonOf);
	}
	/**
	* The summary in `locale`, or as configured without one.
	*/
	summaryIn(locale) {
		if (locale === void 0) return this.summary;
		const resolved = resolveLocale(locale);
		return summarize(this._.map((error) => writtenIn(error, resolved)), resolved);
	}
	/** @internal */
	_merge(merged, prefix) {
		if (hasInstance$1.call(ArkErrors, merged)) return mergeErrors(this, merged, prefix);
		const config = this[configKey];
		for (const issue of merged.issues) this._.push(issue._m ? errorOfIssue(issue._m(prefix), [], config) : errorOfIssue(issue, prefix, config));
	}
	/** @internal the config its errors are written with */
	get _config() {
		return this[configKey];
	}
	/** @internal the errors, without their text */
	get _i() {
		return this._;
	}
};
Object.defineProperty(ArkErrors, Symbol.hasInstance, { value(value) {
	return this === ArkErrors ? value instanceof Issues : hasInstance$1.call(this, value);
} });
var selectedLocaleOf = (errors) => errors[localeKey] ??= renderer?.select(errors[configKey]) ?? errors[configKey].locale;
var pathEquals = function(l, r) {
	if (l.length !== r.length) return false;
	for (let i = l.length - 1; i >= 0; i--) if (l[i] !== r[i]) return false;
	return true;
};
var errorOfIssue = function(issue, prefix, config) {
	const message = issue.message ?? messageOf(issue);
	const meta = {
		expected: issue.expected ?? message,
		message
	};
	const error = stampError({
		code: issue.code,
		path: [...prefix, ...issue.path],
		data: issue.data,
		meta,
		...issue.code === "union" && { errors: [] }
	}, config);
	if (!isCustomIssue(issue)) {
		templated.add(error);
		hasTemplated = true;
	}
	if (!prefix.length && issue._l !== void 0) noteLine(error, issue._l);
	if (issue._n !== void 0) labeledIssue(error, issue._n);
	return error;
};
var mergeErrors = (errors, merged, prefix) => {
	for (const error of merged._i) errors._.push(unwrittenError(error, prefix, errors._config));
};
var UnreadErrors = /* @__PURE__ */ (() => {
	class Unread {
		#node;
		#data;
		#ctor;
		#found;
		#first;
		constructor(node, data, config, ctor) {
			this[configKey] = config;
			this.#node = node;
			this.#data = data;
			this.#ctor = ctor;
		}
		get _() {
			if (!this.#found) {
				const config = this[configKey];
				const ctx = new this.#ctor(this.#data, config);
				this.#node.tApply(this.#data, ctx);
				if (!ctx.hasError()) ctx.reject(invalidInput());
				const found = ctx.fin(null)._;
				const first = this.#first;
				const locale = this[localeKey];
				this._init(config);
				if (first) {
					found[0] = first;
					this[writtenKey] = 1;
					this[localeKey] = locale;
				}
				this.#found = found;
				this.#node = this.#ctor = this.#data = void 0;
			}
			return this.#found;
		}
		get _first() {
			if (this.#first || this.#found) return this.#first ?? this._firstGrouped();
			const node = this.#node;
			const ctx = new (firstPathTraversalOf(this.#ctor))(this.#data, this[configKey], !revisitsPaths(node));
			node.tApply(this.#data, ctx);
			if (!ctx.hasError()) ctx.reject(invalidInput());
			const errors = ctx.fin(null);
			if (errors._.includes(skipped)) errors._ = errors._.filter((error) => error !== skipped);
			errors[localeKey] = selectedLocaleOf(this);
			return this.#first = errors._first;
		}
	}
	Object.setPrototypeOf(Unread.prototype, ArkErrors.prototype);
	Unread.prototype.constructor = ArkErrors;
	return Unread;
})();
var skipped = {};
var firstPathTraversals = /* @__PURE__ */ new WeakMap();
var firstPathTraversalOf = (Base) => {
	let FirstPath = firstPathTraversals.get(Base);
	if (FirstPath) return FirstPath;
	FirstPath = class extends Base {
		constructor(root, config, stopsElsewhere) {
			super(root, config);
			this.firstPath = void 0;
			this.stopsElsewhere = stopsElsewhere;
			this.left = false;
		}
		isElsewhere(key) {
			const first = this.firstPath;
			if (first === void 0 || this.branches.length !== 0) return false;
			if (this.left) return true;
			const path = this.path;
			if (first.length !== path.length + (key === void 0 ? 0 : 1)) return true;
			if (key !== void 0 && first[path.length] !== key) return true;
			for (let i = 0; i < path.length; i++) if (first[i] !== path[i]) return true;
			return false;
		}
		skip() {
			if (this.stopsElsewhere) this.left = true;
			super.addError(skipped);
			return this.left || this.failFast;
		}
		_at(site, data, key) {
			return this.isElsewhere(key) ? this.skip() : super._at(site, data, key);
		}
		_in(apply, data, key, missing, value) {
			const stops = super._in(apply, data, key, missing, value);
			if (this.stopsElsewhere && this.firstPath !== void 0 && this.path.length < this.firstPath.length && this.branches.length === 0) this.left = true;
			return stops || this.left;
		}
		failsUnion(branches, site, data) {
			return this.isElsewhere() ? this.skip() : super.failsUnion(branches, site, data);
		}
		addError(error) {
			if (this.branches.length === 0) {
				if (this.firstPath === void 0) this.firstPath = error.path;
				else if (this.left || !pathEquals(error.path, this.firstPath)) {
					this.skip();
					return error;
				}
			}
			return super.addError(error);
		}
	};
	firstPathTraversals.set(Base, FirstPath);
	return FirstPath;
};
var revisitsPathsByNode = /* @__PURE__ */ new WeakMap();
var revisitsPaths = function(node) {
	let revisits = revisitsPathsByNode.get(node);
	if (revisits === void 0) {
		revisits = node.hasAlias || node.references.some((reference2) => reference2.is("index"));
		revisitsPathsByNode.set(node, revisits);
	}
	return revisits;
};
var applyUnread = function(node, data, config, onFail, ctor) {
	if (node.userCode || node.alters) return applyRejected(node, data, config, onFail, ctor);
	const errors = new UnreadErrors(node, data, config, ctor);
	return onFail ? onFail(errors) : errors;
};
var SiteTraversal = class extends Traversal {
	/** @internal */
	_at(site, data, key) {
		this.addError(issueAt(this.path, site, data, key));
		return this.failFast;
	}
	/** @internal */
	_in(apply, data, key, missing, value) {
		if (value === void 0) value = data[key];
		if (value === void 0 && missing && !(key in data)) return this._at(missing, data, key);
		this.path.push(key);
		const continues = apply(value, this);
		this.path.pop();
		return !continues;
	}
};
var { _at, _in } = SiteTraversal.prototype;
var siteTraversalOf = (ctx) => {
	if (!("_at" in ctx)) Object.assign(ctx, {
		_at,
		_in
	});
	return ctx;
};
var ArkTraversal = class extends SiteTraversal {
	createErrors() {
		return new ArkErrors(this.config);
	}
	nodeError(input, data) {
		return this.addError(errorOfNodeContext(input, pathAt(this.path), data, this.config));
	}
	_at(site, data, key) {
		const value = key === void 0 ? data : data[key];
		const missing = key !== void 0 && value === void 0 && site.m && !(key in data);
		const context = missing ? site.m : site.v;
		let build = missing ? site.mb : site.vb;
		if (build === void 0) {
			build = builderOf(context, this.config);
			if (build) {
				if (missing) site.mb = build;
				else site.vb = build;
			}
		}
		this.addError(errorBuiltBy(build, context, pathAt(this.path, key), missing ? data : value, this.config));
		return this.failFast;
	}
	failsUnion(branches, site, data) {
		const errors = branches.map((branch) => {
			this.pushBr();
			branch(data, this);
			return this.popBr().error;
		});
		errorFromUnion(this, errors, site.meta, data);
		return this.failFast;
	}
	raise(input) {
		throwOnProblem(input);
		const errCtx = typeof input === "object" ? input.code ? { ...input } : {
			...input,
			code: "predicate"
		} : {
			code: "predicate",
			expected: input
		};
		if (!("data" in errCtx)) errCtx.data = this.data;
		if (errCtx.code !== "predicate" && errCtx.expected === void 0 && errCtx.description === void 0 && errCtx.morph === void 0) errCtx.expected = "valid";
		const meta = errCtx.meta;
		if (meta && (meta.expected !== void 0 || meta.actual !== void 0 || meta.message !== void 0)) {
			const { expected, actual, message, ...rest } = meta;
			errCtx.meta = rest;
		}
		if (raisesLabeled(this, errCtx)) errCtx.meta = {
			label: this.lbl,
			...errCtx.meta
		};
		return errorFromContext(this, errCtx);
	}
};
var errorFromContext = (ctx, input) => ctx.addError(errorOfContext(input, ctx.path, ctx.config));
var errorFromNodeAt = function(ctx, context, relativePath, data) {
	return ctx.addError(errorOfNodeContext(context, relativePath.length > 1 ? [...ctx.path, ...relativePath] : pathAt(ctx.path, relativePath[0]), data, ctx.config));
};
var errorFromUnion = function(ctx, errors, meta, data) {
	const path = pathAt(ctx.path);
	const flat = flattenUnion(errors);
	const isDescribed = meta.description !== void 0 && meta.keyword === void 0;
	const atBases = !isDescribed && meta.expected === void 0 && meta.message === void 0 && flat.length !== 0 && flat.every((e) => failsAtBasis(e, path));
	const error = stampError({
		data,
		path,
		code: "union",
		errors: atBases ? [] : flat,
		meta: atBases && meta.actual !== void 0 ? {
			...meta,
			actual: ""
		} : meta,
		...isDescribed && { description: meta.description }
	}, ctx.config);
	if (atBases) basesByUnion.set(error, flat);
	return ctx.addError(error);
};
var basesByUnion = /* @__PURE__ */ new WeakMap();
var failsAtBasis = (error, path) => (error.code === "domain" || error.code === "proto" || error.code === "unit") && pathEquals(error.path, path);
var invalidInput = () => ({
	expected: "valid",
	message: "is invalid"
});
var isInvalidInput = (input) => input?.message === "is invalid" && input.expected === "valid";
var errorOfContext = function(input, basePath, config) {
	const { relativePath, prefixPath } = input;
	let error;
	if (!("path" in input) && !("relativePath" in input) && !("prefixPath" in input) && !("propString" in input)) error = {
		data: input.data,
		path: [...basePath],
		...input
	};
	else {
		const path = [...input.path ?? basePath];
		if (relativePath) path.push(...relativePath);
		if (prefixPath) path.unshift(...prefixPath);
		error = {
			data: input.data,
			path
		};
		for (const k in input) if (!(k in pathKeys)) error[k] = input[k];
		assignSymbols(error, input);
	}
	if (input.code === "union") {
		const flat = flattenUnion(input.errors);
		error.errors = !prefixPath && !relativePath ? flat : flat.map((e) => {
			const copy = unwrittenError(e);
			copy.path = conflatenateAll(prefixPath, e.path, relativePath);
			return copy;
		});
	}
	return stampError(error, config, input);
};
var assignSymbols = (target, source) => {
	for (const k of Object.getOwnPropertySymbols(source)) target[k] = source[k];
};
var flattenUnion = function(errors) {
	const flat = [];
	for (const inner of errors) if (inner.code !== "union" || !inner.errors.length) appendError(flat, inner);
	else for (const e of inner.errors) appendError(flat, e);
	return flat;
};
var appendError = (errors, error) => {
	if (!errors.includes(error)) errors.push(error);
};
var pathKeys = {
	data: 1,
	path: 1,
	relativePath: 1,
	prefixPath: 1,
	propString: 1
};
var errorOfNodeContext = (context, path, data, config) => errorBuiltBy(builderOf(context, config), context, path, data, config);
var errorBuiltBy = function(build, context, path, data, config) {
	return build ? build(context, path, data, stampError(new StampedFirst(), config)) : stampError({
		data,
		path,
		...context
	}, config);
};
var StampedFirst = function() {
	this.data = void 0;
	this.path = void 0;
};
StampedFirst.prototype = Object.prototype;
var builderOf = function(context, config) {
	let build = buildersByContext.get(context);
	if (!build && compileBuilder && !config.jitless) {
		build = compileBuilder(context);
		if (build) buildersByContext.set(context, build);
	}
	return build;
};
var buildersByContext = /* @__PURE__ */ new WeakMap();
var compileBuilder;
var registerBuilderCompiler = (compile) => {
	compileBuilder = compile;
};
var Identity = class {
	constructor(o) {
		return o;
	}
};
var Supplied = class {
	constructor(config, input) {
		this.config = config;
		this.input = input;
	}
};
var ErrorSource = class extends Identity {
	#source;
	constructor(error, source) {
		super(error);
		this.#source = source;
	}
	static of(error) {
		return #source in error ? error.#source : throwError(copiedErrorMessage);
	}
	static stamps(issue) {
		return #source in issue;
	}
};
var isArkError = (issue) => ErrorSource.stamps(issue);
var configOf = (error) => {
	const source = ErrorSource.of(error);
	return source instanceof Supplied ? source.config : source;
};
var inputOf$1 = (error) => {
	const source = ErrorSource.of(error);
	return source instanceof Supplied ? source.input : void 0;
};
var stampError = function(error, config, input) {
	new ErrorSource(error, input ? new Supplied(config, input) : config);
	initDescribedActual(error);
	return error;
};
var suppliedText = (error, slot) => inputOf$1(error)?.[slot];
var writtenLocales = /* @__PURE__ */ new WeakMap();
var writeError = function(error, config, locale) {
	if (locale !== config.locale) writtenLocales.set(error, locale);
	const code = error.code;
	if (code === "union") {
		writeAtPaths(error, config, locale);
		writeRelative(error, config, locale);
		return;
	}
	error.propString ??= stringifyPath(error.path);
	if (renderer && locale !== renderer.en) renderer.write(error, config, locale);
	else writeText(error, config, locale, code);
};
var noteLine = (error, line) => {
	Object.defineProperty(error, "_l", {
		value: line,
		configurable: true
	});
};
var writeRelative = function(error, config, locale) {
	if (error.code !== "union") return;
	for (const e of error.errors) writeRelative(e, config, locale);
	if (error.path.length === 0) return;
	if (isCustom(error)) {
		if (unconfigured(error, config)) error.expected = relativeTo(error, config, locale, error.message).expected;
		return;
	}
	if (error.code === "union" && listsErrors(error) && error._l === void 0) noteLine(error, error.message);
	const relative = relativeTo(error, config, locale);
	error.expected = relative.expected;
	error.message = relative.message;
};
var relativeTo = function(error, config, locale, message) {
	const relative = unwrittenError(error);
	unprefix(relative, error.path.length);
	if (message !== void 0) relative.message = message;
	writeAtPaths(relative, config, locale);
	return relative;
};
var sharing = /* @__PURE__ */ new WeakSet();
var hasSharing = false;
var templated = /* @__PURE__ */ new WeakSet();
var hasTemplated = false;
var asTemplated = function(error, line) {
	if (isArkError(error)) {
		templated.add(error);
		hasTemplated = true;
		if (line !== void 0) noteLine(error, line);
	} else if (line !== void 0) error._l = line;
	if (error.message?.startsWith("must be ")) error.expected = error.message.slice(8);
	else if (error.message === "is invalid") error.expected = "valid";
	else if (!isArkError(error) && error._l === void 0 && error.message !== void 0) {
		const path = pathOf(error);
		error._l = path ? `${path} ${error.message}` : error.message;
	}
	return error;
};
var asLabeled = function(error, label) {
	if (isArkError(error)) {
		templated.add(error);
		hasTemplated = true;
	}
	labeledIssue(error, label);
	const unlabeled = error.message?.slice(label.length + 1);
	if (unlabeled?.startsWith("must be ")) error.expected = unlabeled.slice(8);
	return error;
};
var isCustom = function(error) {
	if (hasTemplated && templated.has(error)) return false;
	if (hasSharing && error.code === "union" && sharing.has(error)) return true;
	const source = ErrorSource.of(error);
	let config;
	if (source instanceof Supplied) {
		if (source.input.message !== void 0) return !isInvalidInput(source.input);
		config = source.config;
	} else config = source;
	return configuredMessageOf(error) !== void 0 || configuresMessage(config, error.code);
};
var messagesDefaulted = /* @__PURE__ */ new WeakMap();
var lastDefaulted;
var defaultsMessages = function(config) {
	if (config === lastDefaulted) return true;
	let defaulted = messagesDefaulted.get(config);
	if (defaulted === void 0) {
		defaulted = true;
		let k;
		for (k in defaultConfig$1) {
			const writers = defaultConfig$1[k];
			if (typeof writers === "object" && writers !== null && "message" in writers && config[k]?.message !== writers.message) {
				defaulted = false;
				break;
			}
		}
		messagesDefaulted.set(config, defaulted);
	}
	if (defaulted) lastDefaulted = config;
	return defaulted;
};
var configuresMessage = (config, code) => !defaultsMessages(config) && config[code].message !== defaultConfig$1[code].message;
var isCustomError = (issue) => isArkError(issue) && isCustom(issue);
var configuredMessageOf = function(error) {
	const message = error.meta?.message;
	if (message !== void 0 || error.code !== "required") return message;
	const ofValue = error.valueMeta?.message;
	return typeof ofValue === "string" ? ofValue : void 0;
};
var errorLineOf = function(error, locale) {
	if (error.path.length === 0) return error.message;
	const listed = error._l;
	if (listed !== void 0) return listed;
	if (error._n !== void 0) return labeledPathOf(error) + error.message;
	const custom = isCustom(error) && !beginsAsOwn(error, locale);
	const line = locale.line;
	if (line === void 0 || line === writeLine) return `${error.propString}${custom ? ":" : ""} ${error.message}`;
	return line(custom ? {
		...error,
		custom
	} : error, locale);
};
var beginsAsOwn = function(error, locale) {
	return error.message.startsWith(locale.message === void 0 || locale.message === writeMessage ? messageOf(error) : locale.message({
		...error,
		actual: ""
	}, locale));
};
var unprefix = function(error, depth) {
	error.path = error.path.slice(depth);
	if (error.code === "union") for (const e of error.errors) unprefix(e, depth);
};
var writeAtPaths = function(error, config, locale) {
	if (locale !== config.locale) writtenLocales.set(error, locale);
	error.propString ??= stringifyPath(error.path);
	const bases = basesByUnion.get(error);
	if (bases && error.expected === void 0) {
		const expected = [];
		for (const e of bases) {
			writeError(e, config, locale);
			if (!expected.includes(e.expected)) expected.push(e.expected);
		}
		error.expected = locale.list(expected, "or");
	}
	if (error.code === "union") {
		for (const e of error.errors) {
			if (pathEquals(e.path, error.path)) e.propString ??= error.propString;
			writeAtPaths(e, config, locale);
		}
		const shared = error.message === void 0 && unconfigured(error, config) && sharedMessageOf(error.errors, locale);
		if (shared) {
			error.message = shared;
			sharing.add(error);
			hasSharing = true;
		}
		if (error.path.length !== 0 && error.expected === void 0 && error.message === void 0 && !unconfigured(error, config)) error.expected = relativeTo(error, config, locale, "").expected;
	}
	if (renderer && locale !== renderer.en) renderer.write(error, config, locale);
	else writeText(error, config, locale);
};
var unconfigured = function(error, config) {
	const message = configuredMessageOf(error);
	return message === void 0 ? !configuresMessage(config, error.code) : message === defaultConfig$1[error.code].message;
};
var sharedMessageOf = function(errors, locale) {
	let shared;
	for (const e of errors) {
		const text = configuredMessageOf(e) !== void 0 || suppliedText(e, "message") !== void 0 ? beginsAsOwn(e, locale) ? void 0 : e.message : e.code === "union" ? sharedMessageOf(e.errors, locale) : void 0;
		if (text === void 0 || shared !== void 0 && text !== shared) return;
		shared = text;
	}
	return shared;
};
var writeText = function(error, config, locale, code = error.code) {
	const writers = config[code];
	const meta = error.meta;
	let expected = error.expected;
	if (expected === void 0 || expected === null) {
		const configured = meta?.expected ?? writers.expected;
		error.expected = expected = typeof configured === "function" ? configured(error, locale) : configured;
	}
	let described = false;
	if (error.actual === void 0 || error.actual === null) {
		const configured = meta?.actual ?? writers.actual;
		if (typeof configured === "string") error.actual = configured;
		else {
			if (describesData(configured)) {
				describeUnwrittenActual(error);
				described = true;
			}
			error.actual = configured(error.data, error, locale);
		}
	}
	if (error.message === void 0 || error.message === null) {
		const message = meta?.message ?? (code === "required" ? configuredMessageOf(error) : void 0) ?? writers.message;
		error.message = message === writeMessage && described ? `must be ${expected}` : typeof message === "function" ? message(error, locale) : message;
		if (message === defaultConfig$1[code].message && (meta?.label !== void 0 || code === "required" || code === "union")) labelMessage(error, locale);
	}
};
var labelMessage = function(error, locale) {
	const label = labelOfValue(error);
	if (label === void 0) return;
	error.message = `${locale.verbatim(label)} ${error.message}`;
	labeledIssue(error, label);
};
var labelOfValue = function(error) {
	switch (error.code) {
		case "required": return error.valueMeta.label;
		case "undeclared": return;
		case "discriminant": return error.onKey ? void 0 : error.meta?.label;
		case "union": {
			if (listsErrors(error)) return;
			const bases = basesByUnion.get(error);
			return bases ? labelSharedBy(bases) : error.meta?.label;
		}
		default: return error.meta?.label;
	}
};
var renderer;
var defaultConfig$1;
var configureLocale = function(locale, base) {
	if (defaultConfig$1 !== base) {
		defaultConfig$1 = base;
		messagesDefaulted = /* @__PURE__ */ new WeakMap();
		lastDefaulted = void 0;
	}
	return locale === void 0 || locale === base.locale ? base.locale : throwError(unrenderedLocaleMessage);
};
var resolveLocale = function(locale) {
	if (typeof locale !== "object" || locale === null || Array.isArray(locale)) throwParseError(writeInvalidLocaleObjectMessage(locale));
	return locale;
};
var writeInvalidLocaleObjectMessage = (locale) => `Expected a Locale object like \`de\` from "arktype/locales/de" (was ${printable(locale)})`;
var writtenIn = function(error, locale) {
	const config = configOf(error);
	if (locale !== config.locale) return throwError(unrenderedLocaleMessage);
	const copy = unwrittenError(error);
	writeError(copy, config, locale);
	return copy;
};
var unwrittenError = function(error, prefix, config = configOf(error)) {
	const input = inputOf$1(error);
	const copy = {};
	for (const k in error) if (!(k in writtenKeys)) copy[k] = error[k];
	else if (k !== "propString" && input?.[k] !== void 0) copy[k] = input[k];
	if (input) assignSymbols(copy, input);
	copy.path = prefix ? [...prefix, ...error.path] : [...error.path];
	if (error.code === "union") copy.errors = error.errors.map((e) => unwrittenError(e, prefix, config));
	const stamped = stampError(copy, config, input);
	if (templated.has(error)) {
		templated.add(stamped);
		const line = error._l;
		if (!prefix && line !== void 0) noteLine(stamped, line);
		const label = error._n;
		if (label !== void 0) labeledIssue(stamped, label);
	}
	const bases = basesByUnion.get(error);
	if (bases) basesByUnion.set(stamped, bases.map((e) => unwrittenError(e, prefix, config)));
	return stamped;
};
var writtenKeys = {
	propString: 1,
	expected: 1,
	actual: 1,
	message: 1
};
var summarize = function(issues, locale) {
	if (issues.length === 1) return errorLineOf(issues[0], locale);
	let result = "";
	for (let i = 0; i < issues.length; i++) result += (i ? "\n" : "") + errorLineOf(issues[i], locale);
	return result;
};
var jsonOf = function(error) {
	return {
		code: error.code,
		path: error.path.map(jsonKeyOf$1),
		...error.expected !== void 0 && { expected: error.expected },
		message: error.message,
		...error.code === "union" && error.errors.length > 0 ? { errors: error.errors.map(jsonOf) } : {}
	};
};
var jsonKeyOf$1 = (k) => typeof k === "symbol" ? String(k) : k;
var errorsToJson = {
	value() {
		return this.map(jsonOf);
	},
	writable: true,
	configurable: true
};
var serializableErrors = (issues) => issues.toJSON ? issues : Object.defineProperty(issues, "toJSON", errorsToJson);
var unrenderedLocaleMessage = "import \"arktype/i18n\" to write errors in locales other than en";
var copiedErrorMessage = "Only errors validation returned can be written again, not copies";
var keywordPhraseOf = function(error, locale) {
	const keyword = error.meta?.keyword;
	return keyword === void 0 || !hasOwn(locale.keywordPhrases, keyword) ? void 0 : locale.keywordPhrases[keyword];
};
var keywordWriterOf = (error, locale, slot) => {
	const phrase = keywordPhraseOf(error, locale);
	return typeof phrase === "object" ? phrase[slot] : void 0;
};
var describeMissing = function(missing, locale) {
	const authored = authoredDescriptionOf(missing.meta);
	if (authored !== void 0) return locale.cite(authored);
	if (missing.code === "intersection") return locale.nouns.unknown;
	if (missing.code !== "union") return describeBasis(missing, locale);
	if (missing.branches.length === 0) return locale.nouns.never;
	if (isMissingBooleanPair(missing.branches)) return locale.nouns.boolean;
	return locale.list(describeEachMissing(missing, locale), "or");
};
var describeEachMissing = function(missing, locale) {
	if (missing.code !== "union" || authoredDescriptionOf(missing.meta) !== void 0 || missing.branches.length === 0 || isMissingBooleanPair(missing.branches)) return [describeMissing(missing, locale)];
	const branches = [];
	for (const branch of missing.branches) appendUnique(branches, describeMissing(branch, locale));
	return branches;
};
var customBasisDescriptionOf = function(basis) {
	if (basis.code !== "unit" && basis.code !== "proto" || basis.meta.keyword !== void 0 || basis.meta.expected !== void 0) return;
	const defaultDescription = defaultConfig$1[basis.code].description;
	return basis.description !== (typeof defaultDescription === "string" ? defaultDescription : defaultDescription(basis)) ? basis.description : void 0;
};
var describeBasis = function(basis, locale) {
	const custom = customBasisDescriptionOf(basis);
	return custom === void 0 ? locale.basis(basis, locale) : locale.cite(custom);
};
var isMissingBooleanPair = function(values) {
	return values.length === 2 && values.every((value) => value.code === "unit" && typeof value.unit === "boolean" && authoredDescriptionOf(value.meta) === void 0 && customBasisDescriptionOf(value) === void 0);
};
var actualAtPathOf = function(union) {
	let actual;
	for (const error of union.errors) {
		if (error.propString !== union.propString || actual !== void 0 && error.actual !== actual) return;
		actual = error.actual;
	}
	return actual;
};
var describeCause = (cause) => {
	try {
		return String(cause);
	} catch {
		return printable(cause);
	}
};
var _registryName = "$ark";
var suffix = 2;
while (_registryName in globalThis) _registryName = `$ark${suffix++}`;
var registryName = _registryName;
globalThis[registryName] = registry;
var $ark = registry;
var nodesById = new WeakCache();
$ark.nodesById = nodesById;
var ambientResolver = {};
var reference = (name) => `${registryName}.${name}`;
var registeredReference = (value) => reference(register(value));
var namedReference = (value) => reference(nameOf(value));
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-OHNMLHMK.js
var writeErrorBuilder = function(context) {
	let body = "error.data = data\nerror.path = path\n";
	for (const k in context) {
		const key = JSON.stringify(k);
		body += `error[${key}] = context[${key}]
`;
	}
	for (const k of writtenSlots) if (!(k in context)) body += `error.${k} = undefined
`;
	return `${body}return error
`;
};
var writtenSlots = [
	"propString",
	"expected",
	"actual",
	"message"
];
var buildersByShape = /* @__PURE__ */ new Map();
registerBuilderCompiler(function(context) {
	let shape = "";
	for (const k in context) shape += `${k}\0`;
	let build = buildersByShape.get(shape);
	if (!build) {
		build = tryJit(() => new DynamicFunction("context", "path", "data", "error", writeErrorBuilder(context)));
		if (build) buildersByShape.set(shape, build);
	}
	return build;
});
var refusesJit = false;
var canJit = (config) => !config.jitless && !refusesJit;
var tryJit = function(jit) {
	if (refusesJit) return;
	try {
		return jit();
	} catch (e) {
		if (!(e instanceof EvalError)) throw e;
		refusesJit = true;
	}
};
var CompiledFunction = class extends CastableBase {
	argNames;
	lines = [];
	get body() {
		return this.lines.join("");
	}
	/** how many lines it holds, to cut back to */
	get mark() {
		return this.lines.length;
	}
	/** what it wrote since mark */
	since(mark) {
		return this.lines.slice(mark).join("");
	}
	/** removes what it wrote since mark */
	cut(mark) {
		this.lines.length = mark;
		return this;
	}
	/** removes the line written at index */
	drop(index) {
		this.lines.splice(index, 1);
		return this;
	}
	/**
	* drops the declaration of `_p` written at index, which reads the path
	* its ctx is at, where nothing written since reads it: an Apply pushing
	* no key onto it can be passed errors sharing an empty one (see pathFree)
	*/
	dropUnreadPath(index) {
		return /\b_p\./.test(this.since(index + 1)) ? this : this.drop(index);
	}
	constructor(...args) {
		super();
		this.argNames = args;
		for (const arg of args) {
			if (arg in this) throw new Error(`Arg name '${arg}' would overwrite an existing property on FunctionBody`);
			this[arg] = arg;
		}
	}
	indentation = 0;
	indent() {
		this.indentation += 4;
		return this;
	}
	dedent() {
		this.indentation -= 4;
		return this;
	}
	prop(key, optional = false) {
		return compileLiteralPropAccess(key, optional);
	}
	index(key, optional = false) {
		return indexPropAccess(`${key}`, optional);
	}
	line(statement) {
		this.lines.push(`${" ".repeat(this.indentation)}${statement}
`);
		return this;
	}
	const(identifier, expression) {
		this.line(`const ${identifier} = ${expression}`);
		return this;
	}
	let(identifier, expression) {
		return this.line(`let ${identifier} = ${expression}`);
	}
	set(identifier, expression) {
		return this.line(`${identifier} = ${expression}`);
	}
	if(condition, then) {
		return this.block(`if (${condition})`, then);
	}
	elseIf(condition, then) {
		return this.block(`else if (${condition})`, then);
	}
	else(then) {
		return this.block("else", then);
	}
	/** Current index is "i" */
	for(until, body, initialValue = 0) {
		return this.loop(`for (let i = ${initialValue}; ${until}; i++)`, body);
	}
	/** Current key is "k" */
	forIn(object, body) {
		return this.loop(`for (const k in ${object})`, body);
	}
	loopDepth = 0;
	get checksKeysAllowsFirst() {
		return false;
	}
	loop(prefix, body) {
		this.loopDepth++;
		this.block(prefix, body);
		this.loopDepth--;
		return this;
	}
	block(prefix, contents, suffix = "") {
		this.line(`${prefix} {`);
		this.indent();
		contents(this);
		this.dedent();
		return this.line(`}${suffix}`);
	}
	return(expression = "") {
		return this.line(`return ${expression}`);
	}
	write(name = "anonymous", indent = 0) {
		return `${name}(${this.argNames.join(", ")}) { ${indent ? this.body.split("\n").map((l) => " ".repeat(indent) + `${l}`).join("\n") : this.body} }`;
	}
	compile() {
		return new DynamicFunction(...this.argNames, this.body);
	}
};
var compileSerializedValue = (value) => hasDomain(value, "object") || typeof value === "symbol" ? registeredReference(value) : serializePrimitive(value);
var compileLiteralPropAccess = function(key, optional = false) {
	if (typeof key === "string" && isDotAccessible(key)) return `${optional ? "?" : ""}.${key}`;
	return indexPropAccess(serializeLiteralKey(key), optional);
};
var serializeLiteralKey = (key) => typeof key === "symbol" ? registeredReference(key) : JSON.stringify(key);
var indexPropAccess = (key, optional = false) => `${optional ? "?." : ""}[${key}]`;
var expectedOf = (meta, description) => typeof meta.expected === "string" ? meta.expected : description;
var referenceCounts = /* @__PURE__ */ new WeakMap();
var referenceCountsOf = function(root) {
	let counts = referenceCounts.get(root);
	if (!counts) {
		counts = /* @__PURE__ */ Object.create(null);
		const byId = root.byId;
		for (const id in byId) for (const child of byId[id].children) counts[child.id] = (counts[child.id] ?? 0) + 1;
		referenceCounts.set(root, counts);
	}
	return counts;
};
var NodeCompiler = class extends CompiledFunction {
	trav;
	/** whether the traversal it compiles takes `ctx` */
	needsCtx;
	refs;
	/** whether the transform it compiles checks for errors a transformed child added */
	checksErrs = false;
	/**
	* the keys the data of an Apply written inside its parent's is at, below
	* the data of the function it's written in, as expressions: empty outside
	* one. A failure inside writes them as its path's literal, where a call
	* would push each onto its ctx's path and copy it
	*/
	relPath = [];
	inlineLabels = [];
	inlineCount = 0;
	/** the node whose traversal this writes, where units write it */
	root;
	/** set where an Apply written inside its parent's wrote a failure it can't write at relPath */
	inlineFails = false;
	constructor(ctx) {
		super("data", "ctx");
		this.trav = ctx.kind;
		this.needsCtx = ctx.needsCtx ?? true;
		this.refs = ctx.refs;
	}
	return(expression = "") {
		const label = this.inlineLabels[this.inlineLabels.length - 1];
		if (label === void 0) return super.return(expression);
		if (expression === true || expression === "true") return this.line(`break ${label}`);
		if (expression === false || expression === "false") return this.line("return false");
		return this.line(`if (!(${expression})) return false`).line(`break ${label}`);
	}
	/**
	* writes node's Apply of `value`, at `key` below data, inside the Apply
	* being written, where its compiler writes it there: returns whether it
	* did. Its data is a const of the block it's written in, so the Apply's
	* own reads of data read it
	*/
	inlineApply(node, value, key) {
		if (!this.inlinesApply?.(node) || !this.root || referenceCountsOf(this.root)[node.id] !== 1) return false;
		const mark = this.mark;
		const n = ++this.inlineCount;
		const priorFails = this.inlineFails;
		this.inlineFails = false;
		const literalKey = /^(?:"(?:[^"\\]|\\.)*"|\d+)$/.test(key);
		if (!literalKey) this.const(`_k${n}`, key);
		this.const(`_d${n}`, value);
		this.relPath.push(literalKey ? key : `_k${n}`);
		this.inlineLabels.push(`_l${n}`);
		this.block(`_l${n}:`, () => {
			this.const("data", `_d${n}`);
			node.compile(this);
			return this;
		});
		this.inlineLabels.pop();
		this.relPath.pop();
		const holds = !this.inlineFails && (this.holdsInlined?.(this.since(mark)) ?? false);
		this.inlineFails = priorFails;
		if (!holds) this.cut(mark);
		return holds;
	}
	/** what pushes key, below relPath, onto the path its ctx is at */
	pushPath(key) {
		return `_p.push(${[...this.relPath, key].join(", ")})`;
	}
	/** what pops what pushPath pushed */
	popPath() {
		return Array.from({ length: this.relPath.length + 1 }, () => "_p.pop()").join("; ");
	}
	/** fails a required key data lacks, read as `value` */
	failsMissing(key, value, expected) {
		return `runtime.failsKeyRead(ctx, data, ${key}, ${value}, "required", ${expected})`;
	}
	/** an expression calling node's traversal, or a referenced one's by id */
	inv(node, opts) {
		const arg = opts?.arg ?? this.data;
		if (typeof node === "string") return `${this.refToId(node, opts)}(${arg}, ${this.ctx})`;
		const kind = opts?.kind ?? this.trav;
		if (this.trav === "Transform" && kind === "Allows" && node.allowsCtx) return this.allows(node, arg);
		const reference = this.refToId(node.id, opts);
		if (kind === "Transform" && node.tfsById) return `${this.ref(transformResolution)}(${this.ctx}, "${this.nameOf(node.id)}", ${arg}, ${reference})`;
		return this.needsCtxFor(node, kind) ? `${reference}(${arg}, ${this.ctx})` : `${reference}(${arg})`;
	}
	allows(node, arg = this.data) {
		if (!node.allowsCtx) return this.inv(node, {
			arg,
			kind: "Allows"
		});
		return node.checksCtx ? `${this.ref(allowsInBranchBy)}(${this.ctx}, ${this.refToId(node.id, { kind: "Allows" })}, ${arg})` : `${this.ref(node)}.allows(${arg})`;
	}
	applyMember(node, member = node) {
		return member.hasAlias ? this.resolution(node, member.id) : this.inv(node);
	}
	resolution(node, id, arg = this.data) {
		const apply = this.traversal(node, "Apply");
		return `${this.ref(enterApplied)}(ctx, "${this.nameOf(id)}", ${arg}) ?? ${this.ref(exitApplied)}(ctx, ${apply}(${arg}, ctx))`;
	}
	refToId(id, opts) {
		const invokedKind = opts?.kind ?? this.trav;
		const base = `${this.nameOf(id)}${invokedKind}`;
		return opts?.bind ? `${base}.bind(${opts?.bind})` : base;
	}
	get directKeyApply() {
		return false;
	}
	nameOf(id) {
		return id;
	}
	prop(key, optional = false) {
		return typeof key === "symbol" ? indexPropAccess(this.ref(key), optional) : super.prop(key, optional);
	}
	serialize(value) {
		return hasDomain(value, "object") || typeof value === "symbol" ? this.ref(value) : serializePrimitive(value);
	}
	/** validates that a numeric literal interpolated into generated JS is a number */
	num(n) {
		if (typeof n !== "number") throwInternalError(`Expected a numeric literal (was ${typeof n})`);
		return `${n}`;
	}
	ref(value) {
		if (!this.refs) return registeredReference(value);
		let name = this.refs.get(value);
		if (name === void 0) this.refs.set(value, name = `r${this.refs.size}`);
		return name;
	}
	site(node) {
		return this.ref(node.failSite);
	}
	error(node, key, data = "data", value) {
		return this.failsSite(this.site(node), data, key, value);
	}
	failsSite(site, data, key, _value) {
		return `ctx._at(${site}, ${data}${key === void 0 ? "" : `, ${key}`})`;
	}
	failsEither(condition, site, otherwise, data, key) {
		return this.failsSite(`${condition} ? ${site} : ${otherwise}`, data, key);
	}
	failsIn(args, _opts) {
		return `ctx._in(${args})`;
	}
	passesIn(args, opts) {
		return `!${this.failsIn(args, opts)}`;
	}
	applied(key, value, missing) {
		return this.shortest || this.readsApplied ? missing === void 0 ? key : `${key}, ${missing}` : `${key}, ${missing ?? "void 0"}, ${value}`;
	}
	optionalKeyHolds(key, fails) {
		return `!(${key} in data) || !(${fails})`;
	}
	requiredKeyHolds(key, fails, missing) {
		return `${key} in data ? !(${fails}) : !${missing}`;
	}
	switch(on, cases, otherwise) {
		return this.block(`switch(${on})`, () => {
			for (const [i, [label, returned]] of cases.entries()) {
				const next = cases[i + 1];
				const fallsThrough = label !== "default" && next?.[0] !== "default" && next?.[1] === returned;
				this.line(fallsThrough ? `${label}:` : `${label}: return ${returned}`);
			}
			return this;
		}).return(otherwise);
	}
	needsCtxFor(node, kind = this.trav) {
		return this.trav === "Apply" || (kind === "Transform" ? node.tfCtx : node.allowsCtx);
	}
	rejectNullish(node) {
		return this.block("switch (data)", () => this.line(`case null: case undefined: return ${this.rejection(node)}`));
	}
	rejection(node) {
		return this.trav === "Allows" && !this.shortest && node.tfs ? `${this.ref(disallowed)}()` : "false";
	}
	initErrCount() {
		return this.const("errN", "ctx.errN");
	}
	travKey(keyExpr, accessExpression, node) {
		const fails = this.keyFails(keyExpr, accessExpression, node);
		if (fails !== void 0) return this.if(fails, () => this.return(false));
		if (this.trav === "Apply") return this.applyKey(keyExpr, accessExpression, node);
		if (this.loopDepth > 0 && isRefinedPattern(node)) {
			const allows = this.traversal(node, "Allows");
			return this.const("value", accessExpression).if(`!${allows}(value)`, () => this.return(`${this.ref(rejected)}(${allows}, value)`));
		}
		this.line(`${this.ctx}.path.push(${keyExpr})`);
		this.check(node, { arg: accessExpression });
		return this.line(`${this.ctx}.path.pop()`);
	}
	keyFails(key, value, node) {
		if (this.trav !== "Apply") {
			const condition2 = node.jsCond?.(this, value);
			if (condition2 !== void 0) return `!(${condition2})`;
			if (this.loopDepth > 0 && isRefinedPattern(node) || node.allowsCtx && node.checksCtx) return;
			return `!${this.inv(node, { arg: value })}`;
		}
		if (node.hasMorph || node.hasAlias) return;
		if (node.tfs && node.allowsCtx && node.checksCtx) return;
		const checksAllowsFirst = node.tfs || (this.loopDepth > 0 || this.checksKeysAllowsFirst && !node.is("union") || node.is("union") && !node.discriminant) && isDecidedByAllows(node);
		const condition = node.is("union") && !checksAllowsFirst ? void 0 : node.jsCond?.(this, value);
		if (condition !== void 0 && !node.is("union")) return `!(${condition}) && ${this.error(node, key)}`;
		const allows = !checksAllowsFirst ? "" : isRefinedPattern(node) ? `${this.ref(rejects)}(${this.traversal(node, "Allows")}, ${value}) && ` : condition === void 0 ? `!${this.allows(node, value)} && ` : `!(${condition}) && `;
		if (checksAllowsFirst && isRefinedBasis(node)) return `${allows}${this.failsEither(node.basis.jsCond(this, value), this.site(node.preStruct[0]), this.site(node.basis), "data", key)}`;
		return `${allows}${this.failsIn(`${this.traversal(node, "Apply")}, ${this.data}, ${this.applied(key, value)}`, {
			checked: !!checksAllowsFirst,
			allows: checksAllowsFirst || node.allowsCtx ? void 0 : this.allows(node, value)
		})}`;
	}
	applyKey(key, value, node) {
		const apply = node.entersAlias && node.hasAlias ? `(${this.resolution(node, node.id, value)})` : this.inv(node, { arg: value });
		const fails = () => this.line("ctx.path.pop()").return(false);
		this.line(`ctx.path.push(${key})`);
		if (!node.hasAlias) this.if(`${this.ref(transformsValid)}(ctx) && ${this.allows(node, value)}`, () => this.line(`${this.ref(transformedInApply)}(ctx, ${this.inv(node, {
			arg: value,
			kind: "Transform"
		})})`)).elseIf(`!${apply}`, fails);
		else this.if(node.tfs ? `!(${this.ref(transformIfAllowed)}(ctx, ${this.ref(node)}, ${value}) || ${apply})` : `!${apply}`, fails);
		return this.line("ctx.path.pop()");
	}
	initTf(transformedChildren) {
		this.checksErrs = transformedChildren.some((child) => child.hasMorph || child.tfCtx);
		if (!this.checksErrs) return this;
		return this.needsCtx ? this.initErrCount() : this.line("let failed");
	}
	tfKey(name, input, steps, opts) {
		const nodes = steps.map((step) => step.node);
		const keyExpr = opts?.keyExpr;
		const pathKeyExpr = opts?.pathKeyExpr ?? keyExpr;
		const assign = (assignee, node, arg) => {
			const pushesKey = pathKeyExpr !== void 0 && node.tfCtx;
			if (pushesKey) this.line(`${this.ctx}.path.push(${pathKeyExpr})`);
			const transformed = arg === input ? this.inv(node, { arg }) : `${arg} === ${input} || ${this.ref(node)}.allows(${arg}) ? ${this.inv(node, { arg })} : ${this.ref(mergeTransformed)}(${input}, ${arg}, ${this.inv(node, { arg: input })})`;
			this.line(`${assignee} = ${transformed}`);
			return pushesKey ? this.line(`${this.ctx}.path.pop()`) : this;
		};
		const isTransformErrors = () => `typeof ${name} === "function" && ${name} instanceof ${this.ref(TransformErrors)}`;
		const assignSteps = () => {
			const errN = `${name}ErrorCount`;
			if (nodes.slice(0, -1).some((node) => node.tfCtx)) this.const(errN, `${this.ctx}.errN`);
			for (let i = 0; i < steps.length; i++) {
				const { node, signature, indexed } = steps[i];
				const previous = nodes.slice(0, i);
				const conditions = indexed && opts?.ownKey ? [opts.ownKey] : [];
				if (signature) conditions.push(this.inv(signature, {
					arg: keyExpr,
					kind: "Allows"
				}));
				if (previous.some(returnsTransformErrors)) conditions.push(`!(${isTransformErrors()})`);
				if (previous.some((node2) => node2.tfCtx)) conditions.push(`${this.ctx}.errN === ${errN}`);
				const assignStep = () => assign(name, node, i === 0 ? input : name);
				if (conditions.length) this.if(conditions.join(" && "), assignStep);
				else assignStep();
			}
			return this;
		};
		if (steps.length === 1 && !steps[0].signature && !(steps[0].indexed && opts?.ownKey) && !opts?.condition) assign(`const ${name}`, steps[0].node, input);
		else {
			this.let(name, input);
			if (opts?.condition) this.if(opts.condition, assignSteps);
			else assignSteps();
		}
		const onChange = () => {
			opts?.onChange?.();
			return this;
		};
		const checksErrors = nodes.some(returnsTransformErrors);
		if (!checksErrors && !opts?.onChange) return this;
		return this.if(this.cmpTfd(steps, name, "!==", input), () => {
			if (!checksErrors) return onChange();
			this.if(isTransformErrors(), () => this.addMorphErrs(name, pathKeyExpr));
			return opts?.onChange ? this.else(onChange) : this;
		});
	}
	addMorphErrs(errors, keyExpr) {
		const key = keyExpr === void 0 ? "" : `, ${keyExpr}`;
		return this.line(this.needsCtx ? `${this.ref(addMorphErrs)}(${this.ctx}, ${errors}${key})` : `failed = ${errors}.addTo(failed${key})`);
	}
	cmpTfd(steps, transformed, operator, input) {
		return steps.some(({ node }) => node.isRoot() && node.branches.some((n) => !n.is("intersection"))) ? `${operator === "===" ? "" : "!"}Object.is(${transformed}, ${input})` : `${transformed} ${operator} ${input}`;
	}
	retIfFailed() {
		if (!this.checksErrs) return this;
		return this.needsCtx ? this.if("ctx.errN > errN", () => this.return("data")) : this.if("failed", () => this.return("failed"));
	}
	condition(node) {
		return node.jsCond?.(this, this.data) ?? this.inv(node);
	}
	check(node, opts) {
		const arg = opts?.arg ?? this.data;
		const condition = opts?.kind || this.trav === "Apply" && node.is("union") ? void 0 : node.jsCond?.(this, arg);
		const fail = () => opts?.breaks ? this.line("break") : this.return(false);
		if (condition === void 0) return this.if(`!${this.inv(node, opts)}`, fail);
		const negated = notJsCond(node, arg, condition);
		return this.if(this.trav === "Allows" ? negated : `${negated} && ${this.error(node, void 0, arg)}`, fail);
	}
	checkLeaf(node) {
		const condition = node.jsCond(this, this.data);
		return this.return(this.trav === "Allows" ? condition : `${condition} || !${this.error(node)}`);
	}
	traversal(node, kind) {
		return this.refToId(node.id, { kind });
	}
};
var invertedLengthOps = {
	">=": "<",
	">": "<=",
	"<=": ">",
	"<": ">="
};
var notJsCond = function(node, arg, condition) {
	if (node.is("minLength") || node.is("maxLength")) return `${arg}.length ${invertedLengthOps[node.comparator]} ${node.numRule}`;
	return `!(${condition})`;
};
var returnsTransformErrors = (node) => node.hasMorph && !node.tfCtx;
var isPredicate = (node) => node.is("predicate");
var isDecidedByAllows = (node) => !node.hasMorph && !node.allowsCtx && !node.selectReferences(isPredicate).length;
var isRefinedBasis = (node) => node.is("intersection") && node.basis !== null && node.children.length === 2 && node.preStruct.length === 1;
var isRefinedPattern = (node) => isRefinedBasis(node) && node.preStruct[0].is("pattern");
var objectCondition = "(data instanceof Object || Object(data) === data)";
var isSingleReadCond = function(node) {
	return node.is("domain") ? node.domain !== "object" && !(node.domain === "number" && (node.numberAllowsNaN || node.numberAllowsInfinity)) : node.is("unit") ? !Number.isNaN(node.unit) && !(node.unit instanceof Date) : node.is("proto") ? node.proto !== Date : node.is("union") ? node.isBoolean && node.branches[0].is("unit") && node.branches[1].is("unit") : node.is("predicate") ? !node.allowsCtx && node.says === void 0 : !node.is("intersection") && !node.is("pattern") && node.jsCond !== void 0;
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-6OLCUD6X.js
var basisKinds = [
	"unit",
	"proto",
	"domain"
];
var structuralKinds = [
	"required",
	"optional",
	"index",
	"sequence"
];
var prestructuralKinds = [
	"pattern",
	"divisor",
	"exactLength",
	"max",
	"min",
	"maxLength",
	"minLength",
	"before",
	"after",
	"notEqual",
	"notEqualLength"
];
var constraintKinds = [...[
	...prestructuralKinds,
	"structure",
	"predicate"
], ...structuralKinds];
var rootKinds = [
	"alias",
	"union",
	"morph",
	"unit",
	"intersection",
	"proto",
	"domain"
];
var nodeKinds = [...rootKinds, ...constraintKinds];
var constraintKeys = flatMorph(constraintKinds, (i, kind) => [kind, 1]);
var structureKeys = flatMorph([
	...structuralKinds,
	"undeclared",
	"order"
], (i, k) => [k, 1]);
var precedenceByKind = flatMorph(nodeKinds, (i, kind) => [kind, i]);
var isNodeKind = (value) => typeof value === "string" && hasOwn(precedenceByKind, value);
var precedenceOfKind = (kind) => precedenceByKind[kind];
var schemaKindsRightOf = (kind) => rootKinds.slice(precedenceOfKind(kind) + 1);
var ambiguousStringPattern = /^(?:"|\$ark\d*\.|(?:NaN|-?Infinity|-0|-?\d+n|undefined|Invalid Date|[+-]?\d{4,6}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z)$)/;
var defaultValueSerializer = function(v) {
	if (typeof v === "string") return ambiguousStringPattern.test(v) ? JSON.stringify(v) : v;
	if (typeof v === "boolean" || v === null) return v;
	if (typeof v === "number") {
		if (Number.isNaN(v)) return "NaN";
		if (v === Number.POSITIVE_INFINITY) return "Infinity";
		if (v === Number.NEGATIVE_INFINITY) return "-Infinity";
		if (Object.is(v, -0)) return "-0";
		return v;
	}
	return hasDomain(v, "object") || typeof v === "symbol" ? namedReference(v) : serializePrimitive(v);
};
var metaJsonOf = (meta) => flatMorph(meta, (k, v) => [k, k === "examples" ? v.map(defaultValueSerializer) : defaultValueSerializer(v)]);
var compileObjectLiteral = function(ctx) {
	let result = "{ ";
	for (const [k, v] of Object.entries(ctx)) result += `${k}: ${compileSerializedValue(v)}, `;
	return result + " }";
};
var implementNode = function(_) {
	const implementation = _;
	if (implementation.ownErr) {
		Object.assign(implementation.defaults, errorWriters, errorWritersByCode[implementation.kind]);
		implementation.defaults.expected ??= (ctx) => "description" in ctx ? ctx.description : implementation.defaults.description(ctx);
	}
	return implementation;
};
var foreignTypesByMorph = /* @__PURE__ */ new WeakMap();
var throwFallback = (ctx) => ToJsonSchema.throw(ctx.code, ctx);
var defaultConfig = {
	target: "draft-2020-12",
	dialect: "https://json-schema.org/draft/2020-12/schema",
	useRefs: false,
	aliasDefs: false,
	fallback: {
		arrayObject: throwFallback,
		arrayPostfix: throwFallback,
		arrayPrefix: throwFallback,
		defaultValue: throwFallback,
		defs: throwFallback,
		domain: throwFallback,
		indexKey: throwFallback,
		morph: throwFallback,
		patternFlags: throwFallback,
		patternIntersection: throwFallback,
		predicate: throwFallback,
		proto: throwFallback,
		symbolKey: throwFallback,
		unit: throwFallback,
		date: throwFallback
	}
};
var allOfPatterns = (ctx) => {
	const { allOf = [] } = ctx.base;
	return {
		...ctx.base,
		allOf: [...allOf, { pattern: ctx.pattern }]
	};
};
var keepBase = (ctx) => ctx.base;
var standardFallback = {
	arrayObject: keepBase,
	arrayPostfix: ({ base: { items, additionalItems, ...base } }) => Array.isArray(items) ? {
		...base,
		items
	} : base,
	arrayPrefix: keepBase,
	defaultValue: () => void 0,
	defs: ({ base, defs }) => ({
		...base,
		definitions: defs
	}),
	domain: keepBase,
	indexKey: ({ base }) => {
		const { additionalProperties, ...rest } = base;
		return additionalProperties === false ? rest : base;
	},
	morph: keepBase,
	patternFlags: keepBase,
	patternIntersection: allOfPatterns,
	predicate: keepBase,
	proto: keepBase,
	symbolKey: keepBase,
	unit: keepBase,
	date: keepBase
};
var unionJsonSchemaWritersKey = Symbol("unionJsonSchemaWriters");
var ToJsonSchema = {
	Error: ToJsonSchemaError,
	throw: (...args) => {
		throw new ToJsonSchema.Error(...args);
	},
	throwOperandError: (kind, schema) => throwInternalError(`Unexpected JSON Schema input for ${kind}: ${printable(schema)}`),
	defaultConfig,
	standardFallback
};
$ark.config ??= {};
var assertNoProblemConfig = function(config) {
	for (const k in config) {
		const ofCode = config[k];
		if ((isNodeKind(k) || k === "undeclared" || k === "discriminant") && hasDomain(ofCode, "object") && "problem" in ofCode) throwParseError(removedProblemMessage);
	}
};
var maxFirstTypeLength = 80;
var previewExpression = (expression) => expression.length > maxFirstTypeLength ? `${expression.slice(0, maxFirstTypeLength - 3)}...` : expression;
var formatFirstType = function(expression, alias) {
	const preview = previewExpression(expression);
	return alias && alias !== preview ? `${alias} (${preview})` : preview;
};
var bootstrapping = 0;
var whileBootstrapping = (fn) => {
	bootstrapping++;
	try {
		return fn();
	} finally {
		bootstrapping--;
	}
};
var recordFirstType = function(node, deferred, alias) {
	if (bootstrapping || !$ark.cfg || $ark.cfgFrozenBy !== void 0) return;
	if (deferred) {
		const ref = holdsWeakly ? new WeakRef(node) : void 0;
		$ark.cfgFrozenBy = () => {
			const live = ref?.deref();
			return live ? formatFirstType(live.expression, alias) : void 0;
		};
	} else {
		bootstrapping++;
		try {
			$ark.cfgFrozenBy = formatFirstType(node.expression, alias);
		} finally {
			bootstrapping--;
		}
	}
};
var resolveGlobalConfig = function(base) {
	$ark.cfgFrozenBy = void 0;
	const resolved = mergeConfigs({
		...base,
		jitless: $ark.config.jitless ?? envHasCsp()
	}, $ark.config);
	resolved.locale = configureLocale($ark.config.locale, base);
	return resolved;
};
var mergeConfigs = function(base, merged) {
	if (!merged) return base;
	const result = {
		...base,
		...merged
	};
	let k;
	for (k in merged) {
		const keywords = { ...base.keywords };
		if (k === "keywords") {
			for (const flatAlias in merged[k]) {
				const v = merged.keywords[flatAlias];
				if (v === void 0) continue;
				keywords[flatAlias] = typeof v === "string" ? { description: v } : v;
			}
			result.keywords = keywords;
		} else if (k === "toJsonSchema") result[k] = mergeToJsonSchemaConfigs(base.toJsonSchema, merged.toJsonSchema);
		else if (isNodeKind(k) || k === "undeclared" || k === "discriminant") result[k] = {
			...base[k],
			...merged[k]
		};
	}
	return result;
};
var jsonSchemaTargetToDialect = {
	"draft-2020-12": "https://json-schema.org/draft/2020-12/schema",
	"draft-07": "http://json-schema.org/draft-07/schema#",
	"openapi-3.0": null,
	"openapi-3.1": null
};
var mergeToJsonSchemaConfigs = (function(baseConfig, mergedConfig) {
	if (!baseConfig) return resolveTargetToDialect(mergedConfig ?? {}, mergedConfig);
	if (!mergedConfig) return baseConfig;
	const result = { ...baseConfig };
	let k;
	for (k in mergedConfig) if (k === "fallback") result.fallback = mergeFallbacks(baseConfig.fallback, mergedConfig.fallback);
	else result[k] = mergedConfig[k];
	return resolveTargetToDialect(result, mergedConfig);
});
var resolveTargetToDialect = function(opts, userOpts) {
	if (userOpts?.target === void 0) return opts;
	const dialect = jsonSchemaTargetToDialect[validateToJsonSchemaTarget(userOpts.target)];
	return userOpts.dialect === void 0 ? {
		...opts,
		dialect
	} : opts;
};
var mergeFallbacks = function(base, merged) {
	base = normalizeFallback(base);
	merged = normalizeFallback(merged);
	const result = {};
	let code;
	for (code in ToJsonSchema.defaultConfig.fallback) result[code] = merged[code] ?? merged.default ?? base[code] ?? base.default ?? ToJsonSchema.defaultConfig.fallback[code];
	return result;
};
var normalizeFallback = (fallback) => typeof fallback === "function" ? { default: fallback } : fallback ?? {};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-2JGNFE7J.js
var rootApplyRuntime = {
	Traversal: ArkTraversal,
	TransformErrors,
	addMorphErrs,
	applyCyclic,
	applyRejected: applyUnread,
	allowsAcyclic,
	allowsInContext,
	transformResolution
};
var nodeMembers = [
	"allows",
	"tAllows",
	"tTransform"
];
var rootApplyParams = [
	"node",
	"config",
	...Object.keys(rootApplyRuntime)
];
var writeRootApply = function(node, name) {
	const [reads, rootApply, applyFailed] = rootApplyParts(node, name);
	return `"use strict"
const ${reads.join(", ")}
${applyFailed ? `const applyFailed = ${applyFailed}
` : ""}return (${rootApply})`;
};
var rootApplyParts = function(node, name, refOf) {
	const ref = refOf ?? ((param) => param);
	const js = new CompiledFunction("data", "onFail").indent();
	const applyFailed = new CompiledFunction("data", "onFail").indent();
	const newCtx = `new ${ref("Traversal")}(data, ${ref("config")})`;
	const handler = refOf ? "onFail" : "onFail === undefined ? node.onFail : onFail";
	const fallback = (body) => node.hasAlias ? body.return(`${ref("applyCyclic")}(node, data, ${newCtx}).fin(${handler})`) : body.return(`${ref("applyRejected")}(node, data, ${ref("config")}, ${handler}, ${ref("Traversal")})`);
	const returnResult = () => node.hasMorph ? js.if(`result !== data && typeof result === "function" && result instanceof ${ref("TransformErrors")}`, () => js.const("ctx", newCtx).line(`${ref("addMorphErrs")}(ctx, result)`).return(`ctx.fin(${handler})`)).return("result") : js.return("result");
	if (node.applyMode === "contextual") {
		fallback(applyFailed);
		js.const("ctx", newCtx).if("!tAllows(data, ctx) || ctx.hasError()", () => js.return("applyFailed(data, onFail)")).return("data");
	} else if (node.applyMode === "allows") js.if("!allows(data)", fallback).return("data");
	else if (node.applyMode === "contextualTransform") {
		if (node.hasAlias) js.const("untracked", `${ref("allowsAcyclic")}(node, data)`).if(`!(untracked ?? ${ref("allowsInContext")}(node, data, ${ref("config")}, ${ref("Traversal")}))`, fallback).const("ctx", newCtx).set("ctx.isTree", "untracked === undefined").const("result", `${ref("transformResolution")}(ctx, ${refOf ? "node.id" : `"${name}"`}, data, tTransform)`);
		else js.if("!allows(data)", fallback).const("ctx", newCtx).const("result", "tTransform(data, ctx)");
		js.return(`ctx.hasError() ? ctx.fin(${handler}) : result`);
	} else if (node.is("union") && !node.discriminant) {
		js.const("result", "tTransform(data)").if(`result === ${JSON.stringify(unset)}`, fallback);
		returnResult();
	} else if (node.hasMorph) {
		js.if("!allows(data)", fallback).const("result", "tTransform(data)");
		returnResult();
	} else js.if("!allows(data)", fallback).return("tTransform(data)");
	const prefix = refOf ? "" : name;
	const failurePath = applyFailed.body ? `function ${applyFailed.write(`${prefix}ApplyFailed`)}` : void 0;
	const rootApply = `function ${js.write(`${prefix}RootApply`)}`;
	return [
		nodeMembers.filter((member) => new RegExp(`\\b${member}\\b`).test(`${failurePath}${rootApply}`)).map((member) => `${member} = node.${member}`),
		rootApply,
		failurePath
	];
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-32AOXFR3.js
var boundUnits = {
	character: /* @__PURE__ */ Object.freeze({
		singular: "character",
		plural: "characters"
	}),
	item: /* @__PURE__ */ Object.freeze({
		singular: "item",
		plural: "items"
	})
};
var boundUnitKeys = {
	minLength: 1,
	maxLength: 1,
	exactLength: 1,
	notEqualLength: 1,
	min: 1,
	max: 1,
	notEqual: 1
};
var writeInvalidBoundUnitMessage = (unit) => `Bound unit must be a non-empty string or { singular, plural } object (was ${printable(unit)})`;
var normalizeBoundUnit = function(unit) {
	if (unit === boundUnits.character || unit === boundUnits.item) return unit;
	if (typeof unit === "string") {
		if (!unit) throwParseError(writeInvalidBoundUnitMessage(unit));
		return unit === "character" ? boundUnits.character : unit === "item" ? boundUnits.item : Object.freeze({
			singular: unit,
			plural: `${unit}s`
		});
	}
	if (typeof unit !== "object" || unit === null || typeof unit.singular !== "string" || !unit.singular || typeof unit.plural !== "string" || !unit.plural) throwParseError(writeInvalidBoundUnitMessage(unit));
	return unit.singular === "character" && unit.plural === "characters" ? boundUnits.character : unit.singular === "item" && unit.plural === "items" ? boundUnits.item : Object.freeze({
		singular: unit.singular,
		plural: unit.plural
	});
};
var sameBoundUnit = (l, r) => l === r || l !== void 0 && r !== void 0 && l.singular === r.singular && l.plural === r.plural;
var isDefaultBoundUnit = (unit) => unit === void 0 || sameBoundUnit(unit, boundUnits.character) || sameBoundUnit(unit, boundUnits.item);
var isCustomBoundUnit = (unit) => !isDefaultBoundUnit(unit);
var preferBoundUnit = function(l, r) {
	return sameBoundUnit(l, r) ? l : isCustomBoundUnit(l) ? isCustomBoundUnit(r) ? void 0 : l : isCustomBoundUnit(r) ? r : l && r ? void 0 : l ?? r;
};
var formatBoundCount = (rule, unit, fallback = `${rule}`) => unit ? `${rule} ${rule === 1 ? unit.singular : unit.plural}` : fallback;
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-WUB4DHJK.js
var Disjoint = class Disjoint extends Array {
	static init(kind, l, r, ctx) {
		return new Disjoint({
			kind,
			l,
			r,
			path: ctx?.path ?? [],
			optional: ctx?.optional ?? false
		});
	}
	add(kind, l, r, ctx) {
		this.push({
			kind,
			l,
			r,
			path: ctx?.path ?? [],
			optional: ctx?.optional ?? false,
			...ctx?.undeclared && { undeclared: ctx.undeclared }
		});
		return this;
	}
	get summary() {
		return this.describeReasons();
	}
	describeReasons() {
		if (this.length === 1) {
			const { path, l, r } = this[0];
			const pathString = stringifyPath(path);
			return writeUnsatisfiableExpressionError(`Intersection${pathString && ` at ${pathString}`} of ${describeReasons(l, r)}`) + this.undeclaredHint();
		}
		return `The following intersections result in unsatisfiable types:
• ${this.map(({ path, l, r }) => {
			const pathString = stringifyPath(path);
			return `${pathString ? `${pathString}: ` : ""}${describeReasons(l, r)}`;
		}).join("\n• ")}` + this.undeclaredHint();
	}
	undeclaredHint() {
		const undeclared = this.filter((entry) => entry.undeclared);
		if (!undeclared.length) return "";
		const lines = undeclared.map(({ path, undeclared: undeclared2 }) => `${stringifyPath(path)} is undeclared on a side that ${undeclared2 === "delete" ? "deletes" : "rejects"} undeclared keys.`);
		if (undeclared.every(({ path }) => path.length === 1)) lines.push(`To add ${undeclared.length === 1 ? "it" : "them"}, use .merge(), which takes "+" from the merged object.`);
		return `
${lines.join("\n")}`;
	}
	throw() {
		return throwParseError(this.describeReasons());
	}
	invert() {
		const result = this.map((entry) => ({
			...entry,
			l: entry.r,
			r: entry.l
		}));
		if (!(result instanceof Disjoint)) return new Disjoint(...result);
		return result;
	}
	withPrefixKey(key, kind) {
		const result = this.map((entry) => ({
			...entry,
			path: [key, ...entry.path],
			optional: entry.optional || kind === "optional"
		}));
		if (!(result instanceof Disjoint)) return new Disjoint(...result);
		return result;
	}
	toNeverIfDisjoint() {
		return $ark.kw.never;
	}
};
var describeReasons = (l, r) => `${describeReason(l)} and ${describeReason(r)}`;
var describeReason = (value) => isNode(value) ? value.expression : isArray(value) ? value.map(describeReason).join(" | ") || "never" : String(value);
var writeUnsatisfiableExpressionError = (expression) => `${expression} results in an unsatisfiable type`;
var noReferences = [];
var nodesByJson = /* @__PURE__ */ new WeakMap();
var selectionsByPredicate = /* @__PURE__ */ new Map();
var forgetReferences = function(node2) {
	for (const { byNode, byRefs } of selectionsByPredicate.values()) {
		byNode.delete(node2);
		if (node2.c.byId) byRefs.delete(node2.c.byId);
	}
};
var selectedFrom = function(node2, selects, referenced, byNode) {
	let selected = selects(node2) ? [node2] : noReferences;
	let merged;
	for (const reference2 of referenced) {
		const fromReference = byNode.get(reference2);
		if (fromReference === null) return null;
		if (!fromReference.length || fromReference === selected) continue;
		if (!selected.length) {
			selected = fromReference;
			continue;
		}
		if (!merged) {
			merged = new Set(selected);
			selected = [...selected];
		}
		for (const node3 of fromReference) {
			if (merged.has(node3)) continue;
			merged.add(node3);
			selected.push(node3);
		}
	}
	return selected;
};
var pipeCalled = function(pipedFromCtx, node2, data) {
	const ctx = siteTraversalOf(pipedFromCtx);
	const lbl = ctx.lbl;
	if (lbl !== void 0) ctx.lbl = void 0;
	try {
		return pipe(ctx, node2, data);
	} finally {
		if (ctx.lbl !== lbl) ctx.lbl = lbl;
	}
};
var callableOf = function(cache) {
	return cache.self = (data, pipedFromCtx, onFail) => {
		if (pipedFromCtx) return pipeCalled(pipedFromCtx, cache.self, data);
		const rootApply = cache.rootApply;
		return rootApply === void 0 ? cache.self.initRootApply()(data, onFail) : rootApply(data, onFail);
	};
};
var deferredCallable = () => {
	const c = new NodeCache();
	return {
		fn: callableOf(c),
		c
	};
};
var NodeCache = class {
	self;
	expression;
	requiredProps;
	kv;
	metaJson;
	byId;
	/** whether collecting its references replaced one with an equal node */
	replacedRefs;
	/** whether it's what its scope's nodesByKey holds for its inner and meta */
	key;
	/** how many checks made as it's created still wait for an alias to resolve */
	unchecked;
	/** the node a Scope bound it from, whose id, inner and meta it keeps */
	boundFrom;
	/** whether every alias it reaches has resolved */
	reachedResolved;
	/** whether it reaches user code, through any alias */
	reachesUserCode;
	shallowRefs;
	flatRefs;
	fullJson;
	innerJson;
	json;
	bareJson;
	innerHash;
	hash;
	flatMorphs;
	entersAlias;
	trackedId;
	tfs;
	checksCtx;
	/** whether it was used before it was compiled, so it's compiled at its next use */
	usedPreJit;
	failSite;
	finalizedIn;
	_in;
	finalizedOut;
	_out;
	assert;
	pipe;
	description;
	isAliasResolution;
	/** the `allows` a Type has while it defers compiling until it's used */
	preJit;
	isReusableLeaf;
	unitBranches;
	joined;
	disc;
	discCases;
	missLists;
	discDesc;
	discMeta;
	missContexts;
	travMorphs;
	errorCtx;
	standard;
	keyof;
	resolution;
	aliasTarget;
	aliasResolve;
};
var assertOf = (node2) => (data, pipedFromCtx) => node2(data, pipedFromCtx, throwOnDefault);
var writeContextAtDefinitionMessage = "A narrow read ctx.context where ArkType checks a literal as it defines a Type, before any call can pass one. Narrow a wider Type, like string, and check the literal in the narrow";
var readContextAtDefinition = () => throwParseError(writeContextAtDefinitionMessage);
var hashedInJob = [];
var keptForJob = function(cache, hash) {
	if (hash.length > 256 && hashedInJob.push(cache) === 1) Promise.resolve().then(() => {
		for (const cache2 of hashedInJob) cache2.innerHash = cache2.hash = void 0;
		hashedInJob = [];
	});
	return hash;
};
var maxPlainHashLength = 65536;
var hashedPrefixLength = 1024;
var maxInlinedLength = 256;
var hashJsonOf = function(json) {
	return jsonLengthOf(json) <= maxPlainHashLength ? JSON.stringify(json) : `${jsonPrefixOf(json, hashedPrefixLength)}#${digestOf(json)}`;
};
var jsonLengths = /* @__PURE__ */ new WeakMap();
var jsonLengthOf = function(json) {
	if (typeof json !== "object" || json === null) return typeof json === "string" ? json.length + 2 : 5;
	let length = jsonLengths.get(json);
	if (length !== void 0) return length;
	length = 2;
	let nests = false;
	if (isArray(json)) for (let i = 0; i < json.length; i++) {
		const v = json[i];
		const keyOverhead = i < 10 ? 5 : i < 100 ? 6 : 7;
		if (typeof v === "object" && v !== null) {
			nests = true;
			length += keyOverhead + jsonLengthOf(v);
		} else length += keyOverhead + (typeof v === "string" ? v.length + 2 : 5);
	}
	else for (const k in json) {
		const v = json[k];
		if (typeof v === "object" && v !== null) {
			nests = true;
			length += k.length + 4 + jsonLengthOf(v);
		} else length += k.length + (typeof v === "string" ? v.length + 6 : 9);
	}
	if (nests) jsonLengths.set(json, length);
	return length;
};
var holdsSameChildren = function(l, r) {
	if (l.children.length !== r.children.length) return false;
	for (let i = 0; i < l.children.length; i++) if (l.children[i] !== r.children[i]) return false;
	return true;
};
var isUnwritten = (v) => v === void 0 || typeof v === "function" || typeof v === "symbol";
var jsonPrefixOf = function(json, max) {
	if (max <= 0) return "";
	if (typeof json !== "object" || json === null) return JSON.stringify(json).slice(0, max);
	const array = isArray(json);
	let prefix = array ? "[" : "{";
	for (const k of Object.keys(json)) {
		if (prefix.length >= max) return prefix.slice(0, max);
		const v = json[k];
		if (!array && isUnwritten(v)) continue;
		if (prefix.length > 1) prefix += ",";
		if (!array) prefix += `${JSON.stringify(k)}:`;
		prefix += isUnwritten(v) ? "null" : jsonPrefixOf(v, max - prefix.length);
	}
	return `${prefix}${array ? "]" : "}"}`.slice(0, max);
};
var digests = /* @__PURE__ */ new WeakMap();
var digestOf = function(json) {
	let digest = digests.get(json);
	if (digest === void 0) {
		const array = isArray(json);
		const entries = [];
		for (const k of Object.keys(json)) {
			const v = json[k];
			const written = typeof v === "object" && v !== null && jsonLengthOf(v) > maxInlinedLength ? `#${digestOf(v)}` : JSON.stringify(v);
			if (array) entries.push(written ?? "null");
			else if (written !== void 0) entries.push(`${JSON.stringify(k)}:${written}`);
		}
		digest = hashOf(array ? `[${entries.join()}]` : `{${entries.join()}}`);
		digests.set(json, digest);
	}
	return digest;
};
var hashesMatch = (l, r) => l.hash === r.hash && (l.hash.endsWith("}") || isJsonEqual(l.json, r.json));
var innerHashesMatch = function(l, r) {
	return (l.kind === r.kind ? l.sameInner(r) : void 0) ?? (l.innerHash === r.innerHash && (l.innerHash.endsWith("}") || isJsonEqual(l.innerJson, r.innerJson)));
};
var equalJson = /* @__PURE__ */ new WeakMap();
var isJsonEqual = function(l, r) {
	if (l === r) return true;
	const isObject = typeof l === "object" && l !== null;
	if (isObject !== (typeof r === "object" && r !== null)) return false;
	if (!isObject) return JSON.stringify(l) === JSON.stringify(r);
	if (equalJson.get(l)?.has(r)) return true;
	const array = isArray(l);
	if (array !== isArray(r)) return false;
	const lKeys = writtenKeysOf(l, array);
	const rKeys = writtenKeysOf(r, array);
	if (lKeys.length !== rKeys.length) return false;
	for (let i = 0; i < lKeys.length; i++) {
		const k = lKeys[i];
		if (k !== rKeys[i]) return false;
		const lValue = l[k];
		const rValue = r[k];
		if (!(array && isUnwritten(lValue) ? isUnwritten(rValue) || rValue === null : array && isUnwritten(rValue) ? lValue === null : isJsonEqual(lValue, rValue))) return false;
	}
	const equal = equalJson.get(l);
	if (equal) equal.add(r);
	else equalJson.set(l, new WeakSet([r]));
	return true;
};
var writtenKeysOf = (json, array) => array ? Object.keys(json) : Object.keys(json).filter((k) => !isUnwritten(json[k]));
var BaseNode = class BaseNode extends Callable {
	/** the morphs its own data passes through, not a prop's */
	get topMorphs() {
		return [];
	}
	/** its inner keys and values, as entries */
	get kv() {
		return this.c.kv ??= entriesOf(this.inner);
	}
	get metaJson() {
		return this.c.metaJson ??= metaJsonOf(this.meta);
	}
	get onFail() {
		return this.c.onFail;
	}
	constructor(attachments, $) {
		const shell = attachments.shell;
		const cache = shell ? shell.c : new NodeCache();
		cache.metaJson = attachments.metaJson;
		cache.onFail = attachments.meta.onFail ?? $.cfg.onFail;
		super(shell?.fn ?? callableOf(cache), { bind: null });
		if (attachments.kind !== "intersection") {
			for (const k in attachments.impl.keys) if (k !== "default" || "default" in attachments.inner) this[k] = attachments.inner[k];
		}
		this.c = cache;
		const self = this;
		self.id = attachments.id;
		self.kind = attachments.kind;
		self.impl = attachments.impl;
		self.inner = attachments.inner;
		self.meta = attachments.meta;
		self.children = attachments.children;
		this.$ = $;
		const { tAllows, tApply, tTransform } = this;
		this.tAllows = tAllows;
		this.tApply = tApply;
		if (tTransform) this.tTransform = tTransform;
		let bits = 0;
		if (this.is("morph")) {
			bits = flagBits.hasMorph | flagBits.alters | flagBits.userCode;
			if (this.inner.morphs.some((morph, i) => isNode(morph) ? i !== 0 : arityOf(morph) !== 1)) bits |= flagBits.ctxMorph;
		} else if (this.is("sequence")) {
			if (this.inner.defaultables !== void 0) bits = flagBits.alters;
		} else if (this.is("predicate")) {
			if (this.meta.keyword === void 0) bits = flagBits.userCode;
			if (arityOf(this.inner.predicate) !== 1) bits |= returnsReports.has(this.inner.predicate) ? flagBits.reportsPred : flagBits.ctxPred;
		} else if (this.is("alias")) bits = flagBits.isCyclic | flagBits.hasAlias | flagBits.topAlias;
		const inherited = this.isStructural() ? ~flagBits.topAlias : -1;
		for (let i = 0; i < this.children.length; i++) bits |= this.children[i].bits & inherited;
		if (bits & (flagBits.ctxPred | flagBits.isCyclic)) bits |= flagBits.allowsCtx;
		this.bits = bits;
		this.allows = this.allowsCtx ? ((data) => allowsUntracked(this, data) ?? allowsInContext(this, data, this.$.cfg, rootApplyRuntimeOf(this.$.cfg).Traversal)) : (data) => this.tAllows(data);
	}
	get entersAlias() {
		if (this.c.entersAlias !== void 0) return this.c.entersAlias;
		const entersAlias = this.isCyclic && (this.c.isAliasResolution || isNode($ark.nodesById.get(this.id)) || this.is("intersection") && !!this.structure?.props.length);
		return isResolutionFinal() ? this.c.entersAlias = entersAlias : entersAlias;
	}
	get trackedId() {
		if (this.c.trackedId) return this.c.trackedId;
		if (!isResolutionFinal()) return this.id;
		if (this.is("alias") || isNode($ark.nodesById.get(this.id))) return this.c.trackedId = this.id;
		const alias = referencesThroughAliases(this.references).find((reference2) => reference2.is("alias") && reference2.resolution.kind === this.kind && _isMutuallySimulated(this, reference2.resolution, {
			unfoldsAliases: true,
			subsumes: false
		}));
		return this.c.trackedId = alias ? alias.resolution.id : this.id;
	}
	/**
	* whether it alters data, counting what it reaches through aliases, which
	* `alters` doesn't see; final once nothing but inputs and outputs is open
	*/
	get tfs() {
		if (this.c.tfs !== void 0) return this.c.tfs;
		const tfs = this.reaches("alters");
		return isIoFinal() ? this.c.tfs = tfs : tfs;
	}
	/** whether checking data reaches a narrow that reads `ctx`, through aliases too, so Allows needs a traversal */
	get checksCtx() {
		if (this.c.checksCtx !== void 0) return this.c.checksCtx;
		const requiresTraversal = this.reaches("ctxPred");
		return isIoFinal() ? this.c.checksCtx = requiresTraversal : requiresTraversal;
	}
	reaches(flag, resolvesIntersections = false) {
		if (this[flag] || !this.hasAlias) return this[flag];
		const cached2 = flag === "alters" ? "tfs" : "checksCtx";
		const checkMorphOther = flag === "ctxPred";
		let reachesOperands = false;
		const reached = /* @__PURE__ */ new Map([[this.id, this]]);
		const visited = /* @__PURE__ */ new Set();
		const walk = (reference2) => {
			if (visited.has(reference2)) return false;
			visited.add(reference2);
			if (reference2[flag]) return true;
			if (reference2.c[cached2] === false) return false;
			if (reference2.is("alias")) {
				if (reference2.operator === "&" && !(resolvesIntersections && reference2.hasResolvableOperands)) {
					reachesOperands ||= !resolvesIntersections;
					for (const operand of reference2.operands) reached.set(operand.id, operand);
					return false;
				}
				const registered = $ark.nodesById.get(reference2.reference) ?? reference2.target;
				const resolution = isNode(registered) ? registered : !reference2.isIo ? reference2.resolution : flag !== "alters" ? reference2.operands[0].resolution : void 0;
				if (resolution && resolution.c[cached2] !== false) reached.set(resolution.id, resolution);
				return false;
			}
			if (!reference2.hasAlias && !(checkMorphOther && reference2.hasMorph)) return false;
			const children = reference2.children;
			for (let i = 0; i < children.length; i++) if (walk(children[i])) return true;
			if (reference2.is("union")) return false;
			const otherRefs = reference2.otherRefs;
			for (let i = 0; i < otherRefs.length; i++) if (walk(otherRefs[i])) return true;
			return false;
		};
		for (const node2 of reached.values()) if (walk(node2)) return !reachesOperands || this.reaches(flag, true);
		if (isIoFinal()) for (const node2 of reached.values()) node2.c[cached2] = false;
		return false;
	}
	get tfsById() {
		return this.hasAlias && $ark.nodesById.get(this.id) !== void 0;
	}
	/** whether transforming data needs `ctx`: a morph reading it, an alias, or a `ctx` narrow choosing a branch */
	get tfCtx() {
		return this.tfs && (this.ctxMorph || this.hasAlias || this.ctxPred && this.ctxSel);
	}
	/** whether a child's transform needs `ctx`, so a `ctx` narrow choosing between children does too */
	get ctxSel() {
		return this.children.some((child) => child.tfCtx);
	}
	/** how its root apply validates: by Allows alone, with a traversal, or transforming with or without `ctx` */
	get applyMode() {
		return this.tfs ? this.tfCtx ? "contextualTransform" : "transform" : this.checksCtx ? "contextual" : "allows";
	}
	/** each node it references, keyed by id */
	get byId() {
		return this.c.byId ??= this.collectReferences();
	}
	selectReferences(selects) {
		let selections = selectionsByPredicate.get(selects);
		if (!selections) selectionsByPredicate.set(selects, selections = {
			byNode: /* @__PURE__ */ new WeakMap(),
			byRefs: /* @__PURE__ */ new WeakMap()
		});
		const { byNode, byRefs } = selections;
		const entered = /* @__PURE__ */ new Set();
		const stack = [this];
		while (stack.length) {
			const node2 = stack[stack.length - 1];
			if (byNode.has(node2)) {
				stack.pop();
				continue;
			}
			if (node2.hasAlias) {
				byNode.set(node2, null);
				stack.pop();
				continue;
			}
			const referenced = [...node2.children, ...node2.otherRefs];
			const pending = referenced.filter((reference2) => !byNode.has(reference2));
			if (pending.length) {
				if (entered.has(node2)) {
					byNode.set(node2, null);
					stack.pop();
				} else {
					entered.add(node2);
					stack.push(...pending);
				}
				continue;
			}
			stack.pop();
			byNode.set(node2, selectedFrom(node2, selects, referenced, byNode));
		}
		const selected = byNode.get(this);
		if (selected) return selected;
		const byId = this.byId;
		let fromRefs = byRefs.get(byId);
		if (!fromRefs) {
			fromRefs = Object.values(byId).filter(selects);
			byRefs.set(byId, fromRefs);
		}
		return fromRefs;
	}
	/** the nodes it references that aren't its children, like the node a morph pipes to */
	get otherRefs() {
		return noReferences;
	}
	collectReferences() {
		const byId = /* @__PURE__ */ Object.create(null);
		let replaced = false;
		let merged;
		const include = (node2) => {
			if (!node2.children.length && !node2.is("union") && !node2.is("morph")) {
				const included2 = byId[node2.id];
				if (included2 === node2) return;
				if (included2 !== void 0) replaced = true;
				byId[node2.id] = node2;
				return;
			}
			if (replaced || node2.c.byId) {
				if (!replaced && !node2.c.replacedRefs) {
					if (merged?.has(node2)) return;
					(merged ??= /* @__PURE__ */ new Set()).add(node2);
				}
				const references = node2.byId;
				if (node2.c.replacedRefs) replaced = true;
				for (const id in references) {
					const ref = references[id];
					const included2 = byId[id];
					if (included2 !== void 0 && included2 !== ref) replaced = true;
					byId[id] = ref;
				}
				return;
			}
			const included = byId[node2.id];
			if (included === node2) return;
			if (included !== void 0) replaced = true;
			byId[node2.id] = node2;
			const children = node2.children;
			for (let i = 0; i < children.length; i++) include(children[i]);
			if (node2.is("union") || node2.is("morph")) {
				const otherRefs = node2.otherRefs;
				for (let i = 0; i < otherRefs.length; i++) include(otherRefs[i]);
			}
		};
		include(this);
		this.c.replacedRefs = replaced;
		return byId;
	}
	get shallowRefs() {
		return this.c.shallowRefs ??= this.is("structure") ? [this, ...this.children] : this.children.reduce((acc, child) => appendUniqueNodes(acc, child.shallowRefs), [this]);
	}
	get flatRefs() {
		if (!this.c.flatRefs) this.initFlat();
		return this.c.flatRefs;
	}
	get flatMorphs() {
		if (!this.c.flatMorphs) this.initFlat();
		return this.c.flatMorphs;
	}
	/** collects its flat references and flat morphs */
	initFlat() {
		const flatRefs = uniqueFlatRefs(this.children.flatMap((child) => child.flatRefs));
		const flatMorphs = [];
		for (const ref of flatRefs) for (const branch of ref.node.branches) if (branch.is("morph") || branch.is("intersection") && branch.structure?.structMorph !== void 0) flatMorphs.push({
			path: ref.path,
			propString: ref.propString,
			node: branch
		});
		this.c.flatRefs = flatRefs.sort((l, r) => l.path.length > r.path.length ? 1 : l.path.length < r.path.length ? -1 : l.propString > r.propString ? 1 : l.propString < r.propString ? -1 : l.node.expression < r.node.expression ? -1 : l.node.expression > r.node.expression ? 1 : 0);
		this.c.flatMorphs = flatMorphs;
	}
	get checksUncompiled() {
		return $ark.inPlace?.checksUncompiled(this) ?? !this.c.usedPreJit;
	}
	deferJit() {
		if (this.c.preJit || !Object.isExtensible(this)) return;
		const allows = this.c.preJit = this.allows;
		let compiled;
		const wrapper = (data) => {
			if (compiled !== void 0) return compiled(data);
			if (this.c.preJit) {
				if (this.checksUncompiled) {
					this.c.usedPreJit = true;
					return allows(data);
				}
				this.$.jit(this);
			}
			return (compiled = this.allows === wrapper ? allows : this.allows)(data);
		};
		this.allows = wrapper;
	}
	initRootApply() {
		if (this.c.preJit) {
			if (this.checksUncompiled) {
				const rootApply = this.createRootApply();
				const apply = (data, onFail) => {
					const result = rootApply(data, onFail);
					this.c.usedPreJit = true;
					return result;
				};
				const checked = $ark.inPlace ? $ark.inPlace.checkedUncompiled(this, apply) : apply;
				if (checked) return checked;
			}
			this.$.jit(this);
		}
		const compiled = (this.unitFn || $ark.inPlace?.writesInPlace(this)) && this.isRoot() && canJit(this.$.cfg) && tryJit(() => compileRootApply($ark.inPlace?.applied(this) ?? this));
		if (compiled) return this.c.rootApply = compiled;
		if ((this.unitFn || canJit(this.$.cfg) && !Object.isExtensible(this)) && this.isRoot()) $ark.inPlace?.unbindCompiled(this);
		return this.c.rootApply = this.createRootApply();
	}
	createRootApply() {
		const byErrors = rootApplyRuntimeOf(this.$.cfg);
		const runtime = $ark.inPlace?.runtimeOf(this, byErrors) ?? byErrors;
		const { Traversal } = runtime;
		switch (this.applyMode) {
			case "allows": return (data, onFail = this.onFail) => {
				if (this.allows(data)) return data;
				return this.rejectRoot(data, onFail, runtime);
			};
			case "contextual": return (data, onFail = this.onFail) => {
				if (allowsInContext(this, data, this.$.cfg, Traversal)) return data;
				return this.rejectRoot(data, onFail, runtime);
			};
			case "transform":
			case "contextualTransform":
				if (this.hasAlias) return (data, onFail = this.onFail) => {
					const untracked = allowsAcyclic(this, data);
					if (!(untracked ?? allowsInContext(this, data, this.$.cfg, Traversal))) return this.rejectRoot(data, onFail, runtime);
					const ctx = new Traversal(data, this.$.cfg);
					ctx.isTree = untracked === void 0;
					const result = transformResolution(ctx, this.id, data, this.tTransform, this);
					return ctx.hasError() ? ctx.fin(onFail) : result;
				};
				if (!this.tfCtx) {
					if (this.branches.every((branch) => !branch.tfs || branch.is("morph") && !branch.head?.tfs)) return this.optimisticApply(runtime);
					if (this.is("union") && !this.discriminant) return (data, onFail = this.onFail) => {
						const ctx = new Traversal(data, this.$.cfg);
						const result = transform(ctx, this, data);
						if (result === unset) return this.rejectRoot(data, onFail, runtime);
						return ctx.hasError() ? ctx.fin(onFail) : result;
					};
				}
				return (data, onFail = this.onFail) => {
					if (!this.allows(data)) return this.rejectRoot(data, onFail, runtime);
					const ctx = new Traversal(data, this.$.cfg);
					const result = transform(ctx, this, data);
					return ctx.hasError() ? ctx.fin(onFail) : result;
				};
			default:
				this.applyMode;
				return throwInternalError(`Unexpected applyMode ${this.applyMode}`);
		}
	}
	/**
	* a root apply transforming by the first branch allowing data, with no
	* `ctx`, since a transform that doesn't need one has only context-free morphs
	*/
	optimisticApply(runtime) {
		const { Traversal } = runtime;
		const branches = this.branches;
		return (data, onFail = this.onFail) => {
			for (let i = 0; i < branches.length; i++) {
				const branch = branches[i];
				if (!branch.allows(data)) continue;
				if (!branch.is("morph")) return data;
				let result = data;
				for (let j = 0; j < branch.piped.length; j++) {
					const morphed = (0, branch.piped[j])(result);
					if (morphed instanceof Issues) {
						const ctx = new Traversal(data, this.$.cfg);
						addErrors(ctx, morphed);
						return ctx.fin(onFail);
					}
					result = morphed;
				}
				return result;
			}
			return this.rejectRoot(data, onFail, runtime);
		};
	}
	rejectRoot(data, onFail, { Traversal, applyCyclic, applyRejected }) {
		const config = this.$.cfg;
		return this.hasAlias ? applyCyclic(this, data, new Traversal(data, config)).fin(onFail) : applyRejected(this, data, config, onFail, Traversal);
	}
	/** what compiled code reports when data fails it, holding its `errorCtx` as `v` */
	get failSite() {
		return this.c.failSite ??= {
			v: this.errorCtx,
			vb: void 0,
			mb: void 0
		};
	}
	get description() {
		if (this.c.description !== void 0) return this.c.description;
		if (this.meta?.description !== void 0) return this.c.description = this.meta.description;
		const configured = this.$.cfg[this.kind].description;
		return this.c.description = typeof configured === "string" ? configured : composing(() => configured(this));
	}
	get references() {
		return Object.values(this.byId);
	}
	get precedence() {
		return precedenceOfKind(this.kind);
	}
	/** its precompiled unit's function, whose source is its `precompilation` */
	unitFn;
	get precompilation() {
		if (this.c.preJit) this.$.jit(this);
		return this.unitFn?.toString();
	}
	get assert() {
		return this.c.assert ??= assertOf(this);
	}
	traverse(data, pipedFromCtx) {
		return this(data, pipedFromCtx, null);
	}
	traverseUnused(data) {
		const usedPreJit = this.c.usedPreJit;
		const out = this.traverse(data);
		this.c.usedPreJit = usedPreJit;
		return out;
	}
	allowsUnused(data) {
		const allows = this.c.preJit ?? this.allows;
		return this.allowsCtx ? readingContextWith(readContextAtDefinition, () => allows(data)) : allows(data);
	}
	/** _in should be used internally instead */
	get in() {
		return this.c.finalizedIn ??= this.finalized(this._in);
	}
	/** the input it accepts as a node, each morph replaced by its input: what `in` finalizes */
	get _in() {
		return this.c._in ?? this.cachedIo("in");
	}
	/** _out should be used internally instead */
	get out() {
		return this.c.finalizedOut ??= this.finalized(this._out);
	}
	/** the output it returns as a node, each morph replaced by its output: what `out` finalizes */
	get _out() {
		return this.c._out ?? this.cachedIo("out");
	}
	finalized(io) {
		return io.isRoot() ? this.$.fin(this.$.bindRef(io)) : io;
	}
	cachedIo(ioKind) {
		const io = this.getIo(ioKind);
		if (!this.hasAlias || isIoFinal()) this.c[ioKind === "in" ? "_in" : "_out"] = io;
		return io;
	}
	getIo(ioKind) {
		if (!this.alters && !(isIoFinal() && this.tfs)) return this;
		const ioInner = {};
		for (const k in this.inner) {
			const v = this.inner[k];
			const keySchemaImplementation = this.impl.keys[k];
			if (keySchemaImplementation.reduceIo) keySchemaImplementation.reduceIo(ioKind, ioInner, v, this);
			else if (keySchemaImplementation.child) {
				const childValue = v;
				ioInner[k] = isArray(childValue) ? childValue.map((child) => ioOf(child, ioKind)) : ioOf(childValue, ioKind);
			} else ioInner[k] = v;
		}
		return this.$.node(this.kind, ioInner, { reduced: this.is("union") && this.hasAlias && !isIoFinal() });
	}
	get innerJson() {
		return this.c.innerJson ??= possiblyCollapse(this.fullJson, this.impl.bareKey, false);
	}
	get json() {
		if (this.c.json) return this.c.json;
		const json = isEmptyObject(this.meta) ? this.innerJson : possiblyCollapse({
			...this.fullJson,
			meta: possiblyCollapse(this.metaJson, "description", true)
		}, this.impl.bareKey, false);
		if (this.hasAlias) nodesByJson.set(json, this);
		return this.c.json = json;
	}
	/** its json, or the value of its `bareKey` alone where that's all it holds */
	get bareJson() {
		return this.c.bareJson ??= possiblyCollapse(this.json, this.impl.bareKey, true);
	}
	get innerHash() {
		return this.c.innerHash ??= keptForJob(this.c, hashJsonOf({
			kind: this.kind,
			...this.innerJson
		}));
	}
	get hash() {
		return this.c.hash ??= isEmptyObject(this.meta) ? this.innerHash : keptForJob(this.c, hashJsonOf({
			kind: this.kind,
			...this.json
		}));
	}
	/** its inner JSON before collapsing, with every key it has */
	get fullJson() {
		return this.c.fullJson ??= writeInnerJson(this);
	}
	toJSON() {
		return this.json;
	}
	toString() {
		return `Type<${this.expression}>`;
	}
	equals(r) {
		const rNode = isNode(r) && isInstanceOf(r, BaseNode) ? r : this.$.parseDef(r);
		if (this === rNode || this.kind === rNode.kind && innerHashesMatch(this, rNode)) return true;
		return (this.hasAlias || rNode.hasAlias) && isResolutionFinal() && isMutuallySimulated(this, rNode);
	}
	ifEquals(r) {
		return this.equals(r) ? this : void 0;
	}
	/**
	* whether its inner JSON is that of r, a node of its kind, where that's
	* decided without writing either, as most comparisons of nodes are
	*/
	sameInner(r) {
		return this === r || void 0;
	}
	/** whether it's a node of `kind`, narrowing it to that kind's node */
	is(kind) {
		return this.kind === kind;
	}
	/** it as a node of `kind`, or a thrown error if it's another kind */
	assertIs(kind) {
		if (this.kind !== kind) throwError(`${this.kind} node was not of asserted kind ${kind}`);
		return this;
	}
	hasKindIn(...kinds) {
		return kinds.includes(this.kind);
	}
	isBasis() {
		return includes(basisKinds, this.kind);
	}
	isStructural() {
		return includes(structuralKinds, this.kind);
	}
	isRoot() {
		return includes(rootKinds, this.kind);
	}
	isUnknown() {
		return this.is("intersection") && this.children.length === 0;
	}
	isNever() {
		return this.is("union") && this.children.length === 0;
	}
	hasUnit(value) {
		return this.is("unit") && this.allows(value);
	}
	/** whether its kind's intersection can hold several of it, like predicates */
	canStack() {
		return this.impl.stacks;
	}
	/** its expression written inside another, grouped where precedence needs it */
	get nestedExpr() {
		return this.expression;
	}
	select(selector) {
		const normalized = NodeSelector.normalize(selector);
		return this._select(normalized);
	}
	_select(selector, nodes = NodeSelector.applyBoundary[selector.boundary ?? "references"](this)) {
		if (selector.kind) nodes = nodes.filter((n) => n.kind === selector.kind);
		if (selector.where) nodes = nodes.filter(selector.where);
		return NodeSelector.applyMethod[selector.method ?? "filter"](nodes, this, selector);
	}
	/** path key pushed while folding or transforming this node's subtree */
	get foldPathKey() {}
	/** folds this node bottom-up into an arbitrary output type `result` */
	fold(mapper, opts) {
		const throughAliases = opts?.throughAliases ?? isResolutionFinal();
		const throughMorphs = opts?.throughMorphs ?? true;
		const beforeOpt = opts?.before;
		if (!beforeOpt && !this.children.length && this.kind !== "morph" && this.kind !== "alias" && this.foldPathKey === void 0) {
			const leafCtx = {
				root: this,
				node: this,
				path: emptyPath,
				throughAliases,
				throughMorphs,
				fold: (node2) => node2.fold(mapper, opts)
			};
			return invokeFoldMapper(mapper, this, {
				...this.inner,
				meta: this.meta
			}, leafCtx);
		}
		const path = [];
		const memo = opts?.memoize ? /* @__PURE__ */ new Map() : void 0;
		const onCycleOpt = opts?.onCycle;
		const foldCtx = {
			root: this,
			node: this,
			path,
			throughAliases,
			throughMorphs,
			fold: (node2) => {
				if (node2.hasAlias && !driver.activeDepth) enableCycleTracking();
				return node2._fold(driver);
			}
		};
		const driver = {
			path,
			seen: void 0,
			activeDepth: void 0,
			depth: 0,
			lowlink: Number.POSITIVE_INFINITY,
			memo,
			cyclicMemo: void 0,
			sccStack: void 0,
			throughAliases,
			throughMorphs,
			preserveUnvisitedPiped: false,
			omittedMorphRoot: void 0,
			before: beforeOpt ? (node2) => {
				const prevNode = foldCtx.node;
				foldCtx.node = node2;
				try {
					return beforeOpt(node2, () => {
						try {
							return node2._foldNode(driver);
						} finally {
							foldCtx.node = node2;
						}
					}, foldCtx);
				} finally {
					foldCtx.node = prevNode;
				}
			} : void 0,
			onCycle: void 0,
			onAlias: void 0,
			visit: createFoldVisitor(mapper, foldCtx)
		};
		const enableCycleTracking = () => {
			const activeDepth = /* @__PURE__ */ new Map();
			driver.activeDepth = activeDepth;
			if (memo) {
				driver.cyclicMemo = /* @__PURE__ */ new Map();
				driver.sccStack = [];
			}
			const onCycle = (node2) => {
				if (onCycleOpt) {
					const prevNode = foldCtx.node;
					foldCtx.node = node2;
					try {
						return onCycleOpt(node2, foldCtx);
					} finally {
						foldCtx.node = prevNode;
					}
				}
				return throwParseError(writeCyclicFoldMessage(node2.expression));
			};
			driver.onCycle = onCycle;
			driver.onAlias = (alias) => {
				const resolution = alias.resolution;
				const hitDepth = activeDepth.get(resolution.id);
				if (hitDepth !== void 0) {
					if (hitDepth < driver.lowlink) driver.lowlink = hitDepth;
					return onCycle(alias);
				}
				return resolution._fold(driver);
			};
		};
		if (this.hasAlias) enableCycleTracking();
		return this._fold(driver);
	}
	/** shared recursive traversal engine backing both `fold` and `transform` */
	_fold(driver) {
		const pathKey = this.foldPathKey;
		if (pathKey === void 0) return this._foldAtPath(driver);
		driver.path.push(pathKey);
		try {
			return this._foldAtPath(driver);
		} finally {
			driver.path.pop();
		}
	}
	_foldAtPath(driver) {
		if (driver.memo?.has(this.id)) return driver.memo.get(this.id);
		if (driver.seen) {
			const resolved = driver.seen[this.id]?.();
			if (resolved !== void 0) return resolved;
			return driver.before ? driver.before(this) : this._foldNode(driver);
		}
		const activeDepth = driver.activeDepth;
		if (!activeDepth) {
			const out2 = driver.before ? driver.before(this) : this._foldNode(driver);
			if (driver.memo && out2 !== omitFoldChild) driver.memo.set(this.id, out2);
			return out2;
		}
		const cyclicEntry = driver.cyclicMemo?.get(this.id);
		if (cyclicEntry && !hasActiveDep(activeDepth, cyclicEntry.deps)) return cyclicEntry.value;
		const hitDepth = activeDepth.get(this.id);
		if (hitDepth !== void 0) {
			if (hitDepth < driver.lowlink) driver.lowlink = hitDepth;
			return driver.onCycle(this);
		}
		const memoizeThis = driver.memo !== void 0 && !(this.is("alias") && driver.throughAliases);
		const prevLowlink = driver.lowlink;
		const entryDepth = memoizeThis ? driver.depth + 1 : 0;
		const sccMark = memoizeThis ? driver.sccStack.length : 0;
		if (memoizeThis) driver.lowlink = Number.POSITIVE_INFINITY;
		const out = driver.before ? driver.before(this) : this._foldNode(driver);
		if (memoizeThis) {
			const childLowlink = driver.lowlink;
			const sccStack = driver.sccStack;
			if (childLowlink === Number.POSITIVE_INFINITY) {
				if (out !== omitFoldChild) driver.memo.set(this.id, out);
				sccStack.length = sccMark;
				driver.lowlink = prevLowlink;
			} else if (childLowlink >= entryDepth) {
				if (out !== omitFoldChild) driver.cyclicMemo.set(this.id, {
					value: out,
					deps: new Set(sccStack.slice(sccMark))
				});
				sccStack.length = sccMark;
				driver.lowlink = prevLowlink;
			} else driver.lowlink = childLowlink < prevLowlink ? childLowlink : prevLowlink;
		}
		return out;
	}
	_foldNode(driver) {
		if (this.is("alias") && driver.throughAliases) return driver.onAlias(this);
		if (!this.children.length && this.kind !== "morph" && this.kind !== "alias") return driver.visit(this, {
			...this.inner,
			meta: this.meta
		});
		if (driver.seen) {
			const prev = driver.seen[this.id];
			let result;
			driver.seen[this.id] = () => result;
			try {
				const mapped = this._mapChildren(driver);
				const next = driver.visit(this, mapped);
				if (next !== omitFoldChild) result = next;
				return next;
			} finally {
				if (prev) driver.seen[this.id] = prev;
				else delete driver.seen[this.id];
			}
		}
		const activeDepth = driver.activeDepth;
		if (!activeDepth) {
			const mapped = this._mapChildren(driver);
			return driver.visit(this, mapped);
		}
		const prevDepth = activeDepth.get(this.id);
		const myDepth = ++driver.depth;
		activeDepth.set(this.id, myDepth);
		driver.sccStack?.push(this.id);
		try {
			const mapped = this._mapChildren(driver);
			return driver.visit(this, mapped);
		} finally {
			driver.depth--;
			if (prevDepth !== void 0) activeDepth.set(this.id, prevDepth);
			else activeDepth.delete(this.id);
		}
	}
	/** its inner with each child folded through `driver`, omitted children dropped */
	_mapChildren(driver) {
		const mapped = {};
		const inner = this.inner;
		const keys = this.impl.keys;
		for (const k in inner) {
			const v = inner[k];
			if (!keys[k].child) {
				mapped[k] = v;
				continue;
			}
			if (k === "morphs") {
				mapped[k] = this._mapMorphs(driver);
				continue;
			}
			const children = v;
			if (!isArray(children)) {
				const mappedChild = children._fold(driver);
				if (mappedChild !== omitFoldChild) mapped[k] = mappedChild;
				continue;
			}
			const len = children.length;
			if (len === 0) {
				mapped[k] = v;
				continue;
			}
			const mappedList = [];
			if (k === "defaultables") {
				const defaultables = v;
				for (let i = 0; i < len; i++) {
					const entry = defaultables[i];
					const mappedElement = entry[0]._fold(driver);
					if (mappedElement !== omitFoldChild) mappedList.push([mappedElement, entry[1]]);
				}
			} else for (let i = 0; i < len; i++) {
				const mappedChild = children[i]._fold(driver);
				if (mappedChild !== omitFoldChild) mappedList.push(mappedChild);
			}
			if (mappedList.length) mapped[k] = mappedList;
		}
		mapped.meta = this.meta;
		return mapped;
	}
	/** maps a morph's head and (when `throughMorphs` is set) piped roots */
	_mapMorphs(driver) {
		const { head, piped } = this;
		const mappedHead = head ? head._fold(driver) : omitFoldChild;
		let mappedPiped;
		if (driver.throughMorphs) {
			mappedPiped = [];
			for (let i = 0; i < piped.length; i++) {
				const step = piped[i];
				if (hasArkKind(step, "root")) {
					const mappedStep = step._fold(driver);
					if (mappedStep !== omitFoldChild) mappedPiped.push(mappedStep);
					else if (driver.omittedMorphRoot !== void 0) mappedPiped.push(driver.omittedMorphRoot);
				} else mappedPiped.push(step);
			}
		} else if (driver.preserveUnvisitedPiped) mappedPiped = piped;
		else mappedPiped = piped.filter((step) => !hasArkKind(step, "root"));
		if (mappedHead !== omitFoldChild) return [mappedHead, ...mappedPiped];
		if (head && driver.omittedMorphRoot !== void 0 && hasArkKind(mappedPiped[0], "root")) return [driver.omittedMorphRoot, ...mappedPiped];
		return mappedPiped;
	}
	transform(mapper, opts) {
		const ctx = this._tfContext(opts);
		if (!ctx.throughAliases) return this._tf(mapper, ctx);
		let transformed2;
		try {
			transformed2 = resolving(() => this._tf(mapper, ctx));
		} finally {
			for (const id in ctx.synth) $ark.nodesById.delete(ctx.synth[id].id);
		}
		if (!transformed2 || opts?.names) return transformed2;
		let name;
		const names = {};
		const expression = withoutHoleNames(transformed2.expression);
		for (const id in ctx.synth) if (id === this.id) name = `synthetic${hashOf(expression)}`;
		else names[id] = `synthetic${hashOf(`${expression}
${ctx.synth[id].name}`)}`;
		const named = isEmptyObject(names) ? transformed2 : this.transform(mapper, {
			...opts,
			names
		});
		if (!name) return named;
		return printSelfAsThis(this.transform(mapper, {
			...opts,
			names: {
				...names,
				[this.id]: name
			}
		}), named);
	}
	/** the context a transform starts with */
	_tfContext(opts) {
		return {
			root: this,
			selected: void 0,
			seen: {},
			path: [],
			parseOptions: { reduced: opts?.reduced ?? false },
			undeclaredHandling: void 0,
			throughAliases: isResolutionFinal(),
			synth: {},
			...opts
		};
	}
	/** transforms it and the nodes it holds with mapper, returning null to remove it */
	_tf(mapper, ctx) {
		const driver = {
			path: ctx.path,
			seen: ctx.seen,
			activeDepth: void 0,
			depth: 0,
			lowlink: Number.POSITIVE_INFINITY,
			memo: void 0,
			cyclicMemo: void 0,
			sccStack: void 0,
			throughAliases: ctx.throughAliases,
			throughMorphs: ctx.throughMorphs ?? false,
			preserveUnvisitedPiped: true,
			omittedMorphRoot: $ark.kw.unknown,
			before: (node2) => {
				if (ctx.shouldTf?.(node2, ctx) === false) return node2;
				if (node2.is("structure") && node2.handlesUndeclared !== ctx.undeclaredHandling) {
					const prev = ctx.undeclaredHandling;
					ctx.undeclaredHandling = node2.handlesUndeclared;
					try {
						return node2._foldNode(driver);
					} finally {
						ctx.undeclaredHandling = prev;
					}
				}
				return node2._foldNode(driver);
			},
			onCycle: void 0,
			onAlias: (alias) => {
				const resolution = alias.resolution;
				if (!ctx.seen[resolution.id]) {
					const transformed2 = resolution._fold(driver);
					if (transformed2 === omitFoldChild) return omitFoldChild;
					ctx.seen[resolution.id] = () => transformed2;
				}
				ctx.synth[resolution.id] ??= alias.$.openSynthetic(ctx.names?.[resolution.id] ?? (resolution.id === ctx.root.id ? void 0 : alias.expression));
				return alias.$.lazilyResolve(ctx.seen[resolution.id], ctx.synth[resolution.id].id);
			},
			visit: (node2, innerWithMeta) => finalizeTransformNode(node2, innerWithMeta, mapper, ctx)
		};
		const result = this._fold(driver);
		return result === omitFoldChild ? null : result;
	}
	/** a copy with meta applied to the references a selector picks */
	configureRefs(meta, selector = "references") {
		const normalized = NodeSelector.normalize(selector);
		if (typeof meta !== "string" && typeof meta !== "function" && (typeof meta !== "object" || meta === null || Array.isArray(meta))) throwParseError(writeInvalidMetaMessage(printable(meta)));
		if (typeof meta === "object" && "problem" in meta) throwParseError(removedProblemMessage);
		if (typeof meta === "object" && meta.jsonSchema && normalized.boundary !== "self" && !normalized.kind && !normalized.where) {
			const { jsonSchema, ...rest } = meta;
			return this.configureRefs(rest, selector).configureRefs({ jsonSchema }, "self");
		}
		const mapper = typeof meta === "string" ? (kind, inner) => ({
			...inner,
			meta: withoutReplacedKeyword(inner.meta, {
				...inner.meta,
				description: meta
			})
		}) : typeof meta === "function" ? (kind, inner) => ({
			...inner,
			meta: withoutReplacedKeyword(inner.meta, meta(inner.meta))
		}) : (kind, inner) => ({
			...inner,
			meta: withoutReplacedKeyword(inner.meta, {
				...inner.meta,
				...meta
			})
		});
		if (normalized.boundary === "self") {
			const configured = this.$.node(this.kind, mapper(this.kind, {
				...this.inner,
				meta: this.meta
			}));
			return this.isRoot() ? this.$.fin(configured) : configured;
		}
		const rawSelected = this._select(normalized);
		const selected = rawSelected && liftArray(rawSelected);
		const shouldTf = normalized.boundary === "child" ? (node2, ctx) => node2 === ctx.root || ctx.root.children.includes(node2) : normalized.boundary === "shallow" ? (node2) => node2.kind !== "structure" : () => true;
		return this.$.fin(this.transform(mapper, {
			shouldTf,
			selected,
			throughMorphs: normalized.boundary !== "shallow",
			selectedWhere: normalized.where
		}));
	}
};
var flagBits = {
	alters: 1,
	hasMorph: 2,
	ctxPred: 4,
	isCyclic: 8,
	hasAlias: 16,
	topAlias: 32,
	allowsCtx: 64,
	ctxMorph: 128,
	keptDesc: 256,
	userCode: 512,
	costly: 1024,
	reportsPred: 2048
};
for (const name in flagBits) {
	const bit = flagBits[name];
	Object.defineProperty(BaseNode.prototype, name, {
		get() {
			return (this.bits & bit) !== 0;
		},
		set(value) {
			this.bits = value ? this.bits | bit : this.bits & ~bit;
		}
	});
}
var isSimulated = function(l, r, s) {
	if (innerHashesMatch(l, r)) return true;
	if (l.is("alias") || r.is("alias")) {
		if (!s.unfoldsAliases) return true;
		if (s.subsumes) {
			if (l.is("alias") && l.operandsBesides(r)) return true;
			const others = r.is("alias") && r.operandsBesides(l);
			if (others) return others.every((other) => isAssumed(l, other, s, "within"));
		}
		return isAssumed(l, r, s, "simulated");
	}
	if (l.is("union") && !l.inner.ordered) return l.branches.every((branch) => isSimulated(branch, r, s) || s.subsumes && l.branches.some((other) => other !== branch && isSimulated(other, r, s) && isSubsumed(branch, other, s)));
	if (r.is("union") && !r.inner.ordered) return r.branches.some((branch) => isSimulated(l, branch, s));
	if (l.is("sequence") && r.is("sequence") && !l.defLen && !r.defLen) return isSequenceSimulated(l, r, s);
	const lEntries = simulatedEntriesOf(l);
	if (l.kind !== r.kind || lEntries.length !== simulatedEntriesOf(r).length) return false;
	for (const [k, v] of lEntries) {
		if (!(k in r.inner)) return false;
		if (k === "morphs") {
			const lMorphs = v;
			const rMorphs = r.inner.morphs;
			if (lMorphs.length !== rMorphs.length || !lMorphs.every((morph, i) => isNode(morph) && isNode(rMorphs[i]) ? isSimulated(morph, rMorphs[i], s) : morph === rMorphs[i])) return false;
			continue;
		}
		if (l.impl.keys[k].child !== true) {
			if (!isJsonEqual(l.innerJson[k], r.innerJson[k])) return false;
			continue;
		}
		if (k === "signature") {
			if (!innerHashesMatch(v, r.inner[k])) return false;
			continue;
		}
		const lChildren = liftArray(v);
		const rChildren = liftArray(r.inner[k]);
		if (lChildren.length !== rChildren.length || !lChildren.every((lChild, i) => isSimulated(lChild, rChildren[i], s))) return false;
	}
	return true;
};
var isAssumed = function(l, r, s, relation) {
	const pair = `${l.id}${relation === "within" ? "<" : "|"}${r.id}`;
	if (s.failed[pair]) return false;
	if (s.pairs[pair]) s.pairs[pair].assumedBy[s.comparing] = true;
	else {
		s.pairs[pair] = {
			l,
			r,
			relation,
			assumedBy: { [s.comparing]: true }
		};
		s.pending.push(pair);
	}
	return true;
};
var isSequenceSimulated = function(l, r, s) {
	const minLength = Math.max(l.preLen + l.postLen, r.preLen + r.postLen);
	const maxLength = Math.min(l.maxLength ?? Number.POSITIVE_INFINITY, r.maxLength ?? Number.POSITIVE_INFINITY, Math.max(l.leading.length, r.leading.length) + Math.max(l.postLen, r.postLen) + 1);
	for (let length = minLength; length <= maxLength; length++) for (let i = 0; i < length; i++) if (!isSimulated(elementAt(l, length, i), elementAt(r, length, i), s)) return false;
	return true;
};
var elementAt = function(node2, length, i) {
	return i < node2.leading.length ? node2.leading[i].node : i >= length - node2.postLen ? node2.postfix[i - length + node2.postLen] : node2.variadic;
};
var simulatedEntriesOf = function(node2) {
	return node2.is("sequence") && node2.inner.minVariadicLength ? node2.kv.filter(([k]) => k !== "minVariadicLength") : node2.is("structure") && node2.inner.order ? node2.kv.filter(([k]) => k !== "order") : node2.kind !== "unit" && "unit" in node2.inner ? node2.kv.filter(([k]) => k !== "unit") : node2.kv;
};
var isSubsuming = false;
var isSubsumed = function(branch, other, s) {
	if (branch.is("morph") && other.is("morph") && !branch.sameMorphs(other)) return false;
	let intersection;
	isSubsuming = true;
	try {
		intersection = branch.rawIntersect(other);
	} finally {
		isSubsuming = false;
	}
	return !(intersection instanceof Disjoint) && isSimulated(branch, intersection, s) && isSimulated(intersection, branch, s);
};
var isWithin = function(l, r, s) {
	return l.branches.every((lBranch) => r.branches.some((rBranch) => isSimulated(lBranch, rBranch, s)) || r.branches.some((rBranch) => isSubsumed(lBranch, rBranch, s)));
};
var isMutuallySimulated = function(l, r, unfoldsAliases = true) {
	return _isMutuallySimulated(l, r, {
		unfoldsAliases,
		subsumes: false
	}) || unfoldsAliases && !isSubsuming && _isMutuallySimulated(l, r, {
		unfoldsAliases: true,
		subsumes: true
	});
};
var _isMutuallySimulated = function(l, r, how) {
	const s = {
		pairs: {},
		pending: [],
		failed: {},
		comparing: "",
		...how
	};
	const simulates = () => isSimulated(l, r, s) && isSimulated(r, l, s);
	if (!simulates()) return false;
	while (s.pending.length) {
		const pair = s.pending.pop();
		if (s.failed[pair]) continue;
		const compared = s.pairs[pair];
		s.comparing = pair;
		const l2 = compared.l.is("alias") ? compared.l.resolution : compared.l;
		const r2 = compared.r.is("alias") ? compared.r.resolution : compared.r;
		if (compared.relation === "within" ? isWithin(l2, r2, s) : isSimulated(l2, r2, s)) continue;
		s.failed[pair] = true;
		for (const comparison in compared.assumedBy) if (comparison) s.pending.push(comparison);
		else {
			s.comparing = comparison;
			if (!simulates()) return false;
		}
	}
	return true;
};
var withoutReplacedKeyword = function(existing, meta) {
	if (meta.keyword === void 0 || meta.keyword !== existing?.keyword || meta.description === existing.description) return meta;
	const { keyword: _, ...rest } = meta;
	return rest;
};
var referencesThroughAliases = function(references) {
	const reached = new Map(references.map((reference2) => [reference2.id, reference2]));
	for (const reference2 of reached.values()) {
		if (!reference2.is("alias")) continue;
		const resolved = reference2.resolution.byId;
		for (const id in resolved) if (!reached.has(id)) reached.set(id, resolved[id]);
	}
	return [...reached.values()];
};
var referencesWithoutCases = function(root) {
	const references = /* @__PURE__ */ new Set();
	const include = (node2) => {
		if (references.has(node2)) return;
		references.add(node2);
		for (let i = 0; i < node2.children.length; i++) include(node2.children[i]);
		if (node2.is("union")) return;
		for (const referenced of node2.otherRefs) include(referenced);
	};
	include(root);
	return references;
};
var resolveReachedAliases = function(root) {
	const reached = /* @__PURE__ */ new Set();
	const aliases = [];
	const include = (node2) => {
		if (!node2.hasAlias || node2.c.reachedResolved || reached.has(node2)) return;
		reached.add(node2);
		if (node2.is("alias")) aliases.push(node2);
		for (let i = 0; i < node2.children.length; i++) include(node2.children[i]);
		if (node2.is("union")) return;
		for (const referenced of node2.otherRefs) include(referenced);
	};
	include(root);
	for (let i = 0; i < aliases.length; i++) include(aliases[i].resolution);
	for (const node2 of reached) node2.c.reachedResolved = true;
};
var NodeSelector = {
	applyBoundary: {
		self: (node2) => [node2],
		child: (node2) => [...node2.children],
		shallow: (node2) => [...node2.shallowRefs],
		references: (node2) => isResolutionFinal() ? referencesThroughAliases(node2.references) : [...node2.references]
	},
	applyMethod: {
		filter: (nodes) => nodes,
		assertFilter: function(nodes, from, selector) {
			if (nodes.length === 0) throwError(writeSelectAssertionMessage(from, selector));
			return nodes;
		},
		find: (nodes) => nodes[0],
		assertFind: function(nodes, from, selector) {
			if (nodes.length === 0) throwError(writeSelectAssertionMessage(from, selector));
			return nodes[0];
		}
	},
	normalize: function(selector) {
		return typeof selector === "function" ? {
			boundary: "references",
			method: "filter",
			where: selector
		} : typeof selector === "string" ? isKeyOf(selector, NodeSelector.applyBoundary) ? {
			method: "filter",
			boundary: selector
		} : {
			boundary: "references",
			method: "filter",
			kind: selector
		} : {
			boundary: "references",
			method: "filter",
			...selector
		};
	}
};
var writeSelectAssertionMessage = (from, selector) => `${from} had no references matching ${printable(selector)}.`;
var typePathToPropString = function(path) {
	return stringifyPath(path, {
		stringifySymbol: nameOf,
		stringifyNonKey: (node2) => node2.expression
	});
};
var flatRef = (path, node2) => ({
	path,
	node: node2,
	propString: typePathToPropString(path)
});
var ioOf = (node2, ioKind) => ioKind === "in" ? node2._in : node2._out;
var flatRefsAt = (key, node2) => append(node2.flatRefs.map((ref) => flatRef([key, ...ref.path], ref.node)), flatRef([key], node2));
var flatRefsAreEqual = (l, r) => l.propString === r.propString && l.node.equals(r.node);
var flatMorphsAreEqual = function(l, r) {
	return l.propString === r.propString && (l.node.is("morph") && r.node.is("morph") ? l.node.sameMorphs(r.node) : l.node.is("intersection") && r.node.is("intersection") ? l.node.structure?.structMorph === r.node.structure?.structMorph : false);
};
var uniqueFlatRefs = function(refs) {
	const refsByPath = /* @__PURE__ */ new Map();
	return refs.filter((ref) => {
		const atPath = refsByPath.get(ref.propString);
		if (!atPath) refsByPath.set(ref.propString, [ref]);
		else if (atPath.some((existing) => existing.node.equals(ref.node))) return false;
		else atPath.push(ref);
		return true;
	});
};
var appendUniqueNodes = (existing, refs) => appendUnique(existing, refs, { isEqual: (l, r) => l.equals(r) });
var omitFoldChild = Symbol("omitFoldChild");
var emptyPath = Object.freeze([]);
var writeCyclicFoldMessage = (expression) => `Cyclic node '${expression}' cannot be folded without an 'onCycle' handler`;
var writeMissingFoldHandlerMessage = (kind) => `Missing fold handler for node kind '${kind}'`;
var invokeFoldMapper = function(mapper, node2, inner, ctx) {
	if (typeof mapper === "function") return mapper({
		kind: node2.kind,
		inner,
		node: node2
	}, ctx);
	const handlers = mapper;
	const handler = handlers[node2.kind] ?? handlers.default;
	if (!handler) return throwParseError(writeMissingFoldHandlerMessage(node2.kind));
	return handler(inner, ctx);
};
var createFoldVisitor = function(mapper, foldCtx) {
	if (typeof mapper === "function") return (node2, inner) => {
		const prevNode = foldCtx.node;
		foldCtx.node = node2;
		const res = mapper({
			kind: node2.kind,
			inner,
			node: node2
		}, foldCtx);
		foldCtx.node = prevNode;
		return res;
	};
	const handlers = mapper;
	const defaultHandler = handlers.default;
	return (node2, inner) => {
		const handler = handlers[node2.kind] ?? defaultHandler;
		if (!handler) return throwParseError(writeMissingFoldHandlerMessage(node2.kind));
		const prevNode = foldCtx.node;
		foldCtx.node = node2;
		const res = handler(inner, foldCtx);
		foldCtx.node = prevNode;
		return res;
	};
};
var finalizeTransformNode = function(node2, innerWithMeta, mapper, ctx) {
	const $ = ctx.bindScope ?? node2.$;
	const selected = !ctx.selected || ctx.selected.includes(node2) || ctx.selected.some((s) => s.id === node2.id) && (!ctx.selectedWhere || ctx.selectedWhere(node2));
	let transformedInner;
	if (!selected) transformedInner = innerWithMeta;
	else if (typeof mapper === "function") transformedInner = mapper(node2.kind, innerWithMeta, ctx);
	else {
		const handler = mapper[node2.kind];
		transformedInner = handler ? handler(innerWithMeta, ctx) : innerWithMeta;
	}
	if (transformedInner === null) return omitFoldChild;
	if (isNode(transformedInner)) return transformedInner;
	const transformedKeys = Object.keys(transformedInner);
	if ((transformedKeys.length === 0 || transformedKeys.length === 1 && transformedKeys[0] === "meta") && !isEmptyObject(node2.inner)) return omitFoldChild;
	if (node2.hasKindIn("required", "optional", "index") && !("value" in transformedInner)) {
		if (!ctx.undeclaredHandling) return omitFoldChild;
		transformedInner = {
			...transformedInner,
			value: $ark.kw.unknown
		};
	}
	return $.node(node2.kind, transformedInner, ctx.parseOptions);
};
var hasActiveDep = (activeDepth, deps) => {
	for (const id of activeDepth.keys()) if (deps.has(id)) return true;
	return false;
};
var rootApplyRuntimeOf = (config) => config.errors === "all" ? rootApplyRuntime : $ark.errorModes[config.errors];
var compileRootApply = function(node2) {
	return new DynamicFunction(...rootApplyParams, writeRootApply(node2, node2.id))(node2, node2.$.cfg, ...Object.values(rootApplyRuntimeOf(node2.$.cfg)));
};
var writeInnerJson = function(node2) {
	const json = {};
	for (const k in node2.inner) {
		const keyImpl = node2.impl.keys[k];
		if (keyImpl.unserialized) continue;
		json[k] = (keyImpl.serialize ?? (keyImpl.child ? serializeListableChild : defaultValueSerializer))(node2.inner[k]);
	}
	return node2.impl.fixJson?.(json) ?? json;
};
var serializeListableChild = (listableNode) => isArray(listableNode) ? listableNode.map((node2) => node2.bareJson) : listableNode.bareJson;
var possiblyCollapse = function(json, toKey, allowPrimitive) {
	if (toKey === void 0 || !(toKey in json)) return json;
	const collapsibleKeys = Object.keys(json);
	if (collapsibleKeys.length === 1 && collapsibleKeys[0] === toKey) {
		const collapsed = json[toKey];
		if (allowPrimitive) return collapsed;
		if (hasDomain(collapsed, "object") && (Object.keys(collapsed).length === 1 || isArray(collapsed))) return collapsed;
	}
	return json;
};
var sets = () => $ark.sets ?? throwParseError("Set algebra is not installed (import \"arktype\" to install it)");
var missingSetEngineMessage = "Set algebra is not installed (import \"arktype\" to install it)";
var BaseConstraint = class extends BaseNode {
	get [arkKind]() {
		return "constraint";
	}
	intersect(r) {
		return sets().intersect(this, r, this.$);
	}
};
var InternalPrimitiveConstraint = class extends BaseConstraint {
	tApply(data, ctx) {
		if (!this.tAllows(data, ctx)) ctx.nodeError(this.errorCtx, data);
	}
	compile(js) {
		js.checkLeaf(this);
	}
	/** `errorCtx`, once read */
	_errorCtx;
	/** the context of the error it reports when data fails it */
	get errorCtx() {
		return this._errorCtx ??= {
			code: this.kind,
			description: this.description,
			meta: this.meta,
			...this.inner
		};
	}
	/** `errorCtx` written as JavaScript, as compiled code reports it */
	get jsErrorCtx() {
		return compileObjectLiteral(this.errorCtx);
	}
};
var constraintInputOf = function(kind, schema) {
	if (typeof schema === "function") return { predicate: schema };
	if (schema instanceof RegExp) return schema.flags ? {
		rule: schema.source,
		flags: schema.flags
	} : { rule: schema.source };
	const { exclusive, ...input } = typeof schema === "object" && !(schema instanceof Date) ? schema : { rule: schema };
	if (kind === "after" || kind === "before") {
		const limit = typeof input.rule === "string" ? tryParseDate(input.rule, true) : new Date(input.rule);
		if (exclusive) limit.setTime(limit.valueOf() + (kind === "after" ? 1 : -1));
		return {
			...input,
			rule: limit
		};
	}
	if (input.unit !== void 0 && isKeyOf(kind, boundUnitKeys)) input.unit = normalizeBoundUnit(input.unit);
	if (kind === "notEqual" && typeof input.rule === "string") return {
		...input,
		rule: tryParseDate(input.rule, true)
	};
	if (kind === "pattern" && !input.flags) delete input.flags;
	if (!exclusive) return input;
	return kind === "minLength" ? {
		...input,
		rule: input.rule + 1
	} : kind === "maxLength" ? {
		...input,
		rule: input.rule - 1
	} : {
		...input,
		exclusive
	};
};
var throwInvalidOperandError = (...args) => throwParseError(writeInvalidOperandMessage(...args));
var writeInvalidOperandMessage = function(kind, expected, actual) {
	const actualDescription = actual.is("morph") ? "a morph" : actual.isUnknown() ? "unknown" : actual.exclude(expected).brief;
	return `${capitalize$1(kind)} operand must be ${expected.description} (was ${actualDescription})`;
};
var RootModule = class extends DynamicBase {
	get [arkKind]() {
		return "module";
	}
};
var bindModule = function(module, $) {
	return new RootModule(flatMorph(module, (alias, value) => [alias, hasArkKind(value, "module") ? bindModule(value, $) : $.bindRef(value)]));
};
var implementation = implementNode({
	kind: "predicate",
	ownErr: true,
	bareKey: "predicate",
	keys: { predicate: {} },
	defaults: { description: describePredicate },
	stacks: true
});
var PredicateNode = class extends BaseConstraint {
	implied = null;
	expression = baseNameOf(this.predicate);
	tAllows(data, ctx) {
		return (0, this.predicate)(data, this.reportsPred ? silentCtx : ctx);
	}
	errorCtx = {
		code: "predicate",
		description: this.description,
		predicate: this.predicate,
		meta: this.meta
	};
	says = saysOf(this.meta, this.predicate);
	tApply(data, ctx) {
		const errN = ctx.errN;
		const predicate = this.predicate;
		const label = this.meta.label;
		const says = this.says;
		let outer;
		if (label !== void 0) {
			outer = ctx.lbl;
			ctx.lbl = label;
		}
		const valid = says === void 0 ? predicate(data, ctx.external) : predicate(data, ctx.external, says);
		if (label !== void 0) ctx.lbl = outer;
		if (!valid && ctx.errN === errN) ctx.nodeError(this.errorCtx, data);
	}
	jsCond(js, data) {
		if (js.trav !== "Allows" || this.allowsCtx || this.says !== void 0) return void 0;
		return returnsReports.has(this.predicate) ? `${js.ref(this.predicate)}(${data}, ${js.ref(silentCtx)})` : `${js.ref(this.predicate)}(${data})`;
	}
	/**
	* its Apply as an expression, where it's a keyword's check that says
	* nothing: it reads nothing past data, so it's passed nothing else, and an
	* Apply calling it reads no ctx but to fail. Such an Apply is written
	* inside its parent's, where one passing ctx is called with its key pushed
	* and popped around it (each image's url in an invalid product, issues
	* product -7%). Not a callback a build proved reads only its argument:
	* one reading no ctx lets its errors wait until they're read, and a
	* callback reading state it doesn't own must run when it's called
	*/
	jsApplyExpression(js) {
		if (this.says !== void 0 || !js.keywordChecks?.(this.predicate)) return;
		return `!!${js.ref(this.predicate)}(data) || !${js.error(this)}`;
	}
	compile(js) {
		const condition = `${js.ref(this.predicate)}(data, ctx${this.says ? `, ${JSON.stringify(this.says)}` : ""})`;
		if (js.trav === "Allows") {
			js.return(returnsReports.has(this.predicate) ? `${js.ref(this.predicate)}(data, ${js.ref(silentCtx)})` : condition);
			return;
		}
		if (js.addsNoIssues?.(this.predicate)) {
			js.return(this.jsApplyExpression(js) ?? `!!${condition} || !${js.error(this)}`);
			return;
		}
		const label = this.meta.label;
		if (label === void 0 && js.applyPredicate) {
			const call = js.applyPredicate(js.ref(this.predicate), this.says ? JSON.stringify(this.says) : void 0, this);
			if (call !== void 0) {
				js.return(call);
				return;
			}
		}
		js.initErrCount();
		if (label !== void 0) js.const("lbl", "ctx.lbl").line(`ctx.lbl = ${JSON.stringify(label)}`).const("valid", condition).line("ctx.lbl = lbl");
		js.if(`!${label === void 0 ? condition : "valid"} && ctx.errN === errN`, () => js.return(`!${js.error(this)}`));
		js.return("!ctx.failFast || ctx.errN === errN");
	}
};
var Predicate = {
	impl: implementation,
	Node: PredicateNode
};
var implementation2 = implementNode({
	kind: "divisor",
	bareKey: "rule",
	keys: { rule: {} },
	ownErr: true,
	defaults: { description: (node2) => node2.rule === 1 ? "an integer" : node2.rule === 2 ? "even" : `a multiple of ${node2.rule}` },
	coversNoun: true
});
var DivisorNode = class extends InternalPrimitiveConstraint {
	constructor(...args) {
		super(...args);
		if (!Number.isInteger(this.rule)) throwParseError(writeNonIntegerDivisorMessage(this.rule));
		if (this.rule === 0) throwParseError(zeroDivisorMessage);
	}
	tAllows(data) {
		return data % this.rule === 0;
	}
	jsCond(js, data) {
		return `${data} % ${this.rule} === 0`;
	}
	implied = $ark.kw.number.internal;
	expression = `% ${printDecimal(this.rule)}`;
};
var Divisor = {
	impl: implementation2,
	Node: DivisorNode
};
var writeNonIntegerDivisorMessage = (divisor) => `divisor must be an integer (was ${divisor})`;
var zeroDivisorMessage = "divisor must be non-zero";
var BaseRange = class extends InternalPrimitiveConstraint {
	expression;
	constructor(...args) {
		super(...args);
		if (this.opKind === "length") assertLengthRule(this.kind, this.rule);
		else if (this.opKind === "value") {
			if (typeof this.rule !== "number" || Number.isNaN(this.rule)) throwParseError(writeInvalidRangeRuleMessage(this.kind, this.rule));
		} else if (!(this.rule instanceof Date) || !isValidDate(this.rule)) throwParseError(writeInvalidRangeRuleMessage(this.kind, this.rule));
		this.expression = `${this.comparator} ${this.opKind === "date" ? `d'${this.stringLimit}'` : printDecimal(this.rule)}`;
	}
	sameInner(r) {
		if (!Number.isFinite(this.rule) || !Number.isFinite(r.rule)) return void 0;
		return this.rule === r.rule && this.exclusive === r.exclusive;
	}
	/** the kind of data its bound applies to: a value, a length or a date */
	get opKind() {
		return operandKindsByBoundKind[this.kind];
	}
	get comparator() {
		return compileComparator(this.kind, this.exclusive);
	}
	/** its rule as a number, a Date's time where it's a Date */
	get numRule() {
		return this.rule.valueOf();
	}
	get limitKind() {
		return this.comparator["0"] === "<" ? "upper" : "lower";
	}
	jsCond(js, data) {
		return `${this.opKind === "value" ? data : this.opKind === "length" ? `${data}.length` : `${data}.valueOf()`} ${this.comparator} ${js.num(this.numRule)}`;
	}
	get stringLimit() {
		return this.opKind === "date" ? dateLimitToString(this.numRule) : `${this.numRule}`;
	}
	isStricterThan(r) {
		return (this.limitKind === "upper" ? this.numRule < r.numRule : this.numRule > r.numRule) || this.numRule === r.numRule && this.exclusive === true && !r.exclusive;
	}
	overlapsRange(r) {
		if (this.isStricterThan(r)) return false;
		if (this.numRule === r.numRule && (this.exclusive || r.exclusive)) return false;
		return true;
	}
	overlapIsUnit(r) {
		return this.numRule === r.numRule && !this.exclusive && !r.exclusive;
	}
};
var boundKindPairsByLower = {
	min: "max",
	minLength: "maxLength",
	after: "before"
};
var writeInvalidLengthBoundMessage = (kind, limit) => `${kind} bound must be a positive integer (was ${limit})`;
var writeInvalidRangeRuleMessage = function(kind, limit) {
	return `${kind} bound must be ${kind === "before" || kind === "after" ? "a valid Date" : "a number"} (was ${printable(limit)})`;
};
var assertLengthRule = (kind, rule) => {
	if (!Number.isInteger(rule) || rule < 0) throwParseError(writeInvalidLengthBoundMessage(kind, rule));
};
var operandKindsByBoundKind = {
	min: "value",
	max: "value",
	minLength: "length",
	maxLength: "length",
	after: "date",
	before: "date"
};
var compileComparator = (kind, exclusive) => `${isKeyOf(kind, boundKindPairsByLower) ? ">" : "<"}${exclusive ? "" : "="}`;
var dateLimitToString = (limit) => typeof limit === "string" ? limit : new Date(limit).toISOString();
var writeUnboundableMessage = (root) => `Bounded expression ${root} must be exactly one of number, string, Array, or Date`;
var implementation3 = implementNode({
	kind: "after",
	bareKey: "rule",
	ownErr: true,
	keys: { rule: { serialize: (schema) => schema.toISOString() } },
	defaults: { description: (node2) => `${describeCollapsibleDate(node2.rule)} or later` }
});
var AfterNode = class extends BaseRange {
	implied = $ark.kw.Date.internal;
	collapsibleLimitString = describeCollapsibleDate(this.rule);
	tAllows(data) {
		return data >= this.rule;
	}
};
var After = {
	impl: implementation3,
	Node: AfterNode
};
var implementation4 = implementNode({
	kind: "before",
	bareKey: "rule",
	ownErr: true,
	keys: { rule: { serialize: (schema) => schema.toISOString() } },
	defaults: { description: (node2) => `${describeCollapsibleDate(node2.rule)} or earlier` }
});
var BeforeNode = class extends BaseRange {
	collapsibleLimitString = describeCollapsibleDate(this.rule);
	tAllows(data) {
		return data <= this.rule;
	}
	implied = $ark.kw.Date.internal;
};
var Before = {
	impl: implementation4,
	Node: BeforeNode
};
var implementation5 = implementNode({
	kind: "exactLength",
	bareKey: "rule",
	keys: {
		rule: {},
		unit: { unserialized: true }
	},
	ownErr: true,
	defaults: { description: function(node2) {
		return node2.rule === 0 && !isCustomBoundUnit(node2.unit) ? "empty" : `exactly ${formatBoundCount(node2.rule, node2.unit, `length ${node2.rule}`)}`;
	} }
});
var ExactLengthNode = class extends InternalPrimitiveConstraint {
	constructor(...args) {
		super(...args);
		assertLengthRule("exactLength", this.rule);
	}
	tAllows(data) {
		return data.length === this.rule;
	}
	jsCond(js, data) {
		return `${data}.length === ${this.rule}`;
	}
	implied = $ark.kw.lengthBoundable.internal;
	expression = `== ${this.rule}`;
};
var ExactLength = {
	impl: implementation5,
	Node: ExactLengthNode
};
var implementation6 = implementNode({
	kind: "max",
	bareKey: "rule",
	ownErr: true,
	keys: {
		rule: {},
		exclusive: {},
		unit: { unserialized: true }
	},
	defaults: { description: function(node2) {
		if (node2.rule === 0 && !node2.unit) return node2.exclusive ? "negative" : "non-positive";
		return `${node2.exclusive ? "less than" : "at most"} ${formatBoundCount(node2.rule, node2.unit)}`;
	} },
	coversNoun: true
});
var MaxNode = class extends BaseRange {
	implied = $ark.kw.number.internal;
	tAllows = this.exclusive ? (data) => data < this.rule : (data) => data <= this.rule;
};
var Max = {
	impl: implementation6,
	Node: MaxNode
};
var implementation7 = implementNode({
	kind: "maxLength",
	bareKey: "rule",
	ownErr: true,
	keys: {
		rule: {},
		unit: { unserialized: true }
	},
	defaults: { description: (node2) => `at most ${formatBoundCount(node2.rule, node2.unit, `length ${node2.rule}`)}` }
});
var MaxLengthNode = class extends BaseRange {
	implied = $ark.kw.lengthBoundable.internal;
	tAllows(data) {
		return data.length <= this.rule;
	}
};
var MaxLength = {
	impl: implementation7,
	Node: MaxLengthNode
};
var implementation8 = implementNode({
	kind: "min",
	bareKey: "rule",
	ownErr: true,
	keys: {
		rule: {},
		exclusive: {},
		unit: { unserialized: true }
	},
	defaults: { description: function(node2) {
		if (node2.rule === 0 && !node2.unit) return node2.exclusive ? "positive" : "non-negative";
		return `${node2.exclusive ? "more than" : "at least"} ${formatBoundCount(node2.rule, node2.unit)}`;
	} },
	coversNoun: true
});
var MinNode = class extends BaseRange {
	implied = $ark.kw.number.internal;
	tAllows = this.exclusive ? (data) => data > this.rule : (data) => data >= this.rule;
};
var Min = {
	impl: implementation8,
	Node: MinNode
};
var implementation9 = implementNode({
	kind: "minLength",
	bareKey: "rule",
	ownErr: true,
	keys: {
		rule: {},
		unit: { unserialized: true }
	},
	defaults: { description: function(node2) {
		return node2.rule === 1 && !isCustomBoundUnit(node2.unit) ? "non-empty" : `at least ${formatBoundCount(node2.rule, node2.unit, `length ${node2.rule}`)}`;
	} }
});
var MinLengthNode = class extends BaseRange {
	implied = $ark.kw.lengthBoundable.internal;
	tAllows(data) {
		return data.length >= this.rule;
	}
};
var MinLength = {
	impl: implementation9,
	Node: MinLengthNode
};
var implementation10 = implementNode({
	kind: "notEqual",
	bareKey: "rule",
	keys: {
		rule: { serialize: (rule) => rule instanceof Date ? rule.toISOString() : rule },
		unit: { unserialized: true }
	},
	ownErr: true,
	stacks: true,
	defaults: { description: function(node2) {
		return `other than ${node2.rule instanceof Date ? describeCollapsibleDate(node2.rule) : formatBoundCount(node2.rule, node2.unit)}`;
	} },
	coversNoun: true
});
var NotEqualNode = class extends InternalPrimitiveConstraint {
	isDate = this.rule instanceof Date;
	numRule = this.rule.valueOf();
	tAllows = this.isDate ? (data) => data.valueOf() !== this.numRule : (data) => data !== this.numRule;
	jsCond(js, data) {
		return `${data}${this.isDate ? ".valueOf()" : ""} !== ${this.numRule}`;
	}
	implied = $ark.kw[this.isDate ? "Date" : "number"].internal;
	expression = `!= ${this.isDate ? `d'${this.rule.toISOString()}'` : printDecimal(this.rule)}`;
};
var NotEqual = {
	impl: implementation10,
	Node: NotEqualNode
};
var implementation11 = implementNode({
	kind: "notEqualLength",
	bareKey: "rule",
	keys: {
		rule: {},
		unit: { unserialized: true }
	},
	ownErr: true,
	stacks: true,
	defaults: { description: (node2) => `other than ${formatBoundCount(node2.rule, node2.unit, `length ${node2.rule}`)}` }
});
var NotEqualLengthNode = class extends InternalPrimitiveConstraint {
	constructor(...args) {
		super(...args);
		assertLengthRule("notEqualLength", this.rule);
	}
	tAllows(data) {
		return data.length !== this.rule;
	}
	jsCond(js, data) {
		return `${data}.length !== ${this.rule}`;
	}
	implied = $ark.kw.lengthBoundable.internal;
	expression = `!= ${this.rule}`;
};
var NotEqualLength = {
	impl: implementation11,
	Node: NotEqualLengthNode
};
var boundImplementationsByKind = {
	min: Min.impl,
	max: Max.impl,
	minLength: MinLength.impl,
	maxLength: MaxLength.impl,
	exactLength: ExactLength.impl,
	after: After.impl,
	before: Before.impl,
	notEqual: NotEqual.impl,
	notEqualLength: NotEqualLength.impl
};
var boundClassesByKind = {
	min: Min.Node,
	max: Max.Node,
	minLength: MinLength.Node,
	maxLength: MaxLength.Node,
	exactLength: ExactLength.Node,
	after: After.Node,
	before: Before.Node,
	notEqual: NotEqual.Node,
	notEqualLength: NotEqualLength.Node
};
var implementation12 = implementNode({
	kind: "pattern",
	bareKey: "rule",
	keys: {
		rule: {},
		flags: {}
	},
	coversNoun: true,
	coversExpr: true,
	ownErr: true,
	stacks: true,
	defaults: { description: (node2) => `matched by ${node2.rule}` }
});
var testsByExpression = {
	[`${emailMatcher}`]: isEmail,
	[`${numericStringMatcher}`]: isNumericString,
	[`${wellFormedIntegerMatcher}`]: isWellFormedInteger,
	[`${uuidMatcher}`]: isUuid,
	[`${ipv4Matcher}`]: isIpv4,
	[`${ipv6Matcher}`]: isIpv6,
	[`${iso8601Matcher}`]: isIso8601,
	[`${iso8601DateMatcher}`]: isIso8601Date
};
var shortestTestsByExpression = {
	[`${iso8601Matcher}`]: isIso8601Compact,
	[`${uuidMatcher}`]: isUuidCompact,
	[`${ipv4Matcher}`]: isIpv4Compact,
	[`${ipv6Matcher}`]: isIpv6Compact
};
var repeatedAtom = /^\^(?:\[(?:[^\\\]]|\\.)*]|\\[DSWdsw]|\\[^\dA-Za-z]|[^$()*+?[\\\]^{|}])(?:[*+]|{\d+,})\$$/;
var isRepeatedAtom = (rule, flags) => (flags === void 0 || /^[disu]*$/.test(flags)) && repeatedAtom.test(rule);
var escapesInRegexLiteral = {
	"/": "\\/",
	"\n": "\\n",
	"\r": "\\r",
	"\u2028": "\\u2028",
	"\u2029": "\\u2029"
};
var countedAtom = /(\\[DSWdsw]|\[(?:\\[\S\s]|[^\\\]])*])(?:{(\d+)}(?!\?))?|\\[\S\s]/g;
var minWrittenOut = 4;
var maxWrittenOutLength = 1024;
var writtenOut = function(instance) {
	const { source, flags } = instance;
	if (!source.includes("{")) return instance;
	const written = source.replace(countedAtom, (token, atom, count) => count && +count >= minWrittenOut && +count * atom.length <= maxWrittenOutLength ? atom.repeat(+count) : token);
	return written === source || written.length > maxWrittenOutLength ? instance : new RegExp(written, flags);
};
var regexOf = (rule, flags) => {
	try {
		return new RegExp(rule, flags);
	} catch (e) {
		return throwParseError(String(e));
	}
};
var writeRegexLiteral = (rule, flags = "") => `/${rule.replace(/\\.|[\n\r/\u2028\u2029]/g, (token) => escapesInRegexLiteral[token] ?? token)}/${flags}`;
var fixedAsciiCond = function(rule, flags, data) {
	if (flags || !rule.startsWith("^") || !rule.endsWith("$")) return;
	const body = rule.slice(1, -1);
	if (!body.length) return;
	const tests = [];
	let i = 0;
	const len = body.length;
	while (i < len) {
		let test;
		const ch = body[i];
		if (ch === "\\") {
			if (++i >= len) return;
			const esc = body[i++];
			if (esc === "d") test = (e) => `(${e} - 48) >>> 0 < 10`;
			else if ("-._/:\\+ ".includes(esc)) {
				const code = esc.charCodeAt(0);
				test = (e) => `${e} === ${code}`;
			} else return;
		} else if (ch === "[") {
			const end = body.indexOf("]", i + 1);
			if (end === -1 || end === i + 1 || body[i + 1] === "^") return;
			const cls = body.slice(i + 1, end);
			i = end + 1;
			const parts = [];
			let j = 0;
			while (j < cls.length) {
				if (cls[j] === "\\") {
					if (++j >= cls.length) return;
					const esc = cls[j++];
					if (esc === "d") parts.push((e) => `(${e} - 48) >>> 0 < 10`);
					else if ("-._/:\\".includes(esc)) {
						const code = esc.charCodeAt(0);
						parts.push((e) => `${e} === ${code}`);
					} else return;
					continue;
				}
				const c1 = cls.charCodeAt(j);
				if (c1 >= 128) return;
				if (j + 2 < cls.length && cls[j + 1] === "-" && cls[j + 2] !== "\\") {
					const c2 = cls.charCodeAt(j + 2);
					if (c2 >= 128 || c2 < c1) return;
					const span = c2 - c1 + 1;
					parts.push((e) => `(${e} - ${c1}) >>> 0 < ${span}`);
					j += 3;
				} else {
					parts.push((e) => `${e} === ${c1}`);
					j++;
				}
			}
			if (!parts.length || parts.length > 3) return;
			test = parts.length === 1 ? parts[0] : (e) => `(${parts.map((p) => p(e)).join(" || ")})`;
		} else if ("^$.*+?(){}|".includes(ch)) return;
		else {
			const code = ch.charCodeAt(0);
			if (code >= 128) return;
			i++;
			test = (e) => `${e} === ${code}`;
		}
		let count = 1;
		if (i < len && body[i] === "{") {
			const close = body.indexOf("}", i + 1);
			if (close === -1) return;
			const raw = body.slice(i + 1, close);
			if (!/^\d+$/.test(raw)) return;
			count = +raw;
			if (count < 1 || count > 16) return;
			i = close + 1;
		}
		if (i < len && "*+?".includes(body[i])) return;
		if (tests.length + count > 16) return;
		for (let k = 0; k < count; k++) tests.push(test);
	}
	if (!tests.length) return;
	const checks = tests.map((t, idx) => t(`${data}.charCodeAt(${idx})`));
	return `(${data}.length === ${tests.length} && ${checks.join(" && ")})`;
};
var PatternNode = class extends InternalPrimitiveConstraint {
	constructor(...args) {
		super(...args);
		if (fixedAsciiCond(this.rule, this.flags, "_") === void 0) this.costly = true;
	}
	instance = regexOf(this.rule, this.flags);
	tested = writtenOut(this.instance);
	smallTested = this.tested.source.length <= this.instance.source.length + 16 ? this.tested : this.instance;
	expression = writeRegexLiteral(this.rule, this.flags);
	test = testsByExpression[`${this.instance}`];
	shortestTest = shortestTestsByExpression[`${this.instance}`];
	isRepeated = isRepeatedAtom(this.rule, this.flags);
	resetsLastIndex = this.instance.global || this.instance.sticky;
	tAllows = this.test ?? (this.isRepeated ? (string) => matchesRepeated(this.tested, string) : this.resetsLastIndex ? (string) => {
		this.tested.lastIndex = 0;
		return this.tested.test(string);
	} : this.tested.test.bind(this.tested));
	jsCond(js, data) {
		const test = js.shortest ? this.shortestTest : this.test;
		if (test) return `${js.ref(test)}(${data})`;
		if (!js.shortest) {
			const fixed = fixedAsciiCond(this.rule, this.flags, data);
			if (fixed) return fixed;
		}
		const instance = js.ref(js.shortest ? this.smallTested : this.tested);
		if (this.isRepeated) return `${js.ref(matchesRepeated)}(${instance}, ${data})`;
		return this.resetsLastIndex ? `(${instance}.lastIndex = 0, ${instance}.test(${data}))` : `${instance}.test(${data})`;
	}
	implied = $ark.kw.string.internal;
};
var Pattern = {
	impl: implementation12,
	Node: PatternNode
};
var message = {
	get() {
		return this._s();
	},
	enumerable: true
};
var toJson = {
	value() {
		return {
			issues: this._s(true),
			message: this._s()
		};
	},
	writable: true,
	configurable: true
};
var jsonKeyOf = (k) => typeof k === "symbol" ? String(k) : k;
var jsonPathOf = function(path) {
	return path.map((segment) => typeof segment === "object" && segment !== null ? { key: jsonKeyOf(segment.key) } : jsonKeyOf(segment));
};
var jsonIssueOf = function(issue) {
	return {
		...issue.code !== void 0 && { code: issue.code },
		...issue.path !== void 0 && { path: jsonPathOf(issue.path) },
		...issue.expected !== void 0 && { expected: issue.expected },
		message: issue.message,
		...issue.errors?.length ? { errors: issue.errors.map(jsonIssueOf) } : {}
	};
};
var issuesToJson = {
	value() {
		return this.map(jsonIssueOf);
	},
	writable: true,
	configurable: true
};
var serializableIssuesOf = function(issues) {
	return typeof issues.toJSON === "function" ? issues : Object.defineProperty(Object.isExtensible(issues) ? issues : [...issues], "toJSON", issuesToJson);
};
var standardFailureOf = function(errors) {
	const issues = serializableIssuesOf(errors.issues);
	return Object.defineProperty(Object.defineProperty(Object.defineProperty({ issues }, "_s", {
		value: (json) => json ? typeof errors.toJSON === "function" ? errors.toJSON() : issues.map(jsonIssueOf) : errors.summary,
		writable: true
	}), "message", message), "toJSON", toJson);
};
var BaseProp = class extends BaseConstraint {
	get required() {
		return this.kind === "required";
	}
	get optional() {
		return this.kind === "optional";
	}
	get implied() {
		return $ark.kw.object.internal;
	}
	get serializedKey() {
		return compileSerializedValue(this.key);
	}
	/** its key as a path prints it, a symbol by its name */
	get keyStr() {
		return typeof this.key === "string" ? formatPropKey(this.key) : printable(this.key);
	}
	initFlat() {
		this.c.flatRefs = flatRefsAt(this.key, this.value);
		this.c.flatMorphs = [];
	}
	get foldPathKey() {
		return this.key;
	}
	sameInner(r) {
		if (this.key !== r.key) return false;
		return this.value === r.value && this.inner.default === r.inner.default && this.hasDef() === r.hasDef() ? true : void 0;
	}
	/** whether it's an optional prop with a default */
	hasDef() {
		return "default" in this.inner;
	}
	/** whether data has a value at its key, which its value transforms and a default leaves alone */
	holdsValue(data) {
		return this.key in data;
	}
	/** writes whether `data` holds its key with a value */
	jsHoldsValue(js, data) {
		return `${js.serialize(this.key)} in ${data}`;
	}
	tAllows(data, ctx) {
		if (this.key in data) {
			if (typeof ctx !== "object") return this.value.tAllows(data[this.key], ctx);
			ctx.path.push(this.key);
			const ok = this.value.tAllows(data[this.key], ctx);
			ctx.path.pop();
			return ok;
		}
		return this.optional;
	}
	tApply(data, ctx) {
		if (this.key in data) {
			ctx.path.push(this.key);
			applyValue(this.value, data[this.key], ctx);
			ctx.path.pop();
		} else if (this.is("required")) {
			ctx.path.push(this.key);
			ctx.nodeError(this.errorCtx, data);
			ctx.path.pop();
		}
	}
	compile(js) {
		const expression = this.jsExpression(js);
		if (expression !== void 0) {
			js.return(expression);
			return;
		}
		const key = js.serialize(this.key);
		js.if(`${key} in data`, () => js.travKey(key, `data${js.prop(this.key)}`, this.value));
		if (this.is("required")) js.else(() => js.trav === "Apply" ? js.if(js.error(this, key), () => js.return(false)) : js.return(false));
		js.return(true);
	}
	/** whether a required property's value rejects undefined in Allows without an explicit `key in data` check */
	get allowsWithoutKeyIn() {
		return this.is("required") && this.value.branches.every((branch) => {
			const input = branch.is("morph") ? branch.head : branch;
			const basis = input?.is("intersection") ? input.basis : input;
			return !!basis?.isBasis() && !(basis.is("unit") && basis.unit === void 0);
		});
	}
	jsExpression(js) {
		const key = js.serialize(this.key);
		const value = `data${js.prop(this.key)}`;
		if (this.allowsWithoutKeyIn && (js.trav === "Allows" || !this.value.tfs && !this.value.entersAlias)) {
			if (js.trav === "Apply") {
				const enumHolds = js.requiredEnumHolds?.(this, key);
				if (enumHolds !== void 0) return enumHolds;
				const condition = isDecidedByAllows(this.value) && this.value.jsCond?.(js, value);
				const site = condition && js.failingSiteOf?.(this);
				const fails2 = this.value.isBasis() ? `!${js.error(this, key, "data", value)}` : site ? `!${js.failsSite(site, "data", key, value)}` : js.passesIn(`${condition && js.failingApplyOf?.(this.value) || js.traversal(this.value, "Apply")}, data, ${js.applied(key, value, js.site(this))}`, {
					checked: !!condition,
					allows: condition || this.value.allowsCtx ? void 0 : js.allows(this.value, value)
				});
				if (condition) return `${condition} || ${fails2}`;
				return fails2;
			}
			if (this.value.allowsCtx && this.value.checksCtx) return;
			return this.value.jsCond?.(js, value) ?? js.inv(this.value, { arg: value });
		}
		const fails = js.keyFails(key, value, this.value);
		if (fails === void 0) return;
		return this.is("optional") ? js.optionalKeyHolds(key, fails) : js.trav === "Apply" ? js.requiredKeyHolds(key, fails, js.error(this, key)) : `${key} in data && !(${fails})`;
	}
};
var argSlot = "\0@ark_v@\0";
var bindArgRead = function(cond, varName, rawExpr) {
	const idx = cond.indexOf(argSlot);
	if (idx === -1) return cond;
	const after = cond.slice(idx + argSlot.length).split(argSlot).join(varName);
	return `${cond.slice(0, idx)}(${varName} = ${rawExpr})${after}`;
};
var compilePropsAllows = function({ js, props, read, initialConds = [], onBreak, onReturnFail }) {
	const inlineCondOf = (val, arg) => val.jsAllowsCond?.(js, arg) ?? val.jsCond?.(js, arg);
	let needsV = false;
	let needsA = false;
	const steps = props.map((prop) => {
		const isRead = prop === read;
		const rawExpr = isRead ? "_r" : `data${js.prop(prop.key)}`;
		const val = prop.value;
		const variadicSpec = val.is("intersection") ? val.inlinableVariadicAllows : void 0;
		if (variadicSpec) {
			if (!isRead) needsA = true;
			return {
				prop,
				isRead,
				rawExpr,
				variadicSpec
			};
		}
		if (val.allowsCtx && val.checksCtx) return {
			prop,
			isRead,
			rawExpr
		};
		if (isRead) return {
			prop,
			isRead,
			rawExpr,
			inlineCond: inlineCondOf(val, "_r")
		};
		if (val.jsCond && isSingleReadCond(val) && !val.jsAllowsCond?.(js, argSlot)) return {
			prop,
			isRead,
			rawExpr,
			singleCond: val.jsCond(js, rawExpr)
		};
		const inlineCond = inlineCondOf(val, argSlot);
		if (inlineCond !== void 0 && inlineCond.includes(argSlot)) needsV = true;
		return {
			prop,
			isRead,
			rawExpr,
			inlineCond
		};
	});
	const decls = [...needsV ? ["_v"] : [], ...needsA ? ["_a"] : []];
	if (decls.length) js.line(`var ${decls.join(", ")}`);
	const conds = [...initialConds];
	const flushConds = () => {
		if (!conds.length) return;
		js.if(`!(${conds.join(" && ")})`, () => (onBreak(), js));
		conds.length = 0;
	};
	const emitStatementsFor = ({ prop, isRead, rawExpr, variadicSpec, singleCond, inlineCond }) => {
		const val = prop.value;
		if (variadicSpec) {
			const arrExpr = isRead ? rawExpr : "_a";
			if (!isRead) js.set("_a", rawExpr);
			compileVariadicAllowsLoop({
				js,
				arrExpr,
				preConds: variadicSpec.preConds,
				variadic: variadicSpec.variadic,
				onArrFail: onBreak,
				onElemFail: onReturnFail
			});
			return;
		}
		if (val.allowsCtx && val.checksCtx) {
			js.if(`!${js.inv(prop)}`, () => (onBreak(), js));
			return;
		}
		if (singleCond !== void 0) {
			js.if(`!(${singleCond})`, () => (onBreak(), js));
			return;
		}
		if (inlineCond !== void 0) {
			const bound = isRead ? inlineCond : bindArgRead(inlineCond, "_v", rawExpr);
			js.if(`!(${bound})`, () => (onBreak(), js));
			return;
		}
		js.if(`!${js.inv(val, {
			arg: rawExpr,
			kind: "Allows"
		})}`, () => (onBreak(), js));
	};
	for (const step of steps) {
		const { prop, isRead, rawExpr, variadicSpec, singleCond, inlineCond } = step;
		const val = prop.value;
		if (prop.allowsWithoutKeyIn) {
			if (variadicSpec) {
				if (!isRead && !variadicSpec.preConds.length) {
					conds.push(`Array.isArray(_a = ${rawExpr})`);
					flushConds();
					compileVariadicAllowsLoop({
						js,
						arrExpr: "_a",
						preConds: variadicSpec.preConds,
						variadic: variadicSpec.variadic,
						onArrFail: onBreak,
						onElemFail: onReturnFail,
						skipIsArray: true
					});
				} else {
					flushConds();
					emitStatementsFor(step);
				}
				continue;
			}
			if (val.allowsCtx && val.checksCtx) {
				conds.push(`(${js.inv(prop)})`);
				continue;
			}
			if (isRead) {
				conds.push(`(${inlineCond ?? js.inv(val, {
					arg: "_r",
					kind: "Allows"
				})})`);
				continue;
			}
			if (singleCond !== void 0) {
				conds.push(`(${singleCond})`);
				continue;
			}
			if (inlineCond !== void 0) {
				conds.push(`(${bindArgRead(inlineCond, "_v", rawExpr)})`);
				continue;
			}
			conds.push(`(${js.inv(val, {
				arg: rawExpr,
				kind: "Allows"
			})})`);
			continue;
		}
		if (!isRead && val.allowsCtx && val.checksCtx) {
			conds.push(`(${js.inv(prop)})`);
			continue;
		}
		if (!isRead && prop.is("optional") && singleCond !== void 0) {
			const key2 = js.serialize(prop.key);
			conds.push(`(!(${key2} in data) || (${singleCond}))`);
			continue;
		}
		flushConds();
		const key = js.serialize(prop.key);
		if (prop.is("required")) {
			js.if(`!(${key} in data)`, () => (onBreak(), js));
			emitStatementsFor(step);
		} else {
			const present = () => (emitStatementsFor(step), js);
			js.if(`${key} in data`, present);
		}
	}
	return conds;
};
var formatPropKey = function(key) {
	return key === "" || key.endsWith("?") || key.startsWith("[") && key.endsWith("]") || key === "+ (undeclared)" || key.includes(":") || key.includes(",") ? JSON.stringify(key) : key;
};
var implementation13 = implementNode({
	kind: "optional",
	ownErr: false,
	stacks: true,
	keys: {
		key: {},
		value: {
			child: true,
			structural: true
		},
		default: { keepUndef: true }
	},
	defaults: { description: (node2) => `${node2.keyStr}?: ${elided(node2.value.description)}` }
});
var OptionalNode = class extends BaseProp {
	constructor(...args) {
		super(...args);
		if (!$ark.sets && this.$.cfg.exactOptionalPropertyTypes === false) throwParseError(missingSetEngineMessage);
		if ("default" in this.inner) assertDefaultValueAssignability(this.requiredValue, this.inner.default, this.key, this);
		this.hasMorph ||= typeof this.inner.default === "function";
		this.ctxMorph ||= this.defMorph?.length === 2;
	}
	getIo(ioKind) {
		if (ioKind === "out" || !this.hasDef()) return super.getIo(ioKind);
		return this.$.node("optional", {
			key: this.key,
			value: this.value._in
		}, { reduced: true });
	}
	_requiredValue;
	/**
	* its value where its key is required, which without
	* exactOptionalPropertyTypes drops the undefined its key allowed, as
	* TS's `-?` does
	*/
	get requiredValue() {
		return this._requiredValue ??= this.$.cfg.exactOptionalPropertyTypes === false ? withoutUndefined$1(this.value) : this.value;
	}
	_outProp;
	get outProp() {
		if (!this.hasDef()) return this;
		const { default: defaultValue, ...requiredInner } = this.inner;
		return this._outProp ??= this.$.node("required", {
			...requiredInner,
			value: this.requiredValue
		}, { reduced: true });
	}
	get expression() {
		return this.c.expression ??= composing(() => this.hasDef() ? `${this.keyStr}: ${elided(this.value.expression)} = ${printable(this.inner.default, { ownDataOnly: true })}` : `${this.keyStr}?: ${elided(this.value.expression)}`);
	}
	/** the morph writing its default when its key is missing */
	defMorph = this.hasDef() ? computeDefaultValueMorph(this.key, this.requiredValue, this.default) : void 0;
	defaultsUndefined = this.hasDef() && this.$.cfg.exactOptionalPropertyTypes === false;
	holdsValue(data) {
		return this.defaultsUndefined ? data[this.key] !== void 0 : this.key in data;
	}
	jsHoldsValue(js, data) {
		return this.defaultsUndefined ? `${data}${js.prop(this.key)} !== undefined` : super.jsHoldsValue(js, data);
	}
};
var Optional = {
	impl: implementation13,
	Node: OptionalNode
};
var withoutUndefined$1 = function(value) {
	const branches = value.branches.filter((branch) => !branch.hasUnit(void 0));
	if (branches.length === value.branches.length) return value;
	return value.$.node("union", {
		branches,
		...value.is("union") && value.ordered ? { ordered: true } : {}
	});
};
var assertDefaultValueAssignability = function(node2, value, key, owner) {
	if (isThunk(value)) return value;
	if (hasDomain(value, "object")) throwParseError(writeNonPrimitiveNonFunctionDefaultValueMessage(key));
	return checkDefault(node2, value, key, owner);
};
var checkDefault = function(node2, value, key, owner) {
	if (!isResolutionFinal() && node2.hasAlias) {
		if (owner) owner.c.unchecked = (owner.c.unchecked ?? 0) + 1;
		queueUnchecked(() => {
			checkDefault(node2, value, key, owner);
			if (owner) owner.c.unchecked--;
		});
		return value;
	}
	if ($ark.deferDefaultCheck?.(node2, value, key, owner)) return value;
	const out = node2.in.traverseUnused(value);
	if (out instanceof ArkErrors) {
		const errors = node2.meta.description !== void 0 && node2.alters ? inputErrors(node2, value) : out;
		const en2 = $ark.defaultConfig.locale;
		if (key === null) throwParseError(`Default ${errors.summaryIn(en2)}`);
		const atPath = new ArkErrors(node2.$.cfg);
		atPath._merge(errors, [key]);
		throwParseError(`Default for ${atPath.summaryIn(en2)}`);
	}
	return value;
};
var inputErrors = function(node2, value) {
	return node2.in.configure((meta) => meta.description === node2.meta.description ? omit(meta, { description: 1 }) : meta).traverseUnused(value);
};
var writeNonPrimitiveNonFunctionDefaultValueMessage = function(key) {
	return `Non-primitive default ${key === null ? "" : typeof key === "number" ? `for value at [${key}] ` : `for ${printable(key)} `}must be specified as a function like () => ({my: 'object'})`;
};
var implementation14 = implementNode({
	kind: "sequence",
	ownErr: false,
	bareKey: "variadic",
	keys: {
		prefix: {
			child: true,
			structural: true,
			reduceIo: function(ioKind, inner, prefix) {
				inner.prefix = [...prefix.map((node2) => ioOf(node2, ioKind)), ...inner.prefix ?? []];
			}
		},
		optionals: {
			child: true,
			structural: true,
			reduceIo: (ioKind, inner, optionals) => {
				inner.optionals = append(inner.optionals, optionals.map((node2) => ioOf(node2, ioKind)));
			}
		},
		defaultables: {
			child: (defaultables) => defaultables.map((element) => element[0]),
			structural: true,
			serialize: (defaults) => defaults.map((element) => [element[0].bareJson, defaultValueSerializer(element[1])]),
			reduceIo: function(ioKind, inner, defaultables, node2) {
				if (ioKind === "in") {
					inner.optionals = defaultables.map((d) => d[0]._in);
					return;
				}
				inner.prefix = defaultables.map((d) => node2.requiredOf(d[0])._out);
			}
		},
		variadic: {
			child: true,
			structural: true
		},
		minVariadicLength: {},
		postfix: {
			child: true,
			structural: true
		}
	},
	defaults: { description: function(node2) {
		if (node2.isVariadicOnly) return `${elided(node2.variadic.nestedExpr)}[]`;
		return `[${node2.tuple.map((element) => element.kind === "defaultables" ? `${elided(element.node.nestedExpr)} = ${printable(element.default, { ownDataOnly: true })}` : element.kind === "optionals" ? `${elided(element.node.nestedExpr)}?` : element.kind === "variadic" ? `...${elided(element.node.nestedExpr)}[]` : elided(element.node.expression)).join(", ")}]`;
	} }
});
var SequenceNode = class extends BaseConstraint {
	constructor(...args) {
		super(...args);
		this.costly = true;
		if (this.$.cfg.sequence.description !== $ark.defaultConfig.sequence.description) this.description;
		if (this.inner.postfix) {
			if (!this.inner.variadic) throwParseError(postfixWithoutVariadicMessage);
			if (this.inner.optionals || this.inner.defaultables) throwParseError(postfixAfterOptionalOrDefaultableMessage);
		}
		if (this.inner.minVariadicLength && !this.inner.variadic) throwParseError("minVariadicLength may not be specified without a variadic element");
		if (!$ark.sets && (!this.inner.variadic || this.inner.prefix || this.inner.postfix || this.inner.minVariadicLength || this.isLoose && (this.inner.optionals || this.inner.defaultables))) throwParseError(missingSetEngineMessage);
		if (this.inner.defaultables) for (const [node2, value] of this.inner.defaultables) assertDefaultValueAssignability(this.requiredOf(node2), value, null, this);
		this.hasMorph ||= !!this.defaultables?.some(([, defaultValue]) => typeof defaultValue === "function");
		this.ctxMorph ||= this.defMorphs.some((morph) => morph.length === 2);
	}
	get implied() {
		return $ark.kw.Array.internal;
	}
	tuple = sequenceInnerToTuple(this.inner);
	/** how many prefix elements it has */
	preLen = this.prefix?.length ?? 0;
	/** how many defaultable elements it has */
	defLen = this.defaultables?.length ?? 0;
	/** how many postfix elements it has */
	postLen = this.postfix?.length ?? 0;
	/** its defaultable and optional elements, in order */
	maybes = [];
	/** its elements before its variadic element, with their kinds */
	leading = this.tuple.filter((el) => {
		if (el.kind === "defaultables" || el.kind === "optionals") {
			this.maybes.push(el.node);
			return true;
		}
		return el.kind === "prefix";
	});
	/** its variadic element, if any, then its postfix elements */
	trail = conflatenate(this.variadic && [this.variadic], this.postfix);
	initFlat() {
		this.c.flatRefs = uniqueFlatRefs([...this.leading.flatMap((element, i) => flatRefsAt(`${i}`, element.node)), ...this.trail.flatMap((element) => flatRefsAt($ark.kw.nonNegativeIntegerString.internal, element))]);
		this.c.flatMorphs = [];
	}
	isVariadicOnly = this.leading.length + this.postLen === 0;
	minVariadicLength = this.inner.minVariadicLength ?? 0;
	minLength = this.preLen + this.minVariadicLength + this.postLen;
	/** the minLength node its length implies, if any */
	minNode = this.minLength === 0 ? null : this.$.node("minLength", { rule: this.minLength });
	maxLength = this.variadic ? null : this.tuple.length;
	/** the maxLength or exactLength node its length implies, if any */
	maxNode = this.maxLength === null ? null : this.$.node("maxLength", { rule: this.maxLength });
	impliedBy = this.minNode ? this.maxNode ? [this.minNode, this.maxNode] : [this.minNode] : this.maxNode ? [this.maxNode] : [];
	/** whether its optional and defaultable elements allow undefined, without exactOptionalPropertyTypes */
	get isLoose() {
		return this.$.cfg.exactOptionalPropertyTypes === false;
	}
	/** whether its defaults replace undefined too, as they do without exactOptionalPropertyTypes */
	get defaultsUndefined() {
		return this.isLoose && this.defLen !== 0;
	}
	/**
	* an optional or defaultable element where it's required, which without
	* exactOptionalPropertyTypes drops the undefined it allowed, as TS's `-?`
	* does
	*/
	requiredOf(element) {
		return this.isLoose ? withoutUndefined$1(element) : element;
	}
	/** whether data has a value at `index`, a defaultable element's index, which its default leaves alone */
	holdsElement(data, index) {
		return index < data.length && !(this.defaultsUndefined && data[index] === void 0);
	}
	/** writes whether data has a value at `index`, which its default leaves alone if it's `defaultable` */
	jsHoldsElement(defaultable, index) {
		return defaultable && this.defaultsUndefined ? `${index} < data.length && data[${index}] !== undefined` : `${index} < data.length`;
	}
	/** the morphs writing its elements' defaults */
	defMorphs = this.defaultables?.map(([node2, defaultValue], i) => computeDefaultValueMorph(this.preLen + i, this.requiredOf(node2), defaultValue)) ?? [];
	optionalize() {
		const { prefix, defaultables, ...inner } = this.inner;
		if (!prefix) return this;
		return this.$.node("sequence", {
			...inner,
			optionals: conflatenate(prefix, this.maybes)
		});
	}
	require() {
		const { defaultables, optionals, ...inner } = this.inner;
		return this.$.node("sequence", {
			...inner,
			prefix: conflatenate(this.prefix, this.maybes.map((node2) => this.requiredOf(node2)))
		});
	}
	/** the element that checks `data[index]` */
	atIndex(data, index) {
		if (index < this.leading.length) return this.tuple[index];
		const firstPostfixIndex = data.length - this.postLen;
		if (index >= firstPostfixIndex) return {
			kind: "postfix",
			node: this.postfix[index - firstPostfixIndex]
		};
		return {
			kind: "variadic",
			node: this.variadic ?? throwInternalError(`Unexpected attempt to access index ${index} on ${this}`)
		};
	}
	tAllows(data, ctx) {
		const variadic = this.variadic;
		const hasCtx = typeof ctx === "object";
		if (variadic && !this.leading.length && !this.postLen) {
			if (!hasCtx) {
				for (let i = 0; i < data.length; i++) if (!variadic.tAllows(data[i], ctx)) return false;
				return true;
			}
			for (let i = 0; i < data.length; i++) {
				ctx.path.push(i);
				const ok = variadic.tAllows(data[i], ctx);
				ctx.path.pop();
				if (!ok) return false;
			}
			return true;
		}
		for (let i = 0; i < data.length; i++) {
			const node2 = nodeAtIndex(this, data, i);
			if (!hasCtx) {
				if (!node2.tAllows(data[i], ctx)) return false;
			} else {
				ctx.path.push(i);
				const ok = node2.tAllows(data[i], ctx);
				ctx.path.pop();
				if (!ok) return false;
			}
		}
		return true;
	}
	tApply(data, ctx) {
		const errN = ctx.errN;
		const variadic = !this.leading.length && !this.postLen ? this.variadic : void 0;
		for (let i = 0; i < data.length; i++) {
			const node2 = variadic ?? nodeAtIndex(this, data, i);
			ctx.path.push(i);
			applyValue(node2, data[i], ctx);
			ctx.path.pop();
			if (ctx.failFast && ctx.errN > errN) return;
		}
	}
	_element;
	get element() {
		return this._element ??= this.$.node("union", { branches: this.children });
	}
	tTransform(data, ctx) {
		return this.tfElems(data, ctx, ctx.inPlace ? void 0 : copyOf);
	}
	/** transforms data's elements, into the copy before the first change or, without one, in place */
	tfElems(data, ctx, copy) {
		let out = data;
		for (let i = 0; i < data.length; i++) {
			const node2 = this.atIndex(data, i).node;
			if (!node2.tfs) continue;
			if (i >= this.preLen && i < this.preLen + this.defLen && !this.holdsElement(data, i)) continue;
			const element = data[i];
			const transformed2 = travKey(i, () => transform(ctx, node2, element), ctx);
			if (Object.is(transformed2, element)) continue;
			if (out === data && copy) out = copy(data);
			out[i] = transformed2;
		}
		return out;
	}
	compile(js) {
		if (js.trav === "Transform") return this.jsTf(js);
		if (js.trav === "Apply" && js.directKeyApply) {
			const declaresPath = js.mark;
			js.const("_p", "ctx._p ?? ctx.path");
			this.jsElements(js, (keyExpr, node2) => this.jsDirectApplyElement(js, keyExpr, node2));
			js.dropUnreadPath(declaresPath);
		} else {
			let elVarIdx = 0;
			this.jsElements(js, (keyExpr, node2) => {
				if (js.trav === "Allows" && !js.shortest && !isRefinedPattern(node2) && !node2.allowsCtx && !node2.hasAlias) {
					const elVar = `_e${elVarIdx++}`;
					const allowsCond = node2.jsAllowsCond?.(js, elVar);
					if (allowsCond !== void 0) return js.const(elVar, `data[${keyExpr}]`).if(`!(${allowsCond})`, () => js.return(false));
				}
				return js.travKey(keyExpr, `data[${keyExpr}]`, node2);
			});
		}
		js.return(true);
	}
	jsDirectApplyElement(js, keyExpr, node2) {
		const valExpr = `data[${keyExpr}]`;
		if (node2.hasMorph || node2.hasAlias || node2.tfs && node2.allowsCtx && node2.checksCtx) return js.travKey(keyExpr, valExpr, node2);
		const checksAllowsFirst = node2.tfs || (js.loopDepth > 0 || js.checksKeysAllowsFirst && !node2.is("union") || node2.is("union") && !node2.discriminant) && isDecidedByAllows(node2);
		const cond = node2.is("union") && !checksAllowsFirst ? void 0 : node2.jsCond?.(js, valExpr);
		if (cond !== void 0 && !node2.is("union")) return js.travKey(keyExpr, valExpr, node2);
		if (checksAllowsFirst && isRefinedBasis(node2)) return js.travKey(keyExpr, valExpr, node2);
		const apply = js.traversal(node2, "Apply");
		const runApply = (arg) => js.line(js.pushPath(keyExpr)).if(`!${apply}(${arg}, ctx)`, () => js.line(js.popPath()).return(false)).line(js.popPath());
		const elem = `_e${js.loopDepth}`;
		const mark = js.mark;
		if (js.const(elem, valExpr).inlineApply(node2, elem, keyExpr)) return js;
		js.cut(mark);
		if (!checksAllowsFirst) return runApply(valExpr);
		js.const(elem, valExpr);
		const guard = isRefinedPattern(node2) ? `${js.ref(rejects)}(${js.traversal(node2, "Allows")}, ${elem})` : cond === void 0 ? `!${js.allows(node2, elem)}` : `!(${node2.jsCond(js, elem)})`;
		return js.if(guard, () => runApply(elem));
	}
	jsTf(js) {
		js.initTf(this.children).let("out", "data");
		this.jsElemTfs(js, js.inPlace ? void 0 : `${js.ref(copyOf)}(data)`);
		js.retIfFailed().return("out");
	}
	/** writes the transforms of data's elements, into `copy` before the first change or, without one, in place */
	jsElemTfs(js, copy) {
		let i = 0;
		this.jsElements(js, (keyExpr, node2) => {
			const element = `element${i}`;
			const transformed2 = `elementTf${i++}`;
			return js.const(element, `data[${keyExpr}]`).tfKey(transformed2, element, [{ node: node2 }], {
				keyExpr,
				onChange: () => (copy ? js.if("out === data", () => js.set("out", copy)) : js).line(`out[${keyExpr}] = ${transformed2}`)
			});
		});
		return js;
	}
	/** writes the checks of data's elements */
	jsElements(js, compileElement) {
		const reaches = (node2) => js.trav !== "Transform" || node2.tfs;
		if (this.prefix) {
			for (const [i, node2] of this.prefix.entries()) if (reaches(node2)) compileElement(`${i}`, node2);
		}
		for (const [i, node2] of this.maybes.entries()) {
			const dataIndex = `${i + this.preLen}`;
			if (js.trav === "Transform") {
				if (node2.tfs) js.if(this.jsHoldsElement(i < this.defLen, dataIndex), () => compileElement(dataIndex, node2));
				continue;
			}
			js.if(`${dataIndex} >= data.length`, () => js.return(true));
			compileElement(dataIndex, node2);
		}
		const variadic = this.variadic;
		const postfix = this.postfix ?? [];
		if (!variadic || !reaches(variadic) && !postfix.some(reaches)) return;
		if (postfix.length) js.const("firstPostfixIndex", `data.length - ${postfix.length}`);
		if (reaches(variadic)) {
			if (js.trav === "Allows" && !js.shortest && !postfix.length) js.loop(`for (let i = ${this.leading.length}, len = data.length; i < len; i++)`, () => compileElement("i", variadic));
			else js.for(`i < ${postfix.length ? "firstPostfixIndex" : "data.length"}`, () => compileElement("i", variadic), this.leading.length);
		}
		for (const [i, node2] of postfix.entries()) if (reaches(node2)) compileElement(`firstPostfixIndex + ${i}`, node2);
	}
	get foldPathKey() {
		return $ark.kw.nonNegativeIntegerString.internal;
	}
	get expression() {
		return this.description;
	}
};
var nodeAtIndex = function(seq, data, index) {
	if (index < seq.leading.length) return seq.tuple[index].node;
	const firstPostfixIndex = data.length - seq.postLen;
	if (index >= firstPostfixIndex) return seq.postfix[index - firstPostfixIndex];
	return seq.variadic ?? throwInternalError(`Unexpected attempt to access index ${index} on ${seq}`);
};
var compileVariadicAllowsLoop = function({ js, arrExpr, preConds, variadic, onArrFail, onElemFail, skipIsArray = false }) {
	const arrConds = [...skipIsArray ? [] : [`Array.isArray(${arrExpr})`], ...preConds.map((c) => c.jsCond(js, arrExpr))].join(" && ");
	if (arrConds) js.if(`!(${arrConds})`, () => (onArrFail(), js));
	js.loop(`for (let i = 0, len = ${arrExpr}.length; i < len; i++)`, () => {
		const elExpr = `${arrExpr}[i]`;
		if (isSingleReadCond(variadic) && variadic.jsAllowsCond?.(js, "_e") === void 0) return js.if(`!(${variadic.jsCond(js, elExpr)})`, () => (onElemFail(), js));
		const cond = variadic.jsAllowsCond?.(js, "_e") ?? variadic.jsCond?.(js, "_e");
		if (cond !== void 0) return js.const("_e", elExpr).if(`!(${cond})`, () => (onElemFail(), js));
		return js.if(`!${js.inv(variadic, {
			arg: elExpr,
			kind: "Allows"
		})}`, () => (onElemFail(), js));
	});
};
var Sequence = {
	impl: implementation14,
	Node: SequenceNode
};
var sequenceInnerToTuple = function(inner) {
	const tuple = [];
	if (inner.prefix) for (const node2 of inner.prefix) tuple.push({
		kind: "prefix",
		node: node2
	});
	if (inner.defaultables) for (const [node2, defaultValue] of inner.defaultables) tuple.push({
		kind: "defaultables",
		node: node2,
		default: defaultValue
	});
	if (inner.optionals) for (const node2 of inner.optionals) tuple.push({
		kind: "optionals",
		node: node2
	});
	if (inner.variadic) tuple.push({
		kind: "variadic",
		node: inner.variadic
	});
	if (inner.postfix) for (const node2 of inner.postfix) tuple.push({
		kind: "postfix",
		node: node2
	});
	return tuple;
};
var postfixAfterOptionalOrDefaultableMessage = "A postfix required element cannot follow an optional or defaultable element";
var postfixWithoutVariadicMessage = "A postfix element requires a variadic element";
var BaseRoot = class BaseRoot extends BaseNode {
	get [arkKind]() {
		return "root";
	}
	get _in() {
		return super._in;
	}
	get _out() {
		return super._out;
	}
	get internal() {
		return this;
	}
	get "~standard"() {
		return this.c.standard ??= Object.defineProperty({
			vendor: "arktype",
			version: 1,
			validate: (input, options) => {
				const context = options?.libraryOptions?.context;
				const out = context === void 0 ? this.traverse(input) : inContext(context, () => this.traverse(input));
				return out instanceof Issues ? standardFailureOf(out) : { value: out };
			},
			jsonSchema: {
				input: (opts) => toStandardJsonSchema(this, opts, "in"),
				output: (opts) => toStandardJsonSchema(this._out, opts, "out")
			}
		}, "_c", { value: isCustomError });
	}
	as() {
		return this;
	}
	brand(name) {
		if (name === "") return throwParseError(emptyBrandNameMessage);
		return this;
	}
	readonly() {
		return this;
	}
	branches = this.is("union") ? this.inner.branches : [this];
	distribute(mapBranch, reduceMapped) {
		const mappedBranches = this.branches.map(mapBranch);
		return reduceMapped?.(mappedBranches) ?? mappedBranches;
	}
	toJsonSchema(opts = {}) {
		return sets().toJsonSchema(this, opts);
	}
	toJsonSchemaRecurse(ctx) {
		return sets().toJsonSchemaRecurse(this, ctx);
	}
	get alwaysExpandJsonSchema() {
		return this.isBasis() || this.kind === "alias" || this.is("union") && this.isBoolean;
	}
	intersect(r, jit = true) {
		const rNode = this.$.parseDef(r);
		const result = this.rawIntersect(rNode);
		if (result instanceof Disjoint) return result;
		return this.$.fin(result, jit);
	}
	rawIntersect(r) {
		return sets().intersect(this, r, this.$);
	}
	toNeverIfDisjoint() {
		return this;
	}
	and(r) {
		const result = this.intersect(r);
		return result instanceof Disjoint ? result.throw() : result;
	}
	rawAnd(r) {
		const result = this.rawIntersect(r);
		return result instanceof Disjoint ? result.throw() : result;
	}
	or(r) {
		const rNode = this.$.parseDef(r);
		return this.$.fin(this.rawOr(rNode));
	}
	rawOr(r) {
		const branches = [...this.branches, ...r.branches];
		return this.$.node("union", { branches });
	}
	rootOfBranches(branches) {
		return this.$.fin(this.$.node("union", { branches }));
	}
	map(flatMapEntry) {
		return this.$.schema(this.applyStruct("map", [flatMapEntry]));
	}
	pick(...keys) {
		return this.$.schema(this.applyStruct("pick", keys));
	}
	omit(...keys) {
		return this.$.schema(this.applyStruct("omit", keys));
	}
	required(...keys) {
		return this.$.schema(this.applyStruct("required", keys));
	}
	partial(...keys) {
		return this.$.schema(this.applyStruct("partial", keys));
	}
	keyof() {
		if (this.c.keyof) return this.c.keyof;
		const result = this.applyStruct("keyof", []).reduce((result2, branch) => result2.intersect(branch).toNeverIfDisjoint(), this.$.bindRef($ark.kw.unknown.internal));
		if (result.branches.length === 0) throwParseError(writeUnsatisfiableExpressionError(`keyof ${this.expression}`));
		return this.c.keyof = this.$.fin(result);
	}
	get props() {
		if (this.branches.length !== 1) return throwParseError(writeLiteralUnionEntriesMessage(this.expression));
		return [...this.applyStruct("props", [])[0]];
	}
	merge(r) {
		const rNode = this.$.parseDef(r);
		for (const branch of [...this.branches, ...rNode.branches]) if ((branch.is("intersection") ? branch.basis : branch)?.is("proto")) throwParseError(writeInvalidMergeOperandMessage(branch.expression));
		return this.rootOfBranches(rNode.branches.flatMap((branch) => {
			const merged = this.applyStruct("merge", [structureOf(branch) ?? throwParseError(writeNonStructuralOperandMessage("merge", branch.expression))]);
			return isEmptyObject(branch.meta) ? merged : merged.map((result) => result.configure(branch.meta));
		}));
	}
	/** applies a structural operation like pick or omit to each branch's structure */
	applyStruct(operation, args) {
		return this.distribute((branch) => {
			if (branch.equals($ark.kw.object) && operation !== "merge" && operation !== "props") return branch;
			const structure = structureOf(branch);
			if (!structure) throwParseError(writeNonStructuralOperandMessage(operation, branch.expression));
			if (operation === "keyof") return structure.keyof();
			if (operation === "get") return structure.get(...args);
			if (operation === "props") return structure.props;
			const transformed2 = structure[operation === "required" ? "require" : operation === "partial" ? "optionalize" : operation](...args);
			const isHomomorphic = operation === "required" || operation === "partial";
			if (isHomomorphic && transformed2.equals(structure)) return branch;
			const isArrayBranch = isHomomorphic && (transformed2.sequence || branch.is("intersection") && branch.basis?.is("proto") && branch.basis.proto === Array);
			return this.$.node("intersection", {
				...isArrayBranch ? {
					proto: this.$.node("proto", { proto: Array }),
					...branch.is("intersection") && !transformed2.sequence && branch.inner.exactLength?.rule === 0 ? { exactLength: branch.inner.exactLength } : {}
				} : { domain: this.$.node("domain", { domain: "object" }) },
				structure: transformed2
			});
		});
	}
	get(...path) {
		if (path[0] === void 0) return this;
		return this.$.schema(this.applyStruct("get", path));
	}
	extract(r) {
		const rNode = this.$.parseDef(r);
		return sets().extract(this, rNode);
	}
	exclude(r) {
		const rNode = this.$.parseDef(r);
		return sets().exclude(this, rNode);
	}
	array() {
		return this.$.fin(this.rawArray());
	}
	rawArray() {
		const proto = this.$.node("proto", { proto: Array });
		if (this.isUnknown()) return proto;
		return this.$.node("intersection", {
			proto,
			structure: this.$.node("structure", { sequence: this.$.node("sequence", { variadic: this }) })
		}, { reduced: true });
	}
	overlaps(r) {
		if (this.isNever()) return false;
		const l = withoutDefaults(this);
		const rNode = withoutDefaults(this.$.parseDef(r));
		if (rNode.isNever()) return false;
		const intersection = l.intersect(rNode, false);
		return !(intersection instanceof Disjoint) && !intersection.isNever();
	}
	extends(r) {
		if (this.isNever() || isNode(r) && this.kind === r.kind && innerHashesMatch(this, r)) return true;
		const l = withoutDefaults(this);
		const rNode = withoutDefaults(this.$.parseDef(r));
		if (l.kind === rNode.kind && innerHashesMatch(l, rNode)) return true;
		const intersection = l.intersect(rNode, false);
		if (intersection instanceof Disjoint) return false;
		return l.equals(intersection) || !l.hasAlias && !intersection.hasAlias && isMutuallySimulated(l, intersection);
	}
	/** transforms this root inside an enclosing transform, sharing its cycle state */
	transformWithin(mapper, ctx) {
		return this._tf(mapper, {
			...ctx,
			undeclaredHandling: void 0
		});
	}
	ifExtends(r) {
		return this.extends(r) ? this : void 0;
	}
	subsumes(r) {
		return this.$.parseDef(r).extends(this);
	}
	configure(meta, selector = "shallow") {
		return this.configureRefs(meta, selector);
	}
	describe(description, selector = "shallow") {
		return this.configure({ description }, selector);
	}
	message(message2, selector = "shallow") {
		return this.configure({ message: message2 }, selector);
	}
	label(label, selector = "shallow") {
		return this.configure({ label }, selector);
	}
	optional() {
		return [this, "?"];
	}
	default(thunkableValue) {
		assertDefaultValueAssignability(this, thunkableValue, null);
		return [
			this,
			"=",
			thunkableValue
		];
	}
	from(input) {
		return this.assert(input);
	}
	withContext(context) {
		return withContextOf(this, context);
	}
	_pipe(...morphs) {
		const result = morphs.reduce((acc, morph) => acc.rawPipeOnce(morph), this);
		return this.$.fin(result);
	}
	tryPipe(...morphs) {
		return this._pipe(...morphs.map((morph) => hasArkKind(morph, "root") ? morph : typeof morph === "function" ? makeMorph(tryMorph, morph) : throwParseError(writeInvalidPipeOperandMessage(morph))));
	}
	get pipe() {
		return this.c.pipe ??= Object.assign(this._pipe.bind(this), { try: this.tryPipe.bind(this) });
	}
	to(def) {
		return this.$.fin(this.toNode(this.$.parseDef(def)));
	}
	toNode(root) {
		const result = sets().pipe(this, root, this.$);
		if (result instanceof Disjoint) return result.throw();
		return result;
	}
	get encode() {
		return ($ark.encode ?? throwParseError(".encode requires import \"arktype/codecs\""))(this);
	}
	project(from, to) {
		return ($ark.project ?? throwParseError(".project requires import \"arktype/graph\""))(this, from, to);
	}
	rawPipeOnce(morph) {
		if (hasArkKind(morph, "root")) return this.toNode(isInstanceOf(morph, BaseRoot) ? morph.internal : this.$.parseDef(morph));
		if (typeof morph !== "function") return throwParseError(writeInvalidPipeOperandMessage(morph));
		return this.distribute((branch) => this.$.node("morph", {
			morphs: branch.is("morph") ? [...branch.morphs, morph] : [branch, morph],
			...branch.is("morph") && branch.declaredIn ? { declaredIn: branch.declaredIn } : {}
		}), (branches) => this.$.node("union", { branches }));
	}
	narrow(predicate) {
		return this.constrainOut("predicate", predicate);
	}
	constrain(kind, schema) {
		return this.$.fin(this._constrain("root", kind, schema));
	}
	constrainIn(kind, schema) {
		return this.$.fin(this._constrain("in", kind, schema));
	}
	constrainOut(kind, schema) {
		return this.$.fin(this._constrain("out", kind, schema));
	}
	rawConstrain(kind, schema) {
		return this._constrain("root", kind, schema);
	}
	/** constrains its output, like constrainOut, without finalizing it */
	rawConstrainOut(kind, schema) {
		return this._constrain("out", kind, schema);
	}
	_constrain(io, kind, schema) {
		const constraint = this.$.node(kind, constraintInputOf(kind, schema));
		if (constraint.isRoot()) {
			if (!constraint.isUnknown()) return throwInternalError(`Unexpected constraint node ${constraint}`);
			if ((io === "root" ? this : io === "in" ? this._in : this._out).is("morph")) return throwInvalidOperandError(kind, this.$.node(kind, constraintInputOf(kind, schema), { reduced: true }).implied ?? $ark.kw.unknown.internal, this);
			return this;
		}
		if (io !== "out" || constraint.implied || !this.is("intersection") || this.hasAlias) {
			const operand = io === "root" ? this : io === "in" ? this._in : this._out;
			if (operand.is("morph") || constraint.implied && !meetsImplied(operand, constraint.implied) && !operand.extends(constraint.implied)) return throwInvalidOperandError(kind, constraint.implied ?? $ark.kw.unknown.internal, this);
		}
		const meetsBasis = io === "root" && this.hasKindIn("domain", "proto") && kind !== "predicate";
		const inner = {};
		if (meetsBasis) inner[this.kind] = this;
		inner[constraint.kind] = constraint.impl.stacks ? [constraint] : constraint;
		let result;
		if (io !== "out" && this.is("intersection")) result = sets().constrain(this, inner, this.$);
		else {
			const partialIntersection = this.$.node("intersection", inner, { reduced: true });
			if (meetsBasis) return partialIntersection;
			result = io === "out" ? sets().pipe(this, partialIntersection, this.$) : sets().intersect(this, partialIntersection, this.$);
		}
		if (result instanceof Disjoint) result.throw();
		return result;
	}
	onUndeclaredKey(cfg) {
		const rule = typeof cfg === "string" ? cfg : cfg.rule;
		const deep = typeof cfg === "string" ? false : cfg.deep;
		return this.$.fin(this.transform({ structure: (inner) => ({
			...inner,
			undeclared: rule
		}) }, deep ? { throughMorphs: true } : { shouldTf: (node2) => !includes(structuralKinds, node2.kind) }));
	}
	/** whether the morphs of `r` are the same as its own */
	sameMorphs(r) {
		if (!this.alters && !r.alters) return true;
		if (!arrayEquals(this.topMorphs, r.topMorphs)) return false;
		if (!arrayEquals(this.flatMorphs, r.flatMorphs, { isEqual: flatMorphsAreEqual })) return false;
		return true;
	}
	/** whether deleting undeclared keys is all it does to the data it allows, if it does anything */
	get deletesOnly() {
		return !this.hasAlias && !this.hasMorph && !reachesDefault(this);
	}
	onDeepUndeclaredKey(behavior) {
		return this.onUndeclaredKey({
			rule: behavior,
			deep: true
		});
	}
	filter(predicate) {
		return this.constrainIn("predicate", predicate);
	}
	divisibleBy(schema, message2) {
		return this.constrain("divisor", withMessage("divisor", schema, message2));
	}
	matching(schema, message2) {
		return this.constrain("pattern", withMessage("pattern", schema, message2));
	}
	atLeast(schema, message2) {
		return this.constrain("min", withMessage("min", schema, message2));
	}
	atMost(schema, message2) {
		return this.constrain("max", withMessage("max", schema, message2));
	}
	moreThan(schema, message2) {
		return this.constrain("min", withMessage("min", exclusivizeRangeSchema(schema), message2));
	}
	lessThan(schema, message2) {
		return this.constrain("max", withMessage("max", exclusivizeRangeSchema(schema), message2));
	}
	atLeastLength(schema, message2) {
		return this.constrain("minLength", withMessage("minLength", schema, message2));
	}
	atMostLength(schema, message2) {
		return this.constrain("maxLength", withMessage("maxLength", schema, message2));
	}
	moreThanLength(schema, message2) {
		return this.constrain("minLength", withMessage("minLength", exclusivizeRangeSchema(schema), message2));
	}
	lessThanLength(schema, message2) {
		return this.constrain("maxLength", withMessage("maxLength", exclusivizeRangeSchema(schema), message2));
	}
	exactlyLength(schema, message2) {
		return this.constrain("exactLength", withMessage("exactLength", schema, message2));
	}
	atOrAfter(schema, message2) {
		return this.constrain("after", withMessage("after", schema, message2));
	}
	atOrBefore(schema, message2) {
		return this.constrain("before", withMessage("before", schema, message2));
	}
	laterThan(schema, message2) {
		return this.constrain("after", withMessage("after", exclusivizeRangeSchema(schema), message2));
	}
	earlierThan(schema, message2) {
		return this.constrain("before", withMessage("before", exclusivizeRangeSchema(schema), message2));
	}
};
var madeMorphs = /* @__PURE__ */ new WeakMap();
var makeMorph = (make, ...args) => {
	const morph = make(...args);
	madeMorphs.set(morph, [make, args]);
	return morph;
};
var isDefaultedNode = (node2) => node2.is("optional") && node2.hasDef() || node2.is("sequence") && node2.defLen !== 0;
var reachesDefaultCache = /* @__PURE__ */ new WeakMap();
var withoutDefaultsCache = /* @__PURE__ */ new WeakMap();
var computeReachesDefault = function(root, final) {
	if (!root.alters && !(final && root.tfs)) return false;
	const followAliases = root.hasAlias && final;
	const visited = /* @__PURE__ */ new Set();
	const queue = [root];
	for (let i = 0; i < queue.length; i++) for (const ref of referencesWithoutCases(queue[i])) {
		if (visited.has(ref)) continue;
		visited.add(ref);
		if (isDefaultedNode(ref)) return true;
		if (followAliases && ref.is("alias")) queue.push(ref.resolution);
	}
	return false;
};
var reachesDefault = function(root) {
	if (!root.alters && !root.hasAlias) return false;
	const final = isResolutionFinal();
	const cacheable = final || !root.hasAlias;
	if (cacheable) {
		const cached2 = reachesDefaultCache.get(root);
		if (cached2 !== void 0) return cached2;
	}
	const result = computeReachesDefault(root, final);
	if (cacheable) reachesDefaultCache.set(root, result);
	return result;
};
var withoutDefaults = function(node2) {
	if (!node2.alters && !node2.hasAlias) return node2;
	const final = isResolutionFinal();
	const cacheable = final || !node2.hasAlias;
	if (cacheable) {
		const cached2 = withoutDefaultsCache.get(node2);
		if (cached2 !== void 0) return cached2;
	}
	const result = reachesDefault(node2) ? node2.transform({
		optional: (inner) => "default" in inner ? omit(inner, { default: 1 }) : inner,
		sequence: (inner) => {
			if (!inner.defaultables) return inner;
			const { defaultables, optionals, ...rest } = inner;
			return {
				...rest,
				optionals: [...defaultables.map(([element]) => element), ...optionals ?? []]
			};
		}
	}, { shouldTf: (n) => n.alters || n.is("optional") && n.hasDef() || final && n.tfs }) : node2;
	if (cacheable) withoutDefaultsCache.set(node2, result);
	return result;
};
var emptyBrandNameMessage = `Expected a non-empty brand name after #`;
var toStandardJsonSchema = function(node2, opts, io) {
	const target = validateStandardJsonSchemaTarget(opts.target);
	const ctx = mergeToJsonSchemaConfigs(node2.$.cfg.toJsonSchema, {
		...opts.libraryOptions,
		target
	});
	const fallback = flatMorph(ctx.fallback, (code, handler) => [code, handler === ToJsonSchema.defaultConfig.fallback[code] ? ToJsonSchema.standardFallback[code] : handler]);
	return node2.toJsonSchema({
		...ctx,
		fallback,
		io
	});
};
var withMessage = function(kind, schema, message2) {
	if (message2 === void 0) return schema;
	const input = constraintInputOf(kind, schema);
	const meta = typeof input.meta === "string" ? { description: input.meta } : input.meta;
	return {
		...input,
		meta: {
			...meta,
			message: message2
		}
	};
};
var exclusivizeRangeSchema = function(schema) {
	return typeof schema === "object" && !(schema instanceof Date) ? {
		...schema,
		exclusive: true
	} : {
		rule: schema,
		exclusive: true
	};
};
var meetsImplied = function(operand, implied) {
	const basis = operand.is("intersection") ? operand.basis : operand;
	if (!basis) return false;
	if (basis.kind === implied.kind) return innerHashesMatch(basis, implied);
	return implied.is("union") && implied.branches.some((branch) => branch.kind === basis.kind && innerHashesMatch(basis, branch));
};
var typeOrTermExtends = function(t, base) {
	return hasArkKind(base, "root") ? hasArkKind(t, "root") ? t.extends(base) : base.allows(t) : hasArkKind(t, "root") ? t.hasUnit(base) : base === t;
};
var structureOf = function(branch) {
	if (branch.is("morph")) return null;
	if (branch.is("intersection")) return branch.inner.structure ?? (branch.basis?.domain === "object" ? branch.$.bindRef($ark.kw.emptyStructure) : null);
	if (branch.isBasis() && branch.domain === "object") return branch.$.bindRef($ark.kw.emptyStructure);
	return null;
};
var writeLiteralUnionEntriesMessage = function(expression) {
	return `Props cannot be extracted from a union. Use .distribute to extract props from each branch instead. Received:
${expression}`;
};
var writeNonStructuralOperandMessage = (operation, operand) => `${operation} operand must be an object (was ${operand})`;
var writeInvalidMergeOperandMessage = (operand) => `merge operand must resolve to an object literal type (was ${operand})`;
var writeInvalidPipeOperandMessage = (operand) => `pipe operand must be a function or Type (was ${printable(operand)}). To pipe to a definition, use .to() instead.`;
var writeUnresolvableMessage = (token) => `'${token}' is unresolvable`;
var implementation15 = implementNode({
	kind: "alias",
	ownErr: false,
	bareKey: "reference",
	keys: {
		reference: { serialize: function(s) {
			const referenced = nodesById.get(s);
			if (hasArkKind(referenced, "root")) return referenced.json;
			return s.startsWith("$") ? s : `$ark.${s}`;
		} },
		resolve: { serialize: () => null },
		operator: {},
		operands: {
			child: false,
			serialize: () => null
		}
	},
	fixJson: (json) => ({ reference: json.reference }),
	defaults: { description: (node2) => node2.expression }
});
var AliasNode = class extends BaseRoot {
	expression;
	/** strong reference to the resolved root so cyclic graphs collect as one unit */
	get target() {
		return this.c.aliasTarget;
	}
	set target(node2) {
		this.c.aliasTarget = node2;
	}
	constructor(...args) {
		super(...args);
		this.c.fullJson = writeInnerJson(this);
		this.expression = expressionOf(this);
		const referenced = nodesById.get(this.reference);
		if (hasArkKind(referenced, "context")) {
			referenced.isReferencedById = true;
			(referenced.aliases ??= []).push(this);
			if (!referenced.alias && !this.operator) referenced.isReferencedAsThis = true;
		} else if (hasArkKind(referenced, "root")) this.target = referenced;
	}
	structure = void 0;
	closes = true;
	get resolution() {
		if (this.c.resolution) return this.c.resolution;
		if (resolvingAliases.includes(this)) {
			const names = resolvingAliases.map(aliasNameOf$1);
			const cycle = names.slice(names.lastIndexOf(aliasNameOf$1(this)));
			const start = cycle.indexOf([...cycle].sort()[0]);
			const path = [...cycle.slice(start), ...cycle.slice(0, start)];
			return throwParseError(writeShallowCycleErrorMessage(path[0], path));
		}
		const isFinal = isResolutionFinal();
		const readsIo = isIoFinal() && (this.isIo || hasArkKind(nodesById.get(this.reference) ?? this.target, "root"));
		resolvingAliases.push(this);
		inProgress.resolutions++;
		inProgress.cyclic++;
		if (readsIo) inProgress.ioReads++;
		let resolution;
		let resolved = false;
		try {
			resolution = this._resolve();
			if (resolution.is("alias")) resolution = resolution.resolution;
			if (this.resolve) resolution.c.isAliasResolution = true;
			if (this.resolve || !this.c.aliasResolve && this.reference[0] !== "$" ? isFinal : this.$.resolved) {
				this.c.resolution = resolution;
				ownUnchecked(() => {
					this.c.resolution = void 0;
				});
			}
			resolved = true;
		} finally {
			resolvingAliases.pop();
			leaveResolution(resolved);
			if (readsIo) inProgress.ioReads--;
		}
		assertUnchecked();
		return resolution;
	}
	_resolve() {
		if (this.resolve) return this.resolve();
		if (this.c.aliasResolve) return this.c.aliasResolve();
		if (this.reference[0] === "$") return this.$.resolveRoot(this.reference.slice(1));
		const id = this.reference;
		let resolution = nodesById.get(id) ?? this.target;
		if (hasArkKind(resolution, "context") && resolution.alias) return resolution.phase === "member" ? resolution.resolution : resolution.$.resolveRoot(resolution.alias);
		const seen = [];
		while (hasArkKind(resolution, "context")) {
			if (seen.includes(resolution.id)) return throwParseError(writeShallowCycleErrorMessage(resolution.id, seen));
			seen.push(resolution.id);
			resolution = nodesById.get(resolution.id);
		}
		if (resolution === void 0 && !seen.length) return throwParseError(writeUnresolvableMessage(this.reference));
		if (!hasArkKind(resolution, "root")) return throwInternalError(`Unexpected resolution for reference ${this.reference}
Seen: [${seen.join("->")}] 
Resolution: ${printable(resolution)}`);
		this.target = resolution;
		return resolveShallowAliases(resolution);
	}
	get isIo() {
		return this.operator === "In" || this.operator === "Out";
	}
	get hasResolvableOperands() {
		return this.operands.every(isResolvable);
	}
	operandsBesides(node2) {
		if (this.operator !== "&") return;
		const others = this.operands.filter((operand) => identityOf(operand) !== identityOf(node2));
		return others.length < this.operands.length ? others : void 0;
	}
	get brief() {
		return isResolutionFinal() ? this.resolution.brief : domainDescriptions.object;
	}
	getIo(ioKind) {
		if (!isIoFinal() || !this.tfs) return this;
		const operator = ioKind === "in" ? "In" : "Out";
		return this.$.lazilyResolve(() => {
			const aliases = [this];
			let io = ioOf(this.resolution, ioKind);
			while (io.is("alias") && io.operator === operator) {
				const aliased = io.operands[0];
				if (aliases.includes(aliased)) return $ark.kw.never.internal;
				aliases.push(aliased);
				io = ioOf(aliased.resolution, ioKind);
			}
			return io;
		}, `${operator}<${identityOf(this)}>`, operator, [this]);
	}
	get nestedExpr() {
		if (this.operator === "&" || this.operator === "=>") return `(${this.expression})`;
		const referenced = nodesById.get(this.reference) ?? this.target;
		return referenced !== this && hasArkKind(referenced, "root") && referenced.expression === this.expression ? referenced.nestedExpr : this.expression;
	}
	tAllows(data, ctx) {
		if (!this.closes) return this.resolution.tAllows(data, ctx);
		if (typeof ctx === "number") {
			if (ctx < 64 && ++aliasVisits.count <= 1e3) return this.resolution.tAllows(data, ctx + 1);
			const tracked = aliasVisits.exceed(data);
			if (!tracked) return false;
			ctx = tracked;
		}
		return enterResolution(ctx, this.resolution.id, data) ?? exitResolution(ctx, this.resolution.tAllows(data, ctx));
	}
	tApply(data, ctx) {
		const resolution = this.resolution;
		applyResolution(resolution.id, resolution, data, ctx);
	}
	tTransform(data, ctx) {
		return transformResolution(ctx, this.resolution.id, data, this.resolution.tTransform, this.resolution);
	}
	compile(js) {
		const resolution = this.resolution;
		const id = resolution.id;
		if (js.trav === "Transform") {
			js.return(`${js.ref(transformResolution)}(ctx, "${js.nameOf(id)}", data, ${js.refToId(id, { kind: "Transform" })})`);
			return;
		}
		if (js.trav === "Apply") {
			js.return(js.resolution(resolution, id));
			return;
		}
		const traverse = js.inv(resolution);
		if (!this.closes) {
			js.return(traverse);
			return;
		}
		const allows = js.refToId(id, { kind: "Allows" });
		const visits = js.ref(aliasVisits);
		js.if(`typeof ctx === "number"`, () => js.if(`ctx < 64 && ++${visits}.count <= ${maxAliasVisits}`, () => js.return(`${allows}(data, ctx + 1)`)).set("ctx", `${visits}.exceed(data)`).if("!ctx", () => js.return("false")));
		js.return(`${js.ref(enterResolution)}(ctx, "${js.nameOf(id)}", data) ?? ${js.ref(exitResolution)}(ctx, ${traverse})`);
	}
};
var expressionOf = function(node2) {
	if (node2.operands) {
		const joinsOperands = node2.operator === "&" || node2.operator === "=>";
		const operands = node2.operands.map((operand) => joinsOperands ? operand.nestedExpr : nestsOperations(operand) ? "..." : operand.expression);
		return joinsOperands ? operands.join(node2.operator) : `${node2.operator}<${operands.join(", ")}>`;
	}
	const referenced = nodesById.get(node2.reference) ?? node2.target;
	if (hasArkKind(referenced, "root")) return referenced.expression;
	if (!hasArkKind(referenced, "context")) return node2.reference;
	return referenced.alias ? `$${referenced.alias}` : referenced.name ?? "this";
};
var operationsOf = function(node2, seen = []) {
	if (!node2.hasAlias || seen.includes(node2)) return [];
	seen.push(node2);
	const operations = [];
	for (const reference2 of referencesWithoutCases(node2)) {
		if (!reference2.is("alias")) continue;
		if (reference2.operands) operations.push(reference2);
		else {
			const referenced = nodesById.get(reference2.reference) ?? reference2.target;
			if (hasArkKind(referenced, "root")) operations.push(...operationsOf(referenced, seen));
		}
	}
	return operations;
};
var nestsOperations = (arg) => operationsOf(arg).some((operation) => operation.operands.some((operand) => operationsOf(operand).length !== 0));
var aliasNameOf$1 = (node2) => node2.expression[0] === "$" ? node2.expression.slice(1) : node2.expression;
var resolvingAliases = [];
var resolveShallowAliases = function(node2) {
	if (!node2.topAlias) return node2;
	if (node2.is("alias")) return node2.resolution;
	if (node2.is("union")) return node2.$.node("union", {
		...node2.inner,
		branches: node2.branches.map(resolveShallowAliases),
		meta: node2.meta
	});
	if (node2.is("morph")) return node2.$.node("morph", {
		...node2.inner,
		morphs: node2.head ? [resolveShallowAliases(node2.head), ...node2.piped] : node2.morphs,
		meta: node2.meta
	});
	return throwInternalError(`Unexpected shallow alias in ${node2.kind} node ${node2.expression}`);
};
var identityOf = (node2) => node2.is("alias") ? node2.reference : node2.id;
var followedAliases = [];
var isResolvable = function(node2) {
	if (!node2.topAlias) return true;
	if (node2.is("union")) return node2.branches.every(isResolvable);
	if (node2.is("morph")) return !node2.head || isResolvable(node2.head);
	if (!node2.is("alias") || resolvingAliases.includes(node2) || followedAliases.includes(node2)) return false;
	if (node2.isIo) return isResolvable(node2.operands[0]);
	if (node2.resolve && !node2.operator) return isResolutionFinal();
	const referenced = nodesById.get(node2.reference) ?? node2.target;
	if (!hasArkKind(referenced, "root")) return false;
	followedAliases.push(node2);
	try {
		return isResolvable(referenced);
	} finally {
		followedAliases.pop();
	}
};
var writeShallowCycleErrorMessage = (name, seen) => `Alias '${name}' has a shallow resolution cycle: ${[...seen, name].join("->")}`;
var Alias = {
	impl: implementation15,
	Node: AliasNode
};
var InternalBasis = class extends BaseRoot {
	boundUnit = void 0;
	tApply(data, ctx) {
		if (!this.tAllows(data, ctx)) ctx.nodeError(this.errorCtx, data);
	}
	get errorCtx() {
		return this.c.errorCtx ??= Object.freeze({
			code: this.kind,
			description: this.description,
			meta: this.meta,
			...this.inner
		});
	}
	get jsErrorCtx() {
		return compileObjectLiteral(this.errorCtx);
	}
	compile(js) {
		js.checkLeaf(this);
	}
};
var implementation16 = implementNode({
	kind: "domain",
	ownErr: true,
	bareKey: "domain",
	keys: {
		domain: {},
		numberAllowsNaN: {},
		numberAllowsInfinity: {}
	},
	applyConfig: function(inner, config) {
		if (inner.domain !== "number") return inner;
		const { numberAllowsNaN, numberAllowsInfinity, ...rest } = inner;
		const allowsNaN = numberAllowsNaN ?? config.numberAllowsNaN;
		const allowsInfinity = numberAllowsInfinity ?? config.numberAllowsInfinity;
		return {
			...rest,
			...(allowsNaN || config.numberAllowsNaN) && { numberAllowsNaN: allowsNaN },
			...(allowsInfinity || config.numberAllowsInfinity) && { numberAllowsInfinity: allowsInfinity }
		};
	},
	defaults: { description: (node2) => domainDescriptions[node2.domain] }
});
var DomainNode = class extends InternalBasis {
	constructor(...args) {
		super(...args);
		if (typeof this.domain !== "string" || !hasOwn(domainDescriptions, this.domain)) throwParseError(Domain.writeInvalidDomainMessage(this.domain));
		if (this.domain !== "number") {
			if (this.numberAllowsNaN !== void 0) throwParseError(Domain.writeBadAllowNanMessage(this.domain));
			if (this.numberAllowsInfinity !== void 0) throwParseError(Domain.writeBadAllowInfinityMessage(this.domain));
		}
	}
	sameInner(r) {
		return this.domain === r.domain && this.numberAllowsNaN === r.numberAllowsNaN && this.numberAllowsInfinity === r.numberAllowsInfinity;
	}
	/** whether it rejects NaN, as the number domain does unless `numberAllowsNaN` */
	checksNaN = this.domain === "number" && !this.numberAllowsNaN;
	/** whether it checks a number is finite */
	checksInf = this.domain === "number" && !this.numberAllowsInfinity;
	tAllows = this.checksNaN && this.checksInf ? (data) => Number.isFinite(data) : this.checksNaN ? (data) => typeof data === "number" && !Number.isNaN(data) : this.checksInf ? (data) => typeof data === "number" && data !== Number.POSITIVE_INFINITY && data !== Number.NEGATIVE_INFINITY : (data) => domainOf(data) === this.domain;
	jsCond(js, data) {
		return this.domain === "object" ? js.fewestBytes ? `Object(${data}) === ${data}` : js.trav === "Apply" ? `(${data} instanceof Object || Object(${data}) === ${data})` : `${data} !== null && (typeof ${data} === "object" || typeof ${data} === "function")` : this.checksNaN && this.checksInf ? `Number.isFinite(${data})` : `typeof ${data} === ${JSON.stringify(this.domain)}${this.checksNaN ? ` && !Number.isNaN(${data})` : this.checksInf ? ` && ${data} !== Infinity && ${data} !== -Infinity` : ""}`;
	}
	expression = this.numberAllowsNaN || this.numberAllowsInfinity ? `number${this.numberAllowsNaN ? " | NaN" : ""}${this.numberAllowsInfinity ? " | Infinity | -Infinity" : ""}` : this.domain;
	get nestedExpr() {
		return this.expression === this.domain ? this.expression : `(${this.expression})`;
	}
	get brief() {
		return domainDescriptions[this.domain];
	}
	boundUnit = this.domain === "string" ? boundUnits.character : void 0;
};
var Domain = {
	impl: implementation16,
	Node: DomainNode,
	writeInvalidDomainMessage: (actual) => `domain must be a valid JS domain (was ${printable(actual)})`,
	writeBadAllowNanMessage: (actual) => `numberAllowsNaN may only be specified with domain "number" (was ${actual})`,
	writeBadAllowInfinityMessage: (actual) => `numberAllowsInfinity may only be specified with domain "number" (was ${actual})`
};
var implementation17 = implementNode({
	kind: "intersection",
	ownErr: false,
	fixJson: ({ structure, ...rest }) => hasDomain(structure, "object") ? {
		...structure,
		...rest
	} : rest,
	keys: {
		domain: { child: true },
		proto: { child: true },
		structure: {
			child: true,
			serialize: function(node2) {
				if (!node2.sequence?.minLength) return node2.bareJson;
				const { sequence, ...structureJson } = node2.bareJson;
				const { minVariadicLength, ...sequenceJson } = sequence;
				const collapsibleSequenceJson = sequenceJson.variadic && Object.keys(sequenceJson).length === 1 ? sequenceJson.variadic : sequenceJson;
				return {
					...structureJson,
					sequence: collapsibleSequenceJson
				};
			}
		},
		divisor: { child: true },
		max: { child: true },
		min: { child: true },
		maxLength: { child: true },
		minLength: { child: true },
		exactLength: { child: true },
		before: { child: true },
		after: { child: true },
		notEqual: { child: true },
		notEqualLength: { child: true },
		pattern: { child: true },
		predicate: { child: true }
	},
	defaults: { description: function(node2) {
		if (node2.children.length === 0) return "unknown";
		const basis = writtenBasisOf(node2);
		const preStruct = writtenPrestructuralsOf(node2);
		const childDescriptions = [];
		if (basis && !node2.preStruct.some((r) => r.impl.coversNoun) && !(!node2.structure && node2.inner.predicate?.some((p) => p.meta.keyword !== void 0))) childDescriptions.push(basis.description);
		if (preStruct.length) {
			const sortedRefinementDescriptions = preStruct.slice().sort((l, r) => l.kind === "min" && r.kind === "max" ? -1 : l.kind === "max" && r.kind === "min" ? 1 : 0).map((r) => r.description);
			childDescriptions.push(...sortedRefinementDescriptions);
		}
		if (node2.structure) return childDescriptions.length ? `${node2.structure.description}${basis ? " & " : " "}${childDescriptions.join(" and ")}` : node2.structure.description;
		for (const p of node2.inner.predicate ?? []) if (p.meta.description === void 0 || !childDescriptions.includes(p.description)) childDescriptions.push(p.description);
		return childDescriptions.join(" and ");
	} }
});
var IntersectionNode = class extends BaseRoot {
	basis = this.inner.domain ?? this.inner.proto ?? null;
	refinements = this.children.slice(this.basis ? 1 : 0);
	/** its refinements checked before its structure */
	preStruct = this.refinements.slice(0, this.refinements.length - (this.inner.structure ? 1 : 0) - (this.inner.predicate?.length ?? 0));
	structure = this.inner.structure;
	get expression() {
		return this.c.expression ??= composing(() => writeIntersectionExpression(this));
	}
	sameInner(r) {
		const lBasis = this.basis;
		const rBasis = r.basis;
		if (lBasis?.kind !== rBasis?.kind) return false;
		if (lBasis && lBasis !== rBasis && lBasis.sameInner(rBasis) === false) return false;
		const lStructure = this.structure;
		const rStructure = r.structure;
		if (lStructure && rStructure && lStructure !== rStructure && lStructure.sameInner(rStructure) === false) return false;
		if (holdsSameChildren(this, r)) return true;
		if (lStructure?.children.length === 0 || rStructure?.children.length === 0) return void 0;
		if (this.children.length !== r.children.length) return false;
		for (let i = 0; i < this.children.length; i++) {
			const lChild = this.children[i];
			const rChild = r.children[i];
			if (lChild.kind !== rChild.kind || lChild.sameInner(rChild) === false) return false;
		}
	}
	get nestedExpr() {
		return !this.expression.includes(" ") || this.children.some((child) => child.nestedExpr === this.expression) ? this.expression : `(${this.expression})`;
	}
	get topMorphs() {
		return this.inner.structure?.structMorph ? [this.inner.structure.structMorph] : [];
	}
	get brief() {
		return this.basis?.brief ?? "present";
	}
	tAllows(data, ctx) {
		const children = this.children;
		for (let i = 0; i < children.length; i++) if (!children[i].tAllows(data, ctx)) return false;
		return true;
	}
	tApply(data, ctx) {
		const errN = ctx.errN;
		if (this.basis) {
			this.basis.tApply(data, ctx);
			if (ctx.errN > errN) return;
		}
		if (this.preStruct.length) {
			for (let i = 0; i < this.preStruct.length - 1; i++) {
				this.preStruct[i].tApply(data, ctx);
				if (ctx.failFast && ctx.errN > errN) return;
			}
			this.preStruct[this.preStruct.length - 1].tApply(data, ctx);
			if (ctx.errN > errN) return;
		}
		if (this.structure) {
			if (this.inner.predicate && this.structure.tfs) {
				if (!allowsInBranch(ctx, this.structure, data)) {
					this.structure.tApply(data, ctx);
					if (ctx.errN > errN) return;
				}
			} else {
				this.structure.tApply(data, ctx);
				if (ctx.errN > errN) return;
			}
		}
		if (this.inner.predicate) {
			for (let i = 0; i < this.inner.predicate.length - 1; i++) {
				this.inner.predicate[i].tApply(data, ctx);
				if (ctx.errN > errN) return;
			}
			this.inner.predicate[this.inner.predicate.length - 1].tApply(data, ctx);
		}
	}
	tTransform(data, ctx) {
		return transform(ctx, this.structure, data);
	}
	get inlinedSequence() {
		const structure = this.structure;
		if (structure?.sequence && !this.inner.predicate && !this.tfs && !structure.sequence.hasAlias && Object.keys(structure.inner).length === 1) return structure.sequence;
	}
	/** checks whether this node's Allows can be emitted inline as a variadic array loop */
	get inlinableVariadicAllows() {
		const sequence = this.inlinedSequence;
		if (!sequence?.isVariadicOnly || !sequence.variadic || this.hasAlias || this.allowsCtx || this.tfs || !this.preStruct.every((c) => c.jsCond !== void 0) || isRefinedPattern(sequence.variadic)) return void 0;
		return {
			preConds: this.preStruct,
			variadic: sequence.variadic
		};
	}
	get isBoundedNumber() {
		const domain = this.inner.domain;
		return domain?.domain === "number" && !domain.numberAllowsNaN && !domain.numberAllowsInfinity && (this.inner.divisor !== void 0 || this.inner.min !== void 0 && Number.isFinite(this.inner.min.numRule) && this.inner.max !== void 0 && Number.isFinite(this.inner.max.numRule));
	}
	childAllowsCond(js, child, data) {
		if (child === this.basis && !js.shortest && this.isBoundedNumber) return `typeof ${data} === "number"`;
		const cond = child.jsCond?.(js, data);
		if (cond === void 0) return void 0;
		return child.is("predicate") ? `!!(${cond})` : cond;
	}
	jsAllowsCond(js, data) {
		if (js.trav !== "Allows" || js.shortest || this.structure || this.hasAlias || this.allowsCtx) return void 0;
		const conds = [];
		for (const child of this.children) {
			const cond = this.childAllowsCond(js, child, data);
			if (cond === void 0) return void 0;
			conds.push(cond.includes("&&") || cond.includes("||") ? `(${cond})` : cond);
		}
		return conds.join(" && ") || "true";
	}
	compile(js) {
		if (js.trav === "Allows") this.jsAllows(js);
		else if (js.trav === "Transform") js.return(js.inv(this.structure));
		else this.jsApply(js);
	}
	/** writes its Allows: each child's check, a basis's folded into the first key read */
	jsAllows(js) {
		const read = this.inner.domain?.domain === "object" && !this.preStruct.length ? this.structure?.allowsProps[0] : void 0;
		const rejection = js.rejection(this);
		if (read && !js.shortest) {
			const struct = this.structure;
			const readBound = read.allowsWithoutKeyIn && (!isSingleReadCond(read.value) || read.value.jsAllowsCond?.(js, "_r") !== void 0) && !(read.value.allowsCtx && read.value.checksCtx);
			const onBreak = () => js.line("break");
			const onReturnFail = () => js.return(rejection);
			if (this.children.length === 2 && struct.undeclared === "reject" && !struct.index && !struct.sequence && !struct.tfs && !(js.jsonInput && struct.countsKeys)) {
				const [preProps, postProps] = splitStrictProps(struct.allowsProps, read);
				js.block("switch (data)", () => {
					js.line("case null: case undefined: break").line("default:");
					if (readBound) js.line(`var _r = data${js.prop(read.key)}`);
					else js.line(`data${js.prop(read.key)}`);
					const preConds = compilePropsAllows({
						js,
						props: preProps,
						read: readBound ? read : void 0,
						initialConds: [objectCondition],
						onBreak,
						onReturnFail
					});
					const emitPost = () => {
						js.forIn("data", () => {
							const keys = struct.props.filter((p) => typeof p.key === "string").map((p) => `case ${js.serialize(p.key)}:`);
							if (keys.length) js.block("switch (k)", () => js.line(`${keys.join(" ")} continue`));
							return js.if("Object.prototype.hasOwnProperty.call(data, k)", () => js.return(false));
						});
						if (!postProps.length) return js.return(true);
						const postConds = compilePropsAllows({
							js,
							props: postProps,
							onBreak,
							onReturnFail
						});
						return postConds.length ? js.if(postConds.join(" && "), () => js.return(true)) : js.return(true);
					};
					if (preConds.length) js.if(preConds.join(" && "), emitPost);
					else emitPost();
					return js;
				}).return(rejection);
				return;
			}
			if (!struct.index && !struct.sequence && !struct.undeclared) {
				js.block("switch (data)", () => {
					js.line("case null: case undefined: break").line("default:");
					if (readBound) js.line(`var _r = data${js.prop(read.key)}`);
					else js.line(`data${js.prop(read.key)}`);
					const conds = compilePropsAllows({
						js,
						props: struct.allowsProps,
						read: readBound ? read : void 0,
						initialConds: [objectCondition],
						onBreak,
						onReturnFail
					});
					for (const pred of this.inner.predicate ?? []) {
						const pCond = this.childAllowsCond(js, pred, js.data);
						conds.push(pCond ?? `!!(${js.inv(pred)})`);
					}
					return conds.length ? js.if(conds.join(" && "), () => js.return(true)) : js.return(true);
				}).return(rejection);
				return;
			}
			js.block("switch (data)", () => js.line("case null: case undefined: break").line("default:").line(`data${js.prop(read.key)}`).if(this.children.map((child) => child === this.basis ? objectCondition : `(${js.condition(child)})`).join(" && "), () => js.return(true))).return(rejection);
			return;
		}
		const sequence = this.inlinedSequence;
		const checks = () => {
			for (const child of this.children) {
				if (child === this.structure && sequence) {
					sequence.compile(js);
					return js;
				}
				if (child !== this.basis || !read || js.fewestBytes) js.check(child, { breaks: !js.shortest && rejection !== "false" });
				else js.rejectNullish(this).line(`data${js.prop(read.key)}`).if(`!${objectCondition}`, () => js.return(false));
			}
			return js.return(true);
		};
		if (js.shortest) checks();
		else if (!sequence && rejection === "false" && this.children.every((child) => child.jsCond !== void 0 || child.is("structure") || child.is("predicate"))) js.return(this.children.map((child) => {
			const cond = this.childAllowsCond(js, child, js.data);
			return cond !== void 0 ? `(${cond})` : `(${js.condition(child)})`;
		}).join(" && ") || "true");
		else if (rejection === "false") checks();
		else js.block("for (;;)", checks).return(rejection);
	}
	/** writes its Apply: a failed basis or prestructural stops it, then its structure and predicates run in turn */
	jsApply(js) {
		const { basis, preStruct, structure } = this;
		const predicates = this.inner.predicate;
		if (basis) {
			const condition = basis.jsCond(js, "data");
			if (this.children.length === 1) {
				js.return(`${condition} || !${js.error(basis)}`);
				return;
			}
			js.if(`!(${condition})`, () => js.return(`!${js.error(basis)}`));
		}
		if (!structure && !predicates) {
			if (preStruct.length === 1) {
				const cond = preStruct[0].jsCond?.(js, "data");
				if (cond !== void 0) {
					js.return(`${cond} || !${js.error(preStruct[0])}`);
					return;
				}
			}
			for (const node2 of preStruct) js.check(node2);
			js.return(true);
			return;
		}
		const conditions = preStruct.map((node2) => node2.jsCond(js, "data"));
		if (conditions.length === 1) js.if(notJsCond(preStruct[0], "data", conditions[0]), () => js.return(`!${js.error(preStruct[0])}`));
		else if (conditions.length) js.if(`!(${conditions.map((c) => `(${c})`).join(" && ")})`, () => js.return(`!(${conditions.map((c, i) => `(${notJsCond(preStruct[i], "data", c)} && ${js.error(preStruct[i])})`).join(" || ")})`));
		if (!predicates) {
			const sequence = this.inlinedSequence;
			if (sequence) sequence.compile(js);
			else if (js.directKeyApply && structure && !structure.sharesTfs) structure.compileDirectApply(js);
			else js.return(js.inv(structure));
			return;
		}
		if (structure || predicates.length > 1) js.initErrCount();
		if (structure) {
			if (structure.tfs) js.if(`!${js.allows(structure)}`, () => js.if(`!${js.inv(structure)}`, () => js.return(false)).if("ctx.errN > errN", () => js.return(true)));
			else js.if(`!${js.inv(structure)}`, () => js.return(false)).if("ctx.errN > errN", () => js.return(true));
		}
		for (const predicate of predicates.slice(0, -1)) js.if(`!${js.inv(predicate)}`, () => js.return(false)).if("ctx.errN > errN", () => js.return(true));
		const last = predicates[predicates.length - 1];
		js.return(last.jsApplyExpression(js) ?? js.inv(last));
	}
};
var isUserCode = (node2) => node2.userCode;
var isStructureNode = (node2) => node2.is("structure");
var splitStrictProps = function(props, read) {
	if (props.some((p) => p.value.selectReferences(isUserCode).length > 0)) return [[...props], []];
	let split = props.length;
	while (split > 1 && props[split - 1] !== read && props[split - 1].value.selectReferences(isStructureNode).length > 0) split--;
	return [props.slice(0, split), props.slice(split)];
};
var Intersection = {
	impl: implementation17,
	Node: IntersectionNode
};
var writeIntersectionExpression = function(node2) {
	const basis = writtenBasisOf(node2);
	let preStruct = writtenPrestructuralsOf(node2);
	let excluded = preStruct.filter(isNotEqual);
	if (excluded.length) {
		preStruct = preStruct.filter((n) => !isNotEqual(n));
		if (!preStruct.some(isComparator)) {
			preStruct = [...preStruct, excluded[0]];
			excluded = excluded.slice(1);
		}
	}
	const { keywords, written } = keywordsOf(node2);
	preStruct = preStruct.filter((n) => !written.has(n));
	const basisExpression = keywords.length ? keywords.join(" & ") : basis && !node2.preStruct.some((n) => n.impl.coversExpr) ? basis.nestedExpr : "";
	const upper = preStruct.find((n) => isLimit(n, "upper"));
	const lower = upper && preStruct.find((n) => isLimit(n, "lower"));
	const refinementsExpression = preStruct.filter((n) => !lower || n !== lower && n !== upper).map((n, i) => (i === 0 && !basisExpression ? "" : n.kind === "pattern" ? " & " : " ") + n.expression).join("");
	const fullExpression = basisExpression === "Array" && refinementsExpression === " == 0" ? "[]" : `${basisExpression}${refinementsExpression}`;
	let expression = node2.structure && !written.has(node2.structure) ? fullExpression ? `${node2.structure.expression}${basis ? " & " : " "}${fullExpression}` : node2.structure.expression : fullExpression;
	if (lower) {
		const limit = lower.expression.slice(lower.comparator.length + 1);
		const operand = expression.includes(" & ") ? `(${expression})` : expression;
		expression = `${limit} ${lower.comparator === ">" ? "<" : "<="} ${operand} ${upper.expression}`;
	}
	for (const n of excluded) expression += ` & ${(node2.basis ?? n.implied).nestedExpr} ${n.expression}`;
	for (const p of node2.inner.predicate ?? []) if (!written.has(p)) expression += expression ? ` & ${p.expression}` : p.expression;
	return expression || "unknown";
};
var keywordsOf = function(node2) {
	const keywords = [];
	const written = /* @__PURE__ */ new Set();
	for (const p of node2.inner.predicate ?? []) {
		const keyword = p.meta.keyword;
		const resolved = keyword === void 0 ? void 0 : ambientResolver.resolve?.(keyword);
		if (!resolved?.is("intersection") || resolved.isCyclic) continue;
		const held = resolved.children.map((c) => node2.children.find((own) => own.kind === c.kind && (own === c || own.kind !== "predicate" && own.expression === c.expression)) ?? (p.equals(c) ? p : void 0));
		if (held.includes(void 0) || !held.includes(p)) continue;
		keywords.push(keyword);
		for (const c of held) written.add(c);
	}
	return {
		keywords,
		written
	};
};
var isNotEqual = (node2) => node2.kind === "notEqual" || node2.kind === "notEqualLength";
var isComparator = (node2) => node2.kind !== "pattern" && node2.kind !== "divisor";
var isLimit = (node2, limitKind) => "limitKind" in node2 && node2.limitKind === limitKind;
var writtenBasisOf = function(node2) {
	return node2.structure && node2.basis?.equals(node2.structure.sequence?.implied ?? node2.structure.implied) ? null : node2.basis;
};
var writtenPrestructuralsOf = function(node2) {
	const sequence = node2.structure?.sequence;
	if (!sequence) return node2.preStruct;
	const impliedMinLength = sequence.preLen + sequence.postLen;
	return node2.preStruct.filter((n) => n.kind === "minLength" ? n.rule !== impliedMinLength : n.kind === "maxLength" ? n.rule !== sequence.maxLength : n.kind !== "exactLength" || impliedMinLength !== sequence.maxLength);
};
var implementation18 = implementNode({
	kind: "morph",
	ownErr: false,
	keys: {
		morphs: {
			child: (morphs) => hasArkKind(morphs[0], "root") ? [morphs[0]] : [],
			serialize: (morphs) => morphs.map((m) => hasArkKind(m, "root") ? m.bareJson : namedReference(m))
		},
		declaredIn: {
			child: false,
			serialize: (node2) => node2.json
		},
		declaredOut: {
			child: false,
			serialize: (node2) => node2.json
		},
		inverse: { serialize: namedReference }
	},
	applyConfig: function(inner) {
		const { in: input, ...rest } = inner;
		return input ? {
			...rest,
			morphs: [input, ...rest.morphs]
		} : inner;
	},
	defaults: { description: (node2) => `a morph from ${node2._in.description} to ${node2._out?.description ?? "unknown"}` }
});
var MorphNode = class extends BaseRoot {
	/** the node its pipeline starts with, which data must allow before any morph runs, its own morphs included */
	head = hasArkKind(this.morphs[0], "root") ? this.morphs[0] : void 0;
	/** the node its pipeline ends with, besides its head: the one its output is piped to */
	tail = this.includePiped();
	/** what its head pipes to: its morphs and the nodes they pipe to */
	piped = this.head ? this.morphs.slice(1) : this.morphs;
	contextFree = this.morphs.map((morph) => !hasArkKind(morph, "root") && arityOf(morph) === 1);
	says = this.morphs.map((morph) => saysOf(this.meta, morph));
	saying = this.says.map((says, i) => {
		const morph = this.morphs[i];
		return says && ((In, at) => morph(In, at, says));
	});
	get travMorphs() {
		const { message: message2, label } = this.meta;
		if (this.c.travMorphs) return this.c.travMorphs;
		if (message2 === void 0 && label === void 0) return this.c.travMorphs = this.morphs;
		const meta = {};
		if (message2 !== void 0) meta.message = message2;
		if (label !== void 0) meta.label = label;
		return this.c.travMorphs = this.morphs.map((morph, i) => i && hasArkKind(morph, "root") ? morph.configure(meta) : morph);
	}
	includePiped() {
		const morphs = this.morphs;
		for (let i = 1; i < morphs.length; i++) {
			const morph = morphs[i];
			if (hasArkKind(morph, "root") && morph.hasAlias) {
				this.hasAlias = true;
				break;
			}
		}
		const last = morphs[morphs.length - 1];
		return morphs.length > 1 && hasArkKind(last, "root") ? last : void 0;
	}
	get otherRefs() {
		const morphs = this.morphs;
		let refs;
		let travMorphs;
		for (let i = 1; i < morphs.length; i++) {
			const morph = morphs[i];
			if (!hasArkKind(morph, "root")) continue;
			refs ??= [];
			refs.push(morph);
			travMorphs ??= this.travMorphs;
			const traversed = travMorphs[i];
			if (traversed !== morph) refs.push(traversed);
		}
		return refs ?? [];
	}
	get topMorphs() {
		return isArray(this.head?.topMorphs) ? [...this.head.topMorphs, ...this.piped] : this.piped;
	}
	get _in() {
		return this.declaredIn ?? this.head?._in ?? $ark.kw.unknown.internal;
	}
	get _out() {
		return this.declaredOut ?? this.tail?._out ?? $ark.kw.unknown.internal;
	}
	declareOut(declaredOut) {
		return this.$.node("morph", {
			...this.inner,
			declaredOut
		});
	}
	get expression() {
		return this.c.expression ??= composing(() => `(In: ${this._in.expression}) => ${this.tail ? "To" : "Out"}<${this._out.expression}>`);
	}
	get brief() {
		return this._in.meta.description ?? this._in.brief;
	}
	compile(js) {
		if (js.trav === "Allows") {
			js.return(this.head ? js.inv(this.head) : true);
			return;
		}
		if (js.trav === "Transform") return this.jsTf(js);
		js.return(this.head ? js.applyMember(this.head) : true);
	}
	jsTf(js) {
		let result = "data";
		if (this.head?.tfs) {
			js.initTf([this.head]).tfKey("transformedIn", "data", [{ node: this.head }]).retIfFailed();
			result = "transformedIn";
		}
		const morphs = this.travMorphs;
		const label = this.meta.label;
		for (let i = this.head ? 1 : 0; i < morphs.length; i++) {
			const morph = morphs[i];
			const morphed = `morphed${i}`;
			if (hasArkKind(morph, "root")) js.const(morphed, `${js.ref(pipeOf(morph))}(ctx, ${js.ref(morph)}, ${result})`).if(`ctx._errors !== undefined && ${morphed} === ctx._errors`, () => js.return("data"));
			else {
				const says = this.says[i];
				const fn = js.ref(morph);
				const call = this.contextFree[i] ? `${fn}(${result})` : `${js.ref(callMorph)}(ctx, ${says ? `(In, at) => ${fn}(In, at, ${JSON.stringify(says)})` : fn}, ${result}${label !== void 0 ? `, ${JSON.stringify(label)}` : ""})`;
				js.const(morphed, call).if(`${morphed} instanceof ${js.ref(Issues)}`, () => js.needsCtx ? js.line(`${js.ref(addErrors)}(ctx, ${morphed})`).return("data") : js.return(`new ${js.ref(TransformErrors)}(${morphed}, ${result})`));
			}
			result = morphed;
		}
		js.return(result);
	}
	tAllows(data, ctx) {
		return !this.head || this.head.tAllows(data, ctx);
	}
	tApply(data, ctx) {
		if (this.head) applyMember(this.head, data, ctx);
	}
	tTransform(data, ctx) {
		const errN = ctx.errN;
		let result = this.head?.tfs ? transform(ctx, this.head, data) : data;
		if (ctx.errN > errN) return data;
		const morphs = this.travMorphs;
		for (let i = this.head ? 1 : 0; i < morphs.length; i++) {
			const morph = morphs[i];
			if (hasArkKind(morph, "root")) {
				result = pipe(ctx, morph, result);
				if (ctx._errors !== void 0 && result === ctx._errors) return data;
				continue;
			}
			const morphed = this.contextFree[i] ? morph(result) : callMorph(ctx, this.saying[i] ?? morph, result, this.meta.label);
			if (morphed instanceof Issues) {
				addErrors(ctx, morphed);
				return data;
			}
			result = morphed;
		}
		return result;
	}
	/** Check if the morphs of r are equal to those of this node */
	sameMorphs(r) {
		return this.inverse === r.inverse && arrayEquals(this.piped, r.piped, { isEqual: (lMorph, rMorph) => lMorph === rMorph || hasArkKind(lMorph, "root") && hasArkKind(rMorph, "root") && lMorph.equals(rMorph) });
	}
};
var Morph = {
	impl: implementation18,
	Node: MorphNode
};
var implementation19 = implementNode({
	kind: "proto",
	ownErr: true,
	bareKey: "proto",
	keys: {
		proto: { serialize: (ctor) => getBuiltinNameOfConstructor(ctor) ?? registeredReference(ctor) },
		dateAllowsInvalid: {}
	},
	applyConfig: function(inner, config) {
		if (inner.proto !== Date) return inner;
		const { dateAllowsInvalid, ...rest } = inner;
		const allowsInvalid = dateAllowsInvalid ?? config.dateAllowsInvalid;
		return allowsInvalid || config.dateAllowsInvalid ? {
			...rest,
			dateAllowsInvalid: allowsInvalid
		} : rest;
	},
	defaults: { description: function(node2) {
		const builtinName = getBuiltinNameOfConstructor(node2.proto);
		return builtinName ? objectKindDescriptions[builtinName] : `an instance of ${functionNameOf(node2.proto) || "an anonymous class"}`;
	} }
});
var ProtoNode = class extends InternalBasis {
	constructor(...args) {
		super(...args);
		if (typeof this.proto !== "function") throwParseError(Proto.writeInvalidSchemaMessage(this.proto));
		if (this.dateAllowsInvalid !== void 0 && this.proto !== Date) throwParseError(Proto.writeBadInvalidDateMessage(this.proto));
	}
	sameInner(r) {
		return this.proto === r.proto && this.dateAllowsInvalid === r.dateAllowsInvalid;
	}
	builtinName = getBuiltinNameOfConstructor(this.proto);
	/** whether it rejects an invalid Date, as `Date` does unless `dateAllowsInvalid` */
	checksInvalid = this.proto === Date && !this.dateAllowsInvalid;
	isArrayProto = this.proto === Array;
	tAllows = this.checksInvalid ? (data) => data instanceof Date && isValidDate(data) : this.proto === Date ? (data) => data instanceof Date && timeOf(data) !== void 0 : this.isArrayProto ? (data) => isArray(data) : (data) => data instanceof this.proto;
	jsCond(js, data) {
		return this.checksInvalid ? `${data} instanceof Date && ${js.ref(isValidDate)}(${data})` : this.proto === Date ? `${data} instanceof Date && ${js.ref(timeOf)}(${data}) !== undefined` : this.isArrayProto ? `Array.isArray(${data})` : `${data} instanceof ${this.builtinName ?? js.ref(this.proto)}`;
	}
	expression = this.dateAllowsInvalid ? "Date | InvalidDate" : functionNameOf(this.proto);
	get nestedExpr() {
		return this.dateAllowsInvalid ? `(${this.expression})` : this.expression;
	}
	domain = "object";
	get brief() {
		return this.meta.keyword === void 0 && this.meta.expected === void 0 ? this.description : implementation19.defaults.description(this);
	}
	boundUnit = this.isArrayProto ? boundUnits.item : void 0;
};
var Proto = {
	impl: implementation19,
	Node: ProtoNode,
	writeBadInvalidDateMessage: (actual) => `dateAllowsInvalid may only be specified with constructor Date (was ${functionNameOf(actual)})`,
	writeInvalidSchemaMessage: (actual) => `instanceOf operand must be a function (was ${domainOf(actual)})`
};
var implementation20 = implementNode({
	kind: "union",
	ownErr: true,
	bareKey: "branches",
	keys: {
		ordered: { reduceIo: () => {} },
		branches: { child: true }
	},
	defaults: { description: (node2) => node2.distribute((branch) => branch.description, describeBranches) }
});
var UnionNode = class extends BaseRoot {
	get isBoolean() {
		return this.branches.length === 2 && this.branches[0].hasUnit(false) && this.branches[1].hasUnit(true);
	}
	get unitBranches() {
		return this.c.unitBranches ??= this.branches.filter((n) => n.is("unit") || n.is("morph") && n._in.is("unit"));
	}
	caseNodes = [];
	get discriminant() {
		if (this.c.disc === void 0) {
			this.c.disc = null;
			try {
				this.c.disc = this.discriminate();
			} catch (e) {
				this.c.disc = void 0;
				throw e;
			}
		}
		return this.c.disc;
	}
	/** the cases of its discriminant, by the serialized value each branch is discriminated by */
	get discCases() {
		return this.c.discCases ??= casesOf(this.discriminant);
	}
	/** whether a miss of its own value lists its branches: if one is described, as an indiscriminable union's does */
	get missLists() {
		return this.c.missLists ??= !isAuthored(this) && this.discriminant.path.length === 0 && this.branches.some(isAuthored);
	}
	/** the description of what its discriminant expects */
	get discDesc() {
		return this.c.discDesc ??= isAuthored(this) ? this.meta.description : describeCases(this.discCases);
	}
	get failSite() {
		return this.c.failSite ??= {
			meta: this.meta,
			description: expectedOf(this.meta, this.description)
		};
	}
	get missPath() {
		return isAuthored(this) ? [] : this.discriminant.path;
	}
	/** the meta its discriminant's errors are written with: at a key, expected and actual describe the object around it */
	get discMeta() {
		return this.c.discMeta ??= metaAtDiscriminant(this.meta, this.missPath, this.branches);
	}
	get expression() {
		return this.c.expression ??= composing(() => this.distribute(expressBranch, expressBranches));
	}
	discriminate() {
		this.caseNodes.length = 0;
		if (this.topAlias) return null;
		const discriminant = $ark.sets?.discriminate(this) ?? null;
		if (this.c.byId) for (const node2 of this.caseNodes) Object.assign(this.c.byId, node2.byId);
		forgetReferences(this);
		return discriminant;
	}
	get otherRefs() {
		this.discriminant;
		return this.caseNodes;
	}
	get ctxSel() {
		const discriminant = this.discriminant;
		if (!discriminant || discriminant.ownEnumerableDefault) return true;
		for (const k in discriminant.cases) {
			const caseNode = discriminant.cases[k];
			if (caseNode !== true && caseNode.tfCtx) return true;
		}
		return false;
	}
	get topMorphs() {
		return this.branches.reduce((morphs, branch) => appendUnique(morphs, branch.topMorphs), []);
	}
	/**
	* the branches whose only transform is deleting undeclared keys, each
	* allowing data another allows and would delete other keys of. Data more
	* than one allows keeps each key any of them does, so no order among them
	* decides what it becomes
	*/
	get joined() {
		return this.c.joined ??= joinedOf(this);
	}
	/** whether data more than one branch allows is transformed by each of them */
	get keepsAny() {
		return this.joined.size !== 0;
	}
	getIo(ioKind) {
		if (ioKind === "in" || !this.keepsAny) return super.getIo(ioKind);
		return this.$.node("union", { branches: this.branches.map((branch) => this.joined.has(branch) ? branch._in : branch._out) });
	}
	get brief() {
		return this.distribute((branch) => branch.brief, describeBranches);
	}
	/**
	* the discriminant an uncompiled check reads. A Type compiled later checks
	* its first data through its branches, sparing that call discriminating
	* every union on the data's path. A predicate reading ctx is only called for
	* the branch compiled code picks, and a node never compiled checks as
	* compiled code would. A union that transforms does so by the case its
	* discriminant picks, which is then the one that must allow the data: a
	* branch allows what its morph declares it takes, so another could allow
	* data that case rejects. This reads no cache: whether something else had
	* already discriminated the union (a binding sizing its references by id,
	* a describe of a miss) would decide which branches' predicates are called
	*/
	get uncompiledDisc() {
		return this.checksCtx || this.tfs || !canJit(this.$.cfg) ? this.discriminant : null;
	}
	tAllows(data, ctx) {
		const discriminant = this.uncompiledDisc;
		if (!discriminant) {
			const branches = this.branches;
			for (let i = 0; i < branches.length; i++) {
				const b = branches[i];
				if (b.checksCtx ? allowsInBranch(ctx, b, data) : b.tAllows(data, ctx)) return true;
			}
			return false;
		}
		const k = caseKeyOf(discriminant, valueAtPath(discriminant.path, data));
		const caseNode = discriminant.cases[k];
		if (caseNode === true || caseNode && (discriminant.ownEnumerableDefault && k !== "default" && caseNode.checksCtx ? allowsInBranch(ctx, caseNode, data) : caseNode.tAllows(data, ctx))) return true;
		if (discriminant.ownEnumerableDefault && k !== "default" && !isOwnEnumerablePath(discriminant.path, data)) {
			const fallback = discriminant.cases.default;
			return fallback.checksCtx ? allowsInBranch(ctx, fallback, data) : fallback.tAllows(data, ctx);
		}
		return false;
	}
	tApply(data, ctx) {
		const discriminant = this.discriminant;
		if (discriminant) {
			const value = valueAtPath(discriminant.path, data);
			const k = caseKeyOf(discriminant, value);
			const caseNode = discriminant.cases[k];
			if (caseNode === true) return;
			if (caseNode === void 0) {
				this.applyMiss(data, ctx, value);
				return;
			}
			if (k === "default") {
				this.applyDefault(data, ctx, value);
				return;
			}
			if (discriminant.ownEnumerableDefault && !isOwnEnumerablePath(discriminant.path, data) && allowsInBranch(ctx, discriminant.cases.default, data)) return;
			const member = discriminant.members?.[k];
			if (member) applyMember(caseNode, data, ctx, member);
			else caseNode.tApply(data, ctx);
			return;
		}
		this.applyBranches(data, ctx);
	}
	applyMiss(data, ctx, value) {
		if (this.missLists || !readsPath(this.discriminant.path, data)) this.applyBranches(data, ctx);
		else this.errorFromMiss(ctx, data, value);
		return !ctx.failFast;
	}
	applyDefault(data, ctx, value) {
		ctx.pushBr();
		applyMember(this.discriminant.cases.default, data, ctx);
		const failed = ctx.popBr().error;
		if (!failed) return true;
		if (this.missLists || !readsPath(this.discriminant.path, data)) this.applyBranches(data, ctx);
		else {
			ctx.pushBr();
			this.errorFromMiss(ctx, data, value);
			errorFromUnion(ctx, [ctx.popBr().error, failed], this.meta, data);
		}
		return !ctx.failFast;
	}
	errorFromMiss(ctx, data, value) {
		const path = this.missPath;
		const absent = value === void 0 && isAbsent(path, data);
		return errorFromNodeAt(ctx, this.missContexts[absent ? 1 : 0], path, path.length ? value : data);
	}
	get missContexts() {
		return this.c.missContexts ??= [false, true].map((absent) => ({
			code: "discriminant",
			...this.discCases,
			onKey: this.missPath.length !== 0,
			absent,
			description: this.discDesc,
			meta: this.discMeta
		}));
	}
	applyBranches(data, ctx) {
		const errors = [];
		for (let i = 0; i < this.branches.length; i++) {
			const branch = this.branches[i];
			ctx.pushBr();
			applyMember(branch, data, ctx);
			if (!ctx.hasError()) {
				ctx.popBr();
				return;
			}
			errors.push(ctx.popBr().error);
		}
		errorFromUnion(ctx, errors, this.meta, data);
	}
	tTransform(data, ctx) {
		const discriminant = this.discriminant;
		if (discriminant) {
			const k = caseKeyOf(discriminant, valueAtPath(discriminant.path, data));
			const caseNode = discriminant.cases[k];
			if (discriminant.ownEnumerableDefault && k !== "default" && caseNode !== true && !isOwnEnumerablePath(discriminant.path, data) && (!caseNode || !allowsInBranch(ctx, caseNode, data))) {
				const fallback = discriminant.cases.default;
				if (allowsInBranch(ctx, fallback, data)) return fallback.tfs ? transform(ctx, fallback, data) : data;
			}
			if (caseNode === true || !caseNode?.tfs) return data;
			const member = discriminant.members?.[k];
			return member ? transformResolution(ctx, member.id, data, caseNode.tTransform, caseNode) : transform(ctx, caseNode, data);
		}
		if (this.keepsAny) return this.tfKept(data, ctx);
		for (let i = 0; i < this.branches.length; i++) {
			const branch = this.branches[i];
			if (allowsInBranch(ctx, branch, data)) return branch.tfs ? transform(ctx, branch, data) : data;
		}
		return this.tfCtx ? data : unset;
	}
	/** transforms data by each joined branch allowing it */
	tfKept(data, ctx) {
		const allowing = [];
		for (let i = 0; i < this.branches.length; i++) {
			const branch = this.branches[i];
			if (!allowsInBranch(ctx, branch, data)) continue;
			if (!branch.tfs) return data;
			if (!this.joined.has(branch)) return transform(ctx, branch, data);
			allowing.push(branch);
		}
		if (!allowing.length) return this.tfCtx ? data : unset;
		return transformKept(data, ctx, allowing.map((branch) => branch.tTransform), allowing);
	}
	jsCond(js, data) {
		if (this.isBoolean && this.branches[0].is("unit") && this.branches[1].is("unit")) return `typeof ${data} === "boolean"`;
		if (this.branches.length > maxInlinedBranches) return;
		const conditions = [];
		for (const branch of this.branches) {
			const condition = branch.jsCond?.(js, data);
			if (condition === void 0) return;
			conditions.push(condition.includes("&&") ? `(${condition})` : condition);
		}
		return conditions.join(" || ") || "false";
	}
	jsAllowsCond(js, data) {
		if (js.trav !== "Allows" || js.shortest || this.hasAlias || this.checksCtx || this.allowsCtx) return void 0;
		if (this.isBoolean && this.branches[0].is("unit") && this.branches[1].is("unit")) return `${data} === true || ${data} === false`;
		const direct = this.jsCond(js, data);
		if (direct !== void 0) return direct;
		if (this.branches.length > maxInlinedBranches) return void 0;
		if (this.discriminant && !(this.discriminant.kind === "domain" && this.branches.length === 2)) return void 0;
		const branches = this.discriminant ? this.branches[1].is("unit") ? [this.branches[1], this.branches[0]] : this.branches : this.branches;
		const conditions = [];
		for (const branch of branches) {
			const condition = branch.jsCond?.(js, data) ?? branch.jsAllowsCond?.(js, data);
			if (condition === void 0) return void 0;
			conditions.push(condition.includes("&&") || condition.includes("||") ? `(${condition})` : condition);
		}
		return conditions.join(" || ") || "false";
	}
	compile(js) {
		if (js.trav === "Apply" && js.enumApply) {
			const call = js.enumApply(this);
			if (call !== void 0) {
				js.return(call);
				return;
			}
		}
		const discriminant = this.discriminant;
		if (!discriminant) return this.jsIndisc(js);
		if (js.trav === "Allows" && discriminant.kind === "domain" && this.branches.length === 2) {
			const [a, b] = this.branches;
			return this.jsIndisc(js, b.is("unit") ? [b, a] : [a, b]);
		}
		const value = `data${discriminant.path.map((k) => js.prop(k, true)).join("")}`;
		const cases = discriminant.cases;
		const fallback = discriminant.ownEnumerableDefault ? cases.default : void 0;
		const ownEnumGuard = fallback ? `!${compileOwnEnumerablePath(js, discriminant.path)}` : void 0;
		const fallbackAllows = fallback ? jsAllowsInBranch(js, fallback, { kind: "Allows" }) : void 0;
		const written = [];
		const caseBodies = /* @__PURE__ */ new Map();
		for (const k in cases) {
			const v = cases[k];
			if (js.trav === "Transform" && (v === true || !v.tfs) && !("default" in cases)) continue;
			const caseCondition = k === "default" ? k : k.startsWith(registeredPrefix) ? `case ${js.ref($ark[k.slice(registeredPrefix.length)])}` : `case ${k}`;
			const member = discriminant.members?.[k];
			let caseResult;
			if (js.trav === "Transform") {
				const caseTf = v !== true && v.tfs ? invokeTransform(js, v, member) : "data";
				if (fallback && k !== "default" && v !== true && (v.tfs || fallback.tfs)) caseResult = `(${ownEnumGuard} && !(${jsAllowsInBranch(js, v, { kind: "Allows" })}) && ${fallbackAllows}) ? ${fallback.tfs ? invokeTransform(js, fallback) : "data"} : ${caseTf}`;
				else caseResult = caseTf;
			} else if (v === true) caseResult = "true";
			else if (js.trav !== "Apply") {
				const isInlinableBranch = js.directKeyApply && !fallback && v.is("intersection") && !v.basis && !v.preStruct.length && !v.inner.predicate && !v.tfs && !v.hasAlias && v.structure && !v.structure.index && !v.structure.sequence && !v.structure.undeclared && v.structure.allowsProps.length > 0 && v.structure.allowsProps.length <= 4;
				let inlineBranch;
				if (isInlinableBranch) {
					const props = v.structure.allowsProps;
					if (discriminant.kind !== "domain" && props.some((p) => !p.allowsWithoutKeyIn || p.value.is("intersection") && (p.value.jsAllowsCond !== void 0 || p.value.inlinableVariadicAllows !== void 0) || p.value.is("union") && p.value.jsAllowsCond?.(js, "_") !== void 0 || p.value.jsCond !== void 0 && !isSingleReadCond(p.value))) {
						caseBodies.set(written.length, (caseJs) => {
							const rem = compilePropsAllows({
								js: caseJs,
								props,
								onBreak: () => caseJs.return(false),
								onReturnFail: () => caseJs.return(false)
							});
							return caseJs.return(rem.join(" && ") || "true");
						});
						inlineBranch = "";
					} else inlineBranch = props.map((p) => `(${js.condition(p)})`).join(" && ");
				}
				caseResult = fallback && k !== "default" ? `(${jsAllowsInBranch(js, v)}) || (${ownEnumGuard} && ${fallbackAllows})` : inlineBranch ?? js.inv(v);
			} else if (k === "default") caseResult = js.defaultFails?.(this, v) ?? `${js.ref(this)}.applyDefault(data, ctx, ${value})`;
			else {
				const applyCase = member ? js.applyMember(v, member) : js.inv(v);
				caseResult = !fallback ? applyCase : member?.hasAlias ? `(${ownEnumGuard} && ${fallbackAllows}) || (${applyCase})` : `(${ownEnumGuard} && ${fallbackAllows}) || ${applyCase}`;
			}
			written.push([caseCondition, caseResult]);
		}
		const otherwise = js.trav === "Allows" ? "false" : js.trav === "Transform" ? "data" : js.missFails?.(this) ?? `${js.ref(this)}.applyMiss(data, ctx, ${value})`;
		if (js.trav === "Apply" && discriminant.kind === "domain" && written.length === 2) {
			const unitIndex = written.findIndex(([label2, result2]) => result2 === "true" && (label2 === `case "null"` || label2 === `case "undefined"`));
			const [label, result] = written[1 - unitIndex] ?? [];
			if (unitIndex !== -1 && label !== `case "object"` && label !== `case "null"` && label !== "default") {
				js.return(`${value} === ${written[unitIndex][0].slice(6, -1)} || (typeof ${value} === ${label.slice(5)} ? ${result} : ${otherwise})`);
				return;
			}
		}
		if (caseBodies.size && discriminant.kind !== "domain") {
			js.block(`switch (${value})`, () => {
				for (const [i, [label, returned]] of written.entries()) {
					const body = caseBodies.get(i);
					if (body) {
						js.block(`${label}:`, () => (body(js), js));
						continue;
					}
					const next = written[i + 1];
					const fallsThrough = !caseBodies.has(i + 1) && label !== "default" && next?.[0] !== "default" && next?.[1] === returned;
					js.line(fallsThrough ? `${label}:` : `${label}: return ${returned}`);
				}
				return js;
			}).return(otherwise);
			return;
		}
		js.switch(discriminant.kind === "domain" ? compileDomainOf(value, written.map(([label]) => label)) : value, written, otherwise);
	}
	/** writes the check of branches no discriminant tells apart */
	jsIndisc(js, branches = this.branches) {
		if (js.trav === "Apply" && !this.hasAlias && isDecidedByAllows(this)) {
			for (const branch of this.branches) js.if(branch.jsCond?.(js, "data") ?? js.inv(branch, { kind: "Allows" }), () => js.return(true));
			js.return(js.unionFails?.(this) ?? `!ctx.failsUnion([${this.branches.map((branch) => js.traversal(branch, "Apply")).join(", ")}], ${js.site(this)}, data)`);
		} else if (js.trav === "Apply") {
			js.const("errors", "[]");
			for (const branch of this.branches) js.line("ctx.pushBr()").line(js.applyMember(branch)).if("!ctx.hasError()", () => js.line("ctx.popBr()").return(true)).line("errors.push(ctx.popBr().error)");
			if (js.listedFails) js.return(js.listedFails(this));
			else js.line(`${js.ref(errorFromUnion)}(ctx, errors, ${js.ref(this.meta)}, data)`).return("!ctx.failFast");
		} else if (js.trav === "Allows") {
			if (!js.shortest && !this.hasAlias && !this.allowsCtx && !this.checksCtx && branches.length >= 2 && branches.length <= maxInlinedBranches && branches.every(isSimpleObjectBranch)) {
				const firstKey = branches[0].structure.allowsProps[0].key;
				const branchExprs = branches.map((branch) => {
					const conds = branch.structure.allowsProps.map((prop) => prop.value.jsCond(js, `data${js.prop(prop.key)}`));
					return conds.length === 1 ? conds[0] : `(${conds.join(" && ")})`;
				});
				js.block("switch (data)", () => js.line("case null: case undefined: break").line("default:").line(`data${js.prop(firstKey)}`).if(`${objectCondition} && (${branchExprs.map((c) => `(${c})`).join(" || ")})`, () => js.return(true))).return(false);
				return;
			}
			for (const branch of branches) js.if((branch.checksCtx ? void 0 : branch.jsCond?.(js, "data")) ?? jsAllowsInBranch(js, branch), () => js.return(true));
			js.return(false);
		} else {
			const disallowed2 = this.tfCtx ? "data" : compileSerializedValue(unset);
			if (this.keepsAny) js.const("allowing", "[]");
			for (const branch of this.branches) js.if(branch.jsCond?.(js, "data") ?? js.inv(branch, { kind: "Allows" }), () => branch.tfs && this.joined.has(branch) ? js.line(`allowing.push(${js.traversal(branch, "Transform")})`) : js.return(branch.tfs ? invokeTransform(js, branch) : "data"));
			js.return(this.keepsAny ? `allowing.length ? ${js.ref(transformKept)}(data, ctx, allowing) : ${disallowed2}` : disallowed2);
		}
	}
	get nestedExpr() {
		return this.isBoolean || this.isNever() ? this.expression : `(${this.expression})`;
	}
};
var Union = {
	impl: implementation20,
	Node: UnionNode
};
var maxInlinedBranches = 4;
var isInlineUnionObjProp = function(prop) {
	return prop.allowsWithoutKeyIn && typeof prop.key !== "symbol" && isSingleReadCond(prop.value) && (prop.value.is("domain") || prop.value.is("union") && prop.value.isBoolean || prop.value.is("unit") && typeof prop.value.unit !== "symbol");
};
var isSimpleObjectBranch = function(branch) {
	return branch.is("intersection") && branch.inner.domain?.domain === "object" && !branch.preStruct.length && !branch.inner.predicate && !branch.tfs && !branch.hasAlias && !branch.allowsCtx && !!branch.structure && !branch.structure.index && !branch.structure.sequence && !branch.structure.undeclared && branch.structure.allowsProps.length > 0 && branch.structure.allowsProps.length <= 3 && branch.structure.allowsProps.every(isInlineUnionObjProp);
};
var noneJoined = /* @__PURE__ */ new Set();
var joinedOf = function(node2) {
	if (node2.ordered || !node2.alters || !$ark.sets) return noneJoined;
	const joinable = node2.branches.filter((branch) => branch.deletesOnly);
	let joined;
	for (let i = 0; i < joinable.length - 1; i++) {
		const l = joinable[i];
		for (let j = i + 1; j < joinable.length; j++) {
			const r = joinable[j];
			if ((l.alters || r.alters) && !l.sameMorphs(r) && !($ark.sets.intersect(l._in, r._in, node2.$) instanceof Disjoint)) (joined ??= /* @__PURE__ */ new Set()).add(l).add(r);
		}
	}
	return joined ?? noneJoined;
};
var compileDomainOf = function(value, labels) {
	return labels.includes(`case "object"`) ? `typeof ${value} === "object" ? ${value} === null ? "null" : "object" : typeof ${value} === "function" ? "object" : typeof ${value}` : labels.includes(`case "null"`) ? `${value} === null ? "null" : typeof ${value}` : `typeof ${value}`;
};
var expressBranch = (branch) => branch.is("intersection") ? branch.expression : branch.nestedExpr;
var propIsEnumerable = Object.prototype.propertyIsEnumerable;
var isOwnEnumerablePath = function(path, data) {
	let cur = data;
	for (let i = 0; i < path.length; i++) {
		if (!hasDomain(cur, "object")) return false;
		const k = path[i];
		if (!propIsEnumerable.call(cur, k)) return false;
		cur = cur[k];
	}
	return true;
};
var jsAllowsInBranch = (js, branch, opts) => branch.checksCtx ? `${js.ref(allowsInBranchBy)}(ctx, ${js.traversal(branch, "Allows")}, data)` : js.inv(branch, opts);
var compileOwnEnumerablePath = function(js, path) {
	const checks = [];
	let cur = "data";
	for (let i = 0; i < path.length; i++) {
		const k = path[i];
		const keyExpr = typeof k === "symbol" ? js.ref(k) : JSON.stringify(k);
		checks.push(`${cur} !== null && (typeof ${cur} === "object" || typeof ${cur} === "function") && Object.prototype.propertyIsEnumerable.call(${cur}, ${keyExpr})`);
		cur = `${cur}${js.prop(k)}`;
	}
	return `(${checks.join(" && ")})`;
};
var readsPath = function(path, data) {
	let parent = data;
	for (const k of path) {
		if (typeof k === "number" ? !Array.isArray(parent) : Object(parent) !== parent) return false;
		parent = parent[k];
	}
	return true;
};
var quotedDomain = {
	bigint: "\"bigint\"",
	boolean: "\"boolean\"",
	null: "\"null\"",
	number: "\"number\"",
	object: "\"object\"",
	string: "\"string\"",
	symbol: "\"symbol\"",
	undefined: "\"undefined\""
};
var caseKeyOf = function(discriminant, value) {
	const k = discriminant.kind === "domain" ? quotedDomain[domainOf(value)] : unitKeyOf(value);
	return k !== void 0 && discriminant.cases[k] !== void 0 ? k : "default";
};
var unitKeyOf = function(value) {
	if (!hasDomain(value, "object") && typeof value !== "symbol") return serializePrimitive(value);
	const name = registeredNameOf(value);
	return name && reference(name);
};
var registeredPrefix = `${registryName}.`;
var casesOf = function(discriminant) {
	const keys = Object.keys(discriminant.cases).filter((k) => k !== "default");
	return discriminant.kind === "domain" ? {
		discriminantKind: "domain",
		cases: Object.freeze(keys.map((k) => k === "\"object\"" && isArrayCase(discriminant.cases[k]) ? "Array" : k.slice(1, -1)))
	} : {
		discriminantKind: "unit",
		cases: Object.freeze(keys.map(unitOf))
	};
};
var isAuthored = (node2) => node2.meta.description !== void 0 && node2.meta.keyword === void 0;
var isArrayCase = (caseNode) => caseNode !== true && caseNode._in.extends($ark.kw.Array.internal);
var metaLabeledAlike = function(meta, branches) {
	if (meta.label !== void 0) return meta;
	const label = branches[0]?.meta.label;
	return label === void 0 || branches.some((branch) => branch.meta.label !== label) ? meta : {
		...meta,
		label
	};
};
var metaAtDiscriminant = function(meta, path, branches) {
	if (path.length === 0) return metaLabeledAlike(meta, branches);
	const { expected, actual, label, ...rest } = meta;
	return rest;
};
var unitOf = function(k) {
	return k.startsWith(registeredPrefix) ? $ark[k.slice(registeredPrefix.length)] : k.endsWith("n") ? BigInt(k.slice(0, -1)) : k === "undefined" ? void 0 : k.endsWith("Infinity") ? Number(k) : JSON.parse(k);
};
var invokeTransform = function(js, branch, member) {
	return member ? `${js.ref(transformResolution)}(ctx, "${js.nameOf(member.id)}", data, ${js.refToId(branch.id, { kind: "Transform" })})` : js.needsCtx && returnsTransformErrors(branch) ? `${js.ref(transformed)}(ctx, ${js.inv(branch)}, data)` : js.inv(branch);
};
var dateTimeOf = (v) => isDate(v) ? timeOf(v) : void 0;
var printUnit = function(unit) {
	if (isDate(unit)) {
		const time = timeOf(unit);
		if (time === void 0) return printable({ ...unit }, { ownDataOnly: true });
		if (Number.isNaN(time)) return "Invalid Date";
	}
	return printable(unit, { ownDataOnly: true });
};
var describeUnit = (unit) => unit === "" ? "empty" : printUnit(unit);
var serializeUnit = function(unit) {
	const time = dateTimeOf(unit);
	return time !== void 0 ? Number.isNaN(time) ? "Invalid Date" : unit.toISOString() : hasDomain(unit, "object") || typeof unit === "symbol" ? registeredReference(unit) : defaultValueSerializer(unit);
};
var implementation21 = implementNode({
	kind: "unit",
	ownErr: true,
	keys: { unit: {
		keepUndef: true,
		serialize: serializeUnit
	} },
	defaults: { description: (node2) => describeUnit(node2.unit) }
});
var UnitNode = class extends InternalBasis {
	/** its unit as JSON: a Date by its ISO string, an object or symbol by its registered reference */
	unitJson = serializeUnit(this.unit);
	/** its unit written as a JavaScript literal, as compiled code compares data to it */
	jsUnit = dateTimeOf(this.unit) !== void 0 ? JSON.stringify(this.unitJson) : compileSerializedValue(this.unit);
	sameInner(r) {
		return this.unitJson === r.unitJson;
	}
	jsCond(js, data) {
		const time = dateTimeOf(this.unit);
		return time !== void 0 ? Number.isNaN(time) ? `${data} instanceof Date && Number.isNaN(${js.ref(timeOf)}(${data}))` : `${data} instanceof Date && ${js.ref(timeOf)}(${data}) === ${time}` : Number.isNaN(this.unit) ? `Number.isNaN(${data})` : hasDomain(this.unit, "object") || typeof this.unit === "symbol" ? `${data} === ${js.ref(this.unit)}` : `${data} === ${this.jsUnit}`;
	}
	expression = dateTimeOf(this.unit) !== void 0 ? this.unitJson === "Invalid Date" ? "Invalid Date" : `d'${this.unitJson}'` : typeof this.unit === "number" ? printDecimal(this.unit) : printUnit(this.unit);
	domain = domainOf(this.unit);
	get brief() {
		return this.domain === "object" ? domainDescriptions.object : this.meta.keyword === void 0 && this.meta.expected === void 0 ? this.description : describeUnit(this.unit);
	}
	tAllows = (() => {
		const time = dateTimeOf(this.unit);
		return time !== void 0 ? Number.isNaN(time) ? (data) => data instanceof Date && Number.isNaN(timeOf(data)) : (data) => data instanceof Date && timeOf(data) === time : Number.isNaN(this.unit) ? (data) => Number.isNaN(data) : (data) => data === this.unit;
	})();
};
var Unit = {
	impl: implementation21,
	Node: UnitNode
};
var implementation22 = implementNode({
	kind: "index",
	ownErr: false,
	stacks: true,
	keys: {
		signature: { child: true },
		value: {
			child: true,
			structural: true
		}
	},
	defaults: { description: (node2) => `[${node2.signature.expression}]: ${elided(node2.value.description)}` }
});
var IndexNode = class extends BaseConstraint {
	implied = $ark.kw.object.internal;
	get expression() {
		return this.c.expression ??= composing(() => `[${this.signature.expression}]: ${elided(this.value.expression)}`);
	}
	constructor(...args) {
		super(...args);
		const key = this.signature;
		if (key.hasMorph || !key.equals($ark.kw.string) && !key.equals($ark.kw.symbol) && !key.equals($ark.kw.key) && !key.extends($ark.kw.key)) throwParseError(writeInvalidPropertyKeyMessage(key.expression));
		const enumerableBranches = key.branches.filter((b) => b.is("unit"));
		if (enumerableBranches.length) throwParseError(writeEnumerableIndexBranches(enumerableBranches.map((b) => printable(b.unit))));
	}
	get ctxSel() {
		return this.signature.ctxPred || super.ctxSel;
	}
	initFlat() {
		this.c.flatRefs = flatRefsAt(this.signature, this.value);
		this.c.flatMorphs = [];
	}
	allowsKey = (k, ctx) => this.signature.checksCtx ? allowsInBranch(ctx, this.signature, k) : this.signature.tAllows(k, ctx);
	tAllows(data, ctx) {
		const isArray2 = Array.isArray(data);
		return stringAndSymbolicEntriesOf(data).every((entry) => {
			if (this.allowsKey(entry[0], ctx)) return travKey(isArray2 ? arrayPathKeyOf(entry[0]) : entry[0], () => this.value.tAllows(entry[1], ctx), ctx);
			return true;
		});
	}
	tApply(data, ctx) {
		const isArray2 = Array.isArray(data);
		for (const entry of stringAndSymbolicEntriesOf(data)) if (this.allowsKey(entry[0], ctx)) travKey(isArray2 ? arrayPathKeyOf(entry[0]) : entry[0], () => applyValue(this.value, entry[1], ctx), ctx);
	}
	get foldPathKey() {
		return this.signature;
	}
	compile() {}
};
var Index = {
	impl: implementation22,
	Node: IndexNode
};
var writeEnumerableIndexBranches = (keys) => `Index keys ${keys.join(", ")} should be specified as named props.`;
var writeInvalidPropertyKeyMessage = (indexSchema) => `Indexed key definition '${indexSchema}' must be a string or symbol`;
var implementation23 = implementNode({
	kind: "required",
	ownErr: true,
	stacks: true,
	keys: {
		key: {},
		value: {
			child: true,
			structural: true
		}
	},
	defaults: { description: (node2) => `${node2.keyStr}: ${elided(node2.value.description)}` }
});
var RequiredNode = class extends BaseProp {
	get expression() {
		return this.c.expression ??= composing(() => `${this.keyStr}: ${elided(this.value.expression)}`);
	}
	_errorCtx;
	get errorCtx() {
		return this._errorCtx ??= Object.freeze({
			code: "required",
			missingValueDescription: missingValueDescriptionOf(this.value),
			missing: missingValueOf(this.value),
			valueMeta: this.value.is("union") ? metaLabeledAlike(this.value.meta, this.value.branches) : this.value.meta,
			meta: this.meta
		});
	}
	get failSite() {
		return this.c.failSite ??= this.value.isBasis() ? {
			v: this.value.errorCtx,
			m: this.errorCtx,
			vb: void 0,
			mb: void 0
		} : {
			m: this.errorCtx,
			vb: void 0,
			mb: void 0
		};
	}
};
var Required$1 = {
	impl: implementation23,
	Node: RequiredNode
};
var unknownValue = Object.freeze({ code: "intersection" });
var missingValueDescriptionOf = function(value) {
	const authored = authoredDescriptionOf(value.meta);
	if (authored !== void 0) return authored;
	if (value.is("union")) return value.distribute(missingValueDescriptionOf, describeBranches);
	if (value.is("intersection")) return value.basis ? missingValueDescriptionOf(value.basis) : "present";
	if (value.is("morph")) return value._in.meta.description !== void 0 && value._in.meta.expected === void 0 ? value._in.meta.description : missingValueDescriptionOf(value._in);
	if (value.is("alias")) return isResolutionFinal() ? missingValueDescriptionOf(value.resolution) : "an object";
	return value.brief;
};
var missingValueOf = function(value) {
	const authored = authoredDescriptionOf(value.meta);
	if (value.is("union")) {
		const branches = Object.freeze(value.branches.map(missingValueOf));
		return Object.freeze(authored !== void 0 ? {
			code: "union",
			branches,
			meta: value.meta
		} : {
			code: "union",
			branches
		});
	}
	if (value.is("intersection")) {
		if (authored !== void 0) return Object.freeze({
			code: "intersection",
			meta: value.meta
		});
		return value.basis ? missingValueOf(value.basis) : unknownValue;
	}
	if (value.is("morph")) {
		if (authored !== void 0) return Object.freeze({
			code: "morph",
			meta: value.meta
		});
		return value._in.meta.description === void 0 || value._in.meta.expected !== void 0 ? missingValueOf(value._in) : Object.freeze({
			code: "morph",
			meta: value._in.meta
		});
	}
	if (value.is("alias")) {
		if (authored !== void 0) return Object.freeze({
			code: "intersection",
			meta: value.meta
		});
		return missingValueOf(isResolutionFinal() ? value.resolution : $ark.kw.object);
	}
	if (value.is("unit") && value.domain === "object" && authored === void 0) return missingValueOf($ark.kw.object);
	return Object.freeze(value.errorCtx);
};
var createStructuralWriter = function(childStringProp) {
	return (node2) => {
		if (node2.props.length || node2.index) {
			const parts = node2.index?.map((index) => index[childStringProp]) ?? [];
			for (const prop of node2.props) parts.push(prop[childStringProp]);
			if (node2.undeclared) parts.push(`+ (undeclared): ${node2.undeclared}`);
			const objectLiteralDescription = `{ ${parts.join(", ")} }`;
			return node2.sequence ? `${objectLiteralDescription} & ${node2.sequence.description}` : objectLiteralDescription;
		}
		return node2.sequence?.description ?? "{}";
	};
};
var structuralDescription = createStructuralWriter("description");
var structuralExpression = createStructuralWriter("expression");
var implementation24 = implementNode({
	kind: "structure",
	ownErr: false,
	applyConfig: function(inner, config) {
		return inner.undeclared === void 0 ? config.onUndeclaredKey === "ignore" ? inner : {
			...inner,
			undeclared: config.onUndeclaredKey
		} : inner.undeclared === "ignore" && config.onUndeclaredKey === "ignore" ? omit(inner, { undeclared: 1 }) : inner;
	},
	keys: {
		required: {
			child: true,
			reduceIo: (ioKind, inner, nodes) => {
				inner.required = append(inner.required, nodes.map((node2) => ioOf(node2, ioKind)));
			}
		},
		optional: {
			child: true,
			reduceIo: function(ioKind, inner, nodes) {
				if (ioKind === "in") {
					inner.optional = nodes.map((node2) => node2._in);
					return;
				}
				if (!inner.order && nodes.some((node2) => node2.hasDef())) inner.order = conflatenate(inner.required, nodes).map((node2) => node2.key);
				for (const node2 of nodes) inner[node2.outProp.kind] = append(inner[node2.outProp.kind], node2.outProp._out);
			}
		},
		index: { child: true },
		sequence: { child: true },
		order: { unserialized: true },
		undeclared: { reduceIo: (ioKind, inner, value) => {
			inner.undeclared = value === "delete" ? ioKind === "in" ? "ignore" : "reject" : value;
		} }
	},
	defaults: { description: structuralDescription }
});
var noSiblings = [];
var rejectsUndeclared = (node2) => node2.is("intersection") && node2.structure?.undeclared === "reject";
var reachesUserCode = function(root) {
	const final = isResolutionFinal();
	const reached = /* @__PURE__ */ new Set();
	const reaches = (node2) => {
		if (node2.userCode) return true;
		if (!node2.hasAlias || reached.has(node2)) return false;
		if (node2.c.reachesUserCode !== void 0) return node2.c.reachesUserCode;
		reached.add(node2);
		const found = node2.is("alias") ? reaches(node2.resolution) : node2.children.some(reaches) || !node2.is("union") && node2.otherRefs.some(reaches);
		if (found && final) node2.c.reachesUserCode = true;
		return found;
	};
	if (reaches(root)) return true;
	if (final) for (const node2 of reached) node2.c.reachesUserCode = false;
	return false;
};
var branchCost = function(branch) {
	const basis = branch.is("intersection") ? branch.basis : branch;
	if (basis?.is("unit")) return basis.domain === "string" || basis.domain === "bigint" ? 1 : 0;
	if (!basis?.is("domain") || basis.domain === "object") return 2;
	return basis.domain === "number" ? 0 : 1;
};
var allowsRank = (prop) => prop.value.costly ? 3 : Math.max(...prop.value.branches.map(branchCost));
var orderedForAllows = function(props) {
	const ordered = [];
	let run = [];
	const flush = () => ordered.push(...run.sort((l, r) => allowsRank(l) - allowsRank(r)));
	for (const prop of props) if (reachesUserCode(prop.value)) {
		flush();
		ordered.push(prop);
		run = [];
	} else run.push(prop);
	flush();
	return ordered;
};
var sliceOf = (data) => Array.prototype.slice.call(data);
var StructureNode = class extends BaseConstraint {
	constructor(...args) {
		super(...args);
		if (!$ark.sets) {
			const seen = /* @__PURE__ */ Object.create(null);
			for (const prop of this.props) {
				if (prop.key in seen) throwParseError(writeDuplicateKeyMessage(prop.key));
				seen[prop.key] = true;
			}
		}
		this.alters ||= this.structMorph !== void 0;
	}
	sameInner(r) {
		if (this.undeclared !== r.undeclared || !this.sequence !== !r.sequence || this.index?.length !== r.index?.length || this.required?.length !== r.required?.length || this.optional?.length !== r.optional?.length) return false;
		for (let i = 0; i < (this.required?.length ?? 0); i++) if (this.required[i].key !== r.required[i].key) return false;
		for (let i = 0; i < (this.optional?.length ?? 0); i++) if (this.optional[i].key !== r.optional[i].key) return false;
		return holdsSameChildren(this, r) ? true : void 0;
	}
	/** how undeclared keys are constrained, if they are */
	get handlesUndeclared() {
		return this.undeclared === "ignore" ? void 0 : this.undeclared;
	}
	get ctxSel() {
		return this.undeclared === "delete" && !!this.index?.some((node2) => node2.signature.ctxPred) || super.ctxSel;
	}
	implied = $ark.kw.object.internal;
	impliedBy = this.inner.sequence?.impliedBy ?? noSiblings;
	props = conflatenate(this.required, this.optional);
	_orderedProps;
	/** its props in the order they're checked and an output lists them */
	get inOrder() {
		return this._orderedProps ??= this.order ? orderProps(this.props, this.order) : this.props;
	}
	/** the keys of its props in the order an output lists them */
	get keyOrder() {
		return this.inOrder.map((prop) => prop.key);
	}
	get resultLayout() {
		const props = this.inOrder;
		let i = 0;
		while (i < props.length && props[i].required) i++;
		return [props.slice(0, i), props.slice(i)];
	}
	get failSite() {
		return this.c.failSite ??= {
			v: {
				code: "undeclared",
				meta: this.meta
			},
			vb: void 0,
			mb: void 0
		};
	}
	_allowsProps;
	get allowsProps() {
		return this._allowsProps ??= orderedForAllows(this.inOrder);
	}
	_byKey;
	/** its props, keyed by key */
	get byKey() {
		return this._byKey ??= Object.assign(/* @__PURE__ */ Object.create(null), Object.fromEntries(this.props.map((node2) => [node2.key, node2])));
	}
	get expression() {
		return this.c.expression ??= composing(() => structuralExpression(this));
	}
	get requiredKeys() {
		return this.required?.map((node2) => node2.key) ?? [];
	}
	get literalKeys() {
		return this.props.map((node2) => node2.key);
	}
	_keyof;
	keyof() {
		if (this._keyof) return this._keyof;
		let branches = this.$.units(this.literalKeys).branches;
		if (this.index) for (const { signature } of this.index) branches = branches.concat(signature.branches);
		return this._keyof = this.$.node("union", { branches });
	}
	map(flatMapProp) {
		return this.$.node("structure", this.inOrder.flatMap(flatMapProp).reduce((structureInner, mapped) => {
			const originalProp = this.byKey[mapped.key];
			structureInner.order = append(structureInner.order, mapped.key);
			if (isNode(mapped)) {
				if (mapped.kind !== "required" && mapped.kind !== "optional") return throwParseError(`Map result must have kind "required" or "optional" (was ${mapped.kind})`);
				structureInner[mapped.kind] = append(structureInner[mapped.kind], mapped);
				return structureInner;
			}
			const mappedKind = mapped.kind ?? originalProp?.kind ?? "required";
			const mappedPropInner = flatMorph(mapped, (k, v) => k in Optional.impl.keys ? [k, v] : []);
			structureInner[mappedKind] = append(structureInner[mappedKind], this.$.node(mappedKind, mappedPropInner));
			return structureInner;
		}, {}));
	}
	assertHasKeys(keys) {
		const invalidKeys = keys.filter((k) => !typeOrTermExtends(k, this.keyof()));
		if (invalidKeys.length) return throwParseError(writeInvalidKeysMessage(this.expression, invalidKeys));
	}
	get(indexer, ...path) {
		let value;
		let required = false;
		const key = indexerToKey(indexer);
		if ((typeof key === "string" || typeof key === "symbol") && this.byKey[key]) {
			value = this.byKey[key].value;
			required = this.byKey[key].required;
		}
		if (this.index) {
			for (const n of this.index) if (typeOrTermExtends(key, n.signature)) value = value?.and(n.value) ?? n.value;
		}
		if (this.sequence && typeOrTermExtends(key, $ark.kw.nonNegativeIntegerString)) {
			if (hasArkKind(key, "root")) {
				if (this.sequence.variadic) value = value?.and(this.sequence.element) ?? this.sequence.element;
			} else {
				const index = Number.parseInt(key);
				if (index < this.sequence.leading.length) {
					const fixedElement = this.sequence.leading[index].node;
					value = value?.and(fixedElement) ?? fixedElement;
					required ||= index < this.sequence.preLen;
				} else if (this.sequence.variadic) {
					const nonFixedElement = this.$.node("union", { branches: this.sequence.trail });
					value = value?.and(nonFixedElement) ?? nonFixedElement;
				}
			}
		}
		if (!value) {
			if (this.sequence?.variadic && hasArkKind(key, "root") && key.extends($ark.kw.number)) return throwParseError(writeNumberIndexMessage(key.expression, this.sequence.expression));
			return throwParseError(writeInvalidKeysMessage(this.expression, [key]));
		}
		const result = value.get(...path);
		return required ? result : result.or($ark.kw.undefined);
	}
	pick(...keys) {
		this.assertHasKeys(keys);
		const inner = this.filterKeys("pick", keys);
		delete inner.sequence;
		return this.$.node("structure", inner);
	}
	omit(...keys) {
		this.assertHasKeys(keys);
		const inner = this.filterKeys("omit", keys);
		delete inner.sequence;
		return this.$.node("structure", inner);
	}
	optionalize(...keys) {
		return withKind(this, "optional", keys);
	}
	require(...keys) {
		return withKind(this, "required", keys);
	}
	merge(r) {
		const inner = this.index || r.index || r.sequence ? this.filterKeys("omit", [r.keyof()]) : this.withoutKeysOf(r);
		if (r.required) inner.required = append(inner.required, r.required);
		if (r.optional) inner.optional = append(inner.optional, r.optional);
		if (r.index) inner.index = append(inner.index, r.index);
		if (r.sequence) inner.sequence = r.sequence;
		if (r.undeclared) inner.undeclared = r.undeclared;
		else delete inner.undeclared;
		inner.order = [...this.keyOrder, ...r.keyOrder];
		return this.$.node("structure", inner);
	}
	withoutKeysOf(r) {
		const result = makeRootAndArrayPropertiesMutable(this.inner);
		if (result.required) result.required = result.required.filter((prop) => !(prop.key in r.byKey));
		if (result.optional) result.optional = result.optional.filter((prop) => !(prop.key in r.byKey));
		return result;
	}
	filterKeys(operation, keys) {
		const result = makeRootAndArrayPropertiesMutable(this.inner);
		const shouldKeep = (key) => {
			const matchesKey = keys.some((k) => typeOrTermExtends(key, k));
			return operation === "pick" ? matchesKey : !matchesKey;
		};
		if (result.required) result.required = result.required.filter((prop) => shouldKeep(prop.key));
		if (result.optional) result.optional = result.optional.filter((prop) => shouldKeep(prop.key));
		if (result.index) result.index = result.index.filter((index) => shouldKeep(index.signature));
		return result;
	}
	tAllows(data, ctx) {
		const props = this.allowsProps;
		for (let i = 0; i < props.length; i++) if (!props[i].tAllows(data, ctx)) return false;
		if (this.sequence && !this.sequence.tAllows(data, ctx)) return false;
		if (this.index || this.undeclared === "reject") {
			const keys = this.index ? ownKeysOf(data) : Object.keys(data);
			const isArray2 = Array.isArray(data);
			const hasCtx = typeof ctx === "object";
			for (let i = 0; i < keys.length; i++) {
				const k = keys[i];
				if (this.index) {
					const pathKey = isArray2 ? arrayPathKeyOf(k) : k;
					for (const node2 of this.index) if (node2.allowsKey(k, ctx)) {
						if (!hasCtx) {
							if (!node2.value.tAllows(data[k], ctx)) return false;
						} else {
							ctx.path.push(pathKey);
							const ok = node2.value.tAllows(data[k], ctx);
							ctx.path.pop();
							if (!ok) return false;
						}
					}
				}
				if (this.undeclared === "reject" && typeof k === "string" && !this.declaresKey(k)) return false;
			}
		}
		return true;
	}
	tApply(data, ctx) {
		if (this.sharesTfs && transformsValid(ctx)) this.applySharedKeys(data, ctx);
		else applyStructure(this, data, ctx);
	}
	_traverse(trav, data, ctx, transformsKeys = true, inPlace = false) {
		return trav === "Allows" ? this.tAllows(data, ctx) : applyStructure(this, data, ctx, transformsKeys, inPlace);
	}
	tTransform(data, ctx) {
		const errN = ctx.errN;
		const copies = !this.writesInto(ctx);
		let out = data;
		const tfKey = (k, value, node2, input = value, pathKey = k) => {
			let transformed2 = travKey(pathKey, () => transform(ctx, node2, input), ctx);
			if (input !== value) transformed2 = mergeTransformed(input, value, transformed2);
			if (Object.is(transformed2, value)) return value;
			if (out === data && copies) out = this.copy(data);
			setOwnValue(out, k, transformed2);
			return transformed2;
		};
		const hasIndexedProp = this.hasIndexedProp;
		const props = this.inOrder;
		for (let i = 0; i < props.length; i++) {
			const prop = props[i];
			if (!hasIndexedProp) {
				if (prop.value.tfs && prop.holdsValue(data)) tfKey(prop.key, data[prop.key], prop.value);
				continue;
			}
			if (!prop.holdsValue(data)) continue;
			const keyErrorCount = ctx.errN;
			const input = data[prop.key];
			let value = input;
			const steps = this.tfsOf(prop);
			const listed = steps.some((step) => step.indexed) && isDeletableKeyOf(data, prop.key);
			for (const step of steps) {
				if (ctx.errN > keyErrorCount) break;
				if (step.indexed && !listed) continue;
				if (step.signature && !allowsInBranch(ctx, step.signature, prop.key)) continue;
				value = tfKey(prop.key, value, step.node, value === input || step.node.allows(value) ? value : input);
			}
		}
		if (this.slicesSeq) out = this.sequence.tfElems(data, ctx, sliceOf);
		else if (this.sequence?.tfs) {
			const transformedSequence = this.undeclared === "delete" && ctx.inPlace ? this.sequence.tfElems(out, ctx, out === data ? copyOf : void 0) : transform(ctx, this.sequence, out);
			if (transformedSequence !== out) out = this.copy(out, transformedSequence);
		}
		if (this.index) {
			const keys = ownKeysOf(data);
			const isArray2 = Array.isArray(data);
			for (let i = 0; i < keys.length; i++) {
				const k = keys[i];
				if (hasIndexedProp && k in this.byKey) continue;
				let input;
				let value;
				let keyErrorCount;
				for (const node2 of this.index) {
					if (!node2.value.tfs || !allowsInBranch(ctx, node2.signature, k)) continue;
					if (keyErrorCount === void 0) {
						keyErrorCount = ctx.errN;
						value = input = data[k];
					} else if (ctx.errN > keyErrorCount) break;
					value = tfKey(k, value, node2.value, value === input || node2.value.allows(value) ? value : input, isArray2 ? arrayPathKeyOf(k) : k);
				}
			}
		}
		if (ctx.errN > errN) return data;
		return this.applyStructMorph(data, out, ctx);
	}
	get sharesTfs() {
		return this.index !== void 0 && this.tfs && (this.hasIndexedProp || this.index.length > 1) && (this.props.some((prop) => canFailTransforming(prop.value)) || this.index.some((index) => canFailTransforming(index.value)));
	}
	applySharedKeys(data, ctx, inPlace = ctx.inPlace) {
		const errN = ctx.errN;
		applyStructure(this, data, ctx, false, inPlace);
		for (const prop of this.inOrder) if (prop.holdsValue(data)) this.tfSharedKey(data, prop.key, ctx, inPlace);
		const isArray2 = Array.isArray(data);
		for (const k of ownKeysOf(data)) if (!(k in this.byKey)) this.tfSharedKey(data, k, ctx, inPlace, isArray2 ? arrayPathKeyOf(k) : k);
		return !ctx.failFast || ctx.errN === errN;
	}
	/** transforms a key's value through each constraint transforming it: its prop or the index signatures it matches */
	tfSharedKey(data, k, ctx, inPlace, pathKey = k) {
		const prop = this.byKey[k];
		if (prop && !this.tfsOf(prop).length) return;
		const constraints = prop ? [prop.value] : [];
		const listed = !prop || isDeletableKeyOf(data, k);
		if (listed) {
			for (const index of this.index) if (allowsInBranch(ctx, index.signature, k)) constraints.push(index.value);
		}
		const steps = prop ? this.tfsOf(prop).filter((step) => listed || !step.indexed) : constraints.filter((n) => n.tfs).map((node2) => ({ node: node2 }));
		const input = data[k];
		if (!steps.length || !travKey(pathKey, () => constraints.every((n) => allowsInBranch(ctx, n, input)), ctx)) return;
		const errN = ctx.errN;
		let value = input;
		for (const step of steps) {
			if (ctx.errN > errN) break;
			if (step.signature && !allowsInBranch(ctx, step.signature, k)) continue;
			const stepInput = value === input || step.node.allows(value) ? value : input;
			const transformed2 = travKey(pathKey, () => transform(ctx, inPlace ? writingInPlace(step.node) : step.node, stepInput), ctx);
			value = stepInput === value ? transformed2 : mergeTransformed(stepInput, value, transformed2);
		}
		transformedInApply(ctx, value);
	}
	/** applies its defaults and structural morphs to data, writing into `out` */
	applyStructMorph(data, out, ctx) {
		const sliced = out !== data && this.slicesSeq;
		let failed;
		for (let i = 0; i < this.defaultable.length; i++) if (!this.defaultable[i].holdsValue(data)) {
			if (out === data && !this.writesInto(ctx)) out = this.copy(data);
			const defaulted = this.defaultable[i].defMorph(out, ctx);
			if (defaulted instanceof TransformErrors) failed = defaulted.addTo(failed);
		}
		const sequence = this.sequence;
		if (sequence?.defaultables) for (let i = 0; i < sequence.defLen; i++) {
			if (sequence.holdsElement(data, sequence.preLen + i)) continue;
			if (out === data && !this.writesInto(ctx)) out = this.copy(data);
			const defaulted = sequence.defMorphs[i](out, ctx);
			if (defaulted instanceof TransformErrors) failed = defaulted.addTo(failed);
		}
		if (failed) {
			if (!ctx) return failed;
			addMorphErrs(ctx, failed);
		}
		const keepDeclared = () => {
			if (sequence) return;
			for (const prop of this.inOrder) if (!hasOwn(out, prop.key) && hasOwn(data, prop.key)) setOwnValue(out, prop.key, data[prop.key]);
		};
		if (out !== data) keepDeclared();
		if (this.undeclared !== "delete" || sliced) return out;
		if (Object.getPrototypeOf(out) !== Object.prototype || hasOwn(out, "__proto__") && this.declaresKey("__proto__")) {
			const undeclaredKeys = ownKeysOf(data).filter((k) => !this.declaresKey(k));
			if (!undeclaredKeys.length) return out;
			const copiedOnDelete = out === data;
			if (copiedOnDelete) out = this.copy(data);
			for (const k of undeclaredKeys) delete out[k];
			if (copiedOnDelete) keepDeclared();
			return out;
		}
		const result = {};
		for (const prop of this.inOrder) if (prop.key in out) setOwnValue(result, prop.key, out[prop.key]);
		for (const prop of this.protoProps) if (!this.tfsOf(prop).length && !hasOwn(data, prop.key)) delete result[prop.key];
		if (this.index) {
			for (const k of ownKeysOf(out)) if (!(k in this.byKey) && this.declaresKey(k)) setOwnValue(result, k, out[k]);
		}
		return result;
	}
	writesInto(ctx) {
		return !!ctx?.inPlace && this.undeclared !== "delete";
	}
	copy(data, copy = copyOf(data)) {
		if (this.sequence) {
			for (const prop of this.inOrder) if (hasOwn(data, prop.key)) setOwnValue(copy, prop.key, data[prop.key]);
		}
		return copy;
	}
	/** its props whose key `Object.prototype` has, which data can inherit */
	protoProps = this.props.filter((prop) => prop.key in Object.prototype);
	_hasIndexedProp;
	get hasIndexedProp() {
		return this._hasIndexedProp ??= this.index !== void 0 && this.props.some((prop) => this.index.some((index) => index.signature.allowsCtx || index.signature.allows(prop.key)));
	}
	_tfsByKey;
	/** the steps transforming prop's value, shared by the constraints transforming its key */
	tfsOf(prop) {
		const cached2 = this._tfsByKey?.[prop.key];
		if (cached2) return cached2;
		const tfs = prop.value.tfs ? [{ node: prop.value }] : [];
		if (!this.index) return tfs;
		for (const index of this.index) {
			if (!index.value.tfs || index.value === prop.value) continue;
			if (index.signature.allowsCtx) tfs.push({
				node: index.value,
				signature: index.signature,
				indexed: true
			});
			else if (index.signature.allows(prop.key)) tfs.push({
				node: index.value,
				indexed: true
			});
		}
		if (!isResolutionFinal()) return tfs;
		return (this._tfsByKey ??= /* @__PURE__ */ Object.create(null))[prop.key] = tfs;
	}
	defaultable = this.optional?.some((prop) => prop.hasDef()) ? this.inOrder.filter((prop) => prop.hasDef()) : [];
	declaresKey = (k) => k in this.byKey || this.index?.some((n) => n.signature.allows(k)) || this.sequence !== void 0 && typeof k === "string" && arrayIndexMatcher.test(k) && +k < 0xffffffff;
	/** writes whether `k` is a declared key */
	_jsDeclaresKey(js) {
		const parts = [];
		if (this.index) for (const index of this.index) parts.push(js.allows(index.signature, "k"));
		if (this.sequence) parts.push(`typeof k === "string" && ${js.ref(arrayIndexMatcher)}.test(k) && +k < ${maxArrayLength}`);
		return parts.join(" || ") || "false";
	}
	get slicesSeq() {
		return this.undeclared === "delete" && !this.props.length && !this.index && !!this.sequence?.tfs && !this.sequence.hasAlias;
	}
	/** the morph it applies to data as a whole, like deleting undeclared keys */
	structMorph = getPossibleMorph(this);
	compile(js) {
		if (js.trav === "Transform") return this.jsTf(js);
		if (js.trav === "Apply" && this.sharesTfs) js.if(`${js.ref(transformsValid)}(ctx)`, () => js.return(`${js.ref(this)}.applySharedKeys(data, ctx${js.inPlace ? ", true" : ""})`));
		const conjunction = js.trav === "Apply" ? this.jsConjunction(js) : void 0;
		if (conjunction !== void 0) return js.return(conjunction);
		for (const prop of this.propsOf(js)) js.check(prop);
		if (this.sequence) js.check(this.sequence);
		if (this.index) {
			js.const("keys", "Object.keys(data)").const("isArray", "Array.isArray(data)").for("i < keys.length", () => this.jsEntry(js.const("k", "keys[i]"), "string"));
			if (this.indexSyms) js.loop("for (const k of Object.getOwnPropertySymbols(data))", () => this.jsEntry(js, "symbol"));
		} else if (this.undeclared === "reject") {
			if (js.trav === "Allows" && js.jsonInput && this.countsKeys) this.jsKeyCount(js, () => js.return(true));
			js.forIn("data", () => this.jsEntry(js, "string"));
		}
		return js.return(true);
	}
	/** writes a direct monomorphic Apply for speed builds, avoiding megamorphic ctx._k */
	compileDirectApply(js) {
		const props = this.propsOf(js);
		const plans = [];
		let needsDirect = false;
		for (const prop of props) {
			const expr = prop.jsExpression(js);
			if (expr === void 0) {
				plans.push({
					kind: "fallback",
					prop
				});
				continue;
			}
			const reqDirect = /^!ctx\._k\(([\w$]+), data, ("(?:[^"\\]|\\.)*"|[\w$]+), ("(?:[^"\\]|\\.)*")\)$/.exec(expr);
			if (reqDirect) {
				needsDirect = true;
				plans.push({
					kind: "reqDirect",
					prop,
					apply: reqDirect[1],
					key: reqDirect[2],
					expected: reqDirect[3]
				});
				continue;
			}
			const reqBy = /^!runtime\.reqKeyBy\(ctx, ([\w$]+), ([\w$]+), data, ("(?:[^"\\]|\\.)*"|[\w$]+), ("(?:[^"\\]|\\.)*")\)$/.exec(expr);
			if (reqBy) {
				needsDirect = true;
				plans.push({
					kind: "reqBy",
					prop,
					allows: reqBy[1],
					apply: reqBy[2],
					key: reqBy[3],
					expected: reqBy[4]
				});
				continue;
			}
			const optBy = /^!runtime\.optKeyBy\(ctx, ([\w$]+), ([\w$]+), data, ("(?:[^"\\]|\\.)*"|[\w$]+)\)$/.exec(expr);
			if (optBy) {
				needsDirect = true;
				plans.push({
					kind: "opt",
					prop,
					allows: optBy[1],
					apply: optBy[2],
					key: optBy[3]
				});
				continue;
			}
			const opt = /^!runtime\.optKey\(ctx, ([\w$]+), data, ("(?:[^"\\]|\\.)*"|[\w$]+)\)$/.exec(expr);
			if (opt) {
				needsDirect = true;
				plans.push({
					kind: "opt",
					prop,
					apply: opt[1],
					key: opt[2]
				});
				continue;
			}
			plans.push({
				kind: "expr",
				expr
			});
		}
		if (!needsDirect && !this.sequence && !this.index && this.undeclared !== "reject" && plans.every((p) => p.kind === "expr")) {
			const conj = plans.map((p) => `(${p.expr})`).join(" && ") || "true";
			js.return(conj);
			return;
		}
		const declaresPath = js.mark;
		if (needsDirect) js.const("_p", "ctx._p ?? ctx.path").line("let _v");
		const applies = (key, apply) => js.line(js.pushPath(key)).if(`!${apply}(_v, ctx)`, () => js.line(js.popPath()).return(false)).line(js.popPath());
		const inlines = (plan) => plan.apply === js.traversal(plan.prop.value, "Apply") && js.inlineApply(plan.prop.value, "_v", plan.key);
		for (const plan of plans) if (plan.kind === "expr") js.if(`!(${plan.expr})`, () => js.return(false));
		else if (plan.kind === "reqDirect") {
			const access = `data${js.prop(plan.prop.key)}`;
			js.line(`_v = ${access}`);
			js.if(`_v === undefined && !(${plan.key} in data)`, () => js.if(js.failsMissing(plan.key, "_v", plan.expected), () => js.return(false))).else(() => {
				if (inlines(plan)) return js;
				const run = () => applies(plan.key, plan.apply);
				return js.checksKeysAllowsFirst && isDecidedByAllows(plan.prop.value) && !rejectsUndeclared(plan.prop.value) ? js.if(`!${js.traversal(plan.prop.value, "Allows")}(_v, ctx)`, run) : run();
			});
		} else if (plan.kind === "reqBy") {
			const access = `data${js.prop(plan.prop.key)}`;
			js.line(`_v = ${access}`);
			js.if(`_v === undefined && !(${plan.key} in data)`, () => js.if(js.failsMissing(plan.key, "_v", plan.expected), () => js.return(false))).else(() => inlines(plan) ? js : js.if(`!${plan.allows}(_v, ctx)`, () => applies(plan.key, plan.apply)));
		} else if (plan.kind === "opt") {
			const access = `data${js.prop(plan.prop.key)}`;
			js.line(`_v = ${access}`);
			js.if(`_v !== undefined || ${plan.key} in data`, () => {
				if (inlines(plan)) return js;
				const run = () => applies(plan.key, plan.apply);
				return plan.allows ? js.if(`!${plan.allows}(_v, ctx)`, run) : run();
			});
		} else js.check(plan.prop);
		if (this.sequence) js.check(this.sequence);
		if (this.index) {
			js.const("keys", "Object.keys(data)").const("isArray", "Array.isArray(data)").for("i < keys.length", () => this.jsEntry(js.const("k", "keys[i]"), "string"));
			if (this.indexSyms) js.loop("for (const k of Object.getOwnPropertySymbols(data))", () => this.jsEntry(js, "symbol"));
		} else if (this.undeclared === "reject") js.forIn("data", () => this.jsEntry(js, "string"));
		if (needsDirect) js.dropUnreadPath(declaresPath);
		js.return(true);
	}
	get countsKeys() {
		return !this.index && !this.sequence && this.props.every((prop) => typeof prop.key === "string" && !(prop.key in Object.prototype));
	}
	/** writes `onCount` for a plain object whose key count is that of the declared keys it holds */
	jsKeyCount(js, onCount) {
		const held = [`${this.required?.length ?? 0}`, ...(this.optional ?? []).map((prop) => `+(${js.serialize(prop.key)} in data)`)];
		js.if("Object.getPrototypeOf(data) === Object.prototype", () => js.let("n", 0).loop("for (const k in data)", () => js.line("n++")).if(`n === ${held.join(" + ")}`, onCount));
	}
	propsOf(js) {
		return js.trav === "Allows" || js.reportsFirst ? this.allowsProps : this.inOrder;
	}
	/** writes its check as one condition: with nothing to loop over, it holds while each child does */
	jsConjunction(js) {
		if (js.trav === "Transform" || this.index || this.undeclared === "reject") return;
		return [...this.propsOf(js), ...this.sequence ? [this.sequence] : []].map((child) => js.inv(child)).join(" && ") || "true";
	}
	/** writes its Transform */
	jsTf(js) {
		const transformedProps = this.inOrder.filter((prop) => this.tfsOf(prop).length);
		const transformedIndex = this.index?.filter((index) => index.value.tfs) ?? [];
		const deletes = this.undeclared === "delete";
		const transformedChildren = transformedProps.flatMap((prop) => this.tfsOf(prop).map((step) => step.node));
		for (const index of transformedIndex) transformedChildren.push(index.value);
		if (this.sequence?.tfs) transformedChildren.push(this.sequence);
		transformedChildren.push(...this.defaultable);
		js.initTf(transformedChildren);
		if (transformedChildren.length === 1 && transformedChildren[0] === this.sequence && !this.slicesSeq && !this.sequence.defaultables && !this.inOrder.length && !deletes && !js.checksErrs) {
			js.return(js.inv(this.sequence, { arg: "data" }));
			return;
		}
		if (transformedChildren.length >= 2 && transformedChildren.length === this.defaultable.length) this.jsCopyOnce(js);
		js.let("out", "data");
		const once = transformedChildren.length === 1 && transformedProps.length === 1 && !js.needsCtx;
		for (let i = 0; i < transformedProps.length; i++) {
			const prop = transformedProps[i];
			const { key, optional } = prop;
			const keyExpr = js.serialize(key);
			const onChange = () => {
				this.jsCopy(js, { first: i === 0 }).line(jsSetOwnProp(js, "out", key, `transformed${i}`));
				if (once) this.jsDeclaredCopy(js, [key]);
			};
			js.const(`value${i}`, `data${js.prop(key)}`).tfKey(`transformed${i}`, `value${i}`, this.tfsOf(transformedProps[i]), {
				keyExpr,
				ownKey: `Object.prototype.${typeof key === "symbol" ? "hasOwnProperty" : "propertyIsEnumerable"}.call(data, ${keyExpr})`,
				...optional ? { condition: prop.jsHoldsValue(js, "data") } : {},
				...deletes ? {} : { onChange }
			});
		}
		if (this.slicesSeq) this.sequence.jsElemTfs(js, "Array.prototype.slice.call(data)");
		else if (this.sequence?.tfs) {
			if (deletes && js.inPlace) {
				this.sequence.jsElemTfs(js, `${js.ref(copyOf)}(data)`);
				if (this.inOrder.length) js.if("out !== data", () => this.jsCopyProps(js, "data", "out"));
			} else js.tfKey("transformedSequence", "data", [{ node: this.sequence }], { onChange: () => this.jsCopyProps(js, "out", "transformedSequence").set("out", "transformedSequence") });
		}
		if (transformedIndex.length) {
			js.const("isArray", "Array.isArray(data)");
			this.jsForOwnKeys(js, "data", () => {
				if (this.hasIndexedProp) js.if(`k in ${js.ref(this.byKey)}`, () => js.line("continue"));
				const tfKey = (steps) => js.const("value", "data[k]").tfKey("transformed", "value", steps, {
					keyExpr: "k",
					pathKeyExpr: jsArrayPathKey(js),
					onChange: () => this.jsCopy(js).line(`${js.ref(setOwnValue)}(out, k, transformed)`)
				});
				if (transformedIndex.length === 1) return js.if(js.inv(transformedIndex[0].signature, {
					arg: "k",
					kind: "Allows"
				}), () => tfKey([{ node: transformedIndex[0].value }]));
				return tfKey(transformedIndex.map((index) => ({
					node: index.value,
					signature: index.signature
				})));
			});
		}
		js.retIfFailed();
		if (deletes) return this.jsDeleteTransform(js, transformedProps, this.sequence?.tfs || transformedIndex.length !== 0);
		this.jsDefaults(js, { first: transformedChildren.length === this.defaultable.length });
		if (!once) this.jsDeclaredCopy(js);
		js.return("out");
	}
	/** writes the copy of a plain object missing every default, its only changes, once */
	jsCopyOnce(js) {
		if (this.hasMorph || this.undeclared === "delete" || js.inPlace || js.shortest) return js;
		const keys = this.defaultable.map((prop) => prop.key);
		return js.if(`${keys.map((k) => `!(${js.serialize(k)} in data) && `).join("")}${this.jsShapeCheck(js)}Object.getPrototypeOf(data) === Object.prototype`, () => {
			js.const("out", "{ ...data }");
			for (const prop of this.defaultable) compileDefault(js, prop, "out", true);
			return this.jsDeclaredCopy(js, keys).return("out");
		});
	}
	/** writes the defaults of its missing keys */
	jsDefaults(js, options) {
		if (!this.defaultable.length && !this.sequence?.defaultables) return js;
		let first = options?.first === true;
		for (const node2 of this.defaultable) {
			js.if(`!(${node2.jsHoldsValue(js, "data")})`, () => compileDefault(this.jsCopy(js, { first }), node2, "out", !node2.defaultsUndefined));
			first = false;
		}
		this.jsSequenceDefaults(js);
		return js.retIfFailed();
	}
	/** writes `out`, which a transform writes into: data at the first site and where it writes in place */
	jsCopy(js, options) {
		if (this.writesInto(js)) return js;
		const copy = () => this.sequence ? this.jsCopyProps(js.set("out", `${js.ref(copyOf)}(data)`), "data", "out") : js.shortest ? js.set("out", `${js.ref(copyOf)}(data)`) : js.set("out", `${this.jsShapeCheck(js)}Object.getPrototypeOf(data) === Object.prototype ? { ...data } : ${js.ref(copyOf)}(data)`);
		return options?.first ? copy() : js.if("out === data", copy);
	}
	/** writes the check of data's shape, reading a required key first; copyOf handles data without it */
	jsShapeCheck(js) {
		return this.required ? `${js.serialize(this.required[0].key)} in data && ` : "";
	}
	/** writes the copy of data's declared keys, those in `written` aside */
	jsDeclaredCopy(js, written) {
		if (this.sequence || this.writesInto(js)) return js;
		const copyKeys = () => {
			const ownKeys = [];
			for (const prop of this.inOrder) {
				if (written?.includes(prop.key) || prop.key in Object.prototype) continue;
				ownKeys.push(js.serialize(prop.key));
			}
			if (ownKeys.length) js.line(`${js.ref(keepOwn)}(out, data, ${ownKeys.join(", ")})`);
			for (const prop of this.protoProps) js.if(`!Object.prototype.hasOwnProperty.call(out, ${js.serialize(prop.key)}) && Object.prototype.hasOwnProperty.call(data, ${js.serialize(prop.key)})`, () => js.line(jsSetOwnProp(js, "out", prop.key, `data${js.prop(prop.key)}`)));
			return js;
		};
		return written === void 0 ? js.if("out !== data", copyKeys) : copyKeys();
	}
	/** writes the copy of data's props: an array's copy has only its enumerable props */
	jsCopyProps(js, from, to) {
		for (const prop of this.inOrder) js.if(`Object.prototype.hasOwnProperty.call(${from}, ${js.serialize(prop.key)})`, () => js.line(jsSetOwnProp(js, to, prop.key, `${from}${js.prop(prop.key)}`)));
		return js;
	}
	/** writes the defaults of a sequence's missing elements */
	jsSequenceDefaults(js) {
		const sequence = this.sequence;
		if (!sequence?.defaultables) return;
		const defaultables = sequence.defaultables;
		const writeDefault = (i) => {
			const [node2, defaultValue] = defaultables[i];
			const morph = sequence.defMorphs[i];
			return typeof defaultValue !== "function" && !node2.tfs ? js.line(`out[${sequence.preLen + i}] = ${serializeDefault(js, defaultValue)}`) : compileDefaultMorph(js, sequence, `${js.ref(morph)}(out${morph.length === 2 ? ", ctx" : ""})`, "out");
		};
		if (sequence.defaultsUndefined) {
			for (let i = 0; i < defaultables.length; i++) js.if(`!(${sequence.jsHoldsElement(true, sequence.preLen + i)})`, () => {
				this.jsCopy(js);
				return writeDefault(i);
			});
			return;
		}
		js.if(`data.length < ${sequence.preLen + sequence.defLen}`, () => {
			this.jsCopy(js);
			for (let i = 0; i < defaultables.length; i++) js.if(`data.length <= ${sequence.preLen + i}`, () => writeDefault(i));
			return js;
		});
	}
	/** writes the deletion of undeclared keys from a copy of data, after its transforms and defaults */
	jsDeleteFromCopy(js, transformedProps) {
		for (let i = 0; i < transformedProps.length; i++) {
			const prop = transformedProps[i];
			const changed = js.cmpTfd(this.tfsOf(prop), `transformed${i}`, "!==", `value${i}`);
			js.if(changed, () => this.jsCopy(js).line(jsSetOwnProp(js, "out", prop.key, `transformed${i}`)));
		}
		this.jsDefaults(js);
		const deletes = () => this.jsForOwnKeys(js, "data", () => js.if(`!(k in ${js.ref(this.byKey)}) && !(${this._jsDeclaresKey(js)})`, () => this.jsCopy(js).line("delete out[k]")), "dataKeys", "dataSymbols", true);
		if (this.sequence) js.if("!indexed", deletes);
		else deletes();
		this.jsDeclaredCopy(js);
		return js.return("out");
	}
	/** writes the deletion of undeclared keys: from a copy where data has them, else into a literal of the declared ones */
	jsDeleteTransform(js, transformedProps, outMayBeCopied) {
		const deleteFromCopy = (js2) => this.jsDeleteFromCopy(js2, transformedProps);
		if (this.sequence) {
			js.const("indexed", `${this.slicesSeq ? "out !== data || " : ""}${js.ref(holdsOnlyIndices)}(data)`);
			const unchanged2 = ["indexed"];
			if (outMayBeCopied) unchanged2.push("out === data");
			for (let i = 0; i < transformedProps.length; i++) unchanged2.push(js.cmpTfd(this.tfsOf(transformedProps[i]), `transformed${i}`, "===", `value${i}`));
			for (const node2 of this.defaultable) unchanged2.push(node2.jsHoldsValue(js, "data"));
			const sequence = this.sequence;
			if (sequence.defaultsUndefined) for (let i = 0; i < sequence.defLen; i++) unchanged2.push(`(${sequence.jsHoldsElement(true, sequence.preLen + i)})`);
			else if (sequence.defaultables) unchanged2.push(`data.length >= ${sequence.preLen + sequence.defLen}`);
			js.if(unchanged2.join(" && "), () => js.return("data"));
			deleteFromCopy(js);
			return;
		}
		const unchanged = outMayBeCopied ? "data" : "out";
		const outputOf = (prop) => {
			const i = transformedProps.indexOf(prop);
			return i === -1 ? `${unchanged}${js.prop(prop.key)}` : `transformed${i}`;
		};
		const [literal, added] = this.resultLayout;
		const literalOf = (props, valueOf) => `{ ${props.map((prop) => `${typeof prop.key === "symbol" ? `[${js.ref(prop.key)}]` : prop.key === "__proto__" ? "[\"__proto__\"]" : prop.serializedKey}: ${valueOf(prop)}`).join(", ")} }`;
		if (js.copiesValues || this.declaresKey("__proto__")) js.const("result", literalOf(literal, outputOf));
		else {
			const slots = [...literal];
			for (const prop of added) {
				if (!hasPlainDefault(prop)) break;
				slots.push(prop);
			}
			js.const("result", literalOf(slots, () => "null"));
			for (const prop of literal) js.line(jsSetOwnProp(js, "result", prop.key, outputOf(prop), true));
		}
		const copies = this.declaresKey("__proto__") ? `Object.getPrototypeOf(data) !== Object.prototype || Object.prototype.hasOwnProperty.call(data, "__proto__")` : "Object.getPrototypeOf(data) !== Object.prototype";
		js.if(copies, () => !this.defaultable.length && !this.protoProps.length && !this.index ? js.return(`${js.ref(copyDeclared)}(data, [${this.inOrder.map((prop) => js.serialize(prop.key)).join(", ")}]${transformedProps.length ? `, [${transformedProps.map((prop, i) => `${js.serialize(prop.key)}, value${i}, transformed${i}`).join(", ")}]` : ""})`) : js.outline(`${js.nameOf(this.id)}Copy`, ["out", ...transformedProps.flatMap((_, i) => [`value${i}`, `transformed${i}`])], deleteFromCopy));
		for (const prop of added) {
			const store = () => js.line(jsSetOwnProp(js, "result", prop.key, outputOf(prop), true));
			if (prop.is("required")) store();
			else {
				js.if(prop.jsHoldsValue(js, "data"), store);
				if (prop.hasDef()) js.else(() => compileDefault(js, prop, "result", true));
			}
		}
		for (const prop of this.protoProps) {
			if (transformedProps.includes(prop)) continue;
			js.if(`!Object.prototype.hasOwnProperty.call(data, ${js.serialize(prop.key)})`, () => js.line(`delete result${js.prop(prop.key)}`));
		}
		if (this.index) this.jsForOwnKeys(js, "out", () => js.if(`!(k in ${js.ref(this.byKey)}) && (${this._jsDeclaresKey(js)})`, () => js.line(`${js.ref(setOwnValue)}(result, k, out[k])`)), "outKeys", "outSymbols");
		js.retIfFailed().return("result");
	}
	get indexSyms() {
		return !!this.index?.some((node2) => !$ark.sets || !node2.signature.extends($ark.kw.string));
	}
	/** writes a loop of `k` over the own keys of `object` */
	jsForOwnKeys(js, object, body, keys = "keys", symbols = "symbols", withSymbols = this.indexSyms) {
		js.const(keys, `Object.keys(${object})`);
		if (withSymbols) js.const(symbols, `Object.getOwnPropertySymbols(${object})`).if(`${symbols}.length`, () => js.line(`${keys}.push(...${symbols})`));
		return js.for(`i < ${keys}.length`, () => {
			js.const("k", `${keys}[i]`);
			return body();
		});
	}
	/** writes the check of one of data's entries */
	jsEntry(js, keyDomain) {
		if (this.index) for (const node2 of this.index) js.if(js.allows(node2.signature, "k"), () => js.travKey(keyDomain === "string" ? jsArrayPathKey(js) : "k", "data[k]", node2.value));
		if (this.undeclared === "reject" && keyDomain === "string") {
			const isOwn = "Object.prototype.hasOwnProperty.call(data, k)";
			const skipsInherited = !this.index && !this.sequence;
			if (skipsInherited) js.line(`if (!${isOwn}) continue`);
			const props = this.props.filter((prop) => typeof prop.key === keyDomain);
			if (props.length) compileDeclaredKeySwitch(js, props);
			const reject = () => js.trav === "Allows" ? js.return(false) : js.if(js.undeclaredFails?.(this) ?? js.error(this, "k"), () => js.return(false));
			const declaresKey = this._jsDeclaresKey(js);
			const conditions = declaresKey === "false" ? [] : [`!(${declaresKey})`];
			if (!this.index && !skipsInherited) conditions.push(isOwn);
			if (conditions.length) js.if(conditions.join(" && "), reject);
			else reject();
		}
		return js;
	}
};
var applyStructure = function(structure, data, ctx, transformsKeys = true, inPlace = false) {
	const errN = ctx.errN;
	const props = structure.inOrder;
	for (let i = 0; i < props.length; i++) {
		const prop = props[i];
		if (transformsKeys) prop.tApply(data, ctx);
		else if (prop.key in data) {
			ctx.path.push(prop.key);
			applyValue(inPlace ? inPlaceShapeOf(prop.value) : prop.value, data[prop.key], ctx, false);
			ctx.path.pop();
		} else if (prop.is("required")) {
			ctx.path.push(prop.key);
			ctx.nodeError(prop.errorCtx, data);
			ctx.path.pop();
		}
		if (ctx.failFast && ctx.errN > errN) return false;
	}
	if (structure.sequence) {
		structure.sequence.tApply(data, ctx);
		if (ctx.failFast && ctx.errN > errN) return false;
	}
	if (structure.index || structure.undeclared === "reject") {
		const keys = structure.index ? ownKeysOf(data) : Object.keys(data);
		const isArray2 = Array.isArray(data);
		for (let i = 0; i < keys.length; i++) {
			const k = keys[i];
			if (structure.index) {
				const pathKey = isArray2 ? arrayPathKeyOf(k) : k;
				for (const node2 of structure.index) if (node2.allowsKey(k, ctx)) {
					ctx.path.push(pathKey);
					applyValue(inPlace ? inPlaceShapeOf(node2.value) : node2.value, data[k], ctx, transformsKeys);
					ctx.path.pop();
					if (ctx.failFast && ctx.errN > errN) return false;
				}
			}
			if (structure.undeclared === "reject" && typeof k === "string" && !structure.declaresKey(k)) {
				errorFromContext(ctx, {
					code: "undeclared",
					relativePath: [k],
					data: data[k],
					meta: structure.meta
				});
				if (ctx.failFast) return false;
			}
		}
	}
	return true;
};
var withKind = function(structure, to, keys) {
	const from = to === "required" ? "optional" : "required";
	const convert = (prop) => prop.is("optional") ? structure.$.node("required", {
		key: prop.key,
		value: prop.requiredValue
	}) : structure.$.node("optional", prop.inner);
	const { required: _, optional: __, ...inner } = structure.inner;
	const next = {};
	if (keys.length) {
		structure.assertHasKeys(keys);
		const moved = [];
		const kept = [];
		for (const prop of structure[from] ?? []) (keys.some((k) => typeOrTermExtends(prop.key, k)) ? moved : kept).push(prop);
		if (!moved.length) return structure;
		if (kept.length) next[from] = kept;
		next[to] = [...structure[to] ?? [], ...moved.map(convert)];
	} else {
		if (inner.sequence) next.sequence = to === "required" ? inner.sequence.require() : inner.sequence.optionalize();
		next[to] = structure.props.map((prop) => prop.is(from) ? convert(prop) : prop);
	}
	return structure.$.node("structure", {
		...inner,
		...next,
		order: structure.keyOrder
	});
};
var jsArrayPathKey = (js) => `(isArray ? ${js.ref(arrayPathKeyOf)}(k) : k)`;
var defaultableMorphsCache = new WeakCache();
var constructStructuralMorphCacheKey = function(node2) {
	let cacheKey = "";
	for (let i = 0; i < node2.defaultable.length; i++) cacheKey += `${nameOf(node2.defaultable[i].defMorph)} `;
	if (node2.sequence?.defMorphs.length) cacheKey += `${nameOf(node2.sequence.defMorphs)} `;
	if (node2.undeclared === "delete") {
		cacheKey += "delete !(";
		for (const n of node2.inOrder) cacheKey += n.serializedKey + " | ";
		if (node2.index) for (const index of node2.index) cacheKey += index.signature.id + " | ";
		if (node2.sequence) {
			if (node2.sequence.maxLength === null) cacheKey += $ark.kw.nonNegativeIntegerString.id;
			else for (let i = 0; i < node2.sequence.tuple.length; i++) cacheKey += i + " | ";
		}
		cacheKey += ")";
	}
	return cacheKey;
};
var writingInPlace = function(node2) {
	return node2.c.transformInPlace ? Object.create(node2, { tTransform: { value: node2.c.transformInPlace } }) : node2;
};
var getPossibleMorph = function(node2) {
	const cacheKey = constructStructuralMorphCacheKey(node2);
	if (!cacheKey) return void 0;
	const cached2 = defaultableMorphsCache.get(cacheKey);
	if (cached2) return cached2;
	const $arkStructuralMorph = (data, ctx) => node2.applyStructMorph(data, data, ctx);
	return defaultableMorphsCache.set(cacheKey, $arkStructuralMorph);
};
var jsSetOwnProp = function(js, target, key, value, isPlain = false) {
	return key === "__proto__" ? `Object.defineProperty(${target}, "__proto__", { value: ${value}, writable: true, enumerable: true, configurable: true })` : key in Object.prototype ? `${js.ref(setOwnValue)}(${target}, ${js.serialize(key)}, ${value})` : isPlain ? `${target}${js.prop(key)} = ${value}` : js.shortest ? `${js.ref(setOwnValue)}(${target}, ${js.serialize(key)}, ${value})` : `Object.getPrototypeOf(${target}) === Object.prototype ? (${target}${js.prop(key)} = ${value}) : ${js.ref(setOwnValue)}(${target}, ${js.serialize(key)}, ${value})`;
};
var compileDefault = function(js, node2, out, isPlain = false) {
	if (hasPlainDefault(node2)) return js.line(jsSetOwnProp(js, out, node2.key, serializeDefault(js, node2.default), isPlain));
	return compileDefaultMorph(js, node2, `${js.ref(node2.defMorph)}(${out}${node2.defMorph.length === 2 ? ", ctx" : ""})`, out);
};
var hasPlainDefault = (node2) => node2.hasDef() && typeof node2.default !== "function" && !node2.value.tfs;
var serializeDefault = (js, value) => Object.is(value, -0) ? "-0" : js.serialize(value);
var canFailTransforming = (node2) => node2.hasMorph || node2.tfCtx;
var compileDefaultMorph = function(js, node2, call, out) {
	return node2.hasMorph ? js.const("defaulted", call).if(`defaulted !== ${out}`, () => js.addMorphErrs("defaulted")) : js.line(call);
};
var compileDeclaredKeySwitch = (js, props) => js.block("switch (k)", () => js.line(`${props.map((prop) => `case ${js.serialize(prop.key)}:`).join(" ")} continue`));
var orderProps = function(props, order) {
	const ordered = [];
	for (const k of order) {
		const prop = props.find((prop2) => prop2.key === k);
		if (prop && !ordered.includes(prop)) ordered.push(prop);
	}
	if (ordered.length < props.length) {
		for (const prop of props) if (!ordered.includes(prop)) ordered.push(prop);
	}
	return ordered;
};
var normalizeOrder = function(inner) {
	const required = inner.required ?? [];
	const optional = inner.optional ?? [];
	if (inner.order?.length === required.length + optional.length && inner.order.every((k, i) => k === (i < required.length ? required[i] : optional[i - required.length]).key)) delete inner.order;
};
var ownKeysOf = function(data) {
	const keys = Object.keys(data);
	const symbols = Object.getOwnPropertySymbols(data);
	if (symbols.length) keys.push(...symbols);
	return keys;
};
var Structure = {
	impl: implementation24,
	Node: StructureNode
};
var indexerToKey = function(indexable) {
	if (hasArkKind(indexable, "root") && indexable.is("unit")) indexable = indexable.unit;
	if (typeof indexable === "number") indexable = `${indexable}`;
	return indexable;
};
var writeNumberIndexMessage = function(indexExpression, sequenceExpression) {
	return `${indexExpression} is not allowed as an array index on ${sequenceExpression}. Use the 'nonNegativeIntegerString' keyword instead.`;
};
var normalizeIndex = function(signature, value, $) {
	const [enumerableBranches, nonEnumerableBranches] = spliterate(signature.branches, (k) => k.is("unit"));
	for (const n of enumerableBranches) if (typeof n.unit !== "string" && typeof n.unit !== "symbol") throwParseError(writeInvalidPropertyKeyMessage(signature.expression));
	if (nonEnumerableBranches.length && (signature.hasMorph || !signature.equals($ark.kw.string) && !signature.equals($ark.kw.symbol) && !signature.equals($ark.kw.key) && !signature.extends($ark.kw.key))) throwParseError(writeInvalidPropertyKeyMessage(signature.expression));
	if (!enumerableBranches.length) return { index: $.node("index", {
		signature,
		value
	}) };
	const normalized = {};
	for (const n of enumerableBranches) {
		const prop = $.node("required", {
			key: n.unit,
			value
		});
		normalized[prop.kind] = append(normalized[prop.kind], prop);
	}
	if (nonEnumerableBranches.length) normalized.index = $.node("index", {
		signature: $.node("union", { branches: nonEnumerableBranches }),
		value
	});
	return normalized;
};
var typeKeyToString = (k) => hasArkKind(k, "root") ? k.expression : printable(k);
var writeInvalidKeysMessage = function(o, keys) {
	return `Key${keys.length === 1 ? "" : "s"} ${keys.map(typeKeyToString).join(", ")} ${keys.length === 1 ? "does" : "do"} not exist on ${o}`;
};
var writeDuplicateKeyMessage = (key) => `Duplicate key ${printable(key)}`;
var nodeImplementationsByKind = {
	...boundImplementationsByKind,
	alias: Alias.impl,
	domain: Domain.impl,
	unit: Unit.impl,
	proto: Proto.impl,
	union: Union.impl,
	morph: Morph.impl,
	intersection: Intersection.impl,
	divisor: Divisor.impl,
	pattern: Pattern.impl,
	predicate: Predicate.impl,
	required: Required$1.impl,
	optional: Optional.impl,
	index: Index.impl,
	sequence: Sequence.impl,
	structure: Structure.impl
};
var describeRequired = (e, locale) => describeMissing(e.missing, locale);
var enWritersOf = function(kind, defaults) {
	const writers = {
		expected: kind === "union" || kind === "intersection" ? defaults.expected : kind === "required" ? describeRequired : defaults.description,
		message: defaults.message
	};
	if (defaults.actual !== errorWriters.actual) writers.actual = defaults.actual;
	return writers;
};
var listCases = function(e, locale) {
	return describeBranches(e.discriminantKind === "domain" ? e.cases.map((domain) => locale.nouns[domain]) : e.cases.map((unit) => printable(unit, { ownDataOnly: true })));
};
var describeDiscriminant = (data, e, locale) => e.absent ? "missing" : e.discriminantKind === "domain" ? locale.nouns[domainOf(data)] : printKind(data);
registerDescriber(describeDiscriminant);
var en = {
	...flatMorph(nodeImplementationsByKind, (kind, { ownErr, defaults }) => ownErr ? [kind, enWritersOf(kind, defaults)] : []),
	undeclared: {
		...errorWritersByCode.undeclared,
		message: errorWriters.message
	},
	discriminant: {
		expected: listCases,
		message: errorWriters.message,
		actual: describeDiscriminant
	},
	...enInfo,
	cite: (text) => text,
	basis: function(basis, locale) {
		return basis.code === "domain" ? locale.nouns[basis.domain] : basis.code === "morph" || authoredDescriptionOf(basis.meta) !== void 0 ? locale.cite(basis.meta.description) : nodeImplementationsByKind[basis.code].defaults.description(basis);
	},
	nouns: {
		...domainDescriptions,
		...objectKindDescriptions,
		unknown: "present",
		never: "never"
	},
	keywordPhrases: {},
	actual: errorWriters.actual,
	message: errorWriters.message,
	line: writeLine
};
$ark.defaultConfig = withAlphabetizedKeys(Object.assign(flatMorph(nodeImplementationsByKind, (kind, implementation25) => [kind, implementation25.defaults]), {
	undeclared: {
		...errorWriters,
		...errorWritersByCode.undeclared
	},
	discriminant: {
		...errorWriters,
		...errorWritersByCode.discriminant
	},
	jitless: false,
	onUndeclaredKey: "ignore",
	exactOptionalPropertyTypes: true,
	numberAllowsNaN: false,
	numberAllowsInfinity: false,
	dateAllowsInvalid: false,
	mutatesInput: false,
	onFail: null,
	errors: "all",
	keywords: {},
	toJsonSchema: ToJsonSchema.defaultConfig,
	locale: en
}));
Object.defineProperty(ArkErrors.prototype, Symbol.for("nodejs.util.inspect.custom"), {
	value(depth, options, inspect) {
		const shown = {
			summary: this.summary,
			issues: this.issues
		};
		if (typeof inspect !== "function") return shown;
		if (depth !== null && depth < 0) return "[ArkErrors]";
		return `ArkErrors ${inspect(shown, {
			...options,
			depth: depth === null ? null : depth + 1
		})}`;
	},
	configurable: true
});
var nodeClassesByKind = {
	...boundClassesByKind,
	alias: Alias.Node,
	domain: Domain.Node,
	unit: Unit.Node,
	proto: Proto.Node,
	union: Union.Node,
	morph: Morph.Node,
	intersection: Intersection.Node,
	divisor: Divisor.Node,
	pattern: Pattern.Node,
	predicate: Predicate.Node,
	required: Required$1.Node,
	optional: Optional.Node,
	index: Index.Node,
	sequence: Sequence.Node,
	structure: Structure.Node
};
var hasInstance = Function.prototype[Symbol.hasInstance];
for (const kind of rootKinds) Object.defineProperty(nodeClassesByKind[kind], Symbol.hasInstance, { value(v) {
	if (typeof v === "function") {
		const internal = v.internal;
		if (internal !== void 0) v = internal;
	}
	return hasInstance.call(this, v);
} });
var writeInvalidSchemaMessage = (schema) => `${printable(schema)} is not a valid type schema`;
var nodeCountsByPrefix = /* @__PURE__ */ Object.create(null);
var registerNodeId = function(written) {
	const prefix = idPrefixes[written] ??= idPrefixOf(written);
	const count = (nodeCountsByPrefix[prefix] ?? 0) + 1;
	nodeCountsByPrefix[prefix] = count;
	return `${prefix}${count}`;
};
var idPrefixes = /* @__PURE__ */ Object.create(null);
var idPrefixOf = function(written) {
	let prefix = written.replace(/[^\w$]/g, "_");
	if (!prefix || /^\d/.test(prefix)) prefix = `_${prefix}`;
	if (/\d$/.test(prefix)) prefix += "_";
	return prefix;
};
var parseNode = function(ctx) {
	const impl = nodeImplementationsByKind[ctx.kind];
	const input = impl.applyConfig?.(ctx.def, ctx.$.cfg) ?? ctx.def;
	const metaInput = input.meta;
	const rawMeta = metaInput === void 0 ? emptyMeta : typeof metaInput === "string" ? { description: metaInput } : metaInput.label === "" ? withoutLabel(metaInput) : metaInput;
	const meta = hasNoMeta$1(rawMeta) ? emptyMeta : rawMeta;
	const keys = Object.keys(input);
	for (let i = 1; i < keys.length; i++) if (compareInnerKeys(keys[i - 1], keys[i]) > 0) {
		keys.sort(compareInnerKeys);
		break;
	}
	const inner = {};
	for (let i = 0; i < keys.length; i++) {
		const k = keys[i];
		if (k === "meta") continue;
		const keyImpl = hasOwn(impl.keys, k) ? impl.keys[k] : void 0;
		if (!keyImpl) return throwParseError(`Key ${k} is not valid on ${ctx.kind} schema`);
		const v = input[k];
		if (v === void 0 && !keyImpl.keepUndef) continue;
		if (keyImpl.child && isArray(v) && !v.length && k !== "branches") continue;
		inner[k] = keyImpl.structural ? deferAliases(v, ctx.$) : k === "unit" && ctx.kind !== "unit" ? normalizeBoundUnit(v) : v;
	}
	let unchecked = false;
	if ($ark.sets) {
		$ark.sets.sort(ctx.kind, inner);
		if (!ctx.reduced) {
			const uncheckedBefore = uncheckedQueued();
			const reduced = $ark.sets.reduce(ctx.kind, inner, ctx.$);
			if (reduced) {
				if (reduced instanceof Disjoint) return reduced.throw();
				if (hasNoMeta$1(meta) && (reduced.c.key || !hasNoMeta$1(reduced.meta))) {
					if (reduced.c.key) $ark.reached?.node(reduced);
					return reduced;
				}
				return withMeta(reduced, meta);
			}
			unchecked = uncheckedQueued() > uncheckedBefore;
		}
	}
	if (ctx.kind === "intersection") attachBoundUnits(inner);
	return createNode({
		id: ctx.id,
		alias: ctx.alias,
		kind: ctx.kind,
		inner,
		meta,
		$: ctx.$,
		unchecked
	});
};
var attachBoundUnits = function(inner) {
	const unit = (inner.proto ?? inner.domain)?.boundUnit;
	if (!unit) return;
	for (const k in inner) {
		if (!isKeyOf(k, boundUnitKeys)) continue;
		const v = inner[k];
		if (isArray(v)) {
			let updated;
			for (let i = 0; i < v.length; i++) {
				const node2 = v[i];
				if (node2.inner.unit !== void 0) continue;
				updated ??= v.slice();
				updated[i] = withBoundUnit(node2, unit);
			}
			if (updated) inner[k] = updated;
		} else if (v.inner.unit === void 0) inner[k] = withBoundUnit(v, unit);
	}
};
var withBoundUnit = (node2, unit) => node2.$.node(node2.kind, {
	...node2.inner,
	unit,
	meta: node2.meta
}, { reduced: true });
var compareInnerKeys = (l, r) => isNodeKind(l) ? isNodeKind(r) ? precedenceOfKind(l) - precedenceOfKind(r) : 1 : isNodeKind(r) ? -1 : l < r ? -1 : 1;
var withoutLabel = ({ label, ...meta }) => meta;
var emptyMeta = Object.freeze({});
var hasSymbolMeta = (meta) => meta !== emptyMeta && Object.getOwnPropertySymbols(meta).length > 0;
var hasNoMeta$1 = (meta) => meta === emptyMeta || isEmptyObject(meta) && !hasSymbolMeta(meta);
var deferAliases = function(v, $) {
	if (isArray(v)) {
		const deferred = v.map((element) => deferAliases(element, $));
		return deferred.some((element, i) => element !== v[i]) ? deferred : v;
	}
	if (!isNode(v) || !v.topAlias || v.is("alias")) return v;
	nodesById.set(v.id, v);
	return $.node("alias", { reference: v.id }, { reduced: true });
};
var noChildren = [];
var lastCreated;
var createNode = function({ id, alias, kind, inner, meta, $, ignoreCache, shell, unchecked }) {
	const metaJson = meta === emptyMeta || isEmptyObject(meta) ? void 0 : metaJsonOf(meta);
	const impl = nodeImplementationsByKind[kind];
	const key = ignoreCache || hasSymbolMeta(meta) || !$ark.sets ? void 0 : nodeKeyOf(kind, impl, inner, metaJson, $);
	if (key) {
		const cached2 = $.nodesByKey.get(key);
		if (cached2 && !cached2.c.unchecked) {
			$ark.reached?.node(cached2);
			return cached2;
		}
	}
	let children = noChildren;
	for (const k in inner) {
		const keyImpl = impl.keys[k];
		if (!keyImpl.child) continue;
		const value = inner[k];
		const held = keyImpl.child === true ? isArray(value) ? value : [value] : keyImpl.child(value);
		children = children === noChildren ? held : children.concat(held);
	}
	const attachments = {
		id: id ?? registerNodeId(alias ?? kind),
		kind,
		impl,
		inner,
		meta,
		metaJson,
		children,
		shell
	};
	inProgress.compositions++;
	let node2;
	try {
		node2 = resolveDescription(new nodeClassesByKind[kind](attachments, $));
	} finally {
		inProgress.compositions--;
	}
	if (unchecked) markUnchecked(node2);
	if (key) {
		node2.c.key = key;
		$.nodesByKey.set(key, node2);
	}
	lastCreated = node2.id;
	return node2;
};
var nodeKeyOf = function(kind, impl, inner, metaJson, $) {
	let key;
	if (kind === "required") key = `required,key:${literalKeyOf(inner.key)},value:${idOf(inner.value, $)}`;
	else if (kind === "unit") key = `unit,unit:${literalKeyOf(inner.unit)}`;
	else if (kind === "union") key = `union,branches:[${idsOf(inner.branches, $)}]${inner.ordered === void 0 ? "" : `,ordered:${inner.ordered}`}`;
	else {
		key = kind;
		for (const k in inner) {
			const v = inner[k];
			key += `,${k}:${impl.keys[k].child === true ? isArray(v) ? `[${idsOf(v, $)}]` : idOf(v, $) : k === "unit" ? `${JSON.stringify(v.singular)}/${JSON.stringify(v.plural)}` : valueKeyOf(v, $)}`;
		}
		if (kind === "alias" && hasArkKind(nodesById.get(inner.reference), "root")) key += ",!";
	}
	return metaJson ? `${key},${JSON.stringify(metaJson)}` : key;
};
var idsOf = function(nodes, $) {
	const len = nodes.length;
	if (len === 0) return "";
	const first = nodes[0];
	let ids = first.$ === $ ? `#${first.id}` : `#${first.id}@${first.$.index}`;
	for (let i = 1; i < len; i++) {
		const node2 = nodes[i];
		ids += node2.$ === $ ? `,#${node2.id}` : `,#${node2.id}@${node2.$.index}`;
	}
	return ids;
};
var idOf = (node2, $) => node2.$ === $ ? `#${node2.id}` : `#${node2.id}@${node2.$.index}`;
var valueKeyOf = (v, $) => isNode(v) ? idOf(v, $) : isArray(v) ? `[${v.map((item) => valueKeyOf(item, $)).join()}]` : literalKeyOf(v);
var literalKeyOf = function(v) {
	return typeof v === "string" ? JSON.stringify(v) : typeof v === "number" ? Object.is(v, -0) ? "-0" : `${v}` : typeof v === "bigint" ? `${v}n` : isDate(v) ? dateKeyOf(v) : typeof v === "object" && v !== null || typeof v === "function" || typeof v === "symbol" ? `$${nameOf(v)}` : `${v}`;
};
var dateKeyOf = function(v) {
	const time = timeOf(v);
	return time === void 0 ? `$${nameOf(v)}` : Number.isNaN(time) ? "d'Invalid Date'" : `d'${v.toISOString()}'`;
};
var requiredPropOf = function(key, value, $) {
	if (!holdsWeakly || value.topAlias || value.$ !== $) return $.node("required", {
		key,
		value
	});
	const props = value.c.requiredProps ??= /* @__PURE__ */ new Map();
	let prop = props.get(key)?.deref();
	if (prop) $ark.reached?.node(prop);
	else {
		if (props.size > 32 && !(props.size & props.size - 1)) {
			for (const [k, ref] of props) if (!ref.deref()) props.delete(k);
		}
		prop = $.node("required", {
			key,
			value
		});
		props.set(key, new WeakRef(prop));
	}
	return prop;
};
var resolveDescription = function(node2) {
	if (node2.isBasis() || includes(prestructuralKinds, node2.kind)) {
		if (node2.$.cfg[node2.kind].description !== $ark.defaultConfig[node2.kind].description) node2.description;
	} else if (node2.hasAlias) node2.expression;
	return node2;
};
var withId = function(node2, id) {
	if (node2.id === id) return node2;
	if (isNode(nodesById.get(id))) throwInternalError(`Unexpected attempt to overwrite node id ${id}`);
	return createNode({
		id,
		kind: node2.kind,
		inner: node2.inner,
		meta: node2.meta,
		$: node2.$,
		ignoreCache: true
	});
};
var withMeta = function(node2, meta, id) {
	if (id && isNode(nodesById.get(id))) throwInternalError(`Unexpected attempt to overwrite node id ${id}`);
	return createNode({
		id,
		alias: meta.alias,
		kind: node2.kind,
		inner: node2.inner,
		meta,
		$: node2.$
	});
};
var builtinScope = (aliases, config) => new SchemaScope(aliases, config, true);
var jsonIntrinsicNames = [
	"jsonPrimitive",
	"jsonObject",
	"jsonData"
];
var bootstrapIntrinsic = function() {
	const intrinsicBases = builtinScope({
		bigint: "bigint",
		boolean: [{ unit: false }, { unit: true }],
		false: { unit: false },
		never: [],
		null: { unit: null },
		number: "number",
		object: "object",
		string: "string",
		symbol: "symbol",
		true: { unit: true },
		unknown: {},
		undefined: { unit: void 0 },
		Array,
		Date
	}, {
		prereducedAliases: true,
		name: "intrinsic"
	}).export();
	$ark.kw = { ...intrinsicBases };
	const intrinsicRoots = builtinScope({
		integer: {
			domain: "number",
			divisor: 1
		},
		lengthBoundable: ["string", Array],
		key: ["string", "symbol"],
		nonNegativeIntegerString: {
			domain: "string",
			pattern: arrayIndexSource
		}
	}, {
		prereducedAliases: true,
		name: "intrinsic.roots"
	}).export();
	Object.assign($ark.kw, intrinsicRoots);
	const intrinsic2 = {
		...intrinsicBases,
		...intrinsicRoots
	};
	const exportJsonScope = () => builtinScope({
		jsonPrimitive: [
			"string",
			{
				domain: "number",
				numberAllowsNaN: false,
				numberAllowsInfinity: false
			},
			{ unit: true },
			{ unit: false },
			{ unit: null }
		],
		jsonObject: {
			domain: "object",
			predicate: [{
				predicate: isPlainObjectOrArray,
				meta: {
					description: "a plain object or array",
					keyword: "object.json"
				}
			}],
			index: {
				signature: "string",
				value: "$jsonData"
			},
			meta: { jsonSchema: { anyOf: [{ type: "object" }, {
				type: "array",
				items: {}
			}] } }
		},
		jsonData: ["$jsonPrimitive", "$jsonObject"]
	}, {
		prereducedAliases: true,
		name: "intrinsic.json"
	}).export();
	const exportJson = cached(() => whileBootstrapping(() => whileResolvingAmbient("object.json", exportJsonScope)));
	for (const k of jsonIntrinsicNames) defineLazily(intrinsic2, k, () => exportJson()[k]);
	const result = Object.assign(intrinsic2, { emptyStructure: node("structure", {}, { reduced: true }) });
	$ark.kw = result;
	return result;
};
var bootstrapped = false;
var bootstrappedWithEngine = false;
var intrinsicTarget = {};
var bootstrapOnRead = function() {
	return Object.defineProperty($ark, "kw", {
		get: () => {
			bootstrap();
			return $ark.kw;
		},
		enumerable: true,
		configurable: true
	});
};
bootstrapOnRead();
var bootstrap = function() {
	if (bootstrapped && (bootstrappedWithEngine || !$ark.sets)) return;
	bootstrapped = true;
	bootstrappedWithEngine = $ark.sets !== void 0;
	defineValue($ark, "kw", void 0);
	try {
		whileBootstrapping(() => {
			bootstrapRootScope();
			Object.defineProperties(intrinsicTarget, Object.getOwnPropertyDescriptors(bootstrapIntrinsic()));
		});
	} catch (e) {
		bootstrapped = false;
		bootstrapOnRead();
		throw e;
	}
};
var currentIntrinsic = () => {
	bootstrap();
	return intrinsicTarget;
};
var intrinsic = new Proxy(intrinsicTarget, {
	get: (_, k) => Reflect.get(currentIntrinsic(), k),
	has: (_, k) => Reflect.has(currentIntrinsic(), k),
	ownKeys: () => Reflect.ownKeys(currentIntrinsic()),
	getOwnPropertyDescriptor: (_, k) => Reflect.getOwnPropertyDescriptor(currentIntrinsic(), k)
});
var parseGeneric = (paramDefs, bodyDef, $, alias) => new GenericRoot(paramDefs, bodyDef, $, $, null, alias);
var LazyGenericBody = class extends Callable {};
var LazyGenericRoot = class extends Callable {};
var openInstancesByGeneric = /* @__PURE__ */ new WeakMap();
var frozenMemoByGeneric = /* @__PURE__ */ new WeakMap();
var GenericRoot = class extends Callable {
	[arkKind] = "generic";
	paramDefs;
	bodyDef;
	$;
	arg$;
	hkt;
	description;
	alias;
	instantiations = {};
	unchecked = {};
	pendingChecks = {};
	constructor(paramDefs, bodyDef, $, arg$, hkt, alias) {
		super((...args) => {
			if (args.length !== this.names.length) return throwParseError(writeArgCountMessage(this.alias ?? "generic", this.names, args.map((arg) => this.arg$.parse(arg).expression)));
			const argNodes = flatMorph(this.names, (i, name) => [name, this.arg$.parse(args[i])]);
			const argList = this.names.map((name) => argNodes[name]);
			const key = argList.map(identityOf).join(",");
			if (argList.some((arg, i) => !this.constraints[i].isUnknown() && !(isResolvable(arg) && isResolvable(this.constraints[i])))) {
				const depth = openInstancesByGeneric.get(this) ?? 0;
				return this.arg$.lazilyResolve(() => this.instantiate(key, argNodes, depth), `${this.id}<${key}>`, this.alias ?? "generic", argList);
			}
			return this.instantiate(key, argNodes);
		});
		this.paramDefs = paramDefs;
		this.bodyDef = bodyDef;
		this.$ = $;
		this.arg$ = arg$;
		this.hkt = hkt;
		this.description = hkt ? new hkt().description ?? `a generic type for ${functionNameOf(hkt)}` : "a generic type";
		this.alias = alias;
		if ($.resolved || !alias) this.baseInstance;
	}
	get id() {
		return this.memo("id", () => registerNodeId(this.alias ?? "generic"));
	}
	get baseInstance() {
		return this.memo("baseInstance", () => this(...this.constraints));
	}
	instantiate(key, argNodes, depth = openInstancesByGeneric.get(this) ?? 0) {
		const instantiation = this.instantiations[key];
		if (typeof instantiation === "string") return this.$.node("alias", {
			reference: instantiation,
			operator: this.alias ?? "generic",
			operands: this.names.map((name) => argNodes[name])
		}, { reduced: true });
		if (instantiation && (this.unchecked[key] === void 0 || this.unchecked[key] === uncheckedDiscards())) {
			if (this.unchecked[key] !== void 0 && this.pendingChecks[key]) queueUnchecked(this.pendingChecks[key]);
			$ark.reached?.cached(this.instantiations, key);
			return instantiation;
		}
		this.checkArgs(key, argNodes);
		const open = openInstancesByGeneric.get(this) ?? 0;
		if (Math.max(open, depth) === maxOpenInstantiations || (open || depth) && this.names.reduce((length, name) => length + jsonLengthOf(argNodes[name].json), 0) > maxOpenArgumentsLength) throwParseError(writeUnclosedGenericCycleMessage(this.alias ?? this.description));
		const id = registerNodeId(this.alias ?? "generic");
		const mark = $ark.reached?.mark();
		this.instantiations[key] = id;
		openInstancesByGeneric.set(this, Math.max(open, depth) + 1);
		try {
			const node2 = this.defIsLazy() ? this.arg$.parse(this.$.parseReturned(() => this.bodyDef(argNodes), id)) : this.$.parse(this.bodyDef, {
				args: argNodes,
				id
			});
			if (inProgress.definitions && node2.topAlias) delete this.instantiations[key];
			else {
				this.instantiations[key] = node2;
				$ark.reached?.store(mark, this.instantiations, key);
			}
			return node2;
		} catch (e) {
			delete this.instantiations[key];
			throw e;
		} finally {
			openInstancesByGeneric.set(this, open);
		}
	}
	checkArgs(key, argNodes) {
		const deferred = [];
		for (let i = 0; i < this.names.length; i++) {
			const constraint = this.constraints[i];
			if (constraint.isUnknown()) continue;
			const name = this.names[i];
			const arg = argNodes[name];
			const resolvedArg = argNodes[name] = resolveShallowAliases(arg);
			const resolvedConstraint = resolveShallowAliases(constraint);
			if (resolvedArg.extends(resolvedConstraint)) continue;
			const unsatisfied = () => throwParseError(writeUnsatisfiedParameterConstraintMessage(name, constraint.expression, arg.expression));
			if (isResolutionFinal() || !mayExtend(resolvedArg, resolvedConstraint)) unsatisfied();
			deferred.push(() => resolvedArg.extends(resolvedConstraint) || unsatisfied());
		}
		if (!deferred.length) {
			delete this.unchecked[key];
			delete this.pendingChecks[key];
			return;
		}
		this.unchecked[key] = uncheckedDiscards();
		queueUnchecked(this.pendingChecks[key] = () => {
			for (const check of deferred) check();
			delete this.unchecked[key];
			delete this.pendingChecks[key];
		});
	}
	defIsLazy() {
		return this.bodyDef instanceof LazyGenericBody;
	}
	memo(name, compute) {
		if (Object.isExtensible(this)) {
			const value = compute();
			Object.defineProperty(this, name, { value });
			return value;
		}
		let cache = frozenMemoByGeneric.get(this);
		if (!cache) frozenMemoByGeneric.set(this, cache = {});
		if (name in cache) return cache[name];
		return cache[name] = compute();
	}
	get json() {
		return this.memo("json", () => ({
			params: this.params.map((param) => param[1].isUnknown() ? param[0] : [param[0], param[1].json]),
			body: snapshot(this.bodyDef)
		}));
	}
	get params() {
		return this.memo("params", () => this.paramDefs.map((param) => typeof param === "string" ? [param, intrinsic.unknown] : [param[0], this.$.parseDef(param[1])]));
	}
	get names() {
		return this.memo("names", () => this.params.map((e) => e[0]));
	}
	get constraints() {
		return this.memo("constraints", () => this.params.map((e) => e[1]));
	}
	get internal() {
		return this;
	}
	get byId() {
		return this.baseInstance.internal.byId;
	}
	get references() {
		return this.baseInstance.internal.references;
	}
};
var maxOpenInstantiations = 100;
var maxOpenArgumentsLength = 1e6;
var mayExtend = function(l, r) {
	if (!l.hasAlias && !r.hasAlias) return false;
	const intersection = l.intersect(r, false);
	return !(intersection instanceof Disjoint) && isMutuallySimulated(l, intersection, false);
};
var writeArgCountMessage = function(name, params, args) {
	return `${name}<${params.join(", ")}> requires exactly ${params.length} args (got ${args.length}${args.length === 0 ? "" : `: ${args.join(", ")}`})`;
};
var writeUnclosedGenericCycleMessage = (name) => `Instantiating ${name} recursed with new arguments more than ${maxOpenInstantiations} times`;
var writeUnsatisfiedParameterConstraintMessage = (name, constraint, arg) => `${name} must be assignable to ${constraint} (was ${arg})`;
var isLeafIn = function(node2, byId) {
	if (!node2.isRoot() || node2.hasAlias) return false;
	const nodeById = node2.byId;
	for (const id in nodeById) {
		const reference2 = nodeById[id];
		if (reference2 !== byId[id] || reference2.is("structure") || reference2.is("alias")) return false;
	}
	return true;
};
var precompile = function(references, owningScope, unbound, root) {
	const link = createLinkage();
	const reused = /* @__PURE__ */ new Set();
	link.reused = reused;
	for (const node2 of references) link.byId[node2.id] = node2;
	const declared = [];
	const pruned = /* @__PURE__ */ new Set();
	for (const node2 of references) if (node2.c.isReusableLeaf && isLeafIn(node2, link.byId)) reused.add(node2);
	else if (root && node2 !== root && !node2.unitFn) {
		link.unreached.add(node2);
		pruned.add(node2);
	} else if (node2.unitFn && (!owningScope || node2.$ !== owningScope) && !node2.is("alias")) link.unreached.add(node2);
	else declared.push(node2);
	const unitFn = precompileReferences(declared, link).compile();
	const traversals = unitFn(Object.values(link.dependencies).map(([node2, kind]) => {
		const traverse = node2[`t${kind}`];
		return node2.unitFn ? traverse : traverse.bind(node2);
	}), [...link.refs.keys()]);
	const bound = [...declared];
	const boundTraversals = traversals.slice(0, declared.length);
	for (let i = 0; i < link.reached.length; i++) {
		if (!pruned.has(link.reached[i])) continue;
		bound.push(link.reached[i]);
		boundTraversals.push(traversals[declared.length + i]);
	}
	const inPlace = $ark.inPlace;
	if (inPlace) {
		for (const reference2 of references) {
			if (reference2 === root || !reference2.tfs || !reference2.isRoot() || canJit(reference2.$.cfg) || !inPlace.writesInPlace(reference2)) continue;
			unbound ??= /* @__PURE__ */ new Map();
			for (const id in reference2.byId) unbound.set(reference2.byId[id], void 0);
		}
		if (root) unbound?.delete(root);
	}
	bindUnit(bound, unitFn, boundTraversals, link.byId, owningScope, unbound);
	return unitFn;
};
var precompileRoot = function(root, references) {
	const unbound = /* @__PURE__ */ new Map();
	for (const reference2 of references) {
		if (reference2 === root || !reference2.c.preJit) continue;
		for (const id in reference2.byId) unbound.set(reference2.byId[id], void 0);
	}
	for (const node2 of $ark.inPlace?.checking ?? []) unbound.set(node2, void 0);
	unbound.delete(root);
	precompile(references, void 0, unbound, root);
	if ($ark.inPlace) root.c.unbound = unbound;
};
var bindUnit = function(declared, unitFn, compiledTraversals, byId, owningScope, unbound) {
	for (let i = 0; i < declared.length; i++) {
		const node2 = declared[i];
		if (unbound?.has(node2)) {
			unbound.set(node2, compiledTraversals[i]);
			continue;
		}
		if (node2.unitFn && (!owningScope || node2.$ !== owningScope)) continue;
		if (!Object.isExtensible(node2)) {
			node2.c.preJit = void 0;
			continue;
		}
		const [tAllows, tApply, tTransform] = compiledTraversals[i];
		if (node2.c.preJit) {
			node2.allows = node2.c.preJit;
			node2.c.preJit = void 0;
		}
		node2.tAllows = tAllows;
		if (node2.isRoot() && !node2.allowsCtx) node2.allows = tAllows;
		node2.tApply = tApply;
		if (tTransform) node2.tTransform = tTransform;
		node2.unitFn = unitFn;
		delete node2.c.rootApply;
		node2.c.isReusableLeaf = isLeafIn(node2, byId);
	}
};
var bindPrecompiledUnits;
var precompileReferences = function(references, link) {
	const traversals = references.map((node2) => declareTraversals(link, node2));
	for (let i = 0; i < link.reached.length; i++) traversals.push(declareTraversals(link, link.reached[i]));
	return writeUnit(Object.keys(link.dependencies), [...link.refs.values()], link.members, traversals);
};
var writeUnit = function(dependencyNames, refNames, members, traversals) {
	const unit = new CompiledFunction("dependencies", "refs");
	unit.line(`"use strict"`);
	for (let i = 0; i < dependencyNames.length; i++) unit.const(dependencyNames[i], `dependencies[${i}]`);
	for (let i = 0; i < refNames.length; i++) unit.const(refNames[i], `refs[${i}]`);
	for (const [name, source] of members) unit.const(name, source);
	return unit.return(`[${traversals.map((names) => `[${names.join(", ")}]`).join(", ")}]`);
};
var declareTraversals = function(link, node2) {
	const Compiler = link.opts.compiler;
	const declared = Compiler?.prototype.declareTraversals && new Compiler("Allows", link, true).declareTraversals(node2);
	if (declared) return declared;
	const traversals = [declareTraversal(link, node2, "Allows"), declareTraversal(link, node2, "Apply")];
	if (node2.tfs && includes(transformedKinds, node2.kind)) traversals.push(declareTraversal(link, node2, "Transform"));
	return traversals;
};
var noneReused = /* @__PURE__ */ new Set();
var createLinkage = function(nameOf2, opts = {}, unit) {
	return {
		byId: {},
		reused: noneReused,
		unreached: /* @__PURE__ */ new Set(),
		reached: [],
		dependencies: {},
		refs: /* @__PURE__ */ new Map(),
		members: [],
		nameOf: nameOf2,
		opts,
		unit
	};
};
var TraversalCompiler = class extends NodeCompiler {
	/** how the units it writes reference one another */
	link;
	constructor(kind, link, needsCtx) {
		super({
			kind,
			needsCtx,
			refs: link.refs
		});
		this.link = link;
	}
	inv(node2, opts) {
		this.reach(node2);
		const expression = (opts?.kind ?? this.trav) !== this.trav || (opts?.arg ?? this.data) !== this.data ? void 0 : node2.is("structure") ? this.trav === "Apply" && node2.sharesTfs ? void 0 : node2.jsConjunction(this) : node2.jsExpression?.(this);
		return expression === void 0 ? super.inv(node2, opts) : `(${expression})`;
	}
	traversal(node2, kind) {
		this.reach(node2);
		return super.traversal(node2, kind);
	}
	ref(value) {
		if (isNode(value) && !value.unitFn && this.link.unreached.delete(value)) this.link.reached.push(value);
		return super.ref(value);
	}
	reach(node2) {
		if (!this.link.byId[node2.id]) {
			this.link.byId[node2.id] = node2;
			this.link.reached.push(node2);
		}
	}
	refToId(id, opts) {
		const reference2 = this.link.byId[id];
		if (reference2 && this.link.unreached.delete(reference2)) this.link.reached.push(reference2);
		if (reference2 && this.link.reused.has(reference2)) {
			const kind = opts?.kind ?? this.trav;
			this.link.dependencies[`${this.nameOf(id)}${kind}`] = [reference2, kind];
		}
		return super.refToId(id, opts);
	}
	nameOf(id) {
		return this.link.nameOf?.(id) ?? super.nameOf(id);
	}
	outline(name, args, body) {
		const js = new (compilerOf(this.link))(this.trav, this.link, this.needsCtx).indent();
		js.checksErrs = this.checksErrs;
		body(js);
		const params = [
			this.data,
			this.ctx,
			...args
		];
		if (this.checksErrs) params.push(this.needsCtx ? "errN" : "failed");
		const list = params.join(", ");
		this.link.members.push([name, `function(${list}) { ${js.body} }`]);
		return this.return(`${name}(${list})`);
	}
};
var transformedKinds = [
	"alias",
	"intersection",
	"morph",
	"sequence",
	"structure",
	"union"
];
var compilerOf = (link) => link.opts.compiler ?? TraversalCompiler;
var declareTraversal = function(link, node2, kind) {
	const js = new (compilerOf(link))(kind, link, kind !== "Transform" || node2.tfCtx).indent();
	js.root = node2;
	node2.compile(js);
	const name = js.refToId(node2.id, { kind });
	link.members.push([name, js.write("function")]);
	return name;
};
var throwMismatchedNodeRootError = (expected, actual) => throwParseError(`Node of kind ${actual} is not valid as a ${expected} definition`);
var writeDuplicateAliasError = (alias) => `#${alias} duplicates public alias ${alias}`;
var writeForeignArkMessage = function(subject) {
	return `${subject} is from another version or copy of arktype, like 2.x. Upgrade the package that brought it in, or add an override so it uses this arktype`;
};
var anonymousScopeCount = 0;
var scopeCount = 0;
var writeMissingImportMessage = (option, value) => `${option}: ${value} requires import "arktype/${option}"`;
var globalOnlyConfigOptionNames = [
	"dateAllowsInvalid",
	"numberAllowsInfinity",
	"numberAllowsNaN",
	"onUndeclaredKey",
	"keywords",
	"locale"
];
var writeGlobalOnlyConfigMessage = (name) => `${name} can only be configured globally, with configure()`;
var writeInvalidAmbientMessage = (actual) => `ambient must be a Module or a record of Types, Generics, or Modules (was ${printable(actual)})`;
var writeInvalidAmbientEntryMessage = (key, actual) => `ambient.${key} must be a Type, Generic, or Module (was ${printable(actual)})`;
var validateAmbientConfig = function(ambient) {
	if (hasArkKind(ambient, "module")) {
		if (!isInstanceOf(ambient, RootModule)) throwParseError(writeForeignArkMessage("ambient"));
		return;
	}
	if (typeof ambient !== "object" || ambient === null || Array.isArray(ambient) || !isPlainObjectOrArray(ambient)) throwParseError(writeInvalidAmbientMessage(ambient));
	for (const [k, v] of Object.entries(ambient)) {
		if (hasArkKind(v, "root") && !isInstanceOf(v, BaseRoot) || hasArkKind(v, "module") && !isInstanceOf(v, RootModule) || hasArkKind(v, "generic") && !isInstanceOf(v, GenericRoot)) throwParseError(writeForeignArkMessage(`ambient.${k}`));
		if (!hasArkKind(v, "root") && !hasArkKind(v, "module") && !hasArkKind(v, "generic")) throwParseError(writeInvalidAmbientEntryMessage(k, v));
	}
};
$ark.ambient ??= {};
var pendingContexts = /* @__PURE__ */ new WeakMap();
var unresolve = function(ctx) {
	if (ctx.phase !== "resolved") return;
	ctx.phase = "unresolved";
	nodesById.set(ctx.id, ctx);
	ctx.$.res[ctx.alias] = ctx;
};
var registerParseContext = (ctx) => nodesById.pin(ctx.id, ctx);
var publishNode = function(ctx, node2) {
	nodesById.set(ctx.id, node2);
	if (ctx.aliases) {
		for (const alias of ctx.aliases) alias.target = node2;
		ctx.aliases = void 0;
	}
	return node2;
};
var BaseScope = class {
	name;
	/** where it was created among scopes, which tells it apart where its name may not */
	index = scopeCount++;
	isBuiltin;
	scopeConfig;
	get [arkKind]() {
		return "scope";
	}
	/** `refsById`, once read */
	_refsById;
	get byId() {
		if (!this._refsById && this._exported) {
			this._refsById = /* @__PURE__ */ Object.create(null);
			for (const name in this._exported) {
				const resolution = this._exported[name];
				if (isNode(resolution)) addReferences(this._refsById, resolution.byId);
			}
		}
		return this._refsById ?? {};
	}
	_references;
	get references() {
		if (!this._references && this._exported) {
			const references = Object.values(this.byId);
			this._references = this._lazy ? references : referencesThroughAliases(references);
		}
		return this._references ?? [];
	}
	/** each alias's resolution, or the parse context of one still unresolved */
	res = /* @__PURE__ */ Object.create(null);
	/** each reference bound to this scope, so it's bound once */
	boundRefs = /* @__PURE__ */ new WeakMap();
	exportedNames = [];
	aliases = {};
	resolved = false;
	nodesByKey = new WeakCache();
	constructor(def, config, isBuiltin = false) {
		this.name = config?.name ?? `anonymousScope${anonymousScopeCount++}`;
		this.isBuiltin = isBuiltin;
		this.scopeConfig = config;
		for (const k of globalOnlyConfigOptionNames) if (config?.[k] !== void 0) throwParseError(writeGlobalOnlyConfigMessage(k));
		assertNoProblemConfig(config);
		if (config && "clone" in config) throwParseError(removedCloneMessage);
		if (config?.ambient !== void 0) validateAmbientConfig(config.ambient);
		const aliasEntries = Object.entries(def).map((entry) => this.preparseEntry(...entry));
		for (const [k, v] of aliasEntries) {
			if (hasArkKind(v, "module") && !isInstanceOf(v, RootModule) || hasArkKind(v, "generic") && !isInstanceOf(v, GenericRoot)) throwParseError(writeForeignArkMessage(k));
			let name = k;
			if (k[0] === "#") {
				name = k.slice(1);
				if (hasOwn(this.aliases, name)) throwParseError(writeDuplicateAliasError(name));
				this.aliases[name] = v;
			} else {
				if (hasOwn(this.aliases, name)) throwParseError(writeDuplicateAliasError(k));
				this.aliases[name] = v;
				this.exportedNames.push(name);
			}
			if (!hasArkKind(v, "module") && !hasArkKind(v, "generic") && !isThunk(v)) {
				const preparsed = this.preparseOwn(v, { alias: name });
				this.res[name] = hasArkKind(preparsed, "root") ? this.bindRef(preparsed) : this.createParseCtx(preparsed);
			}
		}
	}
	get config() {
		return mergeConfigs($ark.config, this.scopeConfig);
	}
	/** its config, with defaults and global config applied */
	get cfg() {
		const globalConfig = $ark.cfg ??= resolveGlobalConfig($ark.defaultConfig);
		const cfg = mergeConfigs(globalConfig, this.scopeConfig);
		const missing = cfg.errors !== "all" && !$ark.errorModes ? "errors" : cfg.mutatesInput && !$ark.inPlace ? "mutatesInput" : void 0;
		if (missing) throwParseError(writeMissingImportMessage(missing, printable(cfg[missing])));
		if (cfg.locale !== globalConfig.locale) cfg.locale = globalConfig.locale;
		return this.memo("cfg", cfg);
	}
	get intrinsic() {
		const bound = {};
		const intrinsic2 = $ark.kw;
		for (const k in intrinsic2) {
			if (k.startsWith("json")) continue;
			defineLazily(bound, k, () => this.bindKw(intrinsic2[k]));
		}
		return this.memo("intrinsic", bound);
	}
	/** defines `name` as an own property holding `value`, so the getter it shadows runs once */
	memo(name, value) {
		if (Object.isExtensible(this)) Object.defineProperty(this, name, { value });
		return value;
	}
	get internal() {
		return this;
	}
	_json;
	get json() {
		if (!this._json) {
			this.export();
			this._json = resolutionsToJson(this._exported);
		}
		return this._json;
	}
	defineSchema(def) {
		return def;
	}
	generic = (...params) => {
		const $ = this;
		return (def, possibleHkt) => new GenericRoot(params, possibleHkt ? new LazyGenericBody((args) => def(args)) : def, $, $, possibleHkt ?? null);
	};
	units = (values, opts) => {
		const uniqueValues = [];
		for (const value of values) if (!uniqueValues.includes(value)) uniqueValues.push(value);
		const branches = uniqueValues.map((unit) => this.node("unit", { unit }, opts));
		return this.node("union", { branches }, {
			...opts,
			reduced: true
		});
	};
	lazilyResolve(resolve, reference2 = registerNodeId("synthetic"), operator, operands) {
		return this.node("alias", operator && operands ? {
			reference: reference2,
			resolve,
			operator,
			operands
		} : {
			reference: reference2,
			resolve
		}, { reduced: true });
	}
	schema = (schema, opts) => this.fin(parseSchema(schema, this, opts));
	/** `reference` copied into this scope, unless it's already this scope's or an alias */
	bindRef(reference2) {
		if (reference2.$ === this || (isNode(reference2) ? reference2.is("alias") : reference2.arg$ === this)) return reference2;
		let bound = this.boundRefs.get(reference2);
		if (!bound) {
			bound = isNode(reference2) ? composing(() => {
				const copy = new reference2.constructor(reference2, this);
				copy.c.boundFrom = reference2;
				if (reference2.keptDesc || !this.describesLike(reference2.$)) {
					copy.keptDesc = true;
					copy.c.description = reference2.description;
				}
				return resolveDescription(copy);
			}) : new GenericRoot(reference2.params, reference2.bodyDef, reference2.$, this, reference2.hkt, reference2.alias);
			this.boundRefs.set(reference2, bound);
		}
		return bound;
	}
	bindKw(reference2) {
		if (!isNode(reference2) || reference2.isCyclic || this.describesLike(reference2.$)) return this.bindRef(reference2);
		return reference2.transform((kind, inner) => inner, {
			bindScope: this,
			reduced: true
		});
	}
	describesLike($) {
		return nodeKinds.every((kind) => this.cfg[kind].description === $.cfg[kind].description);
	}
	resolveRoot(name) {
		return this.maybeResolveRoot(name) ?? throwParseError(writeUnresolvableMessage(name));
	}
	maybeResolveRoot(name) {
		const result = this.maybeResolve(name);
		if (hasArkKind(result, "generic")) return;
		return result;
	}
	/** If name is a valid reference to a submodule alias, return its resolution  */
	maybeResolveSubalias(name) {
		const resolution = (this._lazy && maybeResolveExport(this._lazy, name)) ?? maybeResolveSubalias(this.aliases, name);
		if (resolution) return resolution;
		const dotIndex = name.indexOf(".");
		if (dotIndex !== -1 && hasOwn(this.aliases, name.slice(0, dotIndex))) return;
		const keyword = maybeResolveSubalias(this.ambient, name);
		return keyword && this.holdAmbient(name, this.bindKw(keyword));
	}
	holdAmbient(name, resolution) {
		this.res[name] = resolution;
		if (uncheckedPending()) ownUnchecked(() => {
			if (this.res[name] === resolution) delete this.res[name];
		});
		return resolution;
	}
	get ambient() {
		return this.scopeConfig?.ambient ?? $ark.ambient;
	}
	aliasOf(ctx) {
		const alias = this.node("alias", { reference: ctx.id }, { reduced: true });
		if (!ctx.closes) alias.closes = false;
		return alias;
	}
	resolveContext(name, ctx, node2) {
		if (ctx.isReferencedById) {
			if (nodesById.get(node2.id) !== node2) node2 = withId(node2, ctx.id);
			publishNode(ctx, node2);
		} else nodesById.delete(ctx.id);
		return this.res[name] = node2;
	}
	resolvePending(name, pending) {
		if (inProgress.definitions && !isResolvable(pending)) {
			const waiting = nodesById.get(pending.id);
			if (hasArkKind(waiting, "context")) {
				pendingContexts.set(pending, waiting);
				nodesById.set(pending.id, waiting);
			}
			return this.node("alias", { reference: pending.id }, { reduced: true });
		}
		const ctx = nodesById.get(pending.id);
		const mark = $ark.reached?.mark();
		const unchecked = ownUnchecked((e) => {
			ctx.phase = "failed";
			ctx.error = e;
			nodesById.set(ctx.id, ctx);
			this.res[name] = ctx;
		}, uncheckedPending(), 1e400, () => unresolve(ctx));
		try {
			const resolution = resolving(() => this.resolveContext(name, ctx, resolveShallowAliases(pending)));
			$ark.reached?.store(mark, this.res, name);
			return resolution;
		} finally {
			unchecked[2] = uncheckedPending();
		}
	}
	maybeResolve(name) {
		const cached2 = this.res[name];
		if (cached2 && !hasArkKind(cached2, "context")) {
			$ark.reached?.cached(this.res, name);
			if (hasArkKind(cached2, "root") && cached2.topAlias) return this.resolvePending(name, cached2);
			return this.bindRef(cached2);
		}
		const mark = $ark.reached?.mark();
		const resolution = this.resolveUncached(name, cached2, mark);
		$ark.reached?.store(mark, this.res, name);
		return resolution;
	}
	resolveDefinition(name, ctx, mark) {
		if (ctx.phase === "resolving" || ctx.phase === "member") {
			reach(ctx);
			if (ctx.phase === "resolving") ctx.closes = true;
			return this.aliasOf(ctx);
		}
		if (ctx.phase === "failed") throw ctx.error;
		if (ctx.phase === "resolved") return this.aliasOf(ctx);
		registerParseContext(ctx).phase = "resolving";
		ctx.index = ctx.lowlink = openDefinitions.push(ctx) - 1;
		const membersStart = openMembers.length;
		const uncheckedStart = uncheckedPending();
		let node2;
		try {
			node2 = this.parseOpenDef(ctx.def, ctx);
		} catch (e) {
			for (const open of [ctx, ...openMembers.splice(membersStart)]) {
				open.phase = "unresolved";
				delete open.resolution;
				nodesById.delete(open.id);
			}
			throw e;
		} finally {
			openDefinitions.pop();
		}
		reach(ctx);
		if (ctx.lowlink < ctx.index && !node2.topAlias) {
			ctx.phase = "member";
			ctx.resolution = node2;
			openMembers.push(ctx);
			return this.aliasOf(ctx);
		}
		ctx.phase = "resolved";
		const component = [ctx];
		const fail = (e) => {
			for (const failed of component) {
				failed.phase = "failed";
				failed.error = e;
				nodesById.set(failed.id, failed);
				failed.$.res[failed.alias] = failed;
			}
		};
		try {
			const resolved = resolving(() => {
				if (ctx.lowlink === ctx.index) {
					const members = openMembers.splice(membersStart);
					component.push(...members);
					for (const member of members) {
						member.phase = "resolved";
						member.$.resolveContext(member.alias, member, member.resolution);
						$ark.reached?.store(mark, member.$.res, member.alias);
						delete member.resolution;
					}
				}
				const resolved2 = node2.topAlias ? this.resolvePending(name, this.res[name] = withId(node2, ctx.id)) : this.resolveContext(name, ctx, node2);
				if ($ark.cfg && !$ark.cfgFrozenBy && !inProgress.definitions) recordFirstType(resolved2, void 0, name);
				return resolved2;
			});
			if (uncheckedPending() > uncheckedStart) ownUnchecked(fail, uncheckedStart, uncheckedPending(), () => {
				for (const unchecked of component) unresolve(unchecked);
			});
			return resolved;
		} catch (e) {
			fail(e);
			throw e;
		}
	}
	resolveUncached(name, cached2, mark) {
		if (hasOwn(this.aliases, name)) $ark.reached?.alias(this, name);
		if (cached2) return this.resolveDefinition(name, cached2, mark);
		const isScopeAlias = hasOwn(this.aliases, name);
		let def = isScopeAlias ? this.aliases[name] : !isPrivateKey(name) && hasOwn(this.ambient, name) ? this.ambient[name] : void 0;
		if (!def) return this.maybeResolveSubalias(name);
		if (isScopeAlias && isThunk(def) && !(def instanceof LazyGenericRoot)) {
			const preparsed = this.preparseOwn(def, { alias: name });
			const ctx = registerParseContext(this.createParseCtx(preparsed));
			this.res[name] = ctx;
			ctx.phase = "resolving";
			try {
				def = defining(() => this.normValue(ctx.def));
			} catch (e) {
				if (ctx.aliases) {
					const retry = () => this.resolveRoot(name);
					for (const alias of ctx.aliases) alias.c.aliasResolve = retry;
				}
				nodesById.delete(ctx.id);
				throw e;
			} finally {
				delete this.res[name];
			}
			if (!hasArkKind(def, "generic") && !hasArkKind(def, "module")) {
				ctx.def = def;
				ctx.phase = "unresolved";
				this.res[name] = ctx;
				try {
					assertUnchecked();
				} catch (e) {
					if (ctx.aliases) {
						const retry = () => this.resolveRoot(name);
						for (const alias of ctx.aliases) alias.c.aliasResolve = retry;
					}
					nodesById.delete(ctx.id);
					throw e;
				}
				return this.maybeResolve(name);
			}
			nodesById.delete(ctx.id);
		} else def = this.normValue(def);
		if (hasArkKind(def, "generic")) {
			const generic = this.res[name] = this.bindRef(def);
			generic.alias ??= name;
			try {
				generic.baseInstance;
			} catch (e) {
				delete this.res[name];
				throw e;
			}
			return generic;
		}
		if (hasArkKind(def, "module")) {
			if (!def.root) throwParseError(writeMissingSubmoduleAccessMessage(name));
			return isScopeAlias ? this.res[name] = this.fin(this.bindRef(def.root)) : this.holdAmbient(name, this.fin(this.bindKw(def.root)));
		}
		return isScopeAlias ? this.res[name] = this.parse(def, { alias: name }) : this.holdAmbient(name, this.fin(this.bindKw(def)));
	}
	createParseCtx(input) {
		bootstrap();
		const ctx = input;
		ctx[arkKind] = "context";
		ctx.$ = this;
		ctx.id = input.id ?? registerNodeId(input.prefix);
		ctx.phase = "unresolved";
		return ctx;
	}
	traversal(root) {
		return new (rootApplyRuntimeOf(this.cfg)).Traversal(root, this.cfg);
	}
	import(...names) {
		return new RootModule(flatMorph(this.export(...names), (alias, value) => [`#${alias}`, value]));
	}
	unitFn;
	get precompilation() {
		return this.unitFn?.toString();
	}
	_exported;
	_exports;
	export(...names) {
		if (!this._exports) {
			const mark = $ark.reached?.mark();
			this._exports = {};
			try {
				for (const name of this.exportedNames) {
					const def = this.aliases[name];
					this._exports[name] = this._lazy ? this._lazy[name] : hasArkKind(def, "module") ? bindModule(def, this) : this.maybeResolve(name);
				}
				for (const name in this.aliases) if (!hasOwn(this._exports, name) && !hasArkKind(this.aliases[name], "module")) this.maybeResolve(name);
				this._exported = resolutionsOfModule(this, this._exports);
				Object.assign(this.res, this._exported);
				if (!this._lazy) {
					this.resolved = true;
					let uncompiled = Object.values(this._exported).some((resolution) => isNode(resolution) && resolution.hasAlias) || bindPrecompiledUnits ? this.references : [];
					if (canJit(this.cfg)) {
						if (uncompiled.some((node2) => node2.hasAlias)) this.unitFn = tryJit(() => precompile(uncompiled, this));
						else for (const name in this._exported) {
							const resolution = this._exported[name];
							if (hasArkKind(resolution, "root") && !resolution.unitFn) resolution.deferJit();
						}
					}
				}
			} catch (e) {
				this._exports = void 0;
				if (!this._lazy) this.resolved = false;
				throw e;
			}
			$ark.reached?.store(mark, this, "export");
		} else $ark.reached?.cached(this, "export");
		return new RootModule(flatMorph(names.length ? names : this.exportedNames, (_, name) => [name, hasOwn(this._exports, name) ? this._exports[name] : void 0]));
	}
	resolve(name) {
		return (this._lazy ?? this.export())[name];
	}
	/** the module `exportLazily` returns, once read */
	_lazy;
	exportLazily() {
		if (!this._lazy) {
			const exports = new RootModule({});
			const resolve = (name) => {
				const def = this.aliases[name];
				return hasArkKind(def, "module") ? bindModuleLazily(def, this) : finalizeExport(this, this.maybeResolve(name));
			};
			for (const name of this.exportedNames) defineLazily(exports, name, resolve, isFinalResolution);
			this._lazy = exports;
			this.resolved = true;
		}
		return this._lazy;
	}
	node = (kind, input, opts = {}) => {
		if (typeof input === "function" && isNode(input)) return input.kind === kind ? this.bindRef(input) : throwMismatchedNodeRootError(kind, input.kind);
		if (kind === "union") {
			const union = input;
			const branches = union.branches.flatMap((branch) => branch.is("union") ? branch.branches : branch);
			if (branches.length === 1) return this.bindRef(branches[0]);
			if (!union.ordered && !$ark.sets && branches.length > 1 && branches.some((branch) => branch.alters)) throwParseError(missingSetEngineMessage);
			input = {
				...input,
				branches
			};
		}
		if (kind === "unit" && Object.is(input.unit, -0)) input = {
			...input,
			unit: 0
		};
		bootstrap();
		const result = this.bindRef(parseNode({
			kind,
			def: input,
			$: this,
			id: opts.id,
			alias: opts.alias,
			reduced: opts.reduced
		}));
		if ($ark.cfg && !$ark.cfgFrozenBy && !inProgress.definitions && !inProgress.resolutions && hasArkKind(result, "root")) recordFirstType(result);
		return result;
	};
	parse = (def, opts = {}) => this.fin(this.parseDef(def, opts));
	/** parses a definition in this scope to a node */
	parseDef(def, opts = {}) {
		if (hasArkKind(def, "root") && isInstanceOf(def, BaseRoot)) return this.bindRef(def.internal);
		const ctxInputOrNode = this.preparseOwn(def, opts);
		if (hasArkKind(ctxInputOrNode, "root")) return this.bindRef(ctxInputOrNode);
		const ctx = registerParseContext(this.createParseCtx(ctxInputOrNode));
		let node2;
		try {
			node2 = this.parseOpenDef(def, ctx);
			node2 = resolving(() => {
				if (node2.topAlias && !inProgress.definitions) node2 = resolveShallowAliases(node2);
				if (ctx.isReferencedById) node2 = publishNode(ctx, withId(node2, ctx.id));
				else nodesById.delete(ctx.id);
				return node2;
			});
		} catch (e) {
			nodesById.delete(ctx.id);
			throw e;
		}
		if (!ctx.isReferencedAsThis || ctx.name) return node2;
		return printSelfAsThis(this.parseDef(def, {
			...opts,
			name: `${ctx.prefix}${hashOf(withoutHoleNames(node2.expression))}`
		}), node2);
	}
	/**
	* parses the definition `define` returns to the node of `id`, which what
	* `define` builds can reference before it returns, as a generic's function
	* body does by instantiating its generic with the args it was passed
	*/
	parseReturned(define, id) {
		const ctx = registerParseContext(this.createParseCtx({
			def: void 0,
			prefix: id,
			id
		}));
		try {
			let node2 = defining(() => this.parseDef(define()));
			return resolving(() => {
				if (!ctx.isReferencedById) {
					nodesById.delete(id);
					return node2;
				}
				if (node2.topAlias && !inProgress.definitions) node2 = resolveShallowAliases(node2);
				return publishNode(ctx, withId(node2, id));
			});
		} catch (e) {
			nodesById.delete(id);
			throw e;
		}
	}
	openSynthetic(name) {
		return registerParseContext(this.createParseCtx({
			def: void 0,
			prefix: "synthetic",
			...name && { name }
		}));
	}
	/** parses a definition in this scope while its aliases may still be open */
	parseOpenDef(def, ctx) {
		return defining(() => this.bindRef(this.parseOwn(def, ctx)));
	}
	fin(node2, jit = true) {
		if ((inProgress.definitions || inProgress.resolutions) && node2.hasAlias) return node2;
		if (node2.hasAlias) resolveReachedAliases(node2);
		if (node2.unitFn || !jit) {
			if ($ark.cfg && !$ark.cfgFrozenBy && !inProgress.definitions && !inProgress.resolutions) recordFirstType(node2);
			return node2;
		}
		const canCompile = !node2.unitFn && canJit(this.cfg);
		if ($ark.cfg && !$ark.cfgFrozenBy && !inProgress.definitions && !inProgress.resolutions) recordFirstType(node2);
		if (canCompile) node2.deferJit();
		return node2;
	}
	jit(node2) {
		tryJit(() => precompileRoot(node2, node2.hasAlias ? referencesThroughAliases(node2.references) : node2.references));
		if (node2.c.preJit) {
			if (Object.isExtensible(node2)) node2.allows = node2.c.preJit;
			node2.c.preJit = void 0;
		}
	}
};
var SchemaScope = class extends BaseScope {
	parseOwn(def, ctx) {
		return parseSchema(def, this, ctx.alias ? { alias: ctx.alias } : void 0);
	}
	preparseOwn(def, opts) {
		return hasArkKind(def, "root") ? def : {
			...opts,
			def,
			prefix: opts.alias ?? "schema"
		};
	}
	preparseEntry(k, v) {
		return [k, v];
	}
	normValue(v) {
		return v;
	}
};
var bindModuleLazily = function(module, $) {
	const bound = new RootModule({});
	const resolve = (k) => {
		const resolution = module[k];
		return hasArkKind(resolution, "module") ? bindModuleLazily(resolution, $) : finalizeExport($, $.bindRef(resolution));
	};
	for (const k in module) defineLazily(bound, k, resolve, isFinalResolution);
	return bound;
};
var isFinalResolution = (resolution) => !hasArkKind(resolution, "root") || isResolvable(resolution) && !uncheckedPending();
var finalizeExport = ($, resolution) => hasArkKind(resolution, "root") ? $.fin(resolution) : resolution;
var openDefinitions = [];
var openMembers = [];
var reach = function(ctx) {
	const referencer = openDefinitions[openDefinitions.length - 1];
	if (referencer && ctx.lowlink < referencer.lowlink) referencer.lowlink = ctx.lowlink;
};
var maybeResolveExport = function(exports, name) {
	if (!name.includes(".")) return;
	let resolution = exports;
	for (const k of name.split(".")) {
		if (!hasArkKind(resolution, "module")) return;
		resolution = resolution[k];
	}
	return hasArkKind(resolution, "root") || hasArkKind(resolution, "generic") ? resolution : void 0;
};
var addReferences = (base, references) => {
	for (const id in references) base[id] ??= references[id];
};
var resolutionsToJson = function(res) {
	return flatMorph(res, (k, v) => [k, hasArkKind(v, "root") || hasArkKind(v, "generic") ? v.json : hasArkKind(v, "module") ? resolutionsToJson(v) : throwInternalError(`Unexpected resolution ${printable(v)}`)]);
};
var resolvingAmbient = /* @__PURE__ */ new Set();
var whileResolvingAmbient = (name, fn) => {
	resolvingAmbient.add(name);
	try {
		return fn();
	} finally {
		resolvingAmbient.delete(name);
	}
};
var resolveAmbient = function(name) {
	if (resolvingAmbient.has(name)) return;
	return whileResolvingAmbient(name, () => {
		const ambient = $ark.ambient;
		const resolution = hasOwn(ambient, name) ? ambient[name] : maybeResolveSubalias(ambient, name);
		return hasArkKind(resolution, "module") ? resolution.root : hasArkKind(resolution, "root") ? resolution : void 0;
	});
};
ambientResolver.resolve = resolveAmbient;
var isPrivateKey = (key) => key[0] === "#";
var maybeResolveSubalias = function(base, name) {
	const dotIndex = name.indexOf(".");
	if (dotIndex === -1) return;
	const dotPrefix = name.slice(0, dotIndex);
	if (isPrivateKey(dotPrefix) || !hasOwn(base, dotPrefix)) return;
	const prefixSchema = base[dotPrefix];
	if (!hasArkKind(prefixSchema, "module")) return throwParseError(writeNonSubmoduleDotMessage(dotPrefix));
	const subalias = name.slice(dotIndex + 1);
	const resolution = !isPrivateKey(subalias) && hasOwn(prefixSchema, subalias) ? prefixSchema[subalias] : void 0;
	if (resolution === void 0) return maybeResolveSubalias(prefixSchema, subalias);
	if (hasArkKind(resolution, "root") || hasArkKind(resolution, "generic")) return resolution;
	if (hasArkKind(resolution, "module")) return resolution.root ?? throwParseError(writeMissingSubmoduleAccessMessage(name));
	throwInternalError(`Unexpected resolution for alias '${name}': ${printable(resolution)}`);
};
var rootSchemaScope = new SchemaScope({}, { name: "schema" }, true);
var bootstrapRootScope = () => {
	rootSchemaScope.export();
};
var resolutionsOfModule = function($, typeSet) {
	const result = {};
	for (const k in typeSet) {
		const v = typeSet[k];
		if (hasArkKind(v, "module")) {
			const prefixedResolutions = flatMorph(resolutionsOfModule($, v), (innerK, innerV) => [`${k}.${innerK}`, innerV]);
			Object.assign(result, prefixedResolutions);
		} else if (hasArkKind(v, "root") || hasArkKind(v, "generic")) result[k] = v;
		else throwInternalError(`Unexpected scope resolution ${printable(v)}`);
	}
	return result;
};
var writeNonSubmoduleDotMessage = (name) => `'${name}' must reference a module to be accessed using dot syntax`;
var writeMissingSubmoduleAccessMessage = (name) => `Reference to submodule '${name}' must specify an alias`;
var rootSchema = rootSchemaScope.schema;
var node = rootSchemaScope.node;
rootSchemaScope.defineSchema;
var genericNode = rootSchemaScope.generic;
var parseSchema = (schema, $, opts) => parseNodeSchema(schemaKindOf(schema), schema, $, opts);
var parseNodeSchema = function(kind, schema, $, opts) {
	if (isNode(schema) && !(kind === "sequence" && schema.isRoot())) return $.node(kind, schema.isRoot() ? schema.internal : schema, opts);
	const input = readers[kind](schema, $, opts);
	return isNode(input) ? $.node(input.kind, input, opts) : $.node(kind, withPrefixedMeta(input), opts);
};
var schemaKindOf = function(schema, allowedKinds) {
	const kind = discriminateRootKind(schema);
	if (allowedKinds && !allowedKinds.includes(kind)) return throwParseError(`Root of kind ${kind} should be one of ${allowedKinds}`);
	return kind;
};
var discriminateRootKind = function(schema) {
	if (hasArkKind(schema, "root")) return isInstanceOf(schema, BaseRoot) ? schema.kind : throwParseError(writeForeignArkMessage("A Type passed as a schema"));
	if (typeof schema === "string") return schema[0] === "$" ? "alias" : hasOwn(domainDescriptions, schema) ? "domain" : "proto";
	if (typeof schema === "function") return "proto";
	if (typeof schema !== "object" || schema === null) return throwParseError(writeInvalidSchemaMessage(schema));
	if ("morphs" in schema) return "morph";
	if ("branches" in schema || isArray(schema)) return "union";
	if ("unit" in schema) return "unit";
	if ("reference" in schema) return "alias";
	const schemaKeys = Object.keys(schema);
	if (schemaKeys.length === 0 || schemaKeys.some((k) => hasOwn(constraintKeys, k))) return "intersection";
	if ("proto" in schema) return "proto";
	if ("domain" in schema) return "domain";
	return throwParseError(writeInvalidSchemaMessage(schema));
};
var readConstraint = (kind) => (schema) => constraintInputOf(kind, schema === null ? { rule: null } : schema);
var readDateRange = function(kind) {
	return (schema) => {
		const rawRule = typeof schema === "object" && schema !== null && !(schema instanceof Date) ? schema.rule : schema;
		if (typeof rawRule !== "string" && (typeof rawRule !== "number" || Number.isNaN(rawRule)) && !(rawRule instanceof Date)) throwParseError(writeInvalidRangeRuleMessage(kind, rawRule));
		return constraintInputOf(kind, schema);
	};
};
var readProp = (schema, $) => ({
	...schema,
	value: parseSchema(schema.value, $)
});
var readers = {
	alias: function(schema, $, opts) {
		const input = typeof schema === "string" ? { reference: schema } : schema;
		if (opts?.reduced || !input.reference.startsWith("$")) return input;
		const registered = input.reference.startsWith("$ark.") ? nodesById.get(input.reference.slice(5)) : void 0;
		return hasArkKind(registered, "root") ? registered : $.resolveRoot(input.reference.slice(1));
	},
	domain: (schema) => typeof schema === "string" ? { domain: schema } : schema,
	proto: function(schema) {
		return typeof schema === "string" ? { proto: lookupBuiltinProto(schema, schema) } : typeof schema === "function" ? { proto: schema } : typeof schema.proto === "string" ? {
			...schema,
			proto: lookupBuiltinProto(schema.proto, schema)
		} : schema;
	},
	unit: (schema) => schema,
	union: function(schema, $) {
		const { branches, ...input } = isArray(schema) ? { branches: schema } : schema;
		return {
			...input,
			branches: branches.map((branch) => parseSchema(branch, $))
		};
	},
	morph: function(schema, $) {
		const { in: inSchema, morphs, ...input } = schema;
		const steps = liftArray(morphs).map((step) => typeof step === "function" ? step : parseSchema(step, $));
		return {
			...input,
			morphs: inSchema === void 0 ? steps : [parseSchema(inSchema, $), ...steps]
		};
	},
	intersection: function(schema, $) {
		const { structure, ...flattened } = schema;
		const structureSchema = structure ?? {};
		const input = /* @__PURE__ */ Object.create(null);
		for (const k of keysInParseOrder(flattened)) {
			const v = flattened[k];
			if (hasOwn(structureKeys, k)) {
				if (structure) throwParseError(`Flattened structure key ${k} cannot be specified alongside a root 'structure' key.`);
				structureSchema[k] = v;
			} else if (hasOwn(constraintKeys, k)) addConstraints(input, k, v, $);
			else if (k === "domain" || k === "proto") input[k] = parseNodeSchema(k, v, $);
			else input[k] = v;
		}
		if (hasArkKind(structureSchema, "constraint") || !isEmptyObject(structureSchema)) input.structure = parseNodeSchema("structure", structureSchema, $);
		return input;
	},
	structure: function(schema, $) {
		const input = /* @__PURE__ */ Object.create(null);
		for (const k of keysInParseOrder(schema)) {
			const v = schema[k];
			if (k === "sequence") input[k] = parseNodeSchema(k, v, $);
			else if (hasOwn(constraintKeys, k)) addConstraints(input, k, v, $);
			else input[k] = v;
		}
		return input;
	},
	required: readProp,
	optional: readProp,
	index: (schema, $) => ({
		...schema,
		signature: parseSchema(schema.signature, $),
		value: parseSchema(schema.value, $)
	}),
	sequence: function(schema, $) {
		if (!isExpandedSequenceSchema(schema)) return { variadic: parseSchema(schema, $) };
		const { prefix, defaultables, optionals, variadic, minVariadicLength, postfix, ...input } = schema;
		if (prefix?.length) input.prefix = prefix.map((e) => parseSchema(e, $));
		if (defaultables?.length) input.defaultables = defaultables.map(([e, value]) => [parseSchema(e, $), value]);
		if (optionals?.length) input.optionals = optionals.map((e) => parseSchema(e, $));
		if (variadic !== void 0) input.variadic = parseSchema(variadic, $);
		if (minVariadicLength) input.minVariadicLength = minVariadicLength;
		if (postfix?.length) input.postfix = postfix.map((e) => parseSchema(e, $));
		return input;
	},
	predicate: readConstraint("predicate"),
	divisor: readConstraint("divisor"),
	exactLength: readConstraint("exactLength"),
	max: readConstraint("max"),
	min: readConstraint("min"),
	maxLength: readConstraint("maxLength"),
	minLength: readConstraint("minLength"),
	before: readDateRange("before"),
	after: readDateRange("after"),
	notEqual: function(schema) {
		const input = constraintInputOf("notEqual", schema === null ? { rule: null } : schema);
		if ((typeof input.rule !== "number" || Number.isNaN(input.rule)) && (!(input.rule instanceof Date) || !isValidDate(input.rule))) throwParseError(`notEqual bound must be a number or Date (was ${printable(input.rule)})`);
		return input;
	},
	notEqualLength: readConstraint("notEqualLength"),
	pattern: readConstraint("pattern")
};
var lookupBuiltinProto = (name, schema) => hasOwn(builtinConstructors, name) ? builtinConstructors[name] : throwParseError(writeInvalidSchemaMessage(schema));
var addConstraints = function(input, kind, schema, $) {
	const items = isArray(schema) ? schema : [schema];
	for (const item of items) {
		const constraint = parseNodeSchema(kind, item, $);
		if (constraint.isRoot()) continue;
		const ck = constraint.kind;
		if (constraint.canStack()) input[ck] = input[ck] ? [...input[ck], constraint] : [constraint];
		else if (input[ck]) {
			const merged = input[ck].intersect(constraint);
			if (merged instanceof Disjoint) return merged.throw();
			if (merged) input[ck] = merged;
		} else input[ck] = constraint;
	}
};
var isExpandedSequenceSchema = function(schema) {
	return hasDomain(schema, "object") && !isArray(schema) && !isNode(schema) && ("variadic" in schema || "prefix" in schema || "defaultables" in schema || "optionals" in schema || "postfix" in schema || "minVariadicLength" in schema);
};
var keysInParseOrder = (schema) => Object.keys(schema).sort(compareInnerKeys);
var withPrefixedMeta = function(input) {
	let meta;
	let rest;
	for (const k in input) {
		if (!k.startsWith("meta.")) continue;
		rest ??= { ...input };
		meta ??= typeof input.meta === "string" ? { description: input.meta } : input.meta ? { ...input.meta } : {};
		meta[k.slice(5)] = input[k];
		delete rest[k];
	}
	return rest ? {
		...rest,
		meta
	} : input;
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-QZEMLHND.js
var preferredUnitFor = (winnerUnit, otherUnit) => isCustomBoundUnit(winnerUnit) ? winnerUnit : isCustomBoundUnit(otherUnit) ? otherUnit : winnerUnit ?? otherUnit;
var withPreferredUnit = function(winner, other, ctx) {
	const target = winner;
	if (!isKeyOf(target.kind, boundUnitKeys)) return winner;
	const winnerUnit = boundUnitOf(target);
	const unit2 = preferredUnitFor(winnerUnit, boundUnitOf(other));
	if (sameBoundUnit(unit2, winnerUnit)) return winner;
	return ctx.$.node(target.kind, {
		...target.inner,
		unit: unit2,
		meta: target.meta
	}, { reduced: true });
};
var stricter = (l, r, ctx) => r.isStricterThan(l) ? withPreferredUnit(r, l, ctx) : withPreferredUnit(l, r, ctx);
var excludeFromBound = function(bound, notEqual2, ctx) {
	const value = notEqual2.rule.valueOf();
	const unit2 = isKeyOf(bound.kind, boundUnitKeys) ? preferredUnitFor(boundUnitOf(bound), notEqual2.unit) : void 0;
	return value === bound.numRule ? bound.exclusive ? withPreferredUnit(bound, notEqual2, ctx) : bound.kind === "after" && value >= 864e13 || bound.kind === "before" && value <= -864e13 ? Disjoint.init("range", bound, notEqual2) : ctx.$.node(bound.kind, constraintInputOf(bound.kind, {
		rule: bound.rule,
		exclusive: true,
		...unit2 ? { unit: unit2 } : {}
	})) : value > bound.numRule === (bound.limitKind === "upper") ? withPreferredUnit(bound, notEqual2, ctx) : null;
};
var pattern = {
	reduce: (inner, $) => $ark.patterns?.reducePattern(inner, $),
	intersections: {
		pattern: (l, r, ctx) => $ark.patterns?.intersectPatterns(l, r, ctx) ?? null,
		exactLength: (l, r) => $ark.patterns?.intersectLength(l, r) ?? null,
		maxLength: (l, r) => $ark.patterns?.intersectLength(l, r) ?? null,
		minLength: (l, r) => $ark.patterns?.intersectLength(l, r) ?? null,
		notEqualLength: (l, r) => $ark.patterns?.intersectLength(l, r) ?? null
	}
};
var divisor = {
	reduce: (inner, $) => inner.rule < 0 ? $.node("divisor", { rule: -inner.rule }) : void 0,
	intersections: {
		divisor: function(l, r, ctx) {
			const rule = leastCommonMultipleOf(l.rule, r.rule);
			return rule === void 0 ? ctx.$.node("unit", { unit: 0 }) : ctx.$.node("divisor", { rule });
		},
		notEqual: (divisor2, notEqual2) => divisor2.tAllows(notEqual2.numRule) ? null : divisor2
	}
};
var leastCommonMultipleOf = function(l, r) {
	const lBig = BigInt(Math.abs(l));
	const rBig = BigInt(Math.abs(r));
	const multiple = lBig / greatestCommonDivisorOf(lBig, rBig) * rBig;
	const rounded = Number(multiple);
	return Number.isFinite(rounded) && BigInt(rounded) === multiple ? rounded : void 0;
};
var greatestCommonDivisorOf = (l, r) => {
	while (r !== 0n) [l, r] = [r, l % r];
	return l;
};
var exactLength = { intersections: {
	exactLength: function(l, r, ctx) {
		return l.rule === r.rule ? withPreferredUnit(l, r, ctx) : Disjoint.init("unit", ctx.$.node("unit", { unit: l.rule }), ctx.$.node("unit", { unit: r.rule }), { path: ["length"] });
	},
	notEqualLength: function(exactLength2, notEqualLength2, ctx) {
		return exactLength2.rule === notEqualLength2.rule ? Disjoint.init("range", exactLength2, notEqualLength2) : withPreferredUnit(exactLength2, notEqualLength2, ctx);
	},
	minLength: function(exactLength2, minLength2, ctx) {
		return exactLength2.rule >= minLength2.rule ? withPreferredUnit(exactLength2, minLength2, ctx) : Disjoint.init("range", exactLength2, minLength2);
	},
	maxLength: function(exactLength2, maxLength2, ctx) {
		return exactLength2.rule <= maxLength2.rule ? withPreferredUnit(exactLength2, maxLength2, ctx) : Disjoint.init("range", exactLength2, maxLength2);
	}
} };
var max = { intersections: {
	max: stricter,
	min: function(max2, min2, ctx) {
		return max2.overlapsRange(min2) ? max2.overlapIsUnit(min2) ? ctx.$.node("unit", { unit: max2.rule }) : null : Disjoint.init("range", max2, min2);
	},
	notEqual: excludeFromBound
} };
var min = { intersections: {
	min: stricter,
	notEqual: excludeFromBound
} };
var notEqual = { intersections: { notEqual: (l, r, ctx) => l.equals(r) ? withPreferredUnit(l, r, ctx) : null } };
var notEqualLength = {
	reduce: (inner, $) => inner.rule === 0 ? $.node("minLength", {
		rule: 1,
		...inner.unit ? { unit: inner.unit } : {}
	}) : void 0,
	intersections: { notEqualLength: (l, r, ctx) => l.rule === r.rule ? withPreferredUnit(l, r, ctx) : null }
};
var maxLength = {
	reduce: (inner, $) => inner.rule === 0 ? $.node("exactLength", inner) : void 0,
	intersections: {
		maxLength: stricter,
		minLength: function(max2, min2, ctx) {
			if (!max2.overlapsRange(min2)) return Disjoint.init("range", max2, min2);
			if (!max2.overlapIsUnit(min2)) return null;
			const unit2 = preferBoundUnit(max2.unit, min2.unit);
			return ctx.$.node("exactLength", {
				rule: max2.rule,
				...unit2 ? { unit: unit2 } : {}
			});
		},
		notEqualLength: excludeFromBound
	}
};
var minLength = {
	reduce: (inner) => inner.rule === 0 ? $ark.kw.unknown : void 0,
	intersections: {
		minLength: stricter,
		notEqualLength: excludeFromBound
	}
};
var before = { intersections: {
	before: stricter,
	after: function(before2, after2, ctx) {
		return before2.overlapsRange(after2) ? before2.overlapIsUnit(after2) ? ctx.$.node("unit", { unit: before2.rule }) : null : Disjoint.init("range", before2, after2);
	},
	notEqual: excludeFromBound
} };
var after = { intersections: {
	after: stricter,
	notEqual: excludeFromBound
} };
var predicate = { intersections: { predicate: () => null } };
var basisOf = (inner) => inner.proto ?? inner.domain;
var asOptionalDisjoint = (disjoint) => new Disjoint(...disjoint.map((entry) => ({
	...entry,
	optional: true
})));
var intersectConstraints = function(s) {
	const head = s.r.shift();
	if (!head) {
		if (s.kind === "intersection" && $ark.patterns && s.l.length >= 2) $ark.patterns.pruneRedundantPatterns(s.l);
		let result = s.l.length === 0 && s.kind === "structure" && (!s.baseInner.undeclared || s.baseInner.undeclared === "ignore") ? $ark.kw.unknown.internal : s.l.length === 0 && s.kind === "intersection" && basisOf(s.baseInner) ? basisOf(s.baseInner) : s.ctx.$.node(s.kind, Object.assign(s.baseInner, unflattenConstraints(s.l)), { reduced: true });
		if (s.roots.length && result.is("structure")) result = s.ctx.$.node("intersection", { structure: result });
		for (const root of s.roots) {
			result = intersectOrPipeNodes(root, result, s.ctx);
			if (result instanceof Disjoint) return asOptionalDisjoint(result);
		}
		return result;
	}
	let matched = false;
	const headKey = head.key;
	for (let i = 0; i < s.l.length; i++) {
		const key = s.l[i].key;
		if (key !== headKey && key !== void 0 && headKey !== void 0) continue;
		const result = intersectOrPipeNodes(s.l[i], head, s.ctx);
		if (result === null) continue;
		if (result instanceof Disjoint) return s.derivedR?.has(head) || s.derivedL?.has(s.l[i]) ? asOptionalDisjoint(result) : result;
		if (result.isRoot()) {
			s.roots.push(result);
			if (s.kind === "structure" && s.baseInner.undeclared === "reject" && head.is("sequence") && result.branches.some((branch) => branch.is("intersection") && branch.structure?.sequence)) s.l[i] = s.ctx.$.node("sequence", { variadic: $ark.kw.unknown.internal });
			else s.l.splice(i, 1);
			return intersectConstraints(s);
		}
		const isNarrowedRefinement = s.kind === "intersection" && result !== s.l[i] && result !== head;
		if (matched || isNarrowedRefinement) {
			s.l.splice(i--, 1);
			if (!s.l.includes(result)) {
				if (result !== head || s.derivedR?.has(head)) (s.derivedR ??= /* @__PURE__ */ new Set()).add(result);
				s.r.push(result);
			}
		} else {
			if (result !== s.l[i]) (s.derivedL ??= /* @__PURE__ */ new Set()).add(result);
			s.l[i] = result;
			if (s.kind === "intersection") for (const node2 of s.l[i].impliedBy ?? []) {
				(s.derivedR ??= /* @__PURE__ */ new Set()).add(node2);
				appendUnique(s.r, node2);
			}
		}
		matched = true;
	}
	if (!matched) {
		(s.derivedL ??= /* @__PURE__ */ new Set()).add(head);
		s.l.push(head);
	}
	if (s.kind === "intersection") {
		if (head.impliedBy) {
			const headDerived = s.derivedR?.has(head);
			for (const node2 of head.impliedBy) {
				if (headDerived) (s.derivedR ??= /* @__PURE__ */ new Set()).add(node2);
				appendUnique(s.r, node2);
			}
		}
	}
	return intersectConstraints(s);
};
var flattenConstraints = function(inner) {
	return Object.entries(inner).flatMap(([k, v]) => k in constraintKeys ? v : []).sort((l, r) => l.precedence < r.precedence ? -1 : l.precedence > r.precedence ? 1 : l.kind === "predicate" && r.kind === "predicate" ? 0 : compareSiblings(l, r));
};
var flattenedByInner = /* @__PURE__ */ new WeakMap();
var flattenInner = function(inner) {
	let flattened = flattenedByInner.get(inner);
	if (!flattened) flattenedByInner.set(inner, flattened = flattenConstraints(inner));
	return [...flattened];
};
var sortSiblings = function(nodes) {
	for (let i = 1; i < nodes.length; i++) if (compareSiblings(nodes[i - 1], nodes[i]) > 0) return [...nodes].sort(compareSiblings);
	return nodes;
};
var compareSiblings = function(l, r) {
	return l.is("required") || l.is("optional") ? compareKeys(l.key, r.key) || compareHashes(l.hash, r.hash) : l.kind < r.kind ? -1 : l.kind > r.kind ? 1 : l.is("alias") ? compareAliases(l, r) : compareHashes(l.hash, r.hash);
};
var compareAliases = function(l, r) {
	if (!l.operands || !r.operands) return l.operands ? 1 : r.operands ? -1 : compareHashes(l.hash, r.hash);
	if (l.operator !== r.operator) return l.operator < r.operator ? -1 : 1;
	const lOperands = sortSiblings(l.operands);
	const rOperands = sortSiblings(r.operands);
	for (let i = 0; i < lOperands.length && i < rOperands.length; i++) {
		const order = compareSiblings(lOperands[i], rOperands[i]);
		if (order) return order;
	}
	return lOperands.length - rOperands.length || compareHashes(l.hash, r.hash);
};
var compareHashes = function(l, r) {
	if (l.includes("$ark")) {
		let i = 0;
		while (i < l.length && l[i] === r[i]) i++;
		const reference = sharedReference.exec(l.slice(0, i));
		if (reference) {
			l = padCounters(l.slice(reference.index));
			r = padCounters(r.slice(reference.index));
		}
	}
	return l < r ? -1 : 1;
};
var sharedReference = /[^\\]"\$ark\d*\.[\w$&<=>]*$/;
var padCounters = (reference) => reference.replace(counter, padCounter);
var counter = /\$\d+|\d+(?![\w$])/g;
var padCounter = (digits) => digits[0] === "$" ? `$${digits.slice(1).padStart(16, "0")}` : digits.padStart(16, "0");
var compareKeys = (l, r) => typeof l === "symbol" ? typeof r === "symbol" ? 0 : 1 : typeof r === "symbol" ? -1 : l === r ? 0 : l < r ? -1 : 1;
var unflattenConstraints = function(constraints) {
	const inner = {};
	for (const constraint of constraints) if (constraint.canStack()) inner[constraint.kind] = append(inner[constraint.kind], constraint);
	else {
		if (inner[constraint.kind]) return throwInternalError(`Unexpected intersection of closed refinements of kind ${constraint.kind}`);
		inner[constraint.kind] = constraint;
	}
	return inner;
};
var defineRightwardIntersections = (kind, implementation) => flatMorph(schemaKindsRightOf(kind), (i, kind2) => [kind2, implementation]);
var neverIfDisjoint = (result) => result instanceof Disjoint ? $ark.kw.never.internal : result;
var resolutionOf = (node2) => node2.is("alias") ? node2.resolution : node2;
var intersectedOperandsOf = (node2) => node2.is("alias") && node2.operands && node2.operator === "&" ? node2.operands : [node2];
var operate = function(l, r, ctx) {
	if (ctx.pipe) return ctx.$.lazilyResolve(() => neverIfDisjoint(intersectOrPipeNodes(resolutionOf(l), resolutionOf(r), ctx)), `${identityOf(l)}=>${identityOf(r)}`, "=>", [l, r]);
	const operandsByIdentity = {};
	for (const operand of [...intersectedOperandsOf(l), ...intersectedOperandsOf(r)]) {
		const identity = identityOf(operand);
		if (!operandsByIdentity[identity]?.is("alias")) operandsByIdentity[identity] = operand;
	}
	const identities = Object.keys(operandsByIdentity).sort((l2, r2) => padCounters(l2) < padCounters(r2) ? -1 : 1);
	if (identities.length === 1) return operandsByIdentity[identities[0]];
	const operands = identities.map((identity) => operandsByIdentity[identity]);
	return ctx.$.lazilyResolve(() => {
		let result = resolutionOf(operands[0]);
		for (let i = 1; i < operands.length && !(result instanceof Disjoint); i++) result = intersectOrPipeNodes(result, resolutionOf(operands[i]), ctx);
		return neverIfDisjoint(result);
	}, identities.join("&"), "&", operands);
};
var alias = { intersections: {
	alias: operate,
	...defineRightwardIntersections("alias", function(l, r, ctx) {
		if (r.isUnknown()) return l;
		if (r.isNever()) return r;
		if (!r.overlaps($ark.kw.object) && isResolvable(l)) return intersectOrPipeNodes(l.resolution, r, ctx);
		return operate(l, r, ctx);
	})
} };
var domain = { intersections: { domain: function(l, r, ctx) {
	return l.domain !== "number" || r.domain !== "number" ? Disjoint.init("domain", l, r) : isNumberSubdomainOf(l, r) ? l : isNumberSubdomainOf(r, l) ? r : ctx.$.node("domain", {
		domain: "number",
		numberAllowsNaN: false,
		numberAllowsInfinity: false
	});
} } };
var isNumberSubdomainOf = (l, r) => (r.numberAllowsNaN || !l.numberAllowsNaN) && (r.numberAllowsInfinity || !l.numberAllowsInfinity);
var intersection = {
	sort: function(inner) {
		if (inner.pattern) inner.pattern = sortSiblings(inner.pattern);
		if (inner.notEqual) inner.notEqual = sortExcluded(inner.notEqual);
		if (inner.notEqualLength) inner.notEqualLength = sortExcluded(inner.notEqualLength);
	},
	reduce: function(inner, $) {
		return intersectIntersections({}, inner, {
			$,
			invert: false,
			pipe: false
		});
	},
	intersections: {
		intersection: (l, r, ctx) => intersectIntersections(l.inner, r.inner, ctx, flattenInner),
		...defineRightwardIntersections("intersection", function(l, r, ctx) {
			if (l.children.length === 0) return r;
			const { domain: domain2, proto: proto3, ...lInnerConstraints } = l.inner;
			const lBasis = proto3 ?? domain2;
			if (!lBasis) {
				const disjoint = disjointFromImplied(l.children, r, ctx);
				if (disjoint) return disjoint;
			}
			const basis = lBasis ? intersectOrPipeNodes(lBasis, r, ctx) : r;
			return basis instanceof Disjoint ? basis : l?.basis?.equals(basis) ? l : l.$.node("intersection", {
				...lInnerConstraints,
				[basis.kind]: basis
			}, { reduced: true });
		})
	}
};
var sortExcluded = (nodes) => [...nodes].sort((l, r) => l.rule.valueOf() - r.rule.valueOf());
var constrainIntersection = function(l, inner, $) {
	const result = intersectIntersections(l.inner, inner, {
		$,
		invert: false,
		pipe: false
	});
	if (result instanceof Disjoint) return result;
	return disjointOf(result) ?? (l.equals(result) && listsKeysAlike(l, result) && sameBoundUnits(l, result) ? l : result);
};
var intersectIntersections = function(l, r, ctx, flatten = flattenConstraints) {
	const baseInner = {};
	const lBasis = l.proto ?? l.domain;
	const rBasis = r.proto ?? r.domain;
	const basisResult = lBasis ? rBasis ? intersectOrPipeNodes(lBasis, rBasis, ctx) : lBasis : rBasis;
	if (basisResult instanceof Disjoint) return basisResult;
	if (basisResult) baseInner[basisResult.kind] = basisResult;
	const lConstraints = flatten(l);
	const rConstraints = flatten(r);
	if (lBasis ? !rBasis : rBasis) {
		const disjoint = lBasis ? disjointFromImplied(rConstraints, lBasis, ctx)?.invert() : disjointFromImplied(lConstraints, rBasis, ctx);
		if (disjoint) return disjoint;
	}
	const roots = [];
	if ($ark.patterns) {
		const isSingle = !lBasis && !lConstraints.length;
		for (const constraints of [lConstraints, rConstraints]) for (let i = 0; i < constraints.length; i++) {
			const c = constraints[i];
			if (!c.is("pattern")) continue;
			const root = $ark.patterns.reducePatternToRoot(c, ctx.$);
			if (!root) continue;
			constraints.splice(i--, 1);
			if (root.isUnknown()) continue;
			if (isSingle && root.isNever()) return root;
			roots.push(root);
		}
	}
	return intersectConstraints({
		kind: "intersection",
		baseInner,
		l: lConstraints,
		r: rConstraints,
		roots,
		ctx
	});
};
var disjointFromImplied = function(constraints, basis, ctx) {
	for (const constraint of constraints) {
		if (!constraint.implied) continue;
		const result = intersectOrPipeNodes(constraint.implied, basis, ctx);
		if (result instanceof Disjoint) return result;
	}
};
var morph = { intersections: {
	morph: function(l, r, ctx) {
		assertEqualMorphs(l, r);
		const headTersection = l.head ? r.head ? intersectOrPipeNodes(l.head, r.head, ctx) : l.head : r.head;
		if (headTersection instanceof Disjoint) return headTersection;
		const baseInner = {
			...l.inner,
			morphs: l.piped
		};
		if (l.declaredIn || r.declaredIn) {
			const declaredIn = intersectOrPipeNodes(l._in, r._in, ctx);
			if (declaredIn instanceof Disjoint) return declaredIn.throw();
			else baseInner.declaredIn = declaredIn;
		}
		if (l.declaredOut || r.declaredOut) {
			const declaredOut = intersectOrPipeNodes(l._out, r._out, ctx);
			if (declaredOut instanceof Disjoint) return declaredOut.throw();
			else baseInner.declaredOut = declaredOut;
		}
		if (!headTersection) return ctx.$.node("morph", baseInner);
		return headTersection.distribute((headBranch) => ctx.$.node("morph", {
			...baseInner,
			morphs: [headBranch, ...l.piped]
		}), (branches) => ctx.$.node("union", { branches }));
	},
	...defineRightwardIntersections("morph", function(l, r, ctx) {
		const headTersection = l.head ? intersectOrPipeNodes(l.head, r, ctx) : r;
		if (headTersection instanceof Disjoint) return headTersection;
		const declaredIn = l.declaredIn ? intersectOrPipeNodes(l.declaredIn, r, ctx) : void 0;
		if (declaredIn instanceof Disjoint) return declaredIn;
		return (l.head ? headTersection.equals(l.head) : headTersection.isUnknown()) && (!declaredIn || declaredIn.equals(l.declaredIn)) ? l : ctx.$.node("morph", {
			...l.inner,
			...declaredIn && { declaredIn },
			morphs: [headTersection, ...l.piped]
		});
	})
} };
var assertEqualMorphs = (l, r) => {
	if (!l.sameMorphs(r)) throwParseError(writeMorphIntersectionMessage(l.expression, r.expression));
};
var writeMorphIntersectionMessage = function(lDescription, rDescription) {
	return `The intersection of distinct morphs at a single path is indeterminate:
Left: ${lDescription}
Right: ${rDescription}
To apply both, pipe one to the other instead, e.g. with .to().`;
};
var proto = { intersections: {
	proto: function(l, r) {
		return l.proto === Date && r.proto === Date ? l.dateAllowsInvalid ? r : l : constructorExtends(l.proto, r.proto) ? l : constructorExtends(r.proto, l.proto) ? r : Disjoint.init("proto", l, r);
	},
	domain: (proto3, domain2) => domain2.domain === "object" ? proto3 : Disjoint.init("domain", $ark.kw.object.internal, domain2)
} };
var unionImplementation = {
	sort: (inner) => {
		if (!inner.ordered) inner.branches = sortSiblings(inner.branches);
	},
	reduce: function(inner, $) {
		const reducedBranches = reduceBranches({
			...inner,
			branches: mergeMorphBranches(inner.branches, $)
		});
		if (reducedBranches.length === 1) return reducedBranches[0];
		if (!inner.ordered && isUnknownUnion(reducedBranches)) return $.node("intersection", {}, { reduced: true });
		if (reducedBranches.length === inner.branches.length) return;
		return $.node("union", {
			...inner,
			branches: reducedBranches
		}, { reduced: true });
	},
	intersections: {
		union: function(l, r, ctx) {
			let resultBranches;
			if (l.ordered) {
				if (r.ordered) throwParseError(writeOrderedIntersectionMessage(l.expression, r.expression));
				resultBranches = intersectBranches(r.branches, l.branches, ctx);
				if (resultBranches instanceof Disjoint) resultBranches.invert();
			} else resultBranches = intersectBranches(l.branches, r.branches, ctx);
			if (resultBranches instanceof Disjoint) return resultBranches;
			return ctx.$.node("union", unionInner(resultBranches, l.ordered || r.ordered));
		},
		...defineRightwardIntersections("union", function(l, r, ctx) {
			const branches = intersectBranches(l.branches, [r], ctx);
			if (branches instanceof Disjoint) return branches;
			if (branches.length === 1) return branches[0];
			return ctx.$.node("union", unionInner(branches, l.ordered));
		})
	}
};
var unionInner = (branches, ordered) => ordered ? {
	branches,
	ordered: true
} : { branches };
var isCaseUnit = (node2) => !isDate(node2.unit) && !Number.isNaN(node2.unit);
var isUndefinedCase = (k) => k === "undefined" || k === "\"undefined\"";
var isUnitCaseAt = (depth) => (node2) => node2.is("unit") && isCaseUnit(node2) && !(depth && isUndefinedCase(node2.jsUnit));
var discriminateUnion = function(node2) {
	if (node2.branches.length < 2) return null;
	if (node2.unitBranches.length === node2.branches.length) {
		if (!node2.unitBranches.every((n) => isCaseUnit(n._in))) return null;
		return {
			kind: "unit",
			path: [],
			pathStr: "data",
			cases: flatMorph(node2.unitBranches, (i, n) => [`${n._in.jsUnit}`, n.is("morph") ? n : true])
		};
	}
	let candidates = !node2.ordered && node2.branches.length >= 16 ? fastCoveringCandidates(node2.branches) : void 0;
	if (!candidates && node2.branches.length >= 16 && hasNoObjectDiscriminant(node2.branches)) return null;
	if (!candidates) {
		candidates = [];
		for (let lIndex = 0; lIndex < node2.branches.length - 1; lIndex++) {
			const l = node2.branches[lIndex];
			for (let rIndex = lIndex + 1; rIndex < node2.branches.length; rIndex++) {
				const r = node2.branches[rIndex];
				const result = intersectNodesRoot(l._in, r._in, l.$);
				if (!(result instanceof Disjoint)) continue;
				for (const entry of result) {
					if (!entry.kind || entry.optional) continue;
					if (entry.kind === "union") {
						addUnitCases(candidates, entry, lIndex, rIndex);
						continue;
					}
					if (entry.kind !== "domain" && entry.kind !== "unit") continue;
					const lSerialized = serializedCaseOf(entry.kind, entry.l);
					const rSerialized = serializedCaseOf(entry.kind, entry.r);
					if (!lSerialized || !rSerialized || entry.path.length && (isUndefinedCase(lSerialized) || isUndefinedCase(rSerialized))) continue;
					const { cases: cases2 } = candidateAt(candidates, entry.kind, entry.path);
					addCase(cases2, lSerialized, lIndex, entry.l);
					addCase(cases2, rSerialized, rIndex, entry.r);
				}
			}
		}
		for (const candidate of candidates) {
			const seen = branchesHeldBy(candidate);
			for (let i = 0; i < node2.branches.length; i++) {
				if (seen.has(i)) continue;
				for (const [k, condition] of casesHeldAt(node2.branches[i], candidate)) addCase(candidate.cases, k, i, condition);
			}
		}
	}
	const viableCandidates = node2.ordered ? viableOrderedCandidates(candidates, node2.branches) : candidates;
	if (!viableCandidates.length) return null;
	const ctx = createCaseResolutionContext(viableCandidates, node2);
	const cases = {};
	let members;
	for (const k in ctx.best.cases) {
		const resolution = resolveCase(ctx, k);
		if (resolution === null) {
			cases[k] = true;
			continue;
		}
		if (resolution.length === node2.branches.length) return null;
		if (node2.ordered) resolution.sort((l, r) => l.originalIndex - r.originalIndex);
		const branches = resolution.map((entry) => entry.branch);
		const alreadyReduced = !node2.ordered && !ctx.defaultPairs.length && branches.length > 1 && allSameAtPath(node2.branches, ctx.best.cases[k].branchIndices, ctx.location.path);
		const caseNode = branches.length === 1 ? branches[0] : node2.$.node("union", unionInner(branches, node2.ordered), alreadyReduced ? { reduced: true } : void 0);
		node2.caseNodes.push(caseNode);
		cases[k] = caseNode;
		const branch = node2.branches[resolution[0].originalIndex];
		if (branches.length === 1 && branch.hasAlias) (members ??= {})[k] = branch;
	}
	if (ctx.defaultPairs.length) {
		const branches = ctx.defaultPairs.map((entry) => entry.branch);
		cases.default = node2.$.node("union", unionInner(branches, node2.ordered), { reduced: true });
		node2.caseNodes.push(cases.default);
	}
	return Object.assign(ctx.location, { cases }, members && { members }, ctx.ownEnumerableDefault && cases.default && cases.default !== true && { ownEnumerableDefault: true });
};
var serializedCaseOf = function(kind, condition) {
	return kind === "domain" ? `"${typeof condition === "string" ? condition : condition.domain}"` : isCaseUnit(condition) ? condition.jsUnit : void 0;
};
var candidateAt = function(candidates, kind, path) {
	let candidate = candidates.find((d) => arrayEquals(d.path, path) && d.kind === kind);
	if (!candidate) candidates.push(candidate = {
		kind,
		cases: {},
		path
	});
	return candidate;
};
var addUnitCases = function(candidates, entry, lIndex, rIndex) {
	const isCase = isUnitCaseAt(entry.path.length);
	if (!entry.l.every(isCase) || !entry.r.every(isCase)) return;
	const candidate = candidateAt(candidates, "unit", entry.path);
	for (const unit2 of entry.l) addCase(candidate.cases, unit2.jsUnit, lIndex, unit2);
	for (const unit2 of entry.r) addCase(candidate.cases, unit2.jsUnit, rIndex, unit2);
};
var casesHeldAt = function(branch, { kind, path }) {
	let value = branch._in;
	for (const k of path) {
		const prop = typeof k === "number" || !value.is("intersection") ? void 0 : value.structure?.byKey[k];
		if (!prop?.required) return [];
		value = prop.value;
	}
	const values = value.branches;
	if (kind === "unit") return values.every(isUnitCaseAt(path.length)) ? values.map((unit2) => [unit2.jsUnit, unit2]) : [];
	const domains = new Set(values.map(domainCaseOf));
	if (domains.size !== 1) return [];
	const [domain2] = domains;
	if (!domain2 || path.length && domain2 === "undefined") return [];
	return [domainCase(value, domain2)];
};
var domainCase = function(node2, domain2) {
	return [`"${domain2}"`, node2.is("domain") ? node2 : domain2 === "undefined" || domain2 === "null" || domain2 === "boolean" ? domain2 : $ark.kw[domain2]];
};
var domainCaseOf = function(node2) {
	if (node2.is("unit")) return node2.domain;
	if (node2.is("domain")) return node2.domain;
	const basis = node2.is("intersection") ? node2.basis : null;
	return basis?.is("domain") ? basis.domain : basis?.is("proto") ? "object" : void 0;
};
var addCase = function(cases, k, branchIndex, condition) {
	const existing = cases[k];
	if (existing) {
		const indices = existing.branchIndices;
		if (existing.seen) {
			if (!existing.seen.has(branchIndex)) {
				existing.seen.add(branchIndex);
				indices.push(branchIndex);
			}
		} else if (!indices.includes(branchIndex)) {
			indices.push(branchIndex);
			if (indices.length >= 8) existing.seen = new Set(indices);
		}
	} else cases[k] = {
		branchIndices: [branchIndex],
		condition
	};
};
var isOrdinaryProto = (node2) => node2.is("proto") && !!node2.builtinName && node2.proto[Symbol.hasInstance] === ordinaryHasInstance;
var isObjectIntersection = function(node2) {
	return node2.is("intersection") && !node2.hasAlias && (node2.basis === null ? node2.structure !== void 0 : node2.basis.is("domain") && node2.basis.domain === "object" || isOrdinaryProto(node2.basis));
};
var allSameAtPath = function(branches, branchIndices, path) {
	if (path.length !== 1 || typeof path[0] === "number") return false;
	const key = path[0];
	const first = branches[branchIndices[0]];
	if (!isObjectIntersection(first)) return false;
	const firstProp = first.structure?.byKey[key];
	if (!firstProp?.required) return false;
	const targetHash = firstProp.hash;
	for (let i = 1; i < branchIndices.length; i++) {
		const b = branches[branchIndices[i]];
		if (!isObjectIntersection(b)) return false;
		const prop = b.structure?.byKey[key];
		if (!prop?.required || prop.hash !== targetHash) return false;
	}
	return true;
};
var strictDomainCaseOf = function(node2, hasPath) {
	if (node2.hasAlias) return;
	let domain2;
	for (const v of node2.branches) {
		if (v.is("proto") && !isOrdinaryProto(v)) return;
		if (v.is("intersection") && v.basis?.is("proto") && !isOrdinaryProto(v.basis)) return;
		const d = domainCaseOf(v);
		if (!d || hasPath && d === "undefined") return;
		if (domain2 === void 0) domain2 = d;
		else if (domain2 !== d) return;
	}
	return domain2 && domainCase(node2, domain2);
};
var fastCoveringCandidates = function(branches) {
	let allObject = true;
	let domainCovering = true;
	const depth0Domains = {};
	for (let i = 0; i < branches.length; i++) {
		const input = branches[i]._in;
		if (allObject && (!isObjectIntersection(input) || !input.structure?.required?.length)) allObject = false;
		if (domainCovering) {
			const domCase = strictDomainCaseOf(input, false);
			if (domCase) addCase(depth0Domains, domCase[0], i, domCase[1]);
			else domainCovering = false;
		}
	}
	if (domainCovering && Object.keys(depth0Domains).length >= 2) return [{
		kind: "domain",
		path: [],
		cases: depth0Domains
	}];
	if (!allObject) return;
	const structureAt = (i) => branches[i]._in.structure;
	const isCase = isUnitCaseAt(1);
	const candidates = [];
	for (const { key } of structureAt(0).required) {
		let unitCovering = true;
		let domainCoveringAtKey = true;
		const unitCases = {};
		const domainCases = {};
		let allRequired = true;
		for (let i = 0; i < branches.length; i++) {
			const prop = structureAt(i).byKey[key];
			if (!prop?.required || prop.value.hasAlias) {
				allRequired = false;
				break;
			}
			const values = prop.value.branches;
			if (unitCovering) {
				if (values.length > 0 && values.every(isCase)) for (const v of values) addCase(unitCases, v.jsUnit, i, v);
				else unitCovering = false;
			}
			if (domainCoveringAtKey) {
				const domCase = strictDomainCaseOf(prop.value, true);
				if (domCase) addCase(domainCases, domCase[0], i, domCase[1]);
				else domainCoveringAtKey = false;
			}
			if (!unitCovering && !domainCoveringAtKey) break;
		}
		if (!allRequired) continue;
		if (unitCovering && Object.keys(unitCases).length >= 2) {
			const unitsAt = (i) => structureAt(i).byKey[key].value.branches;
			let pivot = unitsAt(0);
			for (let i = 1; i < branches.length && pivot.length > 1; i++) if (unitsAt(i).length < pivot.length) pivot = unitsAt(i);
			const pivotUnits = new Set(pivot.map((v) => v.jsUnit));
			if (branches.some((_, i) => unitsAt(i).every((v) => !pivotUnits.has(v.jsUnit)))) {
				candidates.push({
					kind: "unit",
					path: [key],
					cases: unitCases
				});
				continue;
			}
		}
		if (domainCoveringAtKey && Object.keys(domainCases).length >= 2) candidates.push({
			kind: "domain",
			path: [key],
			cases: domainCases
		});
	}
	return candidates.length ? candidates : void 0;
};
var hasNoObjectDiscriminant = function(branches) {
	const valueByKey = /* @__PURE__ */ new Map();
	for (let i = 0; i < branches.length; i++) {
		const input = branches[i]._in;
		if (!input.is("intersection") || input.hasAlias || !input.basis?.is("domain") || input.basis.domain !== "object" || !input.structure || input.structure.index?.length || input.structure.sequence) return false;
		for (const prop of input.structure.props) {
			const seen = valueByKey.get(prop.key);
			if (seen === void 0) valueByKey.set(prop.key, prop.value);
			else if (seen !== prop.value) return false;
		}
	}
	return true;
};
var isStrictlyCoveredAt = function(branch, candidate) {
	let value = branch._in;
	for (const k of candidate.path) {
		if (typeof k === "number" || !isObjectIntersection(value)) return false;
		const prop = value.structure?.byKey[k];
		if (!prop?.required) return false;
		value = prop.value;
	}
	if (value.hasAlias) return false;
	if (candidate.kind === "unit") return value.branches.length > 0 && value.branches.every(isUnitCaseAt(candidate.path.length));
	return strictDomainCaseOf(value, candidate.path.length > 0) !== void 0;
};
var createCaseResolutionContext = function(viableCandidates, node2) {
	const covering = new Set(viableCandidates.filter((c) => branchesHeldBy(c).size === node2.branches.length));
	const best = viableCandidates.sort((l, r) => l.path.length - r.path.length || Number(covering.has(r)) - Number(covering.has(l)) || Object.keys(r.cases).length - Object.keys(l.cases).length)[0];
	const location = {
		kind: best.kind,
		path: best.path,
		pathStr: optionallyChainPropString(best.path)
	};
	const covered = branchesHeldBy(best);
	const defaultPairs = [];
	for (let originalIndex = 0; originalIndex < node2.branches.length; originalIndex++) {
		const branch = node2.branches[originalIndex];
		if (covered.has(originalIndex) && isStrictlyCoveredAt(branch, best)) continue;
		defaultPairs.push({
			originalIndex,
			branch
		});
	}
	return {
		best,
		location,
		defaultPairs,
		node: node2
	};
};
var branchesHeldBy = function(candidate) {
	const held = /* @__PURE__ */ new Set();
	for (const { branchIndices } of Object.values(candidate.cases)) for (const i of branchIndices) held.add(i);
	return held;
};
var resolveCase = function(ctx, key) {
	const caseCtx = ctx.best.cases[key];
	let resolvedEntries = [];
	for (const originalIndex of caseCtx.branchIndices) {
		const pruned = pruneDiscriminant(ctx.node.branches[originalIndex], ctx.location);
		if (pruned === null) resolvedEntries = null;
		else resolvedEntries?.push({
			originalIndex,
			branch: pruned
		});
	}
	if (ctx.defaultPairs.length) {
		const discriminantNode = discriminantCaseToNode(caseCtx.condition, ctx.location.path, ctx.node.$);
		let anyValueDiscriminantNode;
		const nextDefaults = [];
		const branchSet = caseCtx.seen ?? (caseCtx.branchIndices.length >= 8 ? new Set(caseCtx.branchIndices) : void 0);
		for (let i = 0; i < ctx.defaultPairs.length; i++) {
			const entry = ctx.defaultPairs[i];
			if (!(branchSet ? branchSet.has(entry.originalIndex) : caseCtx.branchIndices.includes(entry.originalIndex))) {
				const intersection2 = intersectNodesRoot(entry.branch._in, discriminantNode, ctx.node.$);
				if (!(intersection2 instanceof Disjoint) || disjointLeavesKeyOverlap(entry.branch._in, intersection2) || intersection2.some((disjointEntry) => disjointEntry.path.length < ctx.location.path.length) && entry.branch._in.overlaps(anyValueDiscriminantNode ??= discriminantCaseToNode(caseCtx.condition, ctx.location.path, ctx.node.$, { fromAnyValue: true }))) {
					const overlapping = pruneDiscriminant(entry.branch, ctx.location);
					if (overlapping === null) resolvedEntries = null;
					else resolvedEntries?.push({
						originalIndex: entry.originalIndex,
						branch: overlapping
					});
				} else if (disjointUsesOwnEnumerableCheck(entry.branch._in, intersection2)) ctx.ownEnumerableDefault = true;
				nextDefaults.push(entry);
			}
		}
		ctx.defaultPairs = nextDefaults;
	}
	if (resolvedEntries && !ctx.node.ordered && resolvedEntries.some((entry) => entry.branch.tfs) && !staysDeterminate(resolvedEntries)) resolvedEntries = resolvedEntries.map(({ originalIndex }) => ({
		originalIndex,
		branch: ctx.node.branches[originalIndex]
	}));
	return resolvedEntries;
};
var viableOrderedCandidates = function(candidates, originalBranches) {
	return candidates.filter((candidate) => {
		const caseGroups = Object.values(candidate.cases).map((caseCtx) => caseCtx.branchIndices);
		for (let i = 0; i < caseGroups.length - 1; i++) {
			const currentGroup = caseGroups[i];
			for (let j = i + 1; j < caseGroups.length; j++) {
				const nextGroup = caseGroups[j];
				for (const currentIndex of currentGroup) for (const nextIndex of nextGroup) if (currentIndex > nextIndex) {
					if (originalBranches[currentIndex]._in.overlaps(originalBranches[nextIndex]._in)) return false;
				}
			}
		}
		return true;
	});
};
var discriminantCaseToNode = function(caseDiscriminant, path, $, { fromAnyValue } = {}) {
	let node2 = caseDiscriminant === "undefined" ? $.node("unit", { unit: void 0 }) : caseDiscriminant === "null" ? $.node("unit", { unit: null }) : caseDiscriminant === "boolean" ? $.units([true, false]) : caseDiscriminant.is("domain") && caseDiscriminant.domain === "number" ? $.node("domain", typeofNumber) : caseDiscriminant;
	for (let i = path.length - 1; i >= 0; i--) {
		const key = path[i];
		const value = node2;
		const structure2 = typeof key === "number" ? $.node("structure", {
			undeclared: "ignore",
			sequence: $.node("sequence", {
				prefix: [...range(key).map((_) => $.node("intersection", {})), value],
				variadic: $.node("intersection", {})
			})
		}) : $.node("structure", {
			undeclared: "ignore",
			required: [$.node("required", {
				key,
				value
			})]
		});
		node2 = $.node("intersection", typeof key === "number" ? {
			proto: $.node("proto", { proto: Array }),
			structure: structure2
		} : {
			domain: $.node("domain", { domain: "object" }),
			structure: structure2
		});
		if (fromAnyValue && isReadableOnPrimitive(key)) node2 = $.node("union", { branches: [
			node2,
			...typeof key === "number" ? [$.node("intersection", {
				domain: $.node("domain", { domain: "object" }),
				structure: $.node("structure", {
					undeclared: "ignore",
					required: [$.node("required", {
						key: `${key}`,
						value
					})]
				})
			})] : [],
			$.node("domain", { domain: "string" }),
			$.node("domain", typeofNumber),
			$.node("domain", { domain: "bigint" }),
			$.node("domain", { domain: "symbol" }),
			$.node("unit", { unit: true }),
			$.node("unit", { unit: false })
		] });
	}
	return node2;
};
var typeofNumber = {
	domain: "number",
	numberAllowsNaN: true,
	numberAllowsInfinity: true
};
var optionallyChainPropString = (path) => path.reduce((acc, k) => acc + compileLiteralPropAccess(k, true), "data");
var intersectBranches = function(l, r, ctx) {
	const batchesByR = r.map(() => []);
	for (let lIndex = 0; lIndex < l.length; lIndex++) {
		let candidatesByR = {};
		for (let rIndex = 0; rIndex < r.length; rIndex++) {
			if (batchesByR[rIndex] === null) continue;
			if (l[lIndex].equals(r[rIndex]) && sameBoundUnits(l[lIndex], r[rIndex])) {
				batchesByR[rIndex] = null;
				candidatesByR = {};
				break;
			}
			const branchIntersection = intersectOrPipeNodes(l[lIndex], r[rIndex], ctx);
			if (branchIntersection instanceof Disjoint) continue;
			if (branchIntersection.equals(l[lIndex])) {
				batchesByR[rIndex].push(sameBoundUnits(branchIntersection, l[lIndex]) ? l[lIndex] : branchIntersection);
				candidatesByR = {};
				break;
			}
			if (branchIntersection.equals(r[rIndex]) && sameBoundUnits(branchIntersection, r[rIndex])) batchesByR[rIndex] = null;
			else candidatesByR[rIndex] = branchIntersection;
		}
		for (const rIndex in candidatesByR) batchesByR[rIndex][lIndex] = candidatesByR[rIndex];
	}
	const resultBranches = batchesByR.flatMap((batch, i) => batch?.flatMap((branch) => branch.branches) ?? r[i]);
	return resultBranches.length === 0 ? Disjoint.init("union", l, r) : resultBranches;
};
var mergeMorphBranches = function(branches, $) {
	if (!branches.some((branch) => branch.is("morph"))) return branches;
	const merged = [];
	for (const branch of branches) {
		if (!branch.is("morph")) {
			merged.push(branch);
			continue;
		}
		const matchingIndex = merged.findIndex((matching2) => matching2.is("morph") && matching2.sameMorphs(branch));
		if (matchingIndex === -1) {
			merged.push(branch);
			continue;
		}
		const matching = merged[matchingIndex];
		const mergedHead = matching.head && branch.head ? matching.head.rawOr(branch.head) : matching._in.rawOr(branch._in);
		merged[matchingIndex] = $.node("morph", {
			...matching.inner,
			morphs: [mergedHead, ...matching.piped]
		});
	}
	return merged;
};
var unknownUnionBranches = [
	"string",
	"number",
	"object",
	"bigint",
	"symbol",
	"true",
	"false",
	"undefined",
	"null"
];
var unknownUnionHashes;
var isUnknownUnion = function(branches) {
	if (branches.length !== unknownUnionBranches.length || !$ark.kw) return false;
	unknownUnionHashes ??= unknownUnionBranches.map((name) => $ark.kw[name].hash).sort();
	return branches.every((branch, i) => branch.hash === unknownUnionHashes[i]);
};
var domainBits = {
	undefined: 1,
	null: 2,
	boolean: 4,
	number: 8,
	string: 16,
	bigint: 32,
	symbol: 64,
	object: 128
};
var unitBitsOf = (domain2) => domainBits[domain2] * 257;
var anyUnit = 65280;
var anyDomain = 255 + anyUnit;
var ordinaryHasInstance = Function.prototype[Symbol.hasInstance];
var domainsOf = function(node2) {
	if (node2.is("unit")) return unitBitsOf(node2.domain);
	if (node2.is("domain")) return domainBits[node2.domain];
	if (node2.is("proto")) return isOrdinaryProto(node2) ? domainBits.object : domainBits.object | anyUnit;
	if (node2.is("intersection")) return node2.basis ? domainsOf(node2.basis) : anyDomain;
	if (node2.is("morph")) return node2.head && !node2.declaredIn ? domainsOf(node2.head) : anyDomain;
	if (node2.is("union")) {
		let domains = 0;
		for (const branch of node2.branches) domains |= domainsOf(branch);
		return domains;
	}
	return anyDomain;
};
var hasNoMeta = (meta) => isEmptyObject(meta) && Object.getOwnPropertySymbols(meta).length === 0;
var isBareUnit = (branch) => branch.is("unit") && hasNoMeta(branch.meta);
var pureDomainBitOf = function(mask) {
	const base = mask & 255;
	return base !== 0 && (base & base - 1) === 0 && (mask & ~(base * 257)) === 0 ? base : 0;
};
var pushAt = (map, key, value) => {
	const list = map.get(key);
	if (list) list.push(value);
	else map.set(key, [value]);
};
var requiresProps = (branch) => branch.is("intersection") && !branch.hasAlias && !!branch.structure?.required?.length;
var reduceBranches = function({ branches, ordered }) {
	if (branches.length < 2) return branches;
	if (!ordered && branches.every(isBareUnit)) return branches.filter((branch, i) => !i || !branch.equals(branches[i - 1]));
	const uniquenessByIndex = branches.map(() => true);
	const domains = branches.map(domainsOf);
	const checkPair = (i, j) => {
		if (!uniquenessByIndex[j] || !(domains[i] & domains[j])) return;
		const l = branches[i];
		const r = branches[j];
		const readsInputs = l.is("intersection") && r.is("intersection") && !l.hasAlias && !r.hasAlias;
		if (readsInputs && requireDisjointProps(l, r, inputOf)) return;
		if (l.equals(r)) {
			uniquenessByIndex[!ordered && (!hasNoMeta(l.meta) && hasNoMeta(r.meta) || hasNoMeta(l.meta) === hasNoMeta(r.meta) && !hasCustomBoundUnit(l) && hasCustomBoundUnit(r)) ? i : j] = false;
			return;
		}
		if (l.is("unit") && r.is("unit")) return;
		if (l.topAlias || r.topAlias) return;
		if (!readsInputs && requireDisjointProps(l._in, r._in, valueOf)) return;
		const intersection2 = intersectNodesRoot(l._in, r._in, branches[0].$);
		if (intersection2 instanceof Disjoint) return;
		const joined = !ordered && assertDeterminateOverlap(l, r);
		if (intersection2.equals(l._in)) {
			if (joined && !l.alters && intersection2.equals(r._in)) uniquenessByIndex[j] = false;
			else uniquenessByIndex[i] = !!ordered || joined && r.alters;
		} else if (intersection2.equals(r._in)) uniquenessByIndex[j] = joined && l.alters;
	};
	const reducePairwise = (indices) => {
		for (let a = 0; a < indices.length; a++) {
			const i = indices[a];
			for (let b = a + 1; b < indices.length && uniquenessByIndex[i]; b++) checkPair(i, indices[b]);
		}
	};
	const reduceObjectSubset = (indices, splitKeys, depth) => {
		if (indices.length >= 16 && depth < 32) {
			const structureAt = (i) => branches[i].structure;
			if (depth === 0 && indices.every((i) => {
				const s = structureAt(i);
				return s.undeclared === "reject" && !s.optional?.length && !s.index?.length && s.required.every((prop) => typeof prop.key === "string");
			})) {
				const keyIds = /* @__PURE__ */ new Map();
				const byKeySet = /* @__PURE__ */ new Map();
				for (const i of indices) pushAt(byKeySet, structureAt(i).required.map((prop) => {
					let id = keyIds.get(prop.key);
					if (id === void 0) keyIds.set(prop.key, id = keyIds.size);
					return id;
				}).sort((l, r) => l - r).join(","), i);
				if (byKeySet.size > 1) {
					for (const bucket of byKeySet.values()) reduceObjectSubset(bucket, splitKeys, depth + 1);
					return;
				}
			}
			for (const { key } of structureAt(indices[0]).required) {
				if (splitKeys.has(key)) continue;
				let allRequired = true;
				let allUnits = true;
				let allPureDomain = true;
				for (const i of indices) {
					const prop = structureAt(i).byKey[key];
					if (!prop?.required) {
						allRequired = false;
						break;
					}
					if (allUnits && !prop.value.is("unit")) allUnits = false;
					if (allPureDomain && !pureDomainBitOf(domainsOf(prop.value))) allPureDomain = false;
					if (!allUnits && !allPureDomain) break;
				}
				if (!allRequired || !allUnits && !allPureDomain) continue;
				const buckets = /* @__PURE__ */ new Map();
				for (const i of indices) {
					const { value } = structureAt(i).byKey[key];
					pushAt(buckets, allUnits ? value.unitJson : pureDomainBitOf(domainsOf(value)), i);
				}
				if (buckets.size > 1) {
					const nextSplitKeys = new Set(splitKeys).add(key);
					for (const bucket of buckets.values()) reduceObjectSubset(bucket, nextSplitKeys, depth + 1);
					return;
				}
			}
		}
		reducePairwise(indices);
	};
	const all = branches.map((_, i) => i);
	const byDomain = /* @__PURE__ */ new Map();
	if (branches.every(requiresProps)) reduceObjectSubset(all, /* @__PURE__ */ new Set(), 0);
	else if (branches.length >= 16 && domains.every((mask, i) => {
		const bit = pureDomainBitOf(mask);
		if (bit) pushAt(byDomain, bit, i);
		return bit;
	})) for (const [bit, bucket] of byDomain) if (bit === domainBits.object && bucket.every((i) => requiresProps(branches[i]))) reduceObjectSubset(bucket, /* @__PURE__ */ new Set(), 0);
	else reducePairwise(bucket);
	else reducePairwise(all);
	const uniqueBranches = branches.filter((_, i) => uniquenessByIndex[i]);
	return ordered ? uniqueBranches : mergeAlike(uniqueBranches);
};
var inputOf = (prop) => prop.value._in;
var valueOf = (prop) => prop.value;
var requireDisjointProps = function(l, r, inputAt) {
	if (!l.is("intersection") || !r.is("intersection")) return false;
	const rProps = r.structure?.byKey;
	if (!rProps) return false;
	const required2 = l.structure?.required ?? [];
	for (const prop of required2) {
		const match = rProps[prop.key];
		if (!match?.required || prop.value === match.value) continue;
		if (valuesAreDisjoint(prop.value, match.value)) return true;
		break;
	}
	for (const prop of required2) {
		const match = rProps[prop.key];
		if (match?.required && intersectNodesRoot(inputAt(prop), inputAt(match), l.$) instanceof Disjoint) return true;
	}
	return prefixesAreDisjoint(l, r);
};
var valuesAreDisjoint = function(l, r) {
	if (!(domainsOf(l) & domainsOf(r))) return true;
	if (l.is("unit")) return r.is("unit") && l.unitJson !== r.unitJson;
	if (!l.is("intersection") || !r.is("intersection")) return false;
	const rProps = r.structure?.byKey;
	if (rProps) for (const prop of l.structure?.required ?? []) {
		const match = rProps[prop.key];
		if (!match?.required || prop.value === match.value) continue;
		return valuesAreDisjoint(prop.value, match.value);
	}
	return prefixesAreDisjoint(l, r);
};
var prefixesAreDisjoint = function(l, r) {
	const lPrefix = l.structure?.sequence?.prefix;
	const rPrefix = r.structure?.sequence?.prefix;
	if (!lPrefix || !rPrefix) return false;
	for (let i = 0; i < lPrefix.length && i < rPrefix.length; i++) if (lPrefix[i] !== rPrefix[i]) return valuesAreDisjoint(lPrefix[i], rPrefix[i]);
	return false;
};
var mergeAlike = function(branches) {
	const candidates = mergeCandidates(branches);
	if (!candidates) return branches;
	const { rangeCandidates, propGroups } = candidates;
	if (rangeCandidates) for (let i = 0; i < branches.length; i++) for (const j of rangeCandidates[i]) {
		const merged = mergeRangeBranches(branches[i], branches[j]);
		if (!merged) continue;
		return reduceBranches({ branches: branches.flatMap((branch, k) => k === i ? merged : k === j ? [] : branch) });
	}
	if (propGroups.length) {
		const mergePass = {
			replacements: /* @__PURE__ */ new Map(),
			dropped: /* @__PURE__ */ new Set(),
			claimed: /* @__PURE__ */ new Set()
		};
		for (const { key, indices } of propGroups) {
			const available = indices.filter((idx) => !mergePass.claimed.has(idx));
			if (available.length >= 2) mergePropGroup(branches, available, key, mergePass);
		}
		if (mergePass.replacements.size) return reduceBranches({ branches: branches.flatMap((branch, k) => mergePass.replacements.has(k) ? mergePass.replacements.get(k) : mergePass.dropped.has(k) ? [] : branch) });
	}
	return branches;
};
var mergeCandidates = function(branches) {
	const ids = /* @__PURE__ */ new Map();
	const signatureId = (hashOrKey) => {
		let id = ids.get(hashOrKey);
		if (id === void 0) ids.set(hashOrKey, id = ids.size);
		return id;
	};
	const hashIds = (nodes) => {
		if (!nodes.length) return "";
		if (nodes.length === 1) return `${signatureId(nodes[0].hash)}`;
		let s = `${signatureId(nodes[0].hash)}`;
		for (let i = 1; i < nodes.length; i++) s += `,${signatureId(nodes[i].hash)}`;
		return s;
	};
	const units = [];
	const intersections = [];
	for (let i = 0; i < branches.length; i++) {
		const branch = branches[i];
		if (branch.is("intersection")) intersections.push(i);
		else if (branch.is("unit") && (typeof branch.unit === "number" || branch.unit instanceof Date)) units.push(i);
	}
	if (!intersections.length || intersections.length + units.length < 2) return;
	const rangeAlike = /* @__PURE__ */ new Map();
	let hasRangePair = false;
	for (let f = 0; f < rangeFamilies.length; f++) {
		const family = rangeFamilies[f];
		let anyInFamily = false;
		for (let idx = 0; idx < intersections.length; idx++) {
			const inner = branches[intersections[idx]].inner;
			for (let k = 0; k < family.kinds.length; k++) if (inner[family.kinds[k]]) {
				anyInFamily = true;
				break;
			}
			if (anyInFamily) break;
		}
		if (!anyInFamily) continue;
		for (let idx = 0; idx < intersections.length; idx++) {
			const i = intersections[idx];
			const branch = branches[i];
			const key = `${f}:${hashIds(childrenExcept(branch, family.kinds))}`;
			const bucket = rangeAlike.get(key);
			if (bucket) {
				bucket.push(i);
				hasRangePair = true;
			} else rangeAlike.set(key, [i]);
		}
	}
	const byKeys = /* @__PURE__ */ new Map();
	for (let idx = 0; idx < intersections.length; idx++) {
		const i = intersections[idx];
		const { structure: structure2 } = branches[i];
		if (!structure2) continue;
		const props = structure2.props;
		const keys = new Array(props.length);
		for (let p = 0; p < props.length; p++) keys[p] = signatureId(props[p].key);
		keys.sort((l, r) => l - r);
		const keySig = keys.join();
		const bucket = byKeys.get(keySig);
		if (bucket) bucket.push(i);
		else byKeys.set(keySig, [i]);
	}
	const propGroupsBySig = /* @__PURE__ */ new Map();
	for (const bucket of byKeys.values()) {
		if (bucket.length < 2) continue;
		for (let b = 0; b < bucket.length; b++) {
			const i = bucket[b];
			const branch = branches[i];
			const structure2 = branch.structure;
			const rest = `${hashIds(childrenExcept(branch, ["structure"]))}|${structure2.undeclared}|${hashIds(structure2.index ?? [])}|${structure2.sequence?.hash}`;
			const propNodes = structure2.props;
			const propCount = propNodes.length;
			const propIds = new Array(propCount);
			for (let p = 0; p < propCount; p++) propIds[p] = signatureId(propNodes[p].hash);
			const prefix = new Array(propCount);
			const suffix = new Array(propCount);
			prefix[0] = "";
			for (let p = 1; p < propCount; p++) prefix[p] = p === 1 ? `${propIds[0]}` : `${prefix[p - 1]},${propIds[p - 1]}`;
			suffix[propCount - 1] = "";
			for (let p = propCount - 2; p >= 0; p--) suffix[p] = p === propCount - 2 ? `${propIds[propCount - 1]}` : `${propIds[p + 1]},${suffix[p + 1]}`;
			for (let p = 0; p < propCount; p++) {
				const prop = propNodes[p];
				const others = !prefix[p] ? suffix[p] : !suffix[p] ? prefix[p] : `${prefix[p]},${suffix[p]}`;
				const sig = `${rest}|${signatureId(prop.key)}|${others}`;
				const group = propGroupsBySig.get(sig);
				if (group) group.indices.push(i);
				else propGroupsBySig.set(sig, {
					key: prop.key,
					indices: [i]
				});
			}
		}
	}
	const propGroups = [];
	for (const group of propGroupsBySig.values()) if (group.indices.length >= 2) propGroups.push(group);
	let rangeCandidates;
	if (hasRangePair || units.length) {
		const candidates = branches.map(() => /* @__PURE__ */ new Set());
		const pair = (i, j) => i < j ? candidates[i].add(j) : candidates[j].add(i);
		for (const indices of rangeAlike.values()) for (let a = 0; a < indices.length; a++) for (let b = a + 1; b < indices.length; b++) pair(indices[a], indices[b]);
		for (const u of units) for (const i of intersections) pair(u, i);
		rangeCandidates = candidates.map((set) => [...set].sort((l, r) => l - r));
	}
	if (!rangeCandidates && !propGroups.length) return;
	return {
		rangeCandidates,
		propGroups
	};
};
var mergePropGroup = function(branches, indices, propKey, pass) {
	const byMeta = /* @__PURE__ */ new Map();
	for (const idx of indices) {
		const branch = branches[idx];
		const structure2 = branch.structure;
		const prop = structure2.byKey[propKey];
		if (!prop || prop.value.hasAlias || prop.value.is("union") && prop.value.ordered || prop.is("optional") && prop.hasDef()) continue;
		pushAt(byMeta, `${JSON.stringify(branch.metaJson)}\0${JSON.stringify(structure2.metaJson)}\0${JSON.stringify(prop.metaJson)}`, idx);
	}
	for (const bucket of byMeta.values()) {
		if (bucket.length < 2) continue;
		const leadIdx = bucket[0];
		const lead = branches[leadIdx];
		const leadStruct = lead.structure;
		const leadProp = leadStruct.byKey[propKey];
		const leadRest = childrenExcept(lead, ["structure"]);
		const matchedIndices = [];
		const matchedProps = [leadProp];
		for (let b = 1; b < bucket.length; b++) {
			const idx = bucket[b];
			const r = branches[idx];
			const rStruct = r.structure;
			if (leadStruct.props.length !== rStruct.props.length || leadStruct.undeclared !== rStruct.undeclared || !sameSymbolMeta(lead.meta, r.meta) || !sameSymbolMeta(leadStruct.meta, rStruct.meta) || !nodesEqual(leadStruct.index ?? [], rStruct.index ?? []) || !sequencesMatch(leadStruct.sequence, rStruct.sequence) || !nodesEqual(leadRest, childrenExcept(r, ["structure"]))) continue;
			let otherPropsMatch = true;
			for (const prop of leadStruct.props) {
				if (prop.key === propKey) continue;
				const match = rStruct.byKey[prop.key];
				if (!match || !hashesMatch(prop, match) || !sameSymbolMeta(prop.meta, match.meta) || !sameBoundUnits(prop, match)) {
					otherPropsMatch = false;
					break;
				}
			}
			if (!otherPropsMatch) continue;
			const rProp = rStruct.byKey[propKey];
			if (!sameSymbolMeta(leadProp.meta, rProp.meta) || hashesMatch(leadProp, rProp) && sameBoundUnits(leadProp, rProp)) continue;
			matchedIndices.push(idx);
			matchedProps.push(rProp);
		}
		if (!matchedIndices.length) continue;
		const kind = matchedProps.every((p) => p.required) ? "required" : "optional";
		const structure2 = {
			...leadStruct.inner,
			order: leadStruct.keyOrder
		};
		structure2[leadProp.kind] = leadStruct[leadProp.kind].filter((prop) => prop !== leadProp);
		const mergedValue = lead.$.node("union", { branches: matchedProps.flatMap((p) => p.value.branches) });
		structure2[kind] = [...structure2[kind] ?? [], lead.$.node(kind, {
			key: leadProp.key,
			value: mergedValue,
			meta: leadProp.meta
		})];
		const merged = lead.$.node("intersection", {
			...lead.inner,
			structure: lead.$.node("structure", {
				...structure2,
				meta: leadStruct.meta
			}),
			meta: lead.meta
		});
		pass.replacements.set(leadIdx, merged);
		pass.claimed.add(leadIdx);
		for (const idx of matchedIndices) {
			pass.dropped.add(idx);
			pass.claimed.add(idx);
		}
	}
};
var mergeRangeBranches = function(a, b) {
	const [l, r] = a.is("intersection") ? [a, b] : [b, a];
	if (!l.is("intersection") || allowsUnbounded(l)) return;
	const family = rangeFamilies.find((family2) => rangeFamilyMatchesNode(family2, l) && family2.kinds.some((kind) => l.inner[kind] || r.is("intersection") && r.inner[kind]));
	if (!family) return;
	const rest = childrenExcept(l, family.kinds);
	const rRange = r.is("intersection") ? nodesEqual(rest, childrenExcept(r, family.kinds)) && rangeOf(r, family) : r.is("unit") && (family.lower === "after" ? r.unit instanceof Date : typeof r.unit === "number") && rest.every((child) => child.allowsUnused(r.unit)) ? pointRange(r.unit.valueOf()) : void 0;
	const range3 = rRange && mergeRange(rangeOf(l, family), rRange, family);
	if (!range3 || !sameMeta([l, r])) return;
	const bounds = [l, r].flatMap((branch) => branch.is("unit") ? [branch] : branch.children.filter((child) => family.kinds.some((kind) => kind === child.kind)));
	if (!sameMeta(bounds)) return;
	const rangeBounds = bounds.filter((bound) => !bound.is("unit"));
	const unit2 = family.lower === "after" ? void 0 : boundUnitOf(rangeBounds[0]);
	if (family.lower !== "after" && !rangeBounds.every((bound) => sameBoundUnit(boundUnitOf(bound), unit2))) return;
	const inner = {
		...l.inner,
		meta: l.meta
	};
	for (const kind of family.kinds) delete inner[kind];
	return l.$.node("intersection", Object.assign(inner, rangeInner(range3, family, bounds[0].meta, unit2, l.$)));
};
var rangeFamilies = [
	{
		lower: "min",
		upper: "max",
		excluded: "notEqual",
		kinds: [
			"min",
			"max",
			"notEqual"
		],
		integral: false
	},
	{
		lower: "minLength",
		upper: "maxLength",
		excluded: "notEqualLength",
		kinds: [
			"minLength",
			"maxLength",
			"exactLength",
			"notEqualLength"
		],
		integral: true
	},
	{
		lower: "after",
		upper: "before",
		excluded: "notEqual",
		kinds: [
			"after",
			"before",
			"notEqual"
		],
		integral: true
	}
];
var allowsUnbounded = (node2) => node2.inner.domain?.numberAllowsNaN || node2.inner.proto?.dateAllowsInvalid;
var hasRange = (node2, family) => rangeFamilyMatchesNode(family, node2) && family.kinds.some((kind) => node2.inner[kind]);
var rangeFamilyMatchesNode = function(family, node2) {
	return family.lower === "after" ? node2.inner.proto?.proto === Date : family.lower === "min" ? node2.inner.domain?.domain === "number" : true;
};
var rangeOf = function(node2, family) {
	const exact = family.integral ? node2.inner.exactLength : void 0;
	const rangeLimitOf = (bound) => bound && {
		value: bound.numRule,
		exclusive: bound.exclusive
	};
	return {
		lower: exact ? { value: exact.rule } : rangeLimitOf(node2.inner[family.lower]),
		upper: exact ? { value: exact.rule } : rangeLimitOf(node2.inner[family.upper]),
		excluded: (node2.inner[family.excluded] ?? []).map((node3) => node3.rule.valueOf())
	};
};
var pointRange = (value) => ({
	lower: { value },
	upper: { value },
	excluded: []
});
var rangeIncludes = function(range3, value) {
	return (!range3.lower || value > range3.lower.value || value === range3.lower.value && !range3.lower.exclusive) && (!range3.upper || value < range3.upper.value || value === range3.upper.value && !range3.upper.exclusive) && !range3.excluded.includes(value);
};
var mergeRange = function(l, r, family) {
	const [first, second] = !l.lower || r.lower && (l.lower.value < r.lower.value || l.lower.value === r.lower.value && !l.lower.exclusive) ? [l, r] : [r, l];
	const excluded = [];
	if (first.upper && second.lower) {
		if (!family.integral && first.upper.value === second.lower.value && first.upper.exclusive && second.lower.exclusive) excluded.push(first.upper.value);
		else {
			const distance = second.lower.value - first.upper.value;
			if (family.integral && distance === 2) excluded.push(first.upper.value + 1);
			else if (distance > (family.integral ? 1 : 0)) return;
		}
	}
	excluded.push(...first.excluded.filter((value) => !rangeIncludes(second, value)), ...second.excluded.filter((value) => !rangeIncludes(first, value)));
	return {
		lower: first.lower,
		upper: !first.upper || !second.upper ? void 0 : first.upper.value === second.upper.value ? first.upper.exclusive ? second.upper : first.upper : first.upper.value > second.upper.value ? first.upper : second.upper,
		excluded
	};
};
var rangeInner = function(range3, family, meta, unit2, $) {
	const ruleOf = (value) => family.lower === "after" ? new Date(value) : value;
	const bound = (kind, limit) => $.node(kind, {
		...constraintInputOf(kind, {
			rule: ruleOf(limit.value),
			exclusive: limit.exclusive,
			...unit2 ? { unit: unit2 } : {}
		}),
		meta
	});
	return {
		...range3.lower && !(family.lower === "minLength" && range3.lower.value <= 0) && { [family.lower]: bound(family.lower, range3.lower) },
		...range3.upper && { [family.upper]: bound(family.upper, range3.upper) },
		...range3.excluded.length && { [family.excluded]: range3.excluded.map((value) => $.node(family.excluded, {
			rule: ruleOf(value),
			...unit2 ? { unit: unit2 } : {},
			meta
		})) }
	};
};
var extractRoot = (l, r) => partitionRoot(l, r, { remaining: maxPartitionSplits })[0];
var excludeRoot = (l, r) => partitionRoot(l, r, { remaining: maxPartitionSplits })[1];
var maxPartitionSplits = 64;
var maxDateMs = 864e13;
var partitionRoot = function(l, r, budget) {
	const { extracted, excluded } = partitionBranches(l.branches, r, budget);
	return [l.$.schema(extracted), l.$.schema(excluded)];
};
var partitionBranches = function(branches, rNode, budget, result = {
	extracted: [],
	excluded: []
}) {
	for (const branch of branches) {
		const { extracted, excluded } = partitionBranch(branch, rNode, budget);
		result.extracted.push(...extracted);
		result.excluded.push(...excluded);
	}
	return result;
};
var partitionBranch = function(branch, rNode, budget) {
	return branch.extends(rNode) ? {
		extracted: [branch],
		excluded: []
	} : budget.remaining > 0 && branch.overlaps(rNode) && (branch.is("morph") ? splitMorphBranch(branch, rNode, budget) : branch.is("intersection") ? splitRangeBranch(branch, rNode, budget) ?? splitPropBranch(branch, rNode, budget) : void 0) || {
		extracted: [],
		excluded: [branch]
	};
};
var splitMorphBranch = function(branch, rNode, budget) {
	if (!branch.head || branch.declaredIn) return;
	const rHeadBranches = [];
	for (const r of rNode.branches) if (!r.is("morph")) rHeadBranches.push(r);
	else if (branch.sameMorphs(r) && !r.declaredIn && r.head) rHeadBranches.push(...r.head.branches);
	if (!rHeadBranches.length) return;
	const rHead = branch.$.schema(rHeadBranches);
	const [extractedHead, excludedHead] = partitionRoot(branch.head, rHead, budget);
	if (extractedHead.isNever() || excludedHead.isNever() || hashesMatch(extractedHead, branch.head) || hashesMatch(excludedHead, branch.head)) return;
	budget.remaining--;
	const withHead = (head) => branch.$.node("morph", {
		...branch.inner,
		morphs: [head, ...branch.piped],
		meta: branch.meta
	});
	const extracted = withHead(extractedHead);
	if (!extracted.extends(rNode)) return;
	return {
		extracted: [...extracted.branches],
		excluded: [...withHead(excludedHead).branches]
	};
};
var normalizeRange = function(range3, family) {
	let lower = family.lower === "minLength" && (!range3.lower || range3.lower.value < 0) ? { value: 0 } : range3.lower;
	let upper = range3.upper;
	const excludedSet = new Set(range3.excluded);
	if (family.integral) {
		if (lower?.exclusive) lower = { value: lower.value + 1 };
		if (upper?.exclusive) upper = { value: upper.value - 1 };
		while (lower && excludedSet.has(lower.value)) lower = { value: lower.value + 1 };
		while (upper && excludedSet.has(upper.value)) upper = { value: upper.value - 1 };
		if (family.lower === "after") {
			if (lower && lower.value > maxDateMs) return;
			if (upper && upper.value < -maxDateMs) return;
			if (lower && lower.value < -maxDateMs) lower = { value: -maxDateMs };
			if (upper && upper.value > maxDateMs) upper = { value: maxDateMs };
		}
		if (lower && upper && lower.value > upper.value) return;
	} else {
		if (lower && !lower.exclusive && excludedSet.has(lower.value)) lower = {
			value: lower.value,
			exclusive: true
		};
		if (upper && !upper.exclusive && excludedSet.has(upper.value)) upper = {
			value: upper.value,
			exclusive: true
		};
		if (lower && upper && (lower.value > upper.value || lower.value === upper.value && (lower.exclusive || upper.exclusive))) return;
	}
	const excluded = [...excludedSet].filter((v) => (!lower || v > lower.value) && (!upper || v < upper.value)).sort((a, b) => a - b);
	return {
		lower,
		upper,
		excluded
	};
};
var stricterLimit = (l, r, sign) => !l ? r : !r ? l : sign * l.value > sign * r.value ? l : sign * r.value > sign * l.value ? r : l.exclusive ? l : r;
var intersectRange = function(l, r, family) {
	return normalizeRange({
		lower: stricterLimit(l.lower, r.lower, 1),
		upper: stricterLimit(l.upper, r.upper, -1),
		excluded: [...l.excluded, ...r.excluded]
	}, family);
};
var outside = (limit) => ({
	value: limit.value,
	exclusive: limit.exclusive ? void 0 : true
});
var subtractRange = function(l, r, family) {
	return [
		r.lower && intersectRange(l, {
			lower: void 0,
			upper: outside(r.lower),
			excluded: []
		}, family),
		r.upper && intersectRange(l, {
			lower: outside(r.upper),
			upper: void 0,
			excluded: []
		}, family),
		...r.excluded.map((v) => rangeIncludes(l, v) && normalizeRange(pointRange(v), family))
	].filter((part) => !!part);
};
var rRangeOf = function(r, family) {
	if (r.is("intersection")) return hasRange(r, family) ? rangeOf(r, family) : void 0;
	if (r.is("unit") && (family.lower === "after" ? r.unit instanceof Date : family.lower === "min" ? typeof r.unit === "number" : r.unit === "")) return pointRange(Number(r.unit));
};
var branchWithRange = function(branch, range3, family, boundMeta, unit2) {
	if (family.lower === "minLength" && branch.inner.domain?.domain === "string" && range3.lower?.value === 0 && range3.upper?.value === 0) return childrenExcept(branch, family.kinds).every((child) => child.allowsUnused("")) ? branch.$.node("unit", {
		unit: "",
		meta: branch.meta
	}) : void 0;
	const inner = { ...branch.inner };
	for (const kind of family.kinds) delete inner[kind];
	Object.assign(inner, rangeInner(range3, family, boundMeta, unit2, branch.$));
	if ($ark.sets.reduce("intersection", inner, branch.$) instanceof Disjoint) return;
	return branch.$.node("intersection", {
		...inner,
		meta: branch.meta
	});
};
var commonBoundUnit = function(bounds) {
	let custom;
	let fallback;
	for (const b of bounds) {
		const unit2 = boundUnitOf(b);
		if (!unit2) continue;
		if (isCustomBoundUnit(unit2)) {
			if (custom === void 0) custom = unit2;
			else if (custom !== null && !sameBoundUnit(custom, unit2)) custom = null;
		} else if (fallback === void 0) fallback = unit2;
		else if (fallback !== null && !sameBoundUnit(fallback, unit2)) fallback = null;
	}
	return custom !== void 0 ? custom ?? void 0 : fallback ?? void 0;
};
var splitRangeBranch = function(branch, rNode, budget) {
	if (allowsUnbounded(branch)) return;
	const family = rangeFamilies.find((f) => hasRange(branch, f));
	if (!family) return;
	const lRange = rangeOf(branch, family);
	const bounds = branch.children.filter((child) => family.kinds.includes(child.kind));
	const boundMeta = sameMeta(bounds) ? bounds[0]?.meta ?? {} : {};
	const boundUnit = family.lower === "after" || !bounds.length ? void 0 : commonBoundUnit(bounds);
	for (const r of rNode.branches) {
		if (!branch.overlaps(r)) continue;
		const rRange = rRangeOf(r, family);
		if (!rRange) continue;
		const inRange = intersectRange(lRange, rRange, family);
		if (!inRange) continue;
		const inNode = branchWithRange(branch, inRange, family, boundMeta, boundUnit);
		if (!inNode || hashesMatch(inNode, branch) || !inNode.extends(rNode)) continue;
		const outRanges = subtractRange(lRange, rRange, family);
		const outNodes = outRanges.map((outRange) => branchWithRange(branch, outRange, family, boundMeta, boundUnit)).filter((outNode) => !!outNode && !hashesMatch(outNode, branch));
		if (outRanges.length && !outNodes.length) continue;
		budget.remaining--;
		return partitionBranches(outNodes, rNode, budget, {
			extracted: [inNode],
			excluded: []
		});
	}
};
var replaceProp = function(branch, prop, kind, value) {
	const structure2 = branch.structure;
	const inner = {
		...structure2.inner,
		order: structure2.keyOrder
	};
	const nextProp = branch.$.node(kind, {
		key: prop.key,
		value,
		meta: prop.meta
	}, { reduced: true });
	if (kind === prop.kind) inner[kind] = structure2[kind].map((p) => p === prop ? nextProp : p);
	else {
		const remaining = structure2[prop.kind].filter((p) => p !== prop);
		if (remaining.length) inner[prop.kind] = remaining;
		else delete inner[prop.kind];
		inner[kind] = [...inner[kind] ?? [], nextProp];
	}
	const nextStructInner = {
		...inner,
		meta: structure2.meta
	};
	const reducedStruct = $ark.sets.reduce("structure", nextStructInner, branch.$);
	if (reducedStruct instanceof Disjoint) return;
	const nextInner = {
		...branch.inner,
		structure: reducedStruct ?? branch.$.node("structure", nextStructInner, { reduced: true })
	};
	if ($ark.sets.reduce("intersection", nextInner, branch.$) instanceof Disjoint) return;
	return branch.$.node("intersection", {
		...nextInner,
		meta: branch.meta
	});
};
var canBranchNarrowTo = function(branch, r) {
	const bStruct = branch.structure;
	const rStruct = r.structure;
	if (r.inner.proto && (!branch.inner.proto || !branch.inner.proto.extends(r.inner.proto))) return false;
	if (r.inner.predicate && !r.inner.predicate.every((rp) => branch.inner.predicate?.some((bp) => hashesMatch(bp, rp)))) return false;
	for (const req of rStruct.required ?? []) {
		const bProp = bStruct.byKey[req.key];
		if (!bProp || bProp.is("optional") && bProp.hasDef()) return false;
	}
	if (rStruct.undeclared === "reject") {
		if (bStruct.undeclared !== "reject") return false;
		for (const bProp of bStruct.required ?? []) if (!(bProp.key in rStruct.byKey) && !rStruct.index?.some((idx) => idx.signature.allowsUnused(bProp.key))) return false;
	} else if (rStruct.undeclared === "delete" && !bStruct.undeclared) return false;
	if (rStruct.index?.length && !bStruct.undeclared && !bStruct.index?.length) return false;
	if (rStruct.sequence && !bStruct.sequence) return false;
	return true;
};
var splitPropBranch = function(branch, rNode, budget) {
	if (!branch.structure) return;
	const rStructures = [];
	for (const r of rNode.branches) {
		const resolved = r.is("alias") ? peekAliasResolution(r) : r;
		if (resolved?.is("intersection") && resolved.structure && canBranchNarrowTo(branch, resolved) && branch.overlaps(r)) rStructures.push(resolved);
	}
	if (!rStructures.length) return;
	for (const prop of branch.structure.props) {
		if (prop.is("optional") && prop.hasDef()) continue;
		const targets = [];
		for (const r of rStructures) {
			const rProp = r.structure.byKey[prop.key];
			if (rProp && !prop.value.extends(rProp.value) && prop.value.overlaps(rProp.value)) targets.push({
				value: rProp.value,
				permitsMissing: rProp.optional
			});
			if (r.structure.index) {
				for (const idx of r.structure.index) if (idx.signature.allowsUnused(prop.key) && !prop.value.extends(idx.value) && prop.value.overlaps(idx.value)) targets.push({
					value: idx.value,
					permitsMissing: true
				});
			}
		}
		for (const { value: target, permitsMissing } of targets) {
			const [extractedVal, excludedVal] = partitionRoot(prop.value, target, budget);
			if (extractedVal.isNever() || excludedVal.isNever() || hashesMatch(extractedVal, prop.value) || hashesMatch(excludedVal, prop.value)) continue;
			const withExtracted = replaceProp(branch, prop, prop.required || !permitsMissing ? "required" : "optional", extractedVal);
			const withExcluded = replaceProp(branch, prop, prop.required || permitsMissing ? "required" : "optional", excludedVal);
			if (withExtracted && hashesMatch(withExtracted, branch) || withExcluded && hashesMatch(withExcluded, branch)) continue;
			budget.remaining--;
			return partitionBranches([withExtracted, withExcluded].filter((part) => !!part), rNode, budget);
		}
	}
};
var nodesEqual = (l, r) => arrayEquals(l, r, { isEqual: (a, b) => hashesMatch(a, b) && sameSymbolMeta(a.meta, b.meta) && sameBoundUnits(a, b) });
var sequencesMatch = (l, r) => l && r ? hashesMatch(l, r) && sameSymbolMeta(l.meta, r.meta) && sameBoundUnits(l, r) : l === r;
var sameSymbolMeta = function(l, r) {
	const lSyms = Object.getOwnPropertySymbols(l);
	const rSyms = Object.getOwnPropertySymbols(r);
	if (lSyms.length !== rSyms.length) return false;
	for (const sym of lSyms) if (!Object.prototype.hasOwnProperty.call(r, sym) || !Object.is(l[sym], r[sym])) return false;
	return true;
};
var sameMeta = function(nodes) {
	if (nodes.length < 2) return true;
	const first = nodes[0];
	const firstJson = JSON.stringify(first.metaJson);
	for (let i = 1; i < nodes.length; i++) {
		const node2 = nodes[i];
		if (JSON.stringify(node2.metaJson) !== firstJson || !sameSymbolMeta(first.meta, node2.meta)) return false;
	}
	return true;
};
var childrenExcept = (node2, kinds) => node2.children.filter((child) => !kinds.includes(child.kind));
var assertDeterminateOverlap = function(l, r) {
	if (l.hasAlias || r.hasAlias) {
		if (!isResolutionFinal()) {
			queueUnchecked(() => {
				if ((l.tfs || r.tfs) && !l.equals(r) && !(intersectNodesRoot(l._in, r._in, l.$) instanceof Disjoint)) assertDeterminateOverlap(l, r);
			}, `${l.id}|${r.id}`);
			return false;
		}
		if (!l.tfs && !r.tfs) return false;
	} else if (!l.alters && !r.alters) return false;
	const joined = joinedIfDeterminate(l, r);
	if (joined !== null) return joined;
	return throwParseError(writeIndiscriminableMorphMessage(l.expression, r.expression, describeIndiscriminableDetails(l, r)));
};
var joinedIfDeterminate = function(l, r) {
	const narrows = narrowsToOverlap(l, r);
	if (sameTransforms(l, r, flatMorphsAreEqual)) {
		if (sameTransforms(l, r, flatMorphsAllowAlike)) return false;
		if (!narrows) return null;
		const overlapping2 = narrowToOverlap(l, r);
		return !overlapping2 || sameTransforms(overlapping2[0], overlapping2[1], flatMorphsAllowAlike) ? false : null;
	}
	if (l.deletesOnly && r.deletesOnly) return true;
	const overlapping = narrows && narrowToOverlap(l, r);
	return overlapping && overlapping[0].equals(overlapping[1]) ? false : null;
};
var sameTransforms = function(l, r, isEqual) {
	return arrayEquals(l.topMorphs, r.topMorphs) && l.inverse === r.inverse && arrayEquals(l.flatMorphs, r.flatMorphs, { isEqual }) && arrayEquals(transformingAliasRefsOf(l), transformingAliasRefsOf(r), { isEqual: flatRefsAreEqual });
};
var flatMorphsAllowAlike = function(l, r) {
	return flatMorphsAreEqual(l, r) && (l.node === r.node || !l.node.is("morph") || l.node._in.extends(r.node._in) && r.node._in.extends(l.node._in));
};
var narrowsToOverlap = (l, r) => !l.hasAlias && !r.hasAlias && !reachesDefault(l) && !reachesDefault(r);
var narrowToOverlap = function(l, r) {
	const overlap = intersectNodesRoot(l._in, r._in, l.$);
	if (overlap instanceof Disjoint) return null;
	const lOverlap = intersectNodesRoot(l, overlap, l.$);
	if (lOverlap instanceof Disjoint) return null;
	const rOverlap = intersectNodesRoot(r, overlap, l.$);
	return rOverlap instanceof Disjoint ? null : [lOverlap, rOverlap];
};
var staysDeterminate = function(entries) {
	for (let i = 0; i < entries.length - 1; i++) {
		const l = entries[i].branch;
		for (let j = i + 1; j < entries.length; j++) {
			const r = entries[j].branch;
			if ((l.tfs || r.tfs) && !(intersectNodesRoot(l._in, r._in, l.$) instanceof Disjoint) && joinedIfDeterminate(l, r) === null) return false;
		}
	}
	return true;
};
var peekAliasResolution = function(alias2) {
	const registered = $ark.nodesById.get(alias2.reference) ?? alias2.target;
	if (isNode(registered)) return registered;
	if (hasArkKind(registered, "context") && registered.phase === "member") return registered.resolution;
	if (alias2.resolve && isResolutionFinal()) return alias2.resolution;
};
var transformingAliasRefsOf = (node2) => node2.flatRefs.filter((ref) => ref.node.is("alias") && ref.node.tfs);
var formatFlatPath = function(path) {
	return stringifyPath(path, { stringifyNonKey: (node2) => node2.equals($ark.kw.nonNegativeIntegerString.internal) ? "number" : node2.expression });
};
var morphLabelOf = function(node2) {
	const names = node2.piped.map((m) => m.name).filter(Boolean);
	return names.length ? names.join(" -> ") : node2.meta.description;
};
var defaultMorphsByKey = function(node2) {
	const map = /* @__PURE__ */ new Map();
	if (!node2.is("intersection") || !node2.structure) return map;
	for (const p of node2.structure.defaultable) map.set(p.key, p.defMorph);
	const seq = node2.structure.sequence;
	if (seq?.defaultables) {
		const offset = seq.prefix?.length ?? 0;
		for (let i = 0; i < seq.defaultables.length; i++) map.set(offset + i, seq.defMorphs[i]);
	}
	return map;
};
var differingDefaultKeys = function(l, r) {
	const lDefs = defaultMorphsByKey(l);
	const rDefs = defaultMorphsByKey(r);
	const keys = /* @__PURE__ */ new Set([...lDefs.keys(), ...rDefs.keys()]);
	const differing = [];
	for (const k of keys) if (lDefs.get(k) !== rDefs.get(k)) differing.push(typeof k === "number" ? `[${k}]` : formatFlatPath([k]));
	return differing;
};
var describeIndiscriminableDetails = function(l, r) {
	const conflictPaths = /* @__PURE__ */ new Set();
	const unmatched = (refs, others, isAlike) => {
		const byPath = /* @__PURE__ */ new Map();
		for (const ref of refs) if (!others.some((other) => isAlike(ref, other))) {
			const formatted = formatFlatPath(ref.path);
			conflictPaths.add(formatted);
			pushAt(byPath, formatted, ref);
		}
		return byPath;
	};
	const lFlatAt = unmatched(l.flatMorphs, r.flatMorphs, flatMorphsAllowAlike);
	const rFlatAt = unmatched(r.flatMorphs, l.flatMorphs, flatMorphsAllowAlike);
	const lAliases = transformingAliasRefsOf(l);
	const rAliases = transformingAliasRefsOf(r);
	unmatched(lAliases, rAliases, flatRefsAreEqual);
	unmatched(rAliases, lAliases, flatRefsAreEqual);
	for (const k of differingDefaultKeys(l, r)) conflictPaths.add(k);
	const paths = [...conflictPaths].sort();
	const sameExpression = l.expression === r.expression;
	if (paths.length === 1) {
		const path = paths[0];
		const lRefs = lFlatAt.get(path);
		const rRefs = rFlatAt.get(path);
		if (lRefs?.length === 1 && rRefs?.length === 1 && lRefs[0].node.is("morph") && rRefs[0].node.is("morph")) {
			const lName = morphLabelOf(lRefs[0].node);
			const rName = morphLabelOf(rRefs[0].node);
			if (lName && rName && lName !== rName) return `Conflicting morph at ${path}: ${lName} vs ${rName}`;
		}
		return `Conflicting morph at ${path}${sameExpression ? " (distinct morphs with identical expressions)" : ""}`;
	}
	if (paths.length > 1) return `Conflicting morphs at ${paths.length > 3 ? `${paths.slice(0, 3).join(", ")} (+${paths.length - 3} more)` : paths.join(", ")}`;
	if (l.is("morph") && r.is("morph")) {
		const lName = morphLabelOf(l);
		const rName = morphLabelOf(r);
		if (lName && rName && lName !== rName) return `Conflicting morphs: ${lName} vs ${rName}`;
		if (sameExpression) return `Left and Right have distinct ${l.inverse !== r.inverse ? "codec encoders" : "morphs"} despite identical expressions`;
	}
};
var prunesToNull = function(node2, kind) {
	if (node2.is("unit")) return kind === "unit" || isDomainUnit(node2);
	if (node2.is("domain")) return node2.domain !== "number" || !!node2.numberAllowsNaN && !!node2.numberAllowsInfinity;
	return false;
};
var pruneDiscriminant = function(discriminantBranch, discriminantCtx) {
	const path = discriminantCtx.path;
	if (path.length === 1 && typeof path[0] !== "number" && discriminantBranch.is("intersection") && discriminantBranch.structure && !discriminantBranch.inner.predicate && !discriminantBranch.structure.undeclared && !discriminantBranch.structure.index && !discriminantBranch.structure.sequence && isEmptyObject(discriminantBranch.meta) && isEmptyObject(discriminantBranch.structure.meta)) {
		const key = path[0];
		const struct = discriminantBranch.structure;
		const prop = struct.byKey[key];
		if (prop?.required && isEmptyObject(prop.meta) && prunesToNull(prop.value, discriminantCtx.kind)) {
			const dropDomain = discriminantBranch.inner.domain?.domain === "object" && !isReadableOnPrimitive(key);
			const remainingRequired = struct.required.filter((p) => p !== prop);
			const nextInner = { ...discriminantBranch.inner };
			if (dropDomain) delete nextInner.domain;
			if (remainingRequired.length || struct.optional?.length) {
				const structInner = { ...struct.inner };
				if (remainingRequired.length) structInner.required = remainingRequired;
				else delete structInner.required;
				if (structInner.order) {
					const order = structInner.order.filter((k) => k !== key);
					if (order.length) structInner.order = order;
					else delete structInner.order;
				}
				nextInner.structure = discriminantBranch.$.node("structure", structInner);
			} else delete nextInner.structure;
			if (!Object.keys(nextInner).length) return null;
			return discriminantBranch.$.node("intersection", nextInner);
		}
	}
	return discriminantBranch.transform({
		unit: () => null,
		domain: (inner) => inner.domain !== "number" || inner.numberAllowsNaN && inner.numberAllowsInfinity ? null : inner
	}, { shouldTf: (node2, ctx) => {
		if (ctx.path.length > path.length) return false;
		for (let i = 0; i < ctx.path.length; i++) if (ctx.path[i] !== path[i]) return false;
		if (node2.is("union")) return false;
		if (node2.is("intersection") && node2.inner.predicate) return false;
		if (node2.is("domain") && node2.domain === "object") return !isReadableOnPrimitive(path[ctx.path.length]);
		if ((node2.is("domain") || discriminantCtx.kind === "unit" || isDomainUnit(node2)) && ctx.path.length === path.length) return true;
		return node2.children.length !== 0 && node2.kind !== "index";
	} });
};
var isDomainUnit = (node2) => node2.is("unit") && (node2.unit === null || node2.unit === void 0);
var primitivePrototypes = [
	String.prototype,
	Number.prototype,
	Boolean.prototype,
	BigInt.prototype,
	Symbol.prototype
];
var isReadableOnPrimitive = function(key) {
	return key !== void 0 && (typeof key === "number" || typeof key === "string" && integerLikeMatcher.test(key) || primitivePrototypes.some((proto3) => key in proto3));
};
var builtinObjectPrototypes = [
	Object.prototype,
	Array.prototype,
	Function.prototype,
	RegExp.prototype,
	Error.prototype
];
var builtinNonEnumerableKeys = /* @__PURE__ */ new Set([
	"prototype",
	"lastIndex",
	"stack",
	"cause"
]);
var isBuiltinNonEnumerableKey = (key) => builtinNonEnumerableKeys.has(key) || builtinObjectPrototypes.some((proto3) => key in proto3);
var disjointLeavesKeyOverlap = (branch, disjoint) => everyEntryAtUndeclaredKey(branch, disjoint, leavesKeyOverlapAt);
var disjointUsesOwnEnumerableCheck = (branch, disjoint) => everyEntryAtUndeclaredKey(branch, disjoint, (structure2, entry) => !!entry.undeclared || structure2.index !== void 0);
var leavesKeyOverlapAt = function(structure2, entry, depth, key) {
	if (entry.undeclared) return isBuiltinNonEnumerableKey(key);
	if (!structure2.index) return false;
	if (isBuiltinNonEnumerableKey(key)) return true;
	return depth < entry.path.length - 1 && structure2.index.some((idx) => idx.signature.allowsUnused(key) && entryAtUndeclaredKey(idx.value, entry, depth + 1, leavesKeyOverlapAt));
};
var everyEntryAtUndeclaredKey = (branch, disjoint, check) => disjoint.length > 0 && disjoint.every((entry) => entryAtUndeclaredKey(branch, entry, 0, check));
var entryAtUndeclaredKey = function(node2, entry, depth, check) {
	if (depth >= entry.path.length) return false;
	if (node2.is("alias")) return isResolutionFinal() ? entryAtUndeclaredKey(node2.resolution, entry, depth, check) : false;
	if (node2.is("union")) return node2.branches.some((b) => entryAtUndeclaredKey(b, entry, depth, check));
	if (!node2.is("intersection") || !node2.structure) return false;
	const key = entry.path[depth];
	if (typeof key === "number") {
		const sequence2 = node2.structure.sequence;
		if (!sequence2) return false;
		if (!sequence2.postfix) {
			const element = key < sequence2.leading.length ? sequence2.tuple[key].node : sequence2.variadic;
			return element ? entryAtUndeclaredKey(element, entry, depth + 1, check) : false;
		}
		return sequence2.tuple.some((el) => entryAtUndeclaredKey(el.node, entry, depth + 1, check));
	}
	const prop = node2.structure.byKey[key];
	return prop ? entryAtUndeclaredKey(prop.value, entry, depth + 1, check) : check(node2.structure, entry, depth, key);
};
var writeIndiscriminableMorphMessage = function(lDescription, rDescription, details) {
	return `An unordered union of a type including a morph and a type with overlapping input is indeterminate:
Left: ${lDescription}
Right: ${rDescription}
Make their inputs disjoint (e.g. with a discriminant key or narrower morph input), or pipe the union of their inputs to a single morph.${details ? `
${details}` : ""}`;
};
var writeOrderedIntersectionMessage = (lDescription, rDescription) => `The intersection of two ordered unions is indeterminate:
Left: ${lDescription}
Right: ${rDescription}`;
var deferredUnitIntersections = /* @__PURE__ */ new WeakSet();
var isDeferredUnitIntersection = (node2) => deferredUnitIntersections.has(node2);
var deferUnitIntersection = function(l, r, ctx) {
	const deferred2 = ctx.$.lazilyResolve(() => r.allowsUnused(l.unit) ? l : $ark.kw.never.internal, `${l.id}&${r.id}`, "&", [l, r]);
	deferredUnitIntersections.add(deferred2);
	return deferred2;
};
var unit = { intersections: {
	unit: (l, r) => Disjoint.init("unit", l, r),
	...defineRightwardIntersections("unit", function(l, r, ctx) {
		const rBasis = r.is("intersection") ? r.basis ?? r.children.find((rConstraint) => rConstraint.implied?.allowsUnused(l.unit) === false)?.implied : r;
		if (rBasis && !rBasis.allowsUnused(l.unit)) {
			const rDomain = rBasis.is("domain") ? rBasis : rBasis.is("proto") ? $ark.kw.object : null;
			if (rDomain && l.domain !== rDomain.domain) {
				const lDomainDisjointValue = l.domain === "undefined" || l.domain === "null" || l.domain === "boolean" ? l.domain : $ark.kw[l.domain];
				return Disjoint.init("domain", lDomainDisjointValue, rDomain);
			}
			return Disjoint.init("assignability", l, rBasis);
		}
		if (!r.is("intersection")) return l;
		if (!isResolutionFinal() && r.hasAlias) return deferUnitIntersection(l, r, ctx);
		const deferOnError = !isResolutionFinal() && Boolean(r.inner.predicate || r.userCode);
		for (const rConstraint of r.children) {
			if (rConstraint === rBasis) continue;
			if (deferOnError) try {
				if (rConstraint.allowsUnused(l.unit)) continue;
			} catch (e) {
				if (e instanceof ParseError) throw e;
				return deferUnitIntersection(l, r, ctx);
			}
			else if (rConstraint.allowsUnused(l.unit)) continue;
			return Disjoint.init("assignability", l, rConstraint);
		}
		return l;
	})
} };
var index = { intersections: { index: function(l, r, ctx) {
	if (l.signature.equals(r.signature)) {
		const valueIntersection = intersectOrPipeNodes(l.value, r.value, ctx);
		const value = valueIntersection instanceof Disjoint ? $ark.kw.never.internal : valueIntersection;
		return ctx.$.node("index", {
			signature: l.signature,
			value
		});
	}
	if (l.signature.extends(r.signature) && l.value.subsumes(r.value)) return r;
	if (r.signature.extends(l.signature) && r.value.subsumes(l.value)) return l;
	return null;
} } };
var intersectProps = function(l, r, ctx) {
	if (l.key !== r.key) return null;
	const key = l.key;
	let value = intersectOrPipeNodes(l.value, r.value, ctx);
	const kind = l.required || r.required ? "required" : "optional";
	if (value instanceof Disjoint) {
		if (kind === "optional") value = $ark.kw.never.internal;
		else return value.withPrefixKey(l.key, l.required && r.required ? "required" : "optional");
	}
	if (kind === "required") return ctx.$.node("required", {
		key,
		value
	});
	const defaultIntersection = l.hasDef() ? r.hasDef() ? l.default === r.default ? l.default : throwParseError(writeDefaultIntersectionMessage(l.default, r.default)) : l.default : r.hasDef() ? r.default : unset;
	return ctx.$.node("optional", defaultIntersection === unset ? {
		key,
		value
	} : {
		key,
		value,
		default: defaultIntersection
	}, { reduced: true });
};
var required = { intersections: {
	required: intersectProps,
	optional: intersectProps
} };
var optional = {
	reduce: function(inner, $) {
		if ($.cfg.exactOptionalPropertyTypes === false) {
			const value = withUndefined(inner.value);
			if (value !== inner.value) inner.value = deferAliases(value, $);
		}
	},
	intersections: { optional: intersectProps }
};
var valuesWithUndefined = /* @__PURE__ */ new WeakMap();
var withUndefined = function(value) {
	let result = valuesWithUndefined.get(value);
	if (!result) {
		result = !value.hasAlias && domainsOf(value) & unitBitsOf("undefined") && value.allowsUnused(void 0) ? value : value.or($ark.kw.undefined);
		if (!value.hasAlias) valuesWithUndefined.set(value, result);
	}
	return result;
};
var writeDefaultIntersectionMessage = (lValue, rValue) => `Invalid intersection of default values ${printable(lValue)} & ${printable(rValue)}`;
var sequence = {
	reduce: function(raw, $) {
		const inner = normalizedSequence(raw, $.cfg.exactOptionalPropertyTypes === false ? $ : void 0);
		if (inner) return $.node("sequence", inner, { reduced: true });
	},
	intersections: { sequence: function(l, r, ctx) {
		const rootState = _intersectSequences({
			l: l.tuple,
			r: r.tuple,
			disjoint: new Disjoint(),
			result: [],
			fixedVariants: [],
			realigned: false,
			ctx
		});
		const branches = [rootState, ...rootState.fixedVariants];
		const viableBranches = branches.filter((state) => state.disjoint.length === 0 && fitsLength(state));
		const sequenceOf = (result) => {
			const inner = sequenceTupleToInner(result);
			return ctx.$.node("sequence", normalizedSequence(inner) ?? inner, { reduced: true });
		};
		return viableBranches.length === 0 ? new Disjoint(...new Set(branches.filter(fitsLength).flatMap((state) => state.disjoint))) : viableBranches.length === 1 && viableBranches[0].result.length ? sequenceOf(viableBranches[0].result) : ctx.$.node("union", { branches: viableBranches.map((state) => ctx.$.node("intersection", {
			proto: ctx.$.node("proto", { proto: Array }),
			...state.result.length ? { structure: ctx.$.node("structure", {
				undeclared: "ignore",
				sequence: sequenceOf(state.result)
			}) } : { exactLength: ctx.$.node("exactLength", { rule: 0 }) }
		})) });
	} }
};
var normalizedSequence = function(raw, loose$) {
	let widened = false;
	const widen = (node2) => {
		const result = withUndefined(node2);
		if (result === node2) return node2;
		widened = true;
		return deferAliases(result, loose$);
	};
	let minVariadicLength = raw.minVariadicLength ?? 0;
	const prefix = raw.prefix?.slice() ?? [];
	const defaultables = (loose$ ? raw.defaultables?.map(([node2, value]) => [widen(node2), value]) : raw.defaultables?.slice()) ?? [];
	const optionals = (loose$ ? raw.optionals?.map(widen) : raw.optionals?.slice()) ?? [];
	const postfix = raw.postfix?.slice() ?? [];
	if (raw.variadic) {
		while (optionals[optionals.length - 1]?.equals(raw.variadic)) optionals.pop();
		if (optionals.length === 0 && defaultables.length === 0) while (prefix[prefix.length - 1]?.equals(raw.variadic)) {
			prefix.pop();
			minVariadicLength++;
		}
		while (postfix[0]?.equals(raw.variadic)) {
			postfix.shift();
			minVariadicLength++;
		}
	} else if (optionals.length === 0 && defaultables.length === 0) prefix.push(...postfix.splice(0));
	if (widened || minVariadicLength !== (raw.minVariadicLength ?? 0) || raw.prefix && raw.prefix.length !== prefix.length) return {
		...raw,
		prefix,
		defaultables,
		optionals,
		postfix,
		...minVariadicLength ? { minVariadicLength } : {}
	};
};
var sequenceTupleToInner = function(tuple) {
	return tuple.reduce((result, element) => {
		if (element.kind === "variadic") result.variadic = element.node;
		else if (element.kind === "defaultables") result.defaultables = append(result.defaultables, [[element.node, element.default]]);
		else result[element.kind] = append(result[element.kind], element.node);
		return result;
	}, {});
};
var _intersectSequences = function(s) {
	const [lHead, ...lTail] = s.l;
	const [rHead, ...rTail] = s.r;
	if (!lHead || !rHead) return s;
	const lHasPostfix = lTail[lTail.length - 1]?.kind === "postfix";
	const rHasPostfix = rTail[rTail.length - 1]?.kind === "postfix";
	const kind = lHead.kind === "prefix" || rHead.kind === "prefix" ? "prefix" : lHead.kind === "postfix" || rHead.kind === "postfix" ? "postfix" : lHead.kind === "variadic" && rHead.kind === "variadic" ? "variadic" : lHasPostfix || rHasPostfix ? "prefix" : lHead.kind === "defaultables" || rHead.kind === "defaultables" ? "defaultables" : "optionals";
	const postfixSide = kind !== "prefix" ? void 0 : rHead.kind === "variadic" && rHasPostfix ? "r" : lHead.kind === "variadic" && lHasPostfix ? "l" : void 0;
	if (postfixSide) s.fixedVariants.push(_intersectSequences({
		...s,
		disjoint: new Disjoint(...s.disjoint),
		[postfixSide]: asPrefix(postfixSide === "l" ? lTail : rTail),
		realigned: true
	}));
	const result = intersectOrPipeNodes(lHead.node, rHead.node, s.ctx);
	if (result instanceof Disjoint) {
		if (kind === "prefix" || kind === "postfix") {
			s.disjoint.push(...result.withPrefixKey(kind === "prefix" ? s.result.length : `-${lTail.length + 1}`, kind === "prefix" && !s.realigned && elementIsRequired(lHead) && elementIsRequired(rHead) ? "required" : "optional"));
			s.result = [...s.result, {
				kind,
				node: $ark.kw.never.internal
			}];
		} else if (kind === "optionals" || kind === "defaultables") return s;
		else return _intersectSequences({
			...s,
			l: alignPostfix(lHead, lTail, rTail.length),
			r: alignPostfix(rHead, rTail, lTail.length),
			realigned: true
		});
	} else if (kind === "defaultables") {
		if (lHead.kind === "defaultables" && rHead.kind === "defaultables" && lHead.default !== rHead.default) throwParseError(writeDefaultIntersectionMessage(lHead.default, rHead.default));
		s.result = [...s.result, {
			kind,
			node: result,
			default: lHead.kind === "defaultables" ? lHead.default : rHead.kind === "defaultables" ? rHead.default : throwInternalError(`Unexpected defaultable intersection from ${lHead.kind} and ${rHead.kind} elements.`)
		}];
	} else s.result = [...s.result, {
		kind,
		node: result
	}];
	const lRemaining = s.l.length;
	const rRemaining = s.r.length;
	if (lHead.kind !== "variadic" || lRemaining >= rRemaining && (rHead.kind === "variadic" || rHead.kind === "postfix" || rRemaining === 1)) s.l = lTail;
	if (rHead.kind !== "variadic" || rRemaining >= lRemaining && (lHead.kind === "variadic" || lHead.kind === "postfix" || lRemaining === 1)) s.r = rTail;
	return _intersectSequences(s);
};
var asPrefix = (elements) => elements.map((element) => ({
	...element,
	kind: "prefix"
}));
var alignPostfix = (variadic, postfix, length) => asPrefix([...Array.from({ length: length - postfix.length }, () => variadic), ...postfix]);
var elementIsRequired = (el) => el.kind === "prefix" || el.kind === "postfix";
var fitsLength = (s) => !s.l.some(elementIsRequired) && !s.r.some(elementIsRequired);
var intersectPropsAndIndex = function(l, r, $) {
	const kind = l.required ? "required" : "optional";
	if (r.signature.allowsCtx || !r.signature.allowsUnused(l.key)) return null;
	const intersectValues = (lValue, rValue) => lValue.alters && rValue.alters ? intersectNodesRoot(lValue._in, rValue._in, $) : intersectNodesRoot(lValue, rValue, $);
	const value = intersectValues(l.value, r.value);
	if (l.is("optional") && l.hasDef()) assertDefaultValueAssignability(value instanceof Disjoint ? $ark.kw.never.internal : r.value, l.default, l.key);
	if (kind === "required" && inProgress.definitions && !(value instanceof Disjoint) && value.is("alias")) queueUnchecked(() => {
		const resolved = intersectValues(resolvedRoot(l.value), resolvedRoot(r.value));
		if (resolved instanceof Disjoint) resolved.withPrefixKey(l.key, "optional").throw();
	}, `${l.id}&${r.id}`);
	if (value instanceof Disjoint) return kind === "optional" ? $.node("optional", {
		key: l.key,
		value: $ark.kw.never.internal
	}, { reduced: true }) : value.withPrefixKey(l.key, "optional");
	return null;
};
var resolvedRoot = (node2) => node2.is("alias") ? node2.resolution : node2;
var propertyOf = (key) => typeof key === "symbol" ? key : String(key);
var allowedKeys = /* @__PURE__ */ new WeakMap();
var allowedKeysOf = function(node2) {
	let keys = allowedKeys.get(node2);
	if (!keys) {
		keys = node2.keyof();
		if (node2.sequence) keys = keys.rawOr($ark.kw.nonNegativeIntegerString.internal);
		if (node2.undeclared === "reject") keys = keys.rawOr($ark.kw.symbol.internal);
		allowedKeys.set(node2, keys);
	}
	return keys;
};
var maxCountedIndices = 1024;
var allowedIndexCountOf = function(keys, sequence2) {
	if ($ark.kw.nonNegativeIntegerString.internal.extends(keys)) return null;
	const max2 = Math.min(sequence2.maxLength ?? maxCountedIndices, maxCountedIndices);
	let count = 0;
	while (count < max2 && keys.allowsUnused(`${count}`)) count++;
	if (count === sequence2.maxLength) return null;
	return count < maxCountedIndices || !keys.allowsUnused(`${count}`) ? count : null;
};
var requiredElementAt = function(sequence2, i) {
	const variadicEnd = sequence2.preLen + sequence2.minVariadicLength;
	return i < sequence2.preLen ? sequence2.prefix[i] : i < variadicEnd ? sequence2.variadic : sequence2.postfix[i - variadicEnd];
};
var narrowToKeysOf = function(node2, other, otherInner, derived, roots, $) {
	const disjoint = new Disjoint();
	const keys = allowedKeysOf(node2);
	const count = node2.undeclared === "reject" && other.sequence ? allowedIndexCountOf(keys, other.sequence) : null;
	if (count !== null) {
		const sequence2 = other.sequence;
		if (sequence2.minLength > count) {
			const value = requiredElementAt(sequence2, count);
			disjoint.push(...Disjoint.init("presence", $ark.kw.never.internal, value).withPrefixKey(count, "required"));
		} else if (count === 0) otherInner.sequence = $.node("sequence", { variadic: $ark.kw.never.internal });
		else roots.push($.node("intersection", {
			proto: $.node("proto", { proto: Array }),
			maxLength: $.node("maxLength", { rule: count })
		}));
	}
	for (const k of other.requiredKeys) {
		if (keys.allowsUnused(k)) continue;
		disjoint.add("presence", $ark.kw.never.internal, other.byKey[k].value, {
			path: [k],
			undeclared: node2.handlesUndeclared
		});
	}
	if (otherInner.optional) otherInner.optional = otherInner.optional.filter((n) => keys.allowsUnused(n.key));
	if (otherInner.index) otherInner.index = otherInner.index.flatMap((n) => {
		if (n.signature.extends(keys)) return n;
		const overlap = intersectNodesRoot(keys, n.signature, $);
		if (overlap instanceof Disjoint) return [];
		const normalized = normalizeIndex(overlap, n.value, $);
		for (const prop of normalized.required ?? []) derived.push($.node("optional", prop.inner, { reduced: true }));
		derived.push(...normalized.optional ?? []);
		return normalized.index ?? [];
	});
	return disjoint;
};
var structure = {
	sort: function(inner) {
		if (inner.required) inner.required = sortSiblings(inner.required);
		if (inner.optional) inner.optional = sortSiblings(inner.optional);
		if (inner.index) inner.index = sortSiblings(inner.index);
		normalizeOrder(inner);
	},
	intersections: { structure: function(l, r, ctx) {
		const lInner = { ...l.inner };
		const rInner = { ...r.inner };
		const disjointResult = new Disjoint();
		const lDerived = [];
		const rDerived = [];
		const roots = [];
		if (l.handlesUndeclared) disjointResult.push(...narrowToKeysOf(l, r, rInner, rDerived, roots, ctx.$));
		if (r.handlesUndeclared) disjointResult.push(...narrowToKeysOf(r, l, lInner, lDerived, roots, ctx.$).invert());
		const baseInner = l.props.length || r.props.length ? { order: [...l.keyOrder, ...r.keyOrder] } : {};
		if (l.undeclared || r.undeclared) baseInner.undeclared = l.undeclared === "reject" || r.undeclared === "reject" ? "reject" : l.undeclared === "delete" || r.undeclared === "delete" ? "delete" : "ignore";
		const childIntersectionResult = intersectConstraints({
			kind: "structure",
			baseInner,
			l: r.handlesUndeclared ? flattenConstraints(lInner) : flattenInner(l.inner),
			r: [
				...lDerived,
				...l.handlesUndeclared ? flattenConstraints(rInner) : flattenInner(r.inner),
				...rDerived
			],
			roots,
			ctx
		});
		if (childIntersectionResult instanceof Disjoint) disjointResult.push(...childIntersectionResult);
		if (disjointResult.length) return disjointResult;
		if (l.index && r.props.length || r.index && l.props.length) {
			const uncheckedBefore = uncheckedQueued();
			const result = structure.reduce(childIntersectionResult.inner, ctx.$) ?? childIntersectionResult;
			if (uncheckedQueued() > uncheckedBefore && !(result instanceof Disjoint)) markUnchecked(result);
			return result;
		}
		return childIntersectionResult;
	} },
	reduce: function(inner, $) {
		if (!inner.required && !inner.optional) return;
		const uncheckedBefore = uncheckedQueued();
		const seen = /* @__PURE__ */ new Set();
		let updated = false;
		const newOptionalProps = inner.optional ? [...inner.optional] : [];
		const required2 = inner.required ?? [];
		const props = inner.optional ? [...required2, ...inner.optional] : required2;
		for (let i = 0; i < props.length; i++) {
			const prop = props[i];
			const key = propertyOf(prop.key);
			if (seen.has(key)) throwParseError(writeDuplicateKeyMessage(prop.key));
			seen.add(key);
			if (!inner.index) continue;
			for (const index2 of inner.index) {
				const intersection2 = intersectPropsAndIndex(prop, index2, $);
				if (intersection2 instanceof Disjoint) return intersection2;
				if (intersection2 !== null) {
					newOptionalProps[i - required2.length] = intersection2;
					updated = true;
				}
			}
		}
		if (updated) {
			const reduced = $.node("structure", {
				...inner,
				optional: newOptionalProps
			}, { reduced: true });
			if (uncheckedQueued() > uncheckedBefore) markUnchecked(reduced);
			return reduced;
		}
	}
};
var setImplementationsByKind = {
	min,
	max,
	minLength,
	maxLength,
	exactLength,
	after,
	before,
	notEqual,
	notEqualLength,
	alias,
	domain,
	unit,
	proto,
	union: unionImplementation,
	morph,
	intersection,
	divisor,
	pattern,
	predicate,
	required,
	optional,
	index,
	sequence,
	structure
};
var defaultIntersectionCache = /* @__PURE__ */ new WeakMap();
var patternIntersectionCache = /* @__PURE__ */ new WeakMap();
var checkedAsOf = 0;
var intersectNodesRoot = (l, r, $) => intersectOrPipeNodes(l, r, {
	$,
	invert: false,
	pipe: false
});
var pipeNodesRoot = (l, r, $) => intersectOrPipeNodes(l, r, {
	$,
	invert: false,
	pipe: true
});
var disjointOf = (node2) => $ark.sets.disjointOf?.(node2) ?? $ark.patterns?.disjointOf(node2);
var intersectOrPipeNodes = (function(l, r, ctx) {
	if (checkedAsOf !== uncheckedDiscards()) {
		defaultIntersectionCache = /* @__PURE__ */ new WeakMap();
		patternIntersectionCache = /* @__PURE__ */ new WeakMap();
		checkedAsOf = uncheckedDiscards();
	}
	const intersectionCache = $ark.patterns ? patternIntersectionCache : defaultIntersectionCache;
	let cacheByOperator = intersectionCache.get(ctx.$);
	if (!cacheByOperator) intersectionCache.set(ctx.$, cacheByOperator = {
		"&": /* @__PURE__ */ new WeakMap(),
		"|>": /* @__PURE__ */ new WeakMap()
	});
	const cacheByL = cacheByOperator[ctx.pipe ? "|>" : "&"];
	let cacheByR = cacheByL.get(l);
	const cached2 = cacheByR?.get(r);
	if (cached2 !== void 0 && !(isNode(cached2) && isDeferredUnitIntersection(cached2) && isResolutionFinal())) {
		$ark.reached?.cached(cacheByR, r);
		return cached2;
	}
	const mark = $ark.reached?.mark();
	const isPureIntersection = !ctx.pipe || !l.alters && !r.alters;
	if (isPureIntersection && l.equals(r) && sameBoundUnits(l, r)) return l;
	let result = isPureIntersection ? disjointInputsOf(l, r, ctx) ?? _intersectNodes(l, r, ctx) : l.hasKindIn(...rootKinds) ? _pipeNodes(l, r, ctx) : _intersectNodes(l, r, ctx);
	if (isNode(result)) result = disjointOf(result) ?? (l.equals(result) && listsKeysAlike(l, result) && sameBoundUnits(l, result) ? l : r.equals(result) && listsKeysAlike(r, result) && sameBoundUnits(r, result) ? r : result);
	if (!cacheByR) cacheByL.set(l, cacheByR = /* @__PURE__ */ new WeakMap());
	cacheByR.set(r, result);
	$ark.reached?.store(mark, cacheByR, r);
	return result;
});
var readingInputOf = /* @__PURE__ */ new Set();
var unreadInputOf = function(node2) {
	if (!node2.hasAlias) return node2._in;
	if (readingInputOf.has(node2)) return;
	readingInputOf.add(node2);
	try {
		return node2._in;
	} finally {
		readingInputOf.delete(node2);
	}
};
var disjointInputsOf = function(l, r, ctx) {
	if (!l.isRoot() || !r.isRoot()) return;
	if (!(l.hasMorph && r.hasMorph) && !reachesDefault(l) && !reachesDefault(r)) return;
	const lIn = unreadInputOf(l);
	const rIn = lIn && unreadInputOf(r);
	if (!lIn || !rIn || lIn === l && rIn === r) return;
	const inputs = intersectOrPipeNodes(lIn, rIn, ctx);
	if (inputs instanceof Disjoint) return inputs;
};
var listsKeysAlike = function(l, r) {
	return l === r || l.children.length === r.children.length && !l.inOrder?.some((prop, i) => prop.key !== r.inOrder[i].key) && l.children.every((child, i) => listsKeysAlike(child, r.children[i]));
};
var boundUnitOf = (node2) => node2.kind !== "unit" ? node2.inner.unit : void 0;
var hasCustomBoundUnit = (node2) => isCustomBoundUnit(boundUnitOf(node2)) || node2.children.some(hasCustomBoundUnit);
var sameBoundUnits = function(l, r) {
	return l === r || (l.kind !== r.kind || l.children.length !== r.children.length ? !hasCustomBoundUnit(l) && !hasCustomBoundUnit(r) : sameBoundUnit(boundUnitOf(l), boundUnitOf(r)) && l.children.every((child, i) => sameBoundUnits(child, r.children[i])));
};
var _intersectNodes = function(l, r, ctx) {
	const leftmostKind = l.precedence < r.precedence ? l.kind : r.kind;
	const implementation = setImplementationsByKind[l.kind].intersections[r.kind] ?? setImplementationsByKind[r.kind].intersections[l.kind];
	if (implementation === void 0) return null;
	else if (leftmostKind === l.kind) return implementation(l, r, ctx);
	else {
		let result = implementation(r, l, {
			...ctx,
			invert: !ctx.invert
		});
		if (result instanceof Disjoint) result = result.invert();
		return result;
	}
};
var _pipeNodes = (l, r, ctx) => l.alters || r.alters ? ctx.invert ? pipeMorphed(r, l, ctx) : pipeMorphed(l, r, ctx) : _intersectNodes(l, r, ctx);
var pipeMorphed = function(from, to, ctx) {
	return from.distribute((fromBranch) => _pipeMorphed(fromBranch, to, ctx), (results) => {
		const viableBranches = results.filter(isNode);
		return viableBranches.length === 0 ? Disjoint.init("union", from.branches, to.branches) : ctx.$.node("union", { branches: viableBranches });
	});
};
var _pipeMorphed = function(from, to, ctx) {
	if (from.is("morph")) {
		const morphs = [...from.morphs];
		if (from.tail) {
			const outIntersection = intersectOrPipeNodes(from.tail, to, ctx);
			if (outIntersection instanceof Disjoint) return outIntersection;
			morphs[morphs.length - 1] = outIntersection;
		} else morphs.push(to);
		let declaredOut;
		if (from.inner.declaredOut && to.is("intersection") && !to.basis && !to.isUnknown() && (isIoFinal() || !from.inner.declaredOut.hasAlias && !to.hasAlias)) {
			const outTersection = intersectOrPipeNodes(from.inner.declaredOut, to, ctx);
			if (outTersection instanceof Disjoint) return outTersection;
			declaredOut = outTersection._out;
		}
		return ctx.$.node("morph", {
			morphs,
			...from.inner.declaredIn && { declaredIn: from.inner.declaredIn },
			...declaredOut && { declaredOut },
			inverse: from.inner.inverse
		});
	}
	if (to.is("morph")) {
		const inTersection = intersectOrPipeNodes(from, to._in, ctx);
		if (inTersection instanceof Disjoint) return inTersection;
		return ctx.$.node("morph", { morphs: [inTersection, to] });
	}
	if (!from.alters && !to.alters) {
		const intersection2 = intersectOrPipeNodes(from, to, ctx);
		if (intersection2 instanceof Disjoint) return intersection2;
	}
	return ctx.$.node("morph", { morphs: [from, to] });
};
var ownKeyPredicates = /* @__PURE__ */ new WeakMap();
var ownKeysPredicates = /* @__PURE__ */ new WeakSet();
var jsonSchemaWriters = {
	union: writeUnionJsonSchema,
	nullable: writeNullableJsonSchema,
	default: writeDefaultJsonSchema
};
var jsonSchemaContextOf = function(cfg, writers) {
	return {
		...cfg,
		path: "",
		open: [],
		defNamesById: {},
		aliasNamesById: {},
		aliasScopes: /* @__PURE__ */ new Set(),
		aliasesFound: /* @__PURE__ */ new Set(),
		defs: {},
		refPrefix: refPrefixOf(cfg),
		writers
	};
};
var rootToJsonSchema = function(node2, opts) {
	const ctx = jsonSchemaContextOf(mergeToJsonSchemaConfigs(node2.$.cfg.toJsonSchema, opts), opts[unionJsonSchemaWritersKey] ?? jsonSchemaWriters);
	ctx.fallback = flatMorph(ctx.fallback, (code, handler) => [code, handler === ToJsonSchema.defaultConfig.fallback[code] ? (fallbackCtx) => ToJsonSchema.throw(code, fallbackCtx, ctx.path) : handler]);
	const schema = Object.assign(typeof ctx.dialect === "string" ? { $schema: ctx.dialect } : {}, toJsonSchemaRecurse(ctx.io === "out" ? node2._out : node2, ctx));
	if (Array.isArray(ctx.aliasDefs)) {
		const missing = ctx.aliasDefs.find((name) => !ctx.aliasesFound.has(name));
		if (missing !== void 0) throwParseError(writeUnresolvableMessage(missing));
	}
	if (isEmptyObject(ctx.defs)) return schema;
	const defs = ctx.defs;
	if (ctx.target === "draft-07") Object.assign(schema, { definitions: defs });
	else if (ctx.target === "draft-2020-12") schema.$defs = defs;
	else {
		ctx.path = "";
		return ctx.fallback.defs({
			code: "defs",
			base: schema,
			defs
		});
	}
	return schema;
};
var refPrefixByTarget = {
	"draft-2020-12": "#/$defs/",
	"draft-07": "#/definitions/",
	"openapi-3.0": "#/components/schemas/",
	"openapi-3.1": "#/components/schemas/"
};
var refPrefixOf = function(ctx) {
	return ctx.target === "openapi-3.0" && ctx.fallback.defs === ToJsonSchema.standardFallback.defs ? "#/definitions/" : refPrefixByTarget[ctx.target];
};
var toJsonSchemaRecurse = function(node2, ctx) {
	if (node2.is("alias")) {
		const name2 = aliasNameOf(node2);
		if (name2 !== void 0) nameDef(node2.resolution, name2, ctx);
		return toJsonSchemaRecurse(node2.resolution, ctx);
	}
	if (ctx.aliasDefs) {
		if (!ctx.aliasScopes.has(node2.$)) addAliasNames(node2.$, ctx);
		const aliasName = ctx.aliasNamesById[node2.id];
		if (aliasName !== void 0) nameDef(node2, aliasName, ctx);
	}
	const i = ctx.open.lastIndexOf(node2.id);
	if (i !== -1 && ctx.open.slice(i).every((id) => !hasOwn(ctx.defNamesById, id)) || ctx.useRefs && !node2.alwaysExpandJsonSchema) nameDef(node2, nameOfId(node2.id), ctx);
	const name = hasOwn(ctx.defNamesById, node2.id) ? ctx.defNamesById[node2.id] : void 0;
	if (name !== void 0 && (i !== -1 || hasOwn(ctx.defs, name) && ctx.defs[name] !== void 0)) return refTo(name, ctx);
	ctx.open.push(node2.id);
	const schema = toResolvedJsonSchema(node2, ctx);
	ctx.open.pop();
	const defName = hasOwn(ctx.defNamesById, node2.id) ? ctx.defNamesById[node2.id] : void 0;
	if (defName === void 0) return schema;
	defineValue(ctx.defs, defName, schema);
	return refTo(defName, ctx);
};
var refTo = (name, ctx) => ({ $ref: ctx.refPrefix + encodeURIComponent(name.replace(/~/g, "~0").replace(/\//g, "~1")) });
var nameOfId = (id) => id.replace(/(\d)_\d+$|\d+$/, "$1");
var aliasNameOf = function(node2) {
	return node2.isIo ? aliasNameOf(node2.operands[0]) : node2.reference === node2.resolution.id ? nameOfId(node2.reference) : void 0;
};
var addAliasNames = function($, ctx) {
	ctx.aliasScopes.add($);
	const aliasDefs = ctx.aliasDefs;
	const listed = aliasDefs !== true;
	if (!listed && $.isBuiltin) return;
	const add = (path, name) => {
		const segments = path.split(".");
		let def = $.aliases;
		for (let i = 0; i < segments.length; i++) {
			const k = segments[i];
			if (!def || typeof def !== "object" || i > 0 && !hasArkKind(def, "module") || !hasOwn(def, k)) return false;
			def = def[k];
		}
		if (hasArkKind(def, "module")) for (const k of Object.keys(def)) if (k === "root") addResolution(path, name);
		else add(`${path}.${k}`, k);
		else if (def !== void 0) addResolution(path, name);
		return def !== void 0;
	};
	const addResolution = (path, name) => {
		const resolution = $.maybeResolve(path);
		if (!hasArkKind(resolution, "root")) return;
		const parts = [
			resolution,
			resolution.in,
			resolution.out
		];
		for (const part of parts) {
			if (part.alwaysExpandJsonSchema && !(listed && part === resolution)) continue;
			ctx.aliasNamesById[part.id] ??= name;
		}
	};
	for (const alias2 of listed ? aliasDefs : $.exportedNames) {
		const path = alias2[0] === "#" ? alias2.slice(1) : alias2;
		const dot = path.indexOf(".");
		if (!hasOwn($.aliases, dot === -1 ? path : path.slice(0, dot))) continue;
		if (add(path, path.slice(path.lastIndexOf(".") + 1)) && listed) ctx.aliasesFound.add(alias2);
	}
};
var nameDef = function(node2, name, ctx) {
	if (hasOwn(ctx.defNamesById, node2.id)) return;
	let unique = name;
	for (let i = 2; hasOwn(ctx.defs, unique); i++) unique = `${name}${i}`;
	defineValue(ctx.defs, unique, void 0);
	defineValue(ctx.defNamesById, node2.id, unique);
};
var nonJsonAnnotation = Symbol();
var jsonAnnotationValue = function(value, seen) {
	if (value === null || typeof value === "boolean" || typeof value === "string") return value;
	if (typeof value === "number") return Number.isFinite(value) ? value : nonJsonAnnotation;
	if (value instanceof Date) return Number.isNaN(value.getTime()) ? nonJsonAnnotation : value.toISOString();
	if (typeof value !== "object") return nonJsonAnnotation;
	seen ??= /* @__PURE__ */ new Set();
	if (seen.has(value)) return nonJsonAnnotation;
	seen.add(value);
	if (Array.isArray(value)) {
		const out2 = [];
		for (let i = 0; i < value.length; i++) {
			if (!(i in value)) {
				seen.delete(value);
				return nonJsonAnnotation;
			}
			const jsonItem = jsonAnnotationValue(value[i], seen);
			if (jsonItem === nonJsonAnnotation) {
				seen.delete(value);
				return nonJsonAnnotation;
			}
			out2.push(jsonItem);
		}
		seen.delete(value);
		return out2;
	}
	const proto3 = Object.getPrototypeOf(value);
	if (proto3 !== Object.prototype && proto3 !== null) {
		seen.delete(value);
		return nonJsonAnnotation;
	}
	const out = {};
	for (const [k, prop] of Object.entries(value)) {
		const jsonProp = jsonAnnotationValue(prop, seen);
		if (jsonProp === nonJsonAnnotation) {
			seen.delete(value);
			return nonJsonAnnotation;
		}
		defineValue(out, k, jsonProp);
	}
	seen.delete(value);
	return out;
};
var examplesAnnotationValue = function(value) {
	if (!Array.isArray(value)) return void 0;
	if (!value.length) return [];
	const out = [];
	for (let i = 0; i < value.length; i++) {
		if (!(i in value)) continue;
		const jsonEntry = jsonAnnotationValue(value[i]);
		if (jsonEntry !== nonJsonAnnotation) out.push(jsonEntry);
	}
	return out.length ? out : void 0;
};
var writeNodeAnnotations = function(result, node2, ctx) {
	for (const metaKey in node2.meta) {
		const k = metaKey === "label" && node2.meta.title === void 0 ? "title" : metaKey;
		if (!annotationKeys.has(k) && !k.startsWith("x-")) continue;
		const v = node2.meta[metaKey];
		if (typeof v === "function" && k !== "default") continue;
		let jsonValue;
		if (k === "examples") jsonValue = examplesAnnotationValue(v);
		else if (k === "default") jsonValue = typeof v !== "function" && isJsonData(v) ? v : ctx.fallback.defaultValue({
			code: "defaultValue",
			value: v
		});
		else {
			const converted = jsonAnnotationValue(v);
			if (converted !== nonJsonAnnotation) jsonValue = converted;
		}
		if (jsonValue !== void 0) writeAnnotation(result, k, jsonValue, ctx);
	}
};
var toResolvedJsonSchema = function(node2, ctx, writeInner = () => innerToJsonSchemaByKind[node2.kind](node2, ctx)) {
	const { jsonSchema } = node2.meta;
	const result = jsonSchema ? {} : writeInner();
	writeNodeAnnotations(result, node2, ctx);
	return jsonSchema ? Object.assign(result, jsonSchema) : result;
};
var annotationKeys = /* @__PURE__ */ new Set([
	"title",
	"description",
	"default",
	"examples",
	"deprecated",
	"readOnly",
	"writeOnly",
	"$comment",
	"format",
	"contentEncoding",
	"contentMediaType"
]);
var branchGroupsToJsonSchema = function(node2, branchGroups, ctx) {
	if (branchGroups.length === 1 && branchGroups[0].equals($ark.kw.boolean)) return { type: "boolean" };
	const branchSchemas = branchGroups.map((group) => toJsonSchemaRecurse(group, ctx));
	if (!isEmptyObject(node2.meta)) {
		const unionAnnotations = {};
		writeNodeAnnotations(unionAnnotations, node2, ctx);
		if (!isEmptyObject(unionAnnotations)) for (let i = 0; i < branchSchemas.length; i++) {
			const branch = branchSchemas[i];
			const group = branchGroups[i];
			if ("$ref" in branch || group.meta.jsonSchema) continue;
			const branchDict = branch;
			for (const [k, v] of Object.entries(unionAnnotations)) if (hasOwn(branchDict, k) && (branchDict[k] === v || k in group.meta && group.meta[k] === node2.meta[k])) delete branchDict[k];
		}
	}
	return ctx.writers.union(branchSchemas, ctx.target, node2.meta, node2.metaJson, discriminantOf(branchGroups, ctx));
};
var discriminantOf = function(branches, ctx) {
	const tagsByBranch = [];
	for (const branch of branches) {
		const tags = tagsOf(branch, ctx);
		if (!tags) return;
		tagsByBranch.push(tags);
	}
	keys: for (const key of tagsByBranch[0]?.keys() ?? []) {
		const seen = /* @__PURE__ */ new Set();
		const values = [];
		for (const tags of tagsByBranch) {
			const branchValues = tags.get(key);
			if (!branchValues) continue keys;
			for (const value of branchValues) {
				if (seen.has(value)) continue keys;
				seen.add(value);
			}
			values.push(branchValues);
		}
		return {
			key,
			values,
			writesKeyword: ctx.discriminator ?? (ctx.target === "openapi-3.0" || ctx.target === "openapi-3.1")
		};
	}
};
var tagsOf = function(branch, ctx) {
	if (branch.meta.jsonSchema) return;
	if (branch.is("alias")) return tagsOf(branch.resolution, ctx);
	if (branch.is("morph")) {
		const accepted = branch.declaredIn ?? branch.head;
		return ctx.io === "in" && accepted ? tagsOf(accepted, ctx) : void 0;
	}
	if (!branch.is("intersection")) return;
	const { basis, structure: structure2 } = branch;
	if (!structure2 || structure2.meta.jsonSchema || !basis?.is("domain") || basis.domain !== "object") return;
	const tags = /* @__PURE__ */ new Map();
	for (const prop of structure2.required ?? []) {
		const values = prop.value.meta.jsonSchema ? [] : stringUnitsOf(prop.value);
		if (typeof prop.key === "string" && values.length) tags.set(prop.key, values);
	}
	return tags;
};
var stringUnitsOf = function(node2) {
	const values = [];
	for (const branch of node2.branches) {
		if (!branch.is("unit") || typeof branch.unit !== "string") return [];
		values.push(branch.unit);
	}
	return values;
};
var writeAnnotation = function(schema, k, v, ctx) {
	const annotations = schema;
	if (ctx.target !== "openapi-3.0") annotations[k] = v;
	else if (k === "examples") {
		if (v.length) annotations.example = v[0];
	} else if (k === "contentEncoding") {
		if (v === "base64") annotations.format = "byte";
	} else if (k !== "$comment" && k !== "contentMediaType") annotations[k] = v;
};
var writeJsonSchemaMeta = function(schema, node2, ctx) {
	const jsonSchema = node2.meta.jsonSchema;
	if (!node2.meta.keyword) return Object.assign(schema, jsonSchema);
	for (const k in jsonSchema) writeAnnotation(schema, k, jsonSchema[k], ctx);
	return schema;
};
var isDateBound = (node2) => node2.is("before") || node2.is("after") || node2.is("notEqual") && node2.rule instanceof Date;
var dateBoundsOf = function(node2) {
	let before2;
	let after2;
	const notEqual2 = [];
	for (const child of node2.children) if (child.is("before")) before2 = child.rule;
	else if (child.is("after")) after2 = child.rule;
	else if (child.is("notEqual") && child.rule instanceof Date) notEqual2.push(child.rule);
	if (!before2 && !after2 && !notEqual2.length) return;
	return {
		...before2 && { before: before2 },
		...after2 && { after: after2 },
		...notEqual2.length ? { notEqual: notEqual2 } : {}
	};
};
var dateToJsonSchema = function(bounds, ctx) {
	return ctx.fallback.date?.({
		code: "date",
		base: {},
		...bounds
	}) ?? ctx.fallback.proto({
		code: "proto",
		base: {},
		proto: Date
	});
};
var branchGroupsOf = function(node2) {
	const branchGroups = [];
	let firstBooleanIndex = -1;
	for (const branch of node2.branches) {
		if (branch.is("unit") && branch.domain === "boolean") {
			if (firstBooleanIndex === -1) {
				firstBooleanIndex = branchGroups.length;
				branchGroups.push(branch);
			} else branchGroups[firstBooleanIndex] = $ark.kw.boolean;
			continue;
		}
		branchGroups.push(branch);
	}
	return branchGroups;
};
var innerToJsonSchemaByKind = {
	alias: (node2, ctx) => toJsonSchemaRecurse(node2.resolution, ctx),
	union: function(node2, ctx) {
		let branchGroups = branchGroupsOf(node2);
		if (ctx.io === "in") branchGroups = branchGroups.filter((group) => !group.hasUnit(void 0));
		const nonNull = branchGroups.filter((branch) => !branch.hasUnit(null));
		if (!nonNull.length && branchGroups.length) return nullSchemaOf(ctx);
		return nonNull.length === branchGroups.length ? branchGroupsToJsonSchema(node2, branchGroups, ctx) : ctx.writers.nullable(branchGroupsToJsonSchema(node2, nonNull, ctx), nonNull.length > 1, ctx.target);
	},
	morph: function(node2, ctx) {
		const foreign = foreignTypesByMorph.get(node2.piped[0]);
		if (foreign && (ctx.io === "in" || node2.piped.length === 1)) return foreignToJsonSchema(foreign, node2.head?.isUnknown() === false ? node2.head : void 0, ctx);
		return ctx.io === "in" ? toJsonSchemaRecurse(node2.declaredIn ?? node2.head ?? $ark.kw.unknown.internal, ctx) : ctx.fallback.morph({
			code: "morph",
			base: toJsonSchemaRecurse(node2._in, ctx),
			out: node2.tail ? toJsonSchemaRecurse(node2.tail._out, ctx) : null
		});
	},
	unit: function(node2, ctx) {
		return node2.unit === null ? nullSchemaOf(ctx) : !isJsonPrimitive(node2.unit) ? ctx.fallback.unit({
			code: "unit",
			base: {},
			unit: node2.unit
		}) : ctx.target === "openapi-3.0" ? {
			type: typeof node2.unit,
			enum: [node2.unit]
		} : {
			type: typeof node2.unit,
			const: node2.unit
		};
	},
	intersection: function(node2, ctx) {
		const dateBounds = dateBoundsOf(node2);
		let datesWritten = false;
		return node2.children.reduce((schema, child) => {
			if (child.isBasis()) {
				if (!dateBounds || !child.is("proto") || child.proto !== Date) return toResolvedJsonSchema(child, ctx);
				return toResolvedJsonSchema(child, ctx, () => {
					datesWritten = true;
					return dateToJsonSchema(dateBounds, ctx);
				});
			}
			if (isDateBound(child)) {
				if (datesWritten) return schema;
				datesWritten = true;
				return ctx.fallback.date({
					code: "date",
					base: schema,
					...dateBounds
				});
			}
			return child.meta.jsonSchema ? writeJsonSchemaMeta(schema, child, ctx) : reduceJsonSchemaByKind[child.kind](child, schema, ctx);
		}, {});
	},
	proto: function(node2, ctx) {
		switch (node2.builtinName) {
			case "Array": return arraySchemaOf(ctx);
			case "Date": return dateToJsonSchema(void 0, ctx);
			default: return ctx.fallback.proto({
				code: "proto",
				base: {},
				proto: node2.proto
			});
		}
	},
	domain: function(node2, ctx) {
		if (node2.domain === "bigint" || node2.domain === "symbol") return ctx.fallback.domain({
			code: "domain",
			base: {},
			domain: node2.domain
		});
		return node2.domain === "object" ? {
			type: "object",
			properties: {}
		} : { type: node2.domain };
	}
};
var foreignToJsonSchema = function(t, head, ctx) {
	const { jsonSchema } = t["~standard"];
	let input;
	let output;
	try {
		if (jsonSchema) {
			input = writeOwn(jsonSchema.input, ctx);
			output = ctx.io === "in" ? input : writeOwn(jsonSchema.output, ctx);
		}
	} catch {}
	if (!input || !output) return foreignFallback(ctx);
	const json2 = JSON.stringify(input);
	if (json2 !== JSON.stringify(output)) return foreignFallback(ctx, "its input and output differ, so only ~standard.jsonSchema.input can write it", {
		base: input,
		out: output
	});
	if (/"\$(ref|dynamicRef|recursiveRef)"/.test(json2)) return foreignFallback(ctx, "it references its own definitions");
	if (head && ctx.io !== "in") return foreignFallback(ctx, "it's intersected with another Type");
	return head ? { allOf: [toJsonSchemaRecurse(head, ctx), input] } : input;
};
var writeOwn = function(write, ctx) {
	const { $schema, ...schema } = write({ target: ctx.target === "openapi-3.1" ? "draft-2020-12" : ctx.target });
	return schema;
};
var foreignFallback = function(ctx, reason, sides = {
	base: {},
	out: null
}) {
	try {
		return ctx.fallback.morph({
			code: "morph",
			...sides
		});
	} catch (e) {
		if (!(e instanceof ToJsonSchema.Error) || !e.hasCode("morph")) throw e;
		return ToJsonSchema.throw("morph", e.context, ctx.path, `Can't convert the Type${ctx.path && ` at ${ctx.path}`} to ${ctx.target} JSON Schema${reason ? `, since ${reason}` : ""}. ${writeForeignArkMessage("It")}`);
	}
};
var reduceObjectJsonSchema = function(node2, schema, ctx) {
	if (node2.index && !node2.props.length) delete schema.properties;
	if (node2.props.length) schema = writeProps(node2, schema, ctx);
	const indexes = { keys: [] };
	for (const index2 of node2.index ?? []) schema = writeIndex(index2, node2, schema, ctx, indexes);
	const indexKeys = indexes.keys;
	const rejectsUndeclared = node2.undeclared === "reject" || node2.undeclared === "delete" && ctx.io === "out";
	if (indexKeys.length === 1 && rejectsUndeclared && !schema.patternProperties && !indexes.anyString && ctx.target !== "openapi-3.0" && node2.props.every((prop) => typeof prop.key === "symbol" || indexKeys[0].node.allows(prop.key)) && (!indexes.protoProps || indexes.protoProps.every(([key]) => indexKeys[0].node.allows(key)))) {
		schema.propertyNames = indexKeys[0].key;
		if (declaredValuesExtend(node2, indexKeys[0].valueNode, ctx, indexes.protoProps)) schema.additionalProperties = indexKeys[0].value;
		else schema.patternProperties = { "": indexKeys[0].value };
		return schema;
	}
	if (indexes.anyString) {
		if (!schema.patternProperties && declaredValuesExtend(node2, indexes.anyString.valueNode, ctx, indexes.protoProps)) schema.additionalProperties = indexes.anyString.value;
		else if (ctx.target !== "openapi-3.0") defineValue(schema.patternProperties ??= {}, "", indexes.anyString.value);
		else indexKeys.push(indexes.anyString);
	}
	if (rejectsUndeclared && !schema.additionalProperties) schema.additionalProperties = false;
	for (const { key, value } of indexKeys) schema = ctx.fallback.indexKey({
		code: "indexKey",
		base: schema,
		key,
		value
	});
	return schema;
};
var declaredValuesExtend = function(node2, value, ctx, protoProps) {
	return node2.props.every((prop) => typeof prop.key === "symbol" || jsonValueOf(prop, ctx).extends(value)) && (!protoProps || protoProps.every(([, v]) => v.extends(value)));
};
var writeProps = function(node2, schema, ctx) {
	const path = ctx.path;
	schema.properties = {};
	for (const prop of node2.props) {
		ctx.path = appendStringifiedKey(path, prop.key);
		let valueSchema = toJsonSchemaRecurse(jsonValueOf(prop, ctx), ctx);
		if (typeof prop.key === "symbol") {
			schema = ctx.fallback.symbolKey({
				code: "symbolKey",
				base: schema,
				key: prop.key,
				value: valueSchema,
				optional: prop.optional
			});
			continue;
		}
		if (prop.hasDef()) valueSchema = writeDefault(valueSchema, prop.default, ctx);
		defineValue(schema.properties, prop.key, valueSchema);
	}
	ctx.path = path;
	if (node2.required?.length && schema.properties) {
		const required2 = node2.required.flatMap((prop) => typeof prop.key !== "string" || !(prop.key in schema.properties) || ctx.io === "out" && prop.value.allowsUnused(void 0) ? [] : [prop.key]);
		if (required2.length) schema.required = required2;
	}
	return schema;
};
var writeIndex = function(index2, node2, schema, ctx, indexes) {
	const indexValue = ctx.io === "out" ? withoutUndefined(index2.value, ctx) : index2.value;
	const path = ctx.path;
	ctx.path = `${path}[${index2.signature.expression}]`;
	const valueJsonSchema = toJsonSchemaRecurse(indexValue, ctx);
	ctx.path = path;
	for (const keyBranch of index2.signature.branches) {
		if (!keyBranch.extends($ark.kw.string)) {
			schema = ctx.fallback.symbolKey({
				code: "symbolKey",
				base: schema,
				key: null,
				value: valueJsonSchema,
				optional: false
			});
			continue;
		}
		const pattern2 = keyPatternOf(keyBranch, ctx);
		const protoKey = pattern2 ? protoKeyOf(pattern2) : void 0;
		if (protoKey !== void 0 && (!schema.properties || !hasOwn(schema.properties, protoKey))) {
			defineValue(schema.properties ??= {}, protoKey, valueJsonSchema);
			(indexes.protoProps ??= []).push([protoKey, indexValue]);
			continue;
		}
		if (pattern2 === "" && !indexes.anyString) {
			indexes.anyString = {
				node: keyBranch,
				key: toResolvedJsonSchema(keyBranch, ctx),
				value: valueJsonSchema,
				valueNode: indexValue
			};
			continue;
		}
		if (pattern2 !== void 0 && ctx.target !== "openapi-3.0") {
			defineValue(schema.patternProperties ??= {}, pattern2, valueJsonSchema);
			continue;
		}
		indexes.keys.push({
			node: keyBranch,
			key: toResolvedJsonSchema(keyBranch, ctx),
			value: valueJsonSchema,
			valueNode: indexValue
		});
	}
	return schema;
};
var aliasNameForStripped = function(value, stripped, ctx) {
	if (stripped.is("alias")) return void 0;
	if (value.is("alias")) return aliasNameOf(value);
	if (!ctx.aliasDefs) return void 0;
	if (!ctx.aliasScopes.has(value.$)) addAliasNames(value.$, ctx);
	if (hasOwn(ctx.aliasNamesById, stripped.id)) return void 0;
	if (stripped.alwaysExpandJsonSchema && !Array.isArray(ctx.aliasDefs)) return void 0;
	return ctx.aliasNamesById[value.id];
};
var withoutUndefined = function(value, ctx) {
	const resolved = value.is("alias") ? value.resolution : value;
	if (!resolved.branches.some((branch) => branch.hasUnit(void 0))) return value;
	const stripped = resolved.$.schema(resolved.branches.filter((branch) => !branch.hasUnit(void 0)));
	const result = isEmptyObject(resolved.meta) ? stripped : stripped.configure(resolved.meta, "self");
	if (ctx) {
		const name = aliasNameForStripped(value, result, ctx);
		if (name !== void 0) nameDef(result, name, ctx);
	}
	return result;
};
var jsonValueOf = (prop, ctx) => prop.optional || ctx.io === "out" ? withoutUndefined(prop.value, ctx) : prop.value;
var protoKeyPattern = /^\^([$A-Z_a-z][\w$]*)\$$/;
var protoKeyOf = (pattern2) => {
	const match = protoKeyPattern.exec(pattern2);
	return match && match[1] in Object.prototype ? match[1] : void 0;
};
var keyPatternOf = function(key, ctx) {
	if (key.is("domain")) return "";
	if (!key.is("intersection") || key.refinements.length !== 1) return;
	const [refinement] = key.refinements;
	return refinement.is("pattern") && isJsonSchemaPattern(refinement, ctx) ? refinement.rule : void 0;
};
var differsUnderUnicodeFlag = function(source) {
	try {
		new RegExp(source, "u");
	} catch {
		return true;
	}
	for (let i = 0; i < source.length; i++) if (source[i] === "\\") {
		const escaped = source[++i];
		if ((escaped === "p" || escaped === "P" || escaped === "u") && source[i + 1] === "{") return true;
	}
	return false;
};
var differsUnderUnicodeFlagCache = /* @__PURE__ */ new WeakMap();
var isJsonSchemaPattern = function(node2, ctx) {
	let hasU = false;
	if (node2.flags) {
		for (const flag of node2.flags) if (flag === "u") {
			if (ctx.target !== "draft-2020-12" && ctx.target !== "openapi-3.1") return false;
			hasU = true;
		} else if (flag !== "d" && flag !== "g") return false;
	}
	if (hasU) return true;
	let differs = differsUnderUnicodeFlagCache.get(node2);
	if (differs === void 0) {
		differs = differsUnderUnicodeFlag(node2.rule);
		differsUnderUnicodeFlagCache.set(node2, differs);
	}
	return !differs;
};
var isJsonPrimitive = function(value) {
	return value === null || typeof value === "string" || typeof value === "boolean" || typeof value === "number" && Number.isFinite(value);
};
var isJsonData = function(value, seen) {
	if (isJsonPrimitive(value)) return true;
	if (typeof value !== "object" || value === null) return false;
	seen ??= /* @__PURE__ */ new Set();
	if (seen.has(value)) return false;
	seen.add(value);
	try {
		if (Array.isArray(value)) {
			for (let i = 0; i < value.length; i++) if (!(i in value) || !isJsonData(value[i], seen)) return false;
			return true;
		}
		const proto3 = Object.getPrototypeOf(value);
		if (proto3 !== Object.prototype && proto3 !== null) return false;
		for (const k of Object.keys(value)) if (!isJsonData(value[k], seen)) return false;
		return true;
	} finally {
		seen.delete(value);
	}
};
var writeDefault = function(schema, defaultInput, ctx) {
	const value = typeof defaultInput === "function" ? defaultInput() : defaultInput;
	const jsonDefault = isJsonData(value) ? value : ctx.fallback.defaultValue({
		code: "defaultValue",
		value
	});
	if (jsonDefault === void 0) return schema;
	if (ctx.target === "draft-07" || ctx.target === "openapi-3.0") return ctx.writers.default(schema, jsonDefault);
	schema.default = jsonDefault;
	return schema;
};
var reduceSequenceJsonSchema = function(node2, schema, ctx) {
	const isDraft07 = ctx.target === "draft-07";
	const isOpenApi = ctx.target === "openapi-3.0";
	const path = ctx.path;
	let prefixSchemas;
	if (node2.leading.length) {
		prefixSchemas = node2.leading.map((el, i) => {
			ctx.path = appendStringifiedKey(path, i);
			const valueSchema = toJsonSchemaRecurse(el.kind === "prefix" ? el.node : withoutUndefined(el.node, ctx), ctx);
			return el.kind === "defaultables" ? writeDefault(valueSchema, el.default, ctx) : valueSchema;
		});
		ctx.path = path;
		if (isDraft07) schema.items = prefixSchemas;
		else if (!isOpenApi) schema.prefixItems = prefixSchemas;
	}
	if (node2.minLength) schema.minItems = Math.max(schema.minItems ?? 0, node2.minLength);
	if (node2.variadic) {
		ctx.path = `${path}[number]`;
		const variadicItemSchema = toJsonSchemaRecurse(node2.variadic, ctx);
		const postfixSchemas = node2.postfix?.map((el) => toJsonSchemaRecurse(el, ctx));
		ctx.path = path;
		if (isDraft07 && node2.leading.length) schema.additionalItems = variadicItemSchema;
		else schema.items = variadicItemSchema;
		if (node2.maxLength) schema.maxItems = Math.min(schema.maxItems ?? Number.POSITIVE_INFINITY, node2.maxLength);
		if (postfixSchemas) schema = ctx.fallback.arrayPostfix({
			code: "arrayPostfix",
			base: schema,
			elements: postfixSchemas
		});
	} else if (isOpenApi) schema.maxItems = Math.min(schema.maxItems ?? Number.POSITIVE_INFINITY, node2.maxLength);
	else {
		if (isDraft07) schema.additionalItems = false;
		else schema.items = false;
		if (schema.maxItems !== void 0 && schema.maxItems >= node2.maxLength) delete schema.maxItems;
	}
	if (isOpenApi && prefixSchemas) return ctx.fallback.arrayPrefix({
		code: "arrayPrefix",
		base: {
			...schema,
			items: {}
		},
		elements: prefixSchemas,
		...node2.variadic && schema.items && { items: schema.items }
	});
	if (isOpenApi && schema.items === void 0) schema.items = {};
	return schema;
};
var nullSchemaOf = (ctx) => ctx.target === "openapi-3.0" ? openApiNull() : { type: "null" };
var arraySchemaOf = (ctx) => ctx.target === "openapi-3.0" ? {
	type: "array",
	items: {}
} : { type: "array" };
var writeBound = function(node2, schema, ctx, key, exclusiveKey) {
	if (!Number.isFinite(node2.rule)) return node2.kind === "min" && node2.rule === Number.NEGATIVE_INFINITY || node2.kind === "max" && node2.rule === Number.POSITIVE_INFINITY ? schema : { not: {} };
	if (!node2.exclusive) schema[key] = node2.rule;
	else if (ctx.target === "openapi-3.0") Object.assign(schema, {
		[key]: node2.rule,
		[exclusiveKey]: true
	});
	else schema[exclusiveKey] = node2.rule;
	return schema;
};
var reduceJsonSchemaByKind = {
	pattern: function(node2, base, ctx) {
		if (!isJsonSchemaPattern(node2, ctx)) return ctx.fallback.patternFlags({
			code: "patternFlags",
			base,
			pattern: node2.rule,
			flags: node2.flags ?? ""
		});
		if (base.pattern) return ctx.fallback.patternIntersection({
			code: "patternIntersection",
			base,
			pattern: node2.rule
		});
		base.pattern = node2.rule;
		if (node2.meta.format) base.format = node2.meta.format;
		if (node2.meta.contentEncoding) writeAnnotation(base, "contentEncoding", node2.meta.contentEncoding, ctx);
		return base;
	},
	divisor: function(node2, schema) {
		schema.type = "integer";
		if (node2.rule === 1) return schema;
		schema.multipleOf = Math.abs(node2.rule);
		return schema;
	},
	exactLength: function(node2, schema) {
		switch (schema.type) {
			case "string":
				schema.minLength = node2.rule;
				schema.maxLength = node2.rule;
				return schema;
			case "array":
				schema.minItems = node2.rule;
				schema.maxItems = node2.rule;
				return schema;
			default: return ToJsonSchema.throwOperandError("exactLength", schema);
		}
	},
	max: (node2, schema, ctx) => writeBound(node2, schema, ctx, "maximum", "exclusiveMaximum"),
	min: (node2, schema, ctx) => writeBound(node2, schema, ctx, "minimum", "exclusiveMinimum"),
	notEqual: function(node2, schema, ctx) {
		const rule = node2.rule;
		if (!Number.isFinite(rule)) return schema;
		if ("not" in schema && isEmptyObject(schema.not)) return schema;
		schema.not = schema.not ? { enum: [..."enum" in schema.not ? schema.not.enum : [schema.not.const], rule] } : ctx.target === "openapi-3.0" ? { enum: [rule] } : { const: rule };
		return schema;
	},
	notEqualLength: function(node2, schema, ctx) {
		const excluded = schema.type === "string" ? {
			type: "string",
			minLength: node2.rule,
			maxLength: node2.rule
		} : schema.type === "array" ? {
			...arraySchemaOf(ctx),
			minItems: node2.rule,
			maxItems: node2.rule
		} : ToJsonSchema.throwOperandError("notEqualLength", schema);
		schema.not = schema.not ? { anyOf: [..."anyOf" in schema.not ? schema.not.anyOf : [schema.not], excluded] } : excluded;
		return schema;
	},
	maxLength: function(node2, schema) {
		switch (schema.type) {
			case "string":
				schema.maxLength = node2.rule;
				return schema;
			case "array":
				schema.maxItems = node2.rule;
				return schema;
			default: return ToJsonSchema.throwOperandError("maxLength", schema);
		}
	},
	minLength: function(node2, schema) {
		switch (schema.type) {
			case "string":
				schema.minLength = node2.rule;
				return schema;
			case "array":
				schema.minItems = node2.rule;
				return schema;
			default: return ToJsonSchema.throwOperandError("minLength", schema);
		}
	},
	structure: function(node2, schema, ctx) {
		switch (schema.type) {
			case "object": return reduceObjectJsonSchema(node2, schema, ctx);
			case "array":
				const arraySchema = node2.sequence ? reduceSequenceJsonSchema(node2.sequence, schema, ctx) : schema;
				if (node2.props.length || node2.index) return ctx.fallback.arrayObject({
					code: "arrayObject",
					base: arraySchema,
					object: reduceObjectJsonSchema(node2, { type: "object" }, ctx)
				});
				return arraySchema;
			default: return ToJsonSchema.throwOperandError("structure", schema);
		}
	},
	predicate: function(node2, base, ctx) {
		if (node2.predicate === isNonArray || ownKeysPredicates.has(node2.predicate)) return base;
		const ownKey = ownKeyPredicates.get(node2.predicate);
		if (ownKey !== void 0 && base.type === "object") {
			const obj = base;
			const required2 = obj.required ??= [];
			if (!required2.includes(ownKey)) required2.push(ownKey);
			return obj;
		}
		return ctx.fallback.predicate({
			code: "predicate",
			base,
			predicate: node2.predicate
		});
	}
};
var setEngine = {
	intersect: intersectNodesRoot,
	pipe: pipeNodesRoot,
	constrain: constrainIntersection,
	reduce: (kind, inner, $) => setImplementationsByKind[kind].reduce?.(inner, $),
	sort: (kind, inner) => setImplementationsByKind[kind].sort?.(inner),
	discriminate: discriminateUnion,
	extract: extractRoot,
	exclude: excludeRoot,
	toJsonSchema: rootToJsonSchema,
	toJsonSchemaRecurse: (node2, ctx) => toJsonSchemaRecurse(node2, jsonSchemaContextOf(ctx, jsonSchemaWriters)),
	registry: $ark
};
$ark.sets = setEngine;
var regexExecArray = cached(function() {
	return node("intersection", {
		proto: node("proto", { proto: Array }),
		structure: node("structure", {
			sequence: node("sequence", { variadic: node("domain", { domain: "string" }) }),
			required: [node("required", {
				key: "groups",
				value: node("union", { branches: [node("domain", { domain: "object" }), node("unit", { unit: void 0 })] })
			})]
		})
	});
});
var parseEnclosed = function(s, enclosing) {
	const enclosed = s.sc.shiftUntilEscapable(untilLookaheadIsClosing[enclosingTokens[enclosing]], enclosing in enclosingRegexTokens ? "\\" : "");
	if (s.sc.peek === "") return s.error(writeUnterminatedEnclosedMessage(enclosed, enclosing));
	s.sc.shift();
	if (enclosing in enclosingRegexTokens) {
		let regex;
		try {
			regex = new RegExp(enclosed);
		} catch (e) {
			throwParseError(String(e));
		}
		s.root = s.ctx.$.node("intersection", {
			domain: s.ctx.$.node("domain", { domain: "string" }),
			pattern: [s.ctx.$.node("pattern", { rule: enclosed })]
		}, $ark.patterns ? void 0 : { reduced: true });
		if (enclosing === "x/") s.root = s.ctx.$.node("morph", {
			morphs: [s.root, makeMorph(execMorph, regex)],
			declaredOut: regexExecArray()
		});
	} else if (isKeyOf(enclosing, enclosingQuote)) s.root = s.ctx.$.node("unit", { unit: enclosed });
	else {
		const date = tryParseDate(enclosed, writeInvalidDateMessage(enclosed));
		s.root = s.ctx.$.node("unit", {
			meta: enclosed,
			unit: date
		});
	}
};
var enclosingQuote = {
	"'": 1,
	"\"": 1
};
var enclosingChar = {
	"/": 1,
	"'": 1,
	"\"": 1
};
var enclosingLiteralTokens = {
	"d'": "'",
	"d\"": "\"",
	"'": "'",
	"\"": "\""
};
var enclosingRegexTokens = {
	"/": "/",
	"x/": "/"
};
var enclosingTokens = {
	...enclosingLiteralTokens,
	...enclosingRegexTokens
};
var untilLookaheadIsClosing = {
	"'": (sc) => sc.peek === `'`,
	"\"": (sc) => sc.peek === `"`,
	"/": (sc) => sc.peek === `/`
};
var enclosingCharDescriptions = {
	"\"": "double-quote",
	"'": "single-quote",
	"/": "forward slash"
};
var writeUnterminatedEnclosedMessage = (fragment, enclosingStart) => `${enclosingStart}${fragment} requires a closing ${enclosingCharDescriptions[enclosingTokens[enclosingStart]]}`;
var writePrefixedPrivateReferenceMessage = (name) => `Private type references should not include '#'. Use '${name}' instead.`;
var shallowOptionalMessage = "Optional definitions like 'string?' are only valid as properties in an object or tuple";
var shallowDefaultableMessage = "Defaultable definitions like 'number = 0' are only valid as properties in an object or tuple";
var writeDoubleRightBoundMessage = (root) => `Expression ${root} must have at most one right bound`;
var minComparators = {
	">": true,
	">=": true
};
var maxComparators = {
	"<": true,
	"<=": true
};
var invertedComparators = {
	"<": ">",
	">": "<",
	"<=": ">=",
	">=": "<=",
	"==": "==",
	"!=": "!="
};
var unaliased = (node2) => node2.is("alias") ? node2.resolution : node2;
var checkWrittenIntersection = function(result, l, r) {
	if (inProgress.definitions && result.is("alias") && result.operator === "&") queueUnchecked(() => void unaliased(l).rawAnd(unaliased(r)), result.id);
};
var writeOpenRangeMessage = (min2, comparator) => `Left bounds are only valid when paired with right bounds (try ...${comparator}${min2})`;
var writeUnpairableComparatorMessage = (comparator) => `Left-bounded expressions must specify their limits using < or <= (was ${comparator})`;
var writeMultipleLeftBoundsMessage = function(openLimit, openComparator, limit, comparator) {
	return `An expression may have at most one left bound (parsed ${openLimit}${invertedComparators[openComparator]}, ${limit}${invertedComparators[comparator]})`;
};
var isDateLiteral = function(value) {
	return typeof value === "string" && value[0] === "d" && (value[1] === "'" || value[1] === "\"") && value[value.length - 1] === value[1];
};
var extractDateLiteralSource = (literal) => literal.slice(2, -1);
var terminatingChars = {
	"<": 1,
	">": 1,
	"=": 1,
	"|": 1,
	"&": 1,
	")": 1,
	"[": 1,
	"%": 1,
	",": 1,
	":": 1,
	"?": 1,
	"#": 1,
	...whitespaceChars
};
var shiftUntilTerminator = function(sc) {
	const token = sc.shiftUntilNext(terminatingChars);
	if (!token.endsWith("!") || sc.peek !== "=") return token;
	sc.i--;
	return token.slice(0, -1);
};
var lookaheadIsFinalizing = function(peek, sc) {
	return peek === ">" ? sc.peek === "=" ? sc.peekNext === "=" : sc.unscanned.trimStart() === "" || isKeyOf(sc.unscanned.trimStart()[0], terminatingChars) || sc.unscanned.trimStart().startsWith("!=") : peek === "=" ? sc.peek !== "=" : peek === "," || peek === "?";
};
var parseBrand = (s) => {
	s.sc.skipSpace();
	const brandName = shiftUntilTerminator(s.sc);
	s.root = s.root.brand(brandName);
};
var parseDivisor = function(s) {
	s.sc.skipSpace();
	const divisorToken = shiftUntilTerminator(s.sc);
	const divisor2 = tryParseInteger(divisorToken, { errorOnFail: writeInvalidDivisorMessage(divisorToken) });
	if (divisor2 === 0) s.error(writeInvalidDivisorMessage(0));
	s.root = s.root.rawConstrain("divisor", divisor2);
	s.rightBounded = void 0;
};
var writeInvalidDivisorMessage = (divisor2) => `% operator must be followed by a non-zero integer literal (was ${divisor2})`;
var parseOperator = function(s) {
	const peek = s.sc.shift();
	return peek === "" ? s.finalize("") : peek === "[" ? s.sc.shift() === "]" ? s.setRoot(s.root.rawArray()) : s.error(incompleteArrayTokenMessage) : peek === "|" ? s.sc.peek === ">" ? s.shiftedBy(1).pushRootBranch("|>") : s.pushRootBranch(peek) : peek === "&" ? s.pushRootBranch(peek) : peek === ")" ? s.finalizeGroup() : lookaheadIsFinalizing(peek, s.sc) ? s.finalize(peek) : isKeyOf(peek, comparatorStartChars) ? parseBound(s, peek) : peek === "%" ? parseDivisor(s) : peek === "#" ? parseBrand(s) : peek in whitespaceChars ? parseOperator(s) : s.error(writeUnexpectedCharacterMessage(peek));
};
var writeUnexpectedCharacterMessage = (char, shouldBe = "") => `'${char}' is not allowed here${shouldBe && ` (should be ${shouldBe})`}`;
var incompleteArrayTokenMessage = `Missing expected ']'`;
var parseBound = function(s, start) {
	const comparator = shiftComparator(s, start);
	if (s.root.is("unit")) {
		if (typeof s.root.unit === "number" && Number.isFinite(s.root.unit)) {
			s.reduceLeftBound(s.root.unit, comparator);
			s.unsetRoot();
			return;
		}
		if (s.root.unit instanceof Date) {
			const literal = `d'${s.root.meta.description ?? s.root.unit.toISOString()}'`;
			s.unsetRoot();
			s.reduceLeftBound(literal, comparator);
			return;
		}
	}
	return parseRightBound(s, comparator);
};
var comparatorStartChars = {
	"<": 1,
	">": 1,
	"=": 1,
	"!": 1
};
var shiftComparator = (s, start) => s.sc.peekIs("=") ? `${start}${s.sc.shift()}` : start === "!" ? s.error(writeUnexpectedCharacterMessage(start)) : start;
var getBoundKinds = function(comparator, limit, root, boundKind) {
	if (root.extends($ark.kw.number)) {
		if (typeof limit !== "number") return throwParseError(writeInvalidLimitMessage(comparator, limit, boundKind));
		return comparator === "==" ? ["min", "max"] : comparator === "!=" ? ["notEqual"] : comparator[0] === ">" ? ["min"] : ["max"];
	}
	if (root.extends($ark.kw.lengthBoundable)) {
		if (typeof limit !== "number") return throwParseError(writeInvalidLimitMessage(comparator, limit, boundKind));
		return comparator === "==" ? ["exactLength"] : comparator === "!=" ? ["notEqualLength"] : comparator[0] === ">" ? ["minLength"] : ["maxLength"];
	}
	if (root.extends($ark.kw.Date)) return comparator === "==" ? ["after", "before"] : comparator === "!=" ? ["notEqual"] : comparator[0] === ">" ? ["after"] : ["before"];
	return throwParseError(writeUnboundableMessage(root.expression));
};
var openLeftBoundToRoot = function(lBound) {
	return {
		rule: isDateLiteral(lBound.limit) ? extractDateLiteralSource(lBound.limit) : lBound.limit,
		exclusive: lBound.comparator.length === 1
	};
};
var parseRightBound = function(s, comparator) {
	if (s.sc.unscanned.trimStart() === "") return s.error(writeMissingRightOperandMessage(comparator));
	const previousRoot = s.unsetRoot();
	if (s.rightBounded?.root === previousRoot) return s.error(writeDoubleRightBoundMessage(s.rightBounded.operand.expression));
	const followsArray = comparator === "<" && /(?:^|[^\w$.])Array\s*<$/.test(s.sc.scanned);
	const previousScannerIndex = s.sc.location;
	s.sc.skipSpace();
	let limit = limitOf(s, shiftUntilTerminator(s.sc));
	let limitToken = "";
	if (limit === void 0) {
		s.sc.i = previousScannerIndex;
		s.parseOperand();
		const limitNode = s.unsetRoot();
		limitToken = s.sc.sliceChars(previousScannerIndex, s.sc.location).trim();
		if (!limitNode?.is("unit") || typeof limitNode.unit !== "number" && !(limitNode.unit instanceof Date) || typeof limitNode.unit === "number" && !Number.isFinite(limitNode.unit)) return s.error(writeInvalidLimitMessage(comparator, limitToken, "right") + (followsArray ? arrayIsNotGenericHint : ""));
		limit = limitNode.unit;
	}
	s.root = previousRoot;
	const exclusive = comparator.length === 1;
	const boundKinds = getBoundKinds(comparator, typeof limit === "number" ? limit : limitToken, previousRoot, "right");
	const rule = comparator === "!=" && typeof limit === "number" && previousRoot.extends($ark.kw.Date) ? new Date(limit) : limit;
	for (const kind of boundKinds) s.constrainRoot(kind, comparator === "==" ? { rule } : {
		rule,
		exclusive
	});
	if (!s.branches.lBound) {
		s.rightBounded = {
			root: s.root,
			operand: previousRoot
		};
		return;
	}
	if (!isKeyOf(comparator, maxComparators)) return s.error(writeUnpairableComparatorMessage(comparator));
	const lowerBoundKind = getBoundKinds(s.branches.lBound.comparator, s.branches.lBound.limit, previousRoot, "left");
	s.constrainRoot(lowerBoundKind[0], openLeftBoundToRoot(s.branches.lBound));
	s.branches.lBound = null;
	s.rightBounded = {
		root: s.root,
		operand: previousRoot
	};
};
var arrayIsNotGenericHint = ". Array isn't generic here: write an array of strings as string[]";
var writeInvalidLimitMessage = function(comparator, limit, boundKind) {
	return `Comparator ${boundKind === "left" ? invertedComparators[comparator] : comparator} must be ${boundKind === "left" ? "preceded" : "followed"} by a corresponding literal (was ${limit})`;
};
var parseGenericArgs = (name, g, s) => _parseGenericArgs(name, g, s, []);
var _parseGenericArgs = function(name, g, s, argNodes) {
	const argState = s.parseUntilFinalizer();
	argNodes.push(argState.root);
	if (argState.finalizer === ">") {
		if (argNodes.length !== g.params.length) return s.error(writeInvalidGenericArgCountMessage(name, g.names, argNodes.map((arg) => arg.expression)));
		return argNodes;
	}
	if (argState.finalizer === ",") return _parseGenericArgs(name, g, s, argNodes);
	return argState.error(writeUnclosedGroupMessage(">"));
};
var writeInvalidGenericArgCountMessage = function(name, params, argDefs) {
	return `${name}<${params.join(", ")}> requires exactly ${params.length} args (got ${argDefs.length}${argDefs.length === 0 ? "" : `: ${argDefs.join(", ")}`})`;
};
var foreignAliases = {
	any: "unknown.any",
	void: "undefined",
	String: "string",
	Number: "number",
	Boolean: "boolean",
	BigInt: "bigint",
	Symbol: "symbol",
	Object: "object",
	function: "Function",
	array: "unknown[]",
	str: "string",
	bool: "boolean",
	num: "number",
	int: "number.integer",
	integer: "number.integer",
	float: "number",
	double: "number",
	decimal: "number",
	"number.int": "number.integer",
	"number.float": "number",
	"number.positive": "number > 0",
	"number.negative": "number < 0",
	"number.nonnegative": "number >= 0",
	"string.nonempty": "string > 0",
	date: "Date",
	datetime: "string.date.iso",
	"string.datetime": "string.date.iso",
	timestamp: "number.epoch",
	email: "string.email",
	uuid: "string.uuid",
	guid: "string.uuid",
	"string.guid": "string.uuid",
	url: "string.url",
	uri: "string.url",
	"string.uri": "string.url",
	ip: "string.ip",
	ipv4: "string.ip.v4",
	ipv6: "string.ip.v6",
	"string.ipv4": "string.ip.v4",
	"string.ipv6": "string.ip.v6",
	json: "string.json",
	base64: "string.base64",
	hex: "string.hex",
	regex: "RegExp",
	regexp: "RegExp",
	nan: "number.NaN"
};
var writeUnresolvableHint = function(name, $, args) {
	if ($.scopeConfig?.ambient === void 0 && hasOwn(foreignAliases, name)) return writeDidYouMean([foreignAliases[name]]);
	if (/^[\d-]/.test(name)) return "";
	const scopes = [
		args ?? {},
		$.aliases,
		$.ambient
	];
	const path = name.split(".");
	let submodule;
	let depth = 0;
	for (; depth < path.length - 1; depth++) {
		const from = submodule ?? scopes.find((aliases) => hasOwn(aliases, path[depth]));
		const next2 = from && hasOwn(from, path[depth]) ? from[path[depth]] : null;
		if (!hasArkKind(next2, "module")) break;
		submodule = next2;
	}
	if (!submodule) return writeDidYouMean(nearest(name, scopes.flatMap(namesIn)));
	const prefix = `${path.slice(0, depth).join(".")}.`;
	const rest = path.slice(depth).join(".");
	const keys = Object.keys(submodule).filter((k) => k !== "root");
	const started = rest && keys.filter((k) => k.startsWith(rest));
	const suggested = started && started.length ? started : nearest(rest, namesIn(submodule));
	return suggested.length ? writeDidYouMean(suggested.map((k) => prefix + k)) : `. '${prefix.slice(0, -1)}' has ${keys.join(", ")}.`;
};
var writeDidYouMean = function(names) {
	if (names.length === 0) return "";
	const quoted = names.slice(0, 3).map((name) => `'${name}'`);
	const last = quoted.pop();
	return `. Did you mean ${quoted.length ? `${quoted.join(", ")} or ${last}` : last}?`;
};
var namesIn = function(aliases) {
	return Object.keys(aliases).flatMap((k) => {
		if (k === "root" || k[0] === "#") return [];
		const v = aliases[k];
		if (!hasArkKind(v, "module")) return [k];
		const nested = namesIn(v).map((name) => `${k}.${name}`);
		return hasOwn(v, "root") ? [k, ...nested] : nested;
	});
};
var nearest = function(name, candidates) {
	const lower = name.toLowerCase();
	let limit = name.length < 3 ? 0 : name.length < 5 ? 1 : 2;
	let found = [];
	for (const candidate of new Set(candidates)) {
		const full = candidate.toLowerCase();
		const distance = Math.min(editsBetween(lower, full), editsBetween(lower, full.slice(full.lastIndexOf(".") + 1)));
		if (distance > limit) continue;
		if (distance < limit) found = [];
		limit = distance;
		found.push(candidate);
	}
	return found;
};
var parseUnenclosed = function(s) {
	const token = shiftUntilTerminator(s.sc);
	if (token === "keyof") s.addPrefix("keyof");
	else if (!reducedLeftLimit(s, token)) s.root = unenclosedToNode(s, token);
};
var limitOf = function(s, token) {
	const first = token.charCodeAt(0);
	if (first !== 45 && (first < 48 || first > 57)) return;
	const limit = tryParseWellFormedNumber(token);
	if (limit === void 0 || !Number.isFinite(limit)) return;
	if (s.ctx.args && hasOwn(s.ctx.args, token)) return;
	return s.ctx.$.maybeResolve(token) === void 0 ? limit : void 0;
};
var reducedLeftLimit = function(s, token) {
	let i = s.sc.i;
	while (s.sc.chars[i] in whitespaceChars) i++;
	if (s.sc.chars[i] !== "<") return false;
	const limit = limitOf(s, token);
	if (limit === void 0) return false;
	s.sc.i = i + 1;
	s.reduceLeftBound(limit, shiftComparator(s, "<"));
	return true;
};
var parseGenericInstantiation = function(name, g, s) {
	s.sc.skipSpace();
	if (s.sc.shift() !== "<") return s.error(writeInvalidGenericArgCountMessage(name, g.names, []));
	return g(...parseGenericArgs(name, g, s));
};
var unenclosedToNode = function(s, token) {
	return maybeParseReference(s, token) ?? maybeParseUnenclosedLiteral(s, token) ?? s.error(token === "" ? s.sc.peek === "#" ? writePrefixedPrivateReferenceMessage(shiftUntilTerminator(s.shiftedBy(1).sc)) : writeMissingOperandMessage(s) : writeUnresolvableMessage(token) + writeUnresolvableHint(token, s.ctx.$, s.ctx.args));
};
var maybeParseReference = function(s, token) {
	if (s.ctx.args && hasOwn(s.ctx.args, token)) {
		const arg = s.ctx.args[token];
		if (typeof arg !== "string") return arg;
		return s.ctx.$.node("alias", { reference: arg }, { reduced: true });
	}
	const resolution = s.ctx.$.maybeResolve(token);
	if (hasArkKind(resolution, "root")) return resolution;
	if (resolution === void 0) return;
	if (hasArkKind(resolution, "generic")) return parseGenericInstantiation(token, resolution, s);
	return throwParseError(`Unexpected resolution ${printable(resolution)}`);
};
var maybeParseUnenclosedLiteral = function(s, token) {
	const maybeNumber = hasOwn(nonFiniteNumbers, token) ? nonFiniteNumbers[token] : tryParseWellFormedNumber(token);
	if (maybeNumber !== void 0) return s.ctx.$.node("unit", { unit: maybeNumber });
	const maybeBigint = tryParseWellFormedBigint(token);
	if (maybeBigint !== void 0) return s.ctx.$.node("unit", { unit: maybeBigint });
};
var writeMissingOperandMessage = function(s) {
	const operator = s.previousOperator();
	return operator ? writeMissingRightOperandMessage(operator, s.sc.unscanned) : writeExpressionExpectedMessage(s.sc.unscanned);
};
var writeMissingRightOperandMessage = (token, unscanned = "") => `Token '${token}' requires a right operand${unscanned ? ` before '${unscanned}'` : ""}`;
var writeExpressionExpectedMessage = (unscanned) => `Expected an expression${unscanned ? ` before '${unscanned}'` : ""}`;
var parseOperand = function(s) {
	return s.sc.peek === "" ? s.error(writeMissingOperandMessage(s)) : s.sc.peek === "(" ? s.shiftedBy(1).reduceGroupOpen() : s.sc.peekIsIn(enclosingChar) ? parseEnclosed(s, s.sc.shift()) : s.sc.peekIsIn(whitespaceChars) ? parseOperand(s.shiftedBy(1)) : s.sc.peek === "[" && s.sc.peekNext === "]" ? s.shiftedBy(2).setRoot(emptyTuple(s.ctx.$)) : s.sc.peek === "d" ? s.sc.peekNext in enclosingQuote ? parseEnclosed(s, `${s.sc.shift()}${s.sc.shift()}`) : parseUnenclosed(s) : s.sc.peek === "x" ? s.sc.peekNext === "/" ? s.shiftedBy(2) && parseEnclosed(s, "x/") : parseUnenclosed(s) : parseUnenclosed(s);
};
var emptyTuple = function($) {
	return $.node("intersection", {
		proto: $.node("proto", { proto: Array }),
		exactLength: $.node("exactLength", { rule: 0 })
	});
};
var arrayElementTerminators = {
	",": 1,
	"]": 1,
	...whitespaceChars
};
var unitLiteralKeywords = {
	null: null,
	undefined: void 0,
	true: true,
	false: false
};
var parseDefault = function(s) {
	const baseNode = s.unsetRoot();
	s.sc.skipSpace();
	if (s.sc.unscanned.startsWith("{}")) {
		s.sc.jumpForward(2);
		return [
			baseNode,
			"=",
			emptyCollectionDefaults["{}"]
		];
	}
	if (s.sc.peek === "[") return [
		baseNode,
		"=",
		parseDefaultArray(s)
	];
	const start = s.sc.location;
	s.parseOperand();
	const defaultNode = s.unsetRoot();
	if (!defaultNode?.is("unit")) return s.error(writeNonLiteralDefaultMessage(defaultNode?.expression ?? s.sc.sliceChars(start).trim()));
	return [
		baseNode,
		"=",
		defaultNode.unit instanceof Date ? () => new Date(defaultNode.unit) : defaultNode.unit
	];
};
var parseDefaultArray = function(s) {
	const arrayStart = s.sc.location;
	const fail = () => s.error(writeNonLiteralDefaultMessage(s.sc.sliceChars(arrayStart).trim()));
	s.sc.shift();
	s.sc.skipSpace();
	if (s.sc.peek === "]") {
		s.sc.shift();
		return emptyCollectionDefaults["[]"];
	}
	const elements = [];
	while (true) {
		s.sc.skipSpace();
		const peek = s.sc.peek;
		const isDate2 = peek === "d" && s.sc.peekNext in enclosingQuote;
		if (isDate2 || peek in enclosingQuote) {
			parseEnclosed(s, isDate2 ? `${s.sc.shift()}${s.sc.shift()}` : s.sc.shift());
			const elemNode = s.unsetRoot();
			if (!elemNode.is("unit")) return fail();
			elements.push(elemNode.unit);
		} else {
			const token = s.sc.shiftUntilNext(arrayElementTerminators);
			if (hasOwn(unitLiteralKeywords, token)) elements.push(unitLiteralKeywords[token]);
			else if (hasOwn(nonFiniteNumbers, token)) elements.push(nonFiniteNumbers[token]);
			else {
				const value = tryParseWellFormedNumber(token) ?? tryParseWellFormedBigint(token);
				if (value === void 0) return fail();
				elements.push(value);
			}
		}
		s.sc.skipSpace();
		if (s.sc.peek === "]") {
			s.sc.shift();
			break;
		}
		if (s.sc.peek !== ",") return fail();
		s.sc.shift();
	}
	return makeMorph(arrayDefault, elements);
};
var writeNonLiteralDefaultMessage = (defaultDef) => `Default value '${defaultDef}' must be a literal value`;
var isArg = (name, ctx) => ctx.args !== void 0 && hasOwn(ctx.args, name) && (ctx.$.isBuiltin || !ctx.$.exportedNames.includes(name));
var maybeResolveReference = function(name, ctx) {
	if (isArg(name, ctx)) return;
	const resolution = ctx.$.maybeResolve(name);
	if (hasArkKind(resolution, "generic")) return throwParseError(writeInvalidGenericArgCountMessage(name, resolution.names, []));
	return resolution;
};
var parseString = function(def, ctx) {
	const aliasResolution = maybeResolveReference(def, ctx);
	if (aliasResolution) return aliasResolution;
	if (def.endsWith("[]")) {
		const possibleElementResolution = maybeResolveReference(def.slice(0, -2), ctx);
		if (possibleElementResolution) return possibleElementResolution.rawArray();
	}
	const s = new RuntimeState(new Scanner(def), ctx);
	const node2 = fullStringParse(s);
	if (s.finalizer === ">") {
		const beforeGt = s.sc.scanned.trimEnd().slice(0, -1).trimEnd();
		throwParseError(s.trailingRightBounded || beforeGt.endsWith(">") ? writeUnexpectedCharacterMessage(">") : writeMissingRightOperandMessage(">"));
	}
	return node2;
};
var fullStringParse = function(s) {
	s.parseOperand();
	let result = parseUntilFinalizer(s).root;
	if (!result) return throwInternalError(`Root was unexpectedly unset after parsing string '${s.sc.scanned}'`);
	if (s.finalizer === "=") result = parseDefault(s);
	else if (s.finalizer === "?") {
		result = [result, "?"];
		if (s.sc.skipSpace() && !s.sc.peek) throwParseError(whitespaceAfterOptionalMessage);
	} else if (s.finalizer === ",") throwParseError(writeUnexpectedCharacterMessage(","));
	s.sc.skipSpace();
	if (s.sc.peek) throwParseError(writeUnexpectedCharacterMessage(s.sc.peek));
	return result;
};
var parseUntilFinalizer = (s) => {
	while (s.finalizer === void 0) next(s);
	return s;
};
var next = (s) => s.hasRoot() ? s.parseOperator() : s.parseOperand();
var whitespaceAfterOptionalMessage = "Optional definitions like 'string?' must end with '?' (was followed by whitespace)";
var RuntimeState = class RuntimeState {
	root;
	branches = {
		prefixes: [],
		lBound: null,
		intersection: null,
		union: null,
		units: null,
		pipe: null
	};
	finalizer;
	groups = [];
	rightBounded;
	trailingRightBounded = false;
	/** what it's parsing, scanned up to its next token */
	sc;
	ctx;
	constructor(sc, ctx) {
		this.sc = sc;
		this.ctx = ctx;
	}
	error(message) {
		return throwParseError(message);
	}
	hasRoot() {
		return this.root !== void 0;
	}
	setRoot(root) {
		this.root = root;
	}
	unsetRoot() {
		const value = this.root;
		this.root = void 0;
		return value;
	}
	constrainRoot(...args) {
		this.root = this.root.rawConstrain(args[0], args[1]);
	}
	finalize(finalizer) {
		if (this.groups.length) return this.error(writeUnclosedGroupMessage(")"));
		this.trailingRightBounded = this.rightBounded?.root === this.root;
		this.finalizeBranches();
		this.finalizer = finalizer;
	}
	reduceLeftBound(limit, comparator) {
		const invertedComparator = invertedComparators[comparator];
		if (!isKeyOf(invertedComparator, minComparators)) return this.error(writeUnpairableComparatorMessage(comparator));
		if (this.branches.lBound) return this.error(writeMultipleLeftBoundsMessage(this.branches.lBound.limit, this.branches.lBound.comparator, limit, invertedComparator));
		this.branches.lBound = {
			comparator: invertedComparator,
			limit
		};
	}
	finalizeBranches() {
		this.assertRangeUnset();
		if (this.branches.pipe) {
			this.pushRootBranch("|>");
			this.root = this.branches.pipe;
			return;
		}
		if (this.branches.union || this.branches.units) {
			this.pushRootBranch("|");
			this.unionUnits();
			this.root = this.branches.union;
			return;
		}
		if (this.branches.intersection) {
			this.pushRootBranch("&");
			this.root = this.branches.intersection;
			return;
		}
		this.applyPrefixes();
	}
	finalizeGroup() {
		this.finalizeBranches();
		const topBranchState = this.groups.pop();
		if (!topBranchState) return this.error(writeUnmatchedGroupCloseMessage(")", this.sc.unscanned));
		this.branches = topBranchState;
		this.rightBounded = void 0;
	}
	addPrefix(prefix) {
		this.branches.prefixes.push(prefix);
	}
	applyPrefixes() {
		while (this.branches.prefixes.length) {
			const lastPrefix = this.branches.prefixes.pop();
			this.root = lastPrefix === "keyof" ? this.root.keyof() : throwInternalError(`Unexpected prefix '${lastPrefix}'`);
		}
	}
	unionUnits() {
		const units = this.branches.units;
		if (!units) return;
		this.branches.units = null;
		this.branches.union = units.length === 1 ? units[0] : units[0].$.node("union", { branches: units });
	}
	pushRootBranch(token) {
		this.assertRangeUnset();
		this.applyPrefixes();
		const root = this.root;
		this.root = void 0;
		const l = this.branches.intersection;
		this.branches.intersection = l?.rawAnd(root) ?? root;
		if (l) checkWrittenIntersection(this.branches.intersection, l, root);
		if (token === "&") return;
		const operand = this.branches.intersection;
		this.branches.intersection = null;
		if (!this.branches.union && operand.is("unit") && isEmptyObject(operand.meta)) (this.branches.units ??= []).push(operand);
		else {
			this.unionUnits();
			this.branches.union = this.branches.union?.rawOr(operand) ?? operand;
		}
		if (token === "|") return;
		this.unionUnits();
		this.branches.pipe = this.branches.pipe?.rawPipeOnce(this.branches.union) ?? this.branches.union;
		this.branches.union = null;
	}
	parseUntilFinalizer() {
		return parseUntilFinalizer(new RuntimeState(this.sc, this.ctx));
	}
	parseOperator() {
		return parseOperator(this);
	}
	parseOperand() {
		this.rightBounded = void 0;
		return parseOperand(this);
	}
	assertRangeUnset() {
		if (this.branches.lBound) return this.error(writeOpenRangeMessage(this.branches.lBound.limit, this.branches.lBound.comparator));
	}
	reduceGroupOpen() {
		this.groups.push(this.branches);
		this.branches = {
			prefixes: [],
			lBound: null,
			union: null,
			units: null,
			intersection: null,
			pipe: null
		};
	}
	previousOperator() {
		return (this.branches.lBound && invertedComparators[this.branches.lBound.comparator]) ?? this.branches.prefixes[this.branches.prefixes.length - 1] ?? (this.branches.intersection ? "&" : this.branches.union || this.branches.units ? "|" : this.branches.pipe ? "|>" : void 0);
	}
	shiftedBy(count) {
		this.sc.jumpForward(count);
		return this;
	}
};
var emptyGenericParameterMessage = "An empty string is not a valid generic parameter name";
var parseGenericParamName = function(sc, result, ctx) {
	sc.skipSpace();
	const name = shiftUntilTerminator(sc);
	if (name === "") {
		if (sc.peek === "" && result.length) return result;
		return throwParseError(emptyGenericParameterMessage);
	}
	sc.skipSpace();
	return _parseOptionalConstraint(sc, name, result, ctx);
};
var extendsToken = "extends ";
var _parseOptionalConstraint = function(sc, name, result, ctx) {
	sc.skipSpace();
	if (sc.unscanned.startsWith(extendsToken)) sc.jumpForward(extendsToken.length);
	else {
		if (sc.peek === ",") sc.shift();
		result.push(name);
		return parseGenericParamName(sc, result, ctx);
	}
	const s = parseUntilFinalizer(new RuntimeState(sc, ctx));
	result.push([name, s.root]);
	return parseGenericParamName(sc, result, ctx);
};
var defaultCaseKeywords = [
	"never",
	"assert",
	"reject"
];
var writeInvalidDefaultCaseMessage = (defaultCase) => `Default case must be a function, "never", "assert" or "reject" (was ${printable(defaultCase)})`;
var InternalMatchParser = class extends Callable {
	$;
	constructor($) {
		super((...args) => new InternalChainedMatchParser($)(...args), { bind: $ });
		this.$ = $;
	}
	in(def) {
		return new InternalChainedMatchParser(this.$, def === void 0 ? void 0 : this.$.parse(def));
	}
	at(key, cases) {
		return new InternalChainedMatchParser(this.$).at(key, cases);
	}
	case(when, then) {
		return new InternalChainedMatchParser(this.$).case(when, then);
	}
};
var InternalChainedMatchParser = class extends Callable {
	$;
	in;
	key;
	branches = [];
	constructor($, In) {
		super((cases) => this.caseEntries(Object.entries(cases).map(([k, v]) => k === "default" ? [k, v] : [this.$.parse(k), v])));
		this.$ = $;
		this.in = In;
	}
	at(key, cases) {
		if (this.key !== void 0) throwParseError(doubleAtMessage);
		if (this.branches.length) throwParseError(chainedAtMessage);
		this.key = key;
		return cases ? this.match(cases) : this;
	}
	case(def, resolver) {
		return this.caseEntry(this.$.parse(def), resolver);
	}
	caseEntry(node2, resolver) {
		const branch = (this.key !== void 0 ? this.$.node("intersection", {
			domain: this.$.node("domain", { domain: "object" }),
			structure: this.$.node("structure", { required: [this.$.node("required", {
				key: this.key,
				value: node2
			})] })
		}) : node2).pipe(resolver);
		this.branches.push(branch);
		return this;
	}
	match(cases) {
		return this(cases);
	}
	strings(cases) {
		return this.caseEntries(Object.entries(cases).map(([k, v]) => k === "default" ? [k, v] : [this.$.node("unit", { unit: k }), v]));
	}
	caseEntries(entries) {
		for (let i = 0; i < entries.length; i++) {
			const [k, v] = entries[i];
			if (k === "default") {
				if (i !== entries.length - 1) throwParseError(`default may only be specified as the last key of a switch definition`);
				return this.default(v);
			}
			if (typeof v !== "function") return throwParseError(`Value for case "${k}" must be a function (was ${domainOf(v)})`);
			this.caseEntry(k, v);
		}
		return this;
	}
	default(defaultCase) {
		if (typeof defaultCase === "function") this.case(intrinsic.unknown, defaultCase);
		else if (!defaultCaseKeywords.includes(defaultCase)) throwParseError(writeInvalidDefaultCaseMessage(defaultCase));
		const shouldThrow = defaultCase === "never" || defaultCase === "assert";
		const schema = {
			branches: this.branches,
			ordered: true
		};
		if (shouldThrow) schema.meta = { onFail: throwOnDefault };
		let cases = this.$.node("union", schema);
		if (shouldThrow && cases.meta.onFail !== throwOnDefault) cases = cases.configureRefs({ onFail: throwOnDefault }, "self");
		if (!this.in) return this.$.fin(cases);
		let inputValidatedCases = this.in.pipe(cases);
		if (shouldThrow) inputValidatedCases = inputValidatedCases.configureRefs({ onFail: throwOnDefault }, "self");
		return this.$.fin(inputValidatedCases);
	}
};
var chainedAtMessage = `A key matcher must be specified before the first case i.e. match.at('foo') or match.in<object>().at('bar')`;
var doubleAtMessage = `At most one key matcher may be specified per expression`;
var maybeParseTupleExpression = function(def, ctx) {
	return isIndexZeroExpression(def) ? indexZeroParsers[def[0]](def, ctx) : isIndexOneExpression(def) ? indexOneParsers[def[1]](def, ctx) : null;
};
var assertTupleArity = function(def, operator, min2, max2 = min2) {
	if (def.length < min2) throwParseError(writeMissingRightOperandMessage(operator, ""));
	if (def.length > max2) throwParseError(writeUnexpectedTupleElementsMessage(operator, min2 === max2 ? min2 : `${min2} or ${max2}`, def.length));
};
var parseKeyOfTuple = (def, ctx) => {
	assertTupleArity(def, "keyof", 2);
	return ctx.$.parseOwn(def[1], ctx).keyof();
};
var parseBranchTuple = function(def, ctx) {
	assertTupleArity(def, def[1], 3);
	if (def[2] === void 0) return throwParseError(writeMissingRightOperandMessage(def[1], ""));
	const l = ctx.$.parseOwn(def[0], ctx);
	const r = ctx.$.parseOwn(def[2], ctx);
	if (def[1] === "|") return ctx.$.node("union", { branches: [l, r] });
	const result = def[1] === "&" ? intersectNodesRoot(l, r, ctx.$) : pipeNodesRoot(l, r, ctx.$);
	if (result instanceof Disjoint) return result.throw();
	if (def[1] === "&") checkWrittenIntersection(result, l, r);
	return result;
};
var parseArrayTuple = (def, ctx) => {
	assertTupleArity(def, "[]", 2);
	return ctx.$.parseOwn(def[0], ctx).rawArray();
};
var parseMorphTuple = function(def, ctx) {
	assertTupleArity(def, "=>", 3);
	if (typeof def[2] !== "function") return throwParseError(writeMalformedFunctionalExpressionMessage("=>", def[2]));
	return ctx.$.parseOwn(def[0], ctx).pipe(def[2]);
};
var writeMalformedFunctionalExpressionMessage = (operator, value) => `${operator === ":" ? "Narrow" : "Morph"} expression requires a function following '${operator}' (was ${typeof value})`;
var parseNarrowTuple = function(def, ctx) {
	assertTupleArity(def, ":", 3);
	if (typeof def[2] !== "function") return throwParseError(writeMalformedFunctionalExpressionMessage(":", def[2]));
	return ctx.$.parseOwn(def[0], ctx).rawConstrainOut("predicate", def[2]);
};
var parseMetaTuple = (def, ctx) => {
	assertTupleArity(def, "@", 3, 4);
	return ctx.$.parseOwn(def[0], ctx).configure(def[2], def[3]);
};
var defineIndexOneParsers = (parsers) => parsers;
var postfixParsers = defineIndexOneParsers({
	"[]": parseArrayTuple,
	"?": (def) => {
		assertTupleArity(def, "?", 2);
		return throwParseError(shallowOptionalMessage);
	}
});
var infixParsers = defineIndexOneParsers({
	"|": parseBranchTuple,
	"&": parseBranchTuple,
	":": parseNarrowTuple,
	"=>": parseMorphTuple,
	"|>": parseBranchTuple,
	"@": parseMetaTuple,
	"=": (def) => {
		assertTupleArity(def, "=", 3);
		return throwParseError(shallowDefaultableMessage);
	}
});
var indexOneParsers = {
	...postfixParsers,
	...infixParsers
};
var isIndexOneExpression = (def) => isOperatorOf(def[1], indexOneParsers);
var defineIndexZeroParsers = (parsers) => parsers;
var indexZeroParsers = defineIndexZeroParsers({
	keyof: parseKeyOfTuple,
	instanceof: function(def, ctx) {
		if (typeof def[1] !== "function") return throwParseError(writeInvalidConstructorMessage(objectKindOrDomainOf(def[1])));
		const branches = def.slice(1).map((ctor) => typeof ctor === "function" ? ctx.$.node("proto", { proto: ctor }) : throwParseError(writeInvalidConstructorMessage(objectKindOrDomainOf(ctor))));
		return branches.length === 1 ? branches[0] : ctx.$.node("union", { branches });
	},
	"===": (def, ctx) => ctx.$.units(def.slice(1))
});
var isIndexZeroExpression = (def) => isOperatorOf(def[0], indexZeroParsers);
var isOperatorOf = (element, parsers) => typeof element === "string" && hasOwn(parsers, element);
var writeInvalidConstructorMessage = (actual) => `Expected a constructor following 'instanceof' operator (was ${actual})`;
var writeUnexpectedTupleElementsMessage = (operator, expected, actual) => `Tuple expression with operator '${operator}' requires ${expected} elements (got ${actual})`;
var parseProperty = function(def, ctx) {
	if (isArray(def)) {
		if (def[1] === "=") {
			assertTupleArity(def, "=", 3);
			return [
				ctx.$.parseOwn(def[0], ctx),
				"=",
				def[2]
			];
		}
		if (def[1] === "?") {
			assertTupleArity(def, "?", 2);
			return [ctx.$.parseOwn(def[0], ctx), "?"];
		}
	}
	return parseInnerDefinition(def, ctx);
};
var invalidOptionalKeyKindMessage = `Only required keys may make their values optional, e.g. { [mySymbol]: ['number', '?'] }`;
var invalidDefaultableKeyKindMessage = `Only required keys may specify default values, e.g. { value: 'number = 0' }`;
var parseObjectLiteral = function(def, ctx) {
	let spread;
	let meta;
	const structure2 = {};
	const order = [];
	for (const k of ownKeysOf(def)) {
		const v = def[k];
		const parsedKey = preparseKey(k);
		if (parsedKey.kind === "spread") {
			if (!isEmptyObject(structure2)) return throwParseError(nonLeadingSpreadError);
			const operand = ctx.$.parseOwn(v, ctx);
			if (operand.equals(intrinsic.object)) continue;
			if (!operand.is("intersection") || !operand.basis?.equals(intrinsic.object)) return throwParseError(writeInvalidSpreadTypeMessage(operand.expression));
			spread = operand.structure;
			continue;
		}
		if (parsedKey.kind === "undeclared") {
			if (v !== "reject" && v !== "delete" && v !== "ignore") throwParseError(writeInvalidUndeclaredBehaviorMessage(v));
			structure2.undeclared = v;
			continue;
		}
		if (parsedKey.kind === "meta") {
			meta = v;
			continue;
		}
		const parsedValue = parseProperty(v, ctx);
		const parsedEntryKey = parsedKey;
		if (parsedKey.kind !== "index") order.push(parsedEntryKey.normalized);
		if (parsedKey.kind === "required") {
			if (!isArray(parsedValue)) appendNamedProp(structure2, "required", {
				key: parsedKey.normalized,
				value: parsedValue
			}, ctx);
			else {
				if (typeof v === "string" && typeof parsedValue[2] === "function") checkDefault(parsedValue[0], parsedValue[2](), parsedKey.normalized);
				appendNamedProp(structure2, "optional", parsedValue[1] === "=" ? {
					key: parsedKey.normalized,
					value: parsedValue[0],
					default: parsedValue[2]
				} : {
					key: parsedKey.normalized,
					value: parsedValue[0]
				}, ctx);
			}
			continue;
		}
		if (isArray(parsedValue)) {
			if (parsedValue[1] === "?") throwParseError(invalidOptionalKeyKindMessage);
			if (parsedValue[1] === "=") throwParseError(invalidDefaultableKeyKindMessage);
		}
		if (parsedKey.kind === "optional") {
			appendNamedProp(structure2, "optional", {
				key: parsedKey.normalized,
				value: parsedValue
			}, ctx);
			continue;
		}
		const normalized = normalizeIndex(ctx.$.parseOwn(parsedEntryKey.normalized, ctx), parsedValue, ctx.$);
		if (normalized.index) structure2.index = append(structure2.index, normalized.index);
		if (normalized.required) {
			structure2.required = append(structure2.required, normalized.required);
			for (const prop of normalized.required) order.push(prop.key);
		}
	}
	if (order.length > 1) structure2.order = order;
	const structureNode = ctx.$.node("structure", structure2);
	const node2 = ctx.$.node("intersection", {
		domain: objectDomainOf(ctx.$),
		structure: spread?.merge(structureNode) ?? structureNode
	}, { reduced: true });
	return meta === void 0 ? node2 : node2.configure(meta);
};
var objectDomains = /* @__PURE__ */ new WeakMap();
var objectDomainOf = function($) {
	let domain2 = objectDomains.get($);
	if (!domain2) {
		domain2 = $.node("domain", { domain: "object" });
		objectDomains.set($, domain2);
	}
	return domain2;
};
var appendNamedProp = function(structure2, kind, input, ctx) {
	structure2[kind] = append(structure2[kind], kind === "required" ? requiredPropOf(input.key, input.value, ctx.$) : ctx.$.node(kind, input));
};
var writeInvalidUndeclaredBehaviorMessage = (actual) => `Value of '+' key must be 'reject', 'delete', or 'ignore' (was ${printable(actual)})`;
var writeOptionalIndexKeyMessage = (key) => `Index signature ${key} can't be optional. Escape its '[' with a backslash for an optional key named '${key}'`;
var nonLeadingSpreadError = "Spread operator may only be used as the first key in an object";
var preparseKey = function(key) {
	return typeof key === "symbol" ? {
		kind: "required",
		normalized: key
	} : key[key.length - 1] === "?" ? key[key.length - 2] === "\\" ? {
		kind: "required",
		normalized: `${key.slice(0, -2)}?`
	} : key[0] === "[" && key[key.length - 2] === "]" ? throwParseError(writeOptionalIndexKeyMessage(key.slice(0, -1))) : key[0] === "\\" && key[1] === "[" && key[key.length - 2] === "]" ? {
		kind: "optional",
		normalized: key.slice(1, -1)
	} : {
		kind: "optional",
		normalized: key.slice(0, -1)
	} : key[0] === "[" && key[key.length - 1] === "]" ? {
		kind: "index",
		normalized: key.slice(1, -1)
	} : key[0] === "\\" && key[1] === "[" && key[key.length - 1] === "]" ? {
		kind: "required",
		normalized: key.slice(1)
	} : key === "..." ? { kind: "spread" } : key === "+" ? { kind: "undeclared" } : key === "@" ? { kind: "meta" } : {
		kind: "required",
		normalized: key === "\\..." ? "..." : key === "\\+" ? "+" : key === "\\@" ? "@" : key
	};
};
var writeInvalidSpreadTypeMessage = (def) => `Spread operand must resolve to an object literal type (was ${def})`;
var parseTupleLiteral = function(def, ctx) {
	let sequences = [{}];
	let i = 0;
	while (i < def.length) {
		let spread = false;
		if (def[i] === "..." && i < def.length - 1) {
			spread = true;
			i++;
		}
		const parsedProperty = parseProperty(def[i], ctx);
		const [valueNode, operator, possibleDefaultValue] = !isArray(parsedProperty) ? [parsedProperty] : parsedProperty;
		if (spread && operator) return throwParseError(operator === "?" ? spreadOptionalMessage : spreadDefaultableMessage);
		if (typeof def[i] === "string" && typeof possibleDefaultValue === "function") checkDefault(valueNode, possibleDefaultValue(), null);
		i++;
		if (spread) {
			if (!valueNode.extends($ark.kw.Array)) return throwParseError(writeNonArraySpreadMessage(valueNode.expression));
			sequences = sequences.flatMap((base) => valueNode.distribute((branch) => appendSpreadBranch(makeRootAndArrayPropertiesMutable(base), branch)));
		} else sequences = sequences.map((base) => {
			if (operator === "?") return appendOptionalElement(base, valueNode);
			if (operator === "=") return appendDefaultableElement(base, valueNode, possibleDefaultValue);
			return appendRequiredElement(base, valueNode);
		});
	}
	return ctx.$.node("union", { branches: sequences.map((sequence2) => isEmptyObject(sequence2) ? ctx.$.node("intersection", {
		proto: ctx.$.node("proto", { proto: Array }),
		exactLength: ctx.$.node("exactLength", { rule: 0 })
	}) : ctx.$.node("intersection", {
		proto: ctx.$.node("proto", { proto: Array }),
		structure: ctx.$.node("structure", { sequence: ctx.$.node("sequence", sequence2) })
	})) });
};
var appendRequiredElement = function(base, element) {
	if (base.defaultables || base.optionals) return throwParseError(base.variadic ? postfixAfterOptionalOrDefaultableMessage : requiredPostOptionalMessage);
	if (base.variadic) base.postfix = append(base.postfix, element);
	else base.prefix = append(base.prefix, element);
	return base;
};
var appendOptionalElement = function(base, element) {
	if (base.variadic) return throwParseError(optionalOrDefaultableAfterVariadicMessage);
	base.optionals = append(base.optionals, element);
	return base;
};
var appendDefaultableElement = function(base, element, value) {
	if (base.variadic) return throwParseError(optionalOrDefaultableAfterVariadicMessage);
	if (base.optionals) return throwParseError(defaultablePostOptionalMessage);
	base.defaultables = append(base.defaultables, [[element, value]]);
	return base;
};
var appendVariadicElement = function(base, element) {
	if (base.postfix) throwParseError(multipleVariadicMesage);
	if (base.variadic) {
		if (!base.variadic.equals(element)) throwParseError(multipleVariadicMesage);
	} else base.variadic = element.internal;
	return base;
};
var appendSpreadBranch = function(base, branch) {
	const spread = branch.select({
		method: "find",
		kind: "sequence"
	});
	if (!spread) return branch.select({
		method: "find",
		kind: "exactLength"
	})?.rule === 0 ? base : appendVariadicElement(base, $ark.kw.unknown);
	if (spread.prefix) for (const node2 of spread.prefix) appendRequiredElement(base, node2);
	if (spread.defaultables) for (const [node2, def] of spread.defaultables) appendDefaultableElement(base, node2, def);
	if (spread.optionals) for (const node2 of spread.optionals) appendOptionalElement(base, node2);
	if (spread.variadic) appendVariadicElement(base, spread.variadic);
	if (spread.postfix) for (const node2 of spread.postfix) appendRequiredElement(base, node2);
	return base;
};
var writeNonArraySpreadMessage = (operand) => `Spread element must be an array (was ${operand})`;
var multipleVariadicMesage = "A tuple may have at most one variadic element";
var requiredPostOptionalMessage = "A required element may not follow an optional element";
var optionalOrDefaultableAfterVariadicMessage = "An optional element may not follow a variadic element";
var spreadOptionalMessage = "A spread element cannot be optional";
var spreadDefaultableMessage = "A spread element cannot have a default";
var defaultablePostOptionalMessage = "A defaultable element may not follow an optional element without a default";
var maxCachedDefs = 4096;
var parseCache = /* @__PURE__ */ new WeakMap();
var parseCacheSizes = /* @__PURE__ */ new WeakMap();
var parseInnerDefinition = function(def, ctx) {
	if (typeof def === "string") {
		if (ctx.args && Object.keys(ctx.args).some((k) => def.includes(k))) return parseString(def, ctx);
		let scopeCache = parseCache.get(ctx.$);
		if (!scopeCache) {
			scopeCache = /* @__PURE__ */ Object.create(null);
			parseCache.set(ctx.$, scopeCache);
		}
		if (scopeCache[def]) {
			$ark.reached?.cached(scopeCache, def);
			return scopeCache[def];
		}
		const mark = $ark.reached?.mark();
		const result = parseString(def, ctx);
		const node2 = isArray(result) ? result[0] : result;
		if (!inProgress.definitions || !node2.hasAlias) {
			scopeCache = parseCache.get(ctx.$) ?? scopeCache;
			if (!(def in scopeCache)) {
				const size = (parseCacheSizes.get(ctx.$) ?? 0) + 1;
				if (size > maxCachedDefs) {
					scopeCache = /* @__PURE__ */ Object.create(null);
					parseCache.set(ctx.$, scopeCache);
					parseCacheSizes.set(ctx.$, 1);
				} else parseCacheSizes.set(ctx.$, size);
			}
			scopeCache[def] = result;
			$ark.reached?.store(mark, scopeCache, def);
		}
		return result;
	}
	return hasDomain(def, "object") ? parseObject(def, ctx) : throwParseError(writeBadDefinitionTypeMessage(domainOf(def)));
};
var parseObject = function(def, ctx) {
	const objectKind = objectKindOf(def);
	switch (objectKind) {
		case void 0:
			if (hasArkKind(def, "root")) return isInstanceOf(def, BaseRoot) ? def.internal : parseForeignRoot(def, ctx);
			if (isStandardSchema(def)) return parseStandardSchema(def, ctx);
			return parseObjectLiteral(def, ctx);
		case "Array": return parseTuple(def, ctx);
		case "RegExp": return ctx.$.node("intersection", {
			domain: ctx.$.node("domain", { domain: "string" }),
			pattern: [ctx.$.node("pattern", constraintInputOf("pattern", def))]
		}, $ark.patterns ? void 0 : { reduced: true });
		case "Function": {
			if (hasArkKind(def, "root")) return isInstanceOf(def, BaseRoot) ? def.internal : parseForeignRoot(def, ctx);
			if (isStandardSchema(def)) return parseStandardSchema(def, ctx);
			const resolvedDef = isThunk(def) ? resolveThunk(def) : def;
			if (hasArkKind(resolvedDef, "root")) return parseObject(resolvedDef, ctx);
			return throwParseError(writeBadDefinitionTypeMessage("Function"));
		}
		default: return throwParseError(writeBadDefinitionTypeMessage(objectKind ?? printable(def)));
	}
};
var resolveThunk = function(def) {
	const source = Function.prototype.toString.call(def);
	if (/^class\b/.test(source)) return def;
	if (!/\[native code]\s*}$/.test(source)) return def();
	try {
		return def();
	} catch (e) {
		if (e instanceof TypeError) return def;
		throw e;
	}
};
var isThenable = (result) => typeof result === "object" && result !== null && "then" in result && typeof result.then === "function";
var parseForeignRoot = (def, ctx) => isStandardSchema(def) ? parseStandardSchema(def, ctx, true) : throwParseError(writeForeignArkMessage("This Type"));
var standardMorphs = /* @__PURE__ */ new WeakMap();
var parseStandardSchema = function(def, ctx, isForeign) {
	const parsed = standardMorphs.get(def);
	if (parsed) return ctx.$.intrinsic.unknown.pipe(parsed);
	const validate = (v, ctx2) => {
		const result = def["~standard"].validate(v);
		if (isThenable(result)) return throwError(writeAsyncStandardSchemaMessage(def["~standard"].vendor));
		if (!result.issues) return result.value;
		if (result.issues.length === 0) return ctx2.error({
			expected: "valid",
			message: "is invalid"
		});
		const { vendor, _c: isCustomError } = def["~standard"];
		const fromArk = vendor === "arktype";
		let firstError;
		for (const issue of result.issues) {
			const relativePath = (issue.path ?? []).map((k) => typeof k === "object" ? k.key : k);
			const { problem, _c, _l, _m, _n } = issue;
			const fromArk2 = isForeign && typeof problem === "string";
			const error = ctx2.error({
				message: fromArk2 ? problem : issue.message,
				relativePath
			});
			firstError ??= error;
			if (fromArk && typeof _n === "string") asLabeled(error, _n);
			else if (fromArk2 || fromArk && _c === void 0 && (isCustomError ? !isCustomError(issue) : !isCustomIssue(issue))) asTemplated(error, _m ? _m.call(issue, ctx2.path)._l : ctx2.path.length === 0 ? _l : void 0);
		}
		return firstError;
	};
	standardMorphs.set(def, validate);
	if (isForeign) foreignTypesByMorph.set(validate, def);
	return ctx.$.intrinsic.unknown.pipe(validate);
};
var writeAsyncStandardSchemaMessage = (vendor) => `Standard Schema definitions must validate synchronously (${vendor} returned a Promise)`;
var parseTuple = (def, ctx) => maybeParseTupleExpression(def, ctx) ?? parseTupleLiteral(def, ctx);
var writeBadDefinitionTypeMessage = function(actual) {
	return `Type definitions must be strings or objects (was ${actual})${hasOwn(badDefinitionHints, actual) ? badDefinitionHints[actual] : ""}`;
};
var literalValueHint = ". Write a literal value in a string, or pass it to type.unit()";
var badDefinitionHints = {
	Function: ". Write a class as type.instanceOf(MyClass) or a keyword like Date, and a predicate as .narrow(fn)",
	number: literalValueHint,
	bigint: literalValueHint,
	boolean: literalValueHint,
	null: literalValueHint,
	undefined: literalValueHint,
	symbol: literalValueHint
};
var deferred = /* @__PURE__ */ new WeakMap();
var stringBits = unitBitsOf("string");
var objectBits = unitBitsOf("object");
var numberBits = unitBitsOf("number");
var undefinedBits = unitBitsOf("undefined");
var symbolBits = unitBitsOf("symbol");
var settling = 0;
var settle = function(self, d) {
	if (d.target) return d.target;
	const prior = lastCreated;
	settling++;
	let node2;
	try {
		node2 = d.resolve();
	} finally {
		settling--;
	}
	const created = lastCreated;
	d.resolve = void 0;
	if (!Object.isExtensible(self)) {
		const materialized = node2.$.fin(node2);
		d.target = materialized;
		const cache = d.c;
		cache.self = materialized;
		cache.rootApply = (data, onFail) => materialized(data, void 0, onFail);
		if (d.$.nodesByKey.get(d.facts.key) === self) d.$.nodesByKey.set(d.facts.key, materialized);
		return materialized;
	}
	createNode({
		id: node2.id,
		kind: node2.kind,
		inner: node2.inner,
		meta: node2.meta,
		$: node2.$,
		ignoreCache: true,
		shell: d
	});
	const key = node2.c.key;
	self.c.key = key;
	if (Object.getOwnPropertyDescriptor(node2, "expression")?.get) printSelfAsThis(self, node2);
	if (key && node2.id === created && created !== prior) {
		node2.$.nodesByKey.set(key, self);
		if ($ark.nodesById.get(node2.id) === node2) $ark.nodesById.set(node2.id, self);
	}
	return node2.$.fin(self);
};
var settled = function(self) {
	const d = deferred.get(self);
	if (!d) return self;
	return d.target ?? (d.resolve ? settle(self, d) : self);
};
var keywordDomains = {
	string: "string",
	"string.uuid": "string",
	"string.email": "string",
	"string.url": "string",
	"string.url.http": "string",
	"string.date.iso": "string",
	"string.date.iso.date": "string",
	"string.date": "string",
	"string.ip": "string",
	"string.numeric": "string",
	"string.integer": "string",
	"string.digits": "string",
	"string.alpha": "string",
	"string.alphanumeric": "string",
	"string.hex": "string",
	"string.nonblank": "string",
	"string.semver": "string",
	number: "number",
	"number.integer": "number",
	"number.safe": "number",
	boolean: "boolean",
	bigint: "bigint",
	symbol: "symbol",
	object: "object",
	null: "null",
	undefined: "undefined",
	true: "boolean",
	false: "boolean"
};
var stringLiteral = /^'[^'\\]*'$/;
var numberLiteral = /^-?(?:0|[1-9]\d*)(?:\.\d*[1-9])?$/;
var branded = /^([.a-z]+)#\w[\w!]*$/;
var range2 = /^(?:(0|-?[1-9]\d*) (<=?) )?(\S.*) ([<>]=?) (0|-?[1-9]\d*)$/;
var defaulted = /^(.+) = ('[^'\\]*'|0|-?[1-9]\d*|true|false)$/;
var regexLiteral = /^\/(?:[^\n/\\]|\\.)+\/$/;
var writesAsParsed = (integer) => `${+integer}` === integer;
var record = /^Record<string, (.+)>$/;
var fits = function(value, facts) {
	if (value === void 0) return false;
	if (facts.values) return facts.values.includes(value);
	if (typeof value === "string") return facts.base === "string" && value.length >= (facts.min ?? 0) && value.length <= (facts.max ?? 1e400);
	return typeof value === "number" && Number.isFinite(value) && (facts.base === "number" || facts.base === "integer" && Number.isInteger(value)) && (facts.min === void 0 || (facts.minExclusive ? value > facts.min : value >= facts.min)) && (facts.max === void 0 || (facts.maxExclusive ? value < facts.max : value <= facts.max));
};
var holdsNarrow = 1;
var holdsUnit = 2;
var holds = (f) => (f.narrowed || f.narrowedWithin ? holdsNarrow : 0) | (f.units || f.unitsWithin ? holdsUnit : 0);
var joinEnds = function(l, r) {
	return l && r ? {
		lows: [.../* @__PURE__ */ new Set([...l.lows, ...r.lows])],
		highs: [.../* @__PURE__ */ new Set([...l.highs, ...r.highs])]
	} : l ?? r;
};
var holding = function(...held) {
	let bits = 0;
	let ends;
	for (const f of held) {
		bits |= holds(f);
		ends = joinEnds(ends, f.ends);
	}
	return {
		narrowedWithin: (bits & holdsNarrow) !== 0,
		unitsWithin: (bits & holdsUnit) !== 0,
		ends
	};
};
var endsOf = function(min2, max2) {
	return min2 === void 0 && max2 === void 0 ? void 0 : {
		lows: min2 === void 0 ? [] : [min2],
		highs: max2 === void 0 ? [] : [max2]
	};
};
var meet = ({ ends: l }, { ends: r }) => !!l && !!r && (l.highs.some((n) => r.lows.includes(n)) || l.lows.some((n) => r.highs.includes(n)));
var rangeFacts = function(d, min2, max2) {
	if (!min2 && (d.base === "string" || d.base === "array")) min2 = void 0;
	const unit2 = min2 !== void 0 && min2 === max2 && (d.base === "number" || d.base === "integer");
	return {
		key: `${d.of}${min2 === void 0 ? "" : `>=${min2}`}${max2 === void 0 ? "" : `<=${max2}`}`,
		domains: d.base === "string" ? stringBits : d.base === "array" ? objectBits : numberBits,
		pure: d.pure,
		cyclic: d.cyclic,
		base: d.base,
		of: d.of,
		min: min2,
		max: max2,
		values: unit2 ? [min2] : void 0,
		units: unit2,
		narrowedWithin: d.narrowedWithin,
		unitsWithin: d.unitsWithin,
		ends: d.base === "number" || d.base === "integer" ? endsOf(min2, max2) : d.ends
	};
};
var scanRange = function(def) {
	const m = range2.exec(def);
	if (!m) return;
	const [, left, leftOp, word, op, right] = m;
	if (!writesAsParsed(right) || left && !writesAsParsed(left)) return;
	const of = word === "string" || word === "number" || word === "number.integer" ? scanTerm(word) : word.endsWith("[]") ? scanTerm(word) : void 0;
	if (!of?.pure || !of.base) return;
	const isLength = of.base === "string" || of.base === "array";
	const step = of.base === "number" ? 0 : 1;
	let min2;
	let max2;
	if (op[0] === "<") max2 = +right - (op === "<" ? step : 0);
	else min2 = +right + (op === ">" ? step : 0);
	if (left) {
		if (op[0] !== "<" || range2.test(word.replace(/(?:\[])+$/, ""))) return;
		min2 = +left + (leftOp === "<" ? step : 0);
	}
	if (min2 !== void 0 && !Number.isFinite(min2) || max2 !== void 0 && !Number.isFinite(max2)) return;
	if ((min2 ?? -1e400) > (max2 ?? 1e400)) return;
	if (min2 === max2 && (op.length === 1 || leftOp === "<")) return;
	if (isLength && ((max2 ?? 0) < 0 || (min2 ?? 0) < 0)) return;
	if (isLength || op.length === 2 && (!left || leftOp === "<=")) return rangeFacts(of, min2, max2);
	if (of.base === "integer" && (min2 !== void 0 && !Number.isSafeInteger(min2) || max2 !== void 0 && !Number.isSafeInteger(max2))) return;
	const minExcluded = left ? leftOp === "<" : op === ">";
	return {
		key: def,
		domains: numberBits,
		pure: true,
		base: of.base,
		min: min2,
		minExclusive: of.base === "number" && minExcluded,
		max: max2,
		maxExclusive: of.base === "number" && op === "<",
		ends: endsOf(minExcluded ? void 0 : min2, op === "<" ? void 0 : max2)
	};
};
var splitTop = function(def, separator) {
	const parts = [];
	let depth = 0;
	let quoted = false;
	let start = 0;
	for (let i = 0; i < def.length; i++) {
		const c = def[i];
		if (c === "'") quoted = !quoted;
		else if (quoted) continue;
		else if (c === "/" || c === "\\" || c === "\"") return [def];
		else if (c === "(") depth++;
		else if (c === ")") depth--;
		else if (!depth && def.startsWith(separator, i)) {
			parts.push(def.slice(start, i));
			i += separator.length - 1;
			start = i + 1;
		}
	}
	parts.push(def.slice(start));
	return parts;
};
var wrap = (f) => f.terms ? `(${f.key})` : f.key;
var arrayFacts = function(element) {
	const of = `${wrap(element)}[]`;
	return {
		key: of,
		domains: objectBits,
		pure: element.pure,
		cyclic: element.cyclic,
		base: "array",
		of,
		...holding(element)
	};
};
var scanTerm = function(def) {
	if (stringLiteral.test(def)) return {
		key: def,
		domains: stringBits,
		pure: true,
		units: true,
		values: [def.slice(1, -1)]
	};
	const brand = branded.exec(def);
	if (brand) return keywordDomains[brand[1]] && scanTerm(brand[1]);
	if (numberLiteral.test(def) && `${+def}` === def) return {
		key: def,
		domains: numberBits,
		pure: true,
		units: true,
		values: [+def]
	};
	if (def[0] === "(" && def[def.length - 1] === ")") return scanUnion(def.slice(1, -1));
	if (def.endsWith("[]")) {
		const element = scanTerm(def.slice(0, -2));
		return element?.pure ? arrayFacts(element) : void 0;
	}
	const bounded = scanRange(def);
	if (bounded) return bounded;
	const domain2 = keywordDomains[def];
	if (!domain2) return;
	const base = def === "string" ? "string" : def === "number" ? "number" : def === "number.integer" ? "integer" : void 0;
	const values = def === "true" ? [true] : def === "false" ? [false] : def === "null" ? [null] : def === "undefined" ? [void 0] : def === "boolean" ? [true, false] : void 0;
	return {
		key: def,
		domains: unitBitsOf(domain2),
		pure: true,
		base,
		of: base && def,
		values,
		units: !!values
	};
};
var insert = function(sorted, term) {
	let i = sorted.length;
	while (i && sorted[i - 1] > term) i--;
	if (sorted[i - 1] === term) return false;
	sorted.splice(i, 0, term);
	return true;
};
var insertAll = (terms, f) => f.terms ? f.terms.every((t) => insert(terms, t)) : insert(terms, f.key);
var scanUnion = function(def) {
	const parts = splitTop(def, " | ");
	if (parts.length === 1) return scanTerm(def);
	let domains = 0;
	let open = 0;
	let values = [];
	let units;
	let unitsWithin;
	let ends;
	const terms = [];
	for (let i = 0; i < parts.length; i++) {
		const term = scanTerm(parts[i]);
		if (!term || term.domains & (term.values ? open : domains)) return;
		domains |= term.domains;
		if (!term.values) open |= term.domains;
		values = term.values && values?.concat(term.values);
		units ||= term.units;
		unitsWithin ||= term.unitsWithin;
		ends = joinEnds(ends, term.ends);
		if (!insertAll(terms, term)) return;
	}
	return {
		key: terms.join("|"),
		terms,
		domains,
		pure: true,
		values,
		units,
		unitsWithin,
		ends
	};
};
var refinesString = (f) => !!f && f.pure && f.domains === stringBits && !f.values && !f.defaults;
var andFacts = function(l, r) {
	if ($ark.patterns || (l.min !== void 0 || l.max !== void 0) && (r.min !== void 0 || r.max !== void 0)) return;
	return {
		key: `(${wrap(l)}&${wrap(r)})`,
		domains: stringBits,
		pure: true,
		min: l.min ?? r.min,
		max: l.max ?? r.max,
		narrowed: l.narrowed || r.narrowed
	};
};
var scanAnd = function(def) {
	const at = def.indexOf(" & ");
	if (at === -1) return scanUnion(def);
	const l = scanTerm(def.slice(0, at));
	const right = def.slice(at + 3);
	const r = regexLiteral.test(right) ? regexLiteralFacts(right) : scanTerm(right);
	return refinesString(l) && refinesString(r) ? andFacts(l, r) : void 0;
};
var patternFacts = (rule, flags) => ({
	key: `/${sized(rule)}/${flags}`,
	domains: stringBits,
	pure: true
});
var regexFacts = (v) => !$ark.patterns && Object.getPrototypeOf(v) === RegExp.prototype ? patternFacts(v.source, v.flags) : void 0;
var regexLiteralFacts = function(literal) {
	if ($ark.patterns) return;
	const rule = literal.slice(1, -1).replace(/\\./g, (escape) => escape === "\\/" ? "/" : escape);
	new RegExp(rule);
	return patternFacts(rule, "");
};
var maxScannedDefs = 4096;
var scanned = /* @__PURE__ */ new Map();
var scanLeaf = function(def) {
	let facts = scanned.get(def);
	if (facts === void 0) {
		try {
			facts = scanUncached(def) ?? null;
		} catch {
			facts = null;
		}
		if (scanned.size >= maxScannedDefs) scanned.clear();
		scanned.set(def, facts);
	}
	return facts ?? void 0;
};
var scanUncached = function(def) {
	const withDefault = defaulted.exec(def);
	if (withDefault) {
		const base = scanUnion(withDefault[1]);
		const raw = withDefault[2];
		const value = raw[0] === "'" ? raw.slice(1, -1) : raw === "true" ? true : raw === "false" ? false : +raw;
		if (typeof value === "number" && !writesAsParsed(raw)) return;
		if (!base || !fits(value, base)) return;
		return {
			key: defaultKey(base, value),
			domains: base.domains,
			pure: false,
			defaults: true
		};
	}
	if (def === "string.trim") return {
		key: def,
		domains: stringBits,
		pure: false
	};
	if (def.startsWith("string.trim |> ")) {
		const to = scanAnd(def.slice(15));
		return to?.domains === stringBits && !to.values ? {
			key: `string.trim|>${to.key}`,
			domains: stringBits,
			pure: false
		} : void 0;
	}
	if (regexLiteral.test(def)) return regexLiteralFacts(def);
	const record$ = record.exec(def);
	if (record$) {
		const value = scanUnion(record$[1]);
		return value ? {
			key: `Record<${value.key}>`,
			domains: objectBits,
			pure: true,
			...holding(value)
		} : void 0;
	}
	return scanAnd(def);
};
var sized = (name) => `${name.length}:${name}`;
var isPlainObject = (v) => {
	const proto3 = Object.getPrototypeOf(v);
	return proto3 === Object.prototype || proto3 === null;
};
var fnIds = /* @__PURE__ */ new WeakMap();
var fnCount = 0;
var fnKey = (fn) => {
	let id = fnIds.get(fn);
	if (!id) fnIds.set(fn, id = ++fnCount);
	return `#${id}`;
};
var defaultKey = function(of, value) {
	return `${wrap(of)}=${typeof value === "function" ? fnKey(value) : typeof value === "string" ? `string:${JSON.stringify(value)}` : typeof value === "number" && Object.is(value, -0) ? "number:-0" : `${typeof value}:${String(value)}`}`;
};
var isUnit = (node2) => node2.is("unit");
var isNarrow = (node2) => node2.is("predicate") && node2.meta.keyword === void 0;
var outputsUnit = function(branch) {
	if (!branch.is("morph")) return false;
	try {
		return branch._out.branches.some(isUnit);
	} catch {
		return true;
	}
};
var heldByNode = /* @__PURE__ */ new WeakMap();
var endOf = function(node2) {
	return (node2.is("min") || node2.is("after")) && !node2.exclusive ? endsOf(+node2.rule, void 0) : (node2.is("max") || node2.is("before")) && !node2.exclusive ? endsOf(void 0, +node2.rule) : void 0;
};
var nodeHolds = function(node2) {
	let held = heldByNode.get(node2);
	if (!held) {
		held = {
			bits: node2.is("unit") ? holdsUnit : isNarrow(node2) ? holdsNarrow : 0,
			ends: endOf(node2)
		};
		const within = node2.is("morph") ? [...node2.children, ...node2.otherRefs] : node2.children;
		for (const part of within) {
			const { bits, ends } = nodeHolds(part);
			held.bits |= bits;
			held.ends = joinEnds(held.ends, ends);
		}
		heldByNode.set(node2, held);
	}
	return held;
};
var nodeFacts = function(node2) {
	if (node2.isNever() || node2.topAlias) return;
	const key = `@${node2.id}`;
	const domains = domainsOf(node2);
	if (node2.hasAlias) return {
		key,
		domains,
		pure: false,
		cyclic: true
	};
	let values = [];
	let units = false;
	for (const branch of node2.branches) if (branch.is("unit")) {
		units = true;
		if (typeof branch.unit !== "object") values?.push(branch.unit);
		else values = void 0;
	} else {
		values = void 0;
		units ||= outputsUnit(branch);
	}
	const { bits, ends } = nodeHolds(node2);
	const narrowed = (bits & holdsNarrow) !== 0;
	return {
		key,
		domains,
		pure: !node2.alters,
		values,
		units,
		unitsWithin: (bits & holdsUnit) !== 0,
		narrowed,
		narrowedWithin: narrowed,
		ends
	};
};
var thisFacts = function(v) {
	return v === "this" || v === "this[]" ? {
		key: `${v}#${++fnCount}`,
		domains: objectBits,
		pure: false,
		cyclic: "this"
	} : void 0;
};
var valueFacts = function(v, into) {
	if (typeof v === "string") {
		const facts = scanLeaf(v);
		return facts && [facts, v];
	}
	if (Array.isArray(v)) {
		const element = v.length === 2 && v[1] === "[]" && valueFacts(v[0], into);
		return element && !element[0].defaults ? [arrayFacts(element[0]), [element[1], "[]"]] : void 0;
	}
	if (v instanceof RegExp) {
		const facts = regexFacts(v);
		return facts && [facts, v];
	}
	if (typeof v !== "object" && typeof v !== "function") return;
	if (!v) return;
	const d = deferred.get(v);
	if (d) return [d.facts, d.target ?? v];
	if (isNode(v)) {
		const of = isInstanceOf(v, BaseRoot) && v.isRoot() && nodeFacts(v);
		return of ? [of, v] : void 0;
	}
	if (typeof v === "function" || !isPlainObject(v)) return;
	const nested = {
		key: "",
		domains: objectBits,
		pure: true
	};
	const held = walkLiteral(v, nested, into);
	return held && [{
		key: nested.key,
		domains: objectBits,
		pure: into.pure,
		narrowedWithin: nested.narrowedWithin,
		unitsWithin: nested.unitsWithin,
		ends: nested.ends
	}, held];
};
var walkLiteral = function(def, facts, outer) {
	if (Object.getOwnPropertySymbols(def).length) return;
	const keys = Object.keys(def);
	if (!keys.length) return;
	const copy = {};
	const names = [];
	const entries = [];
	const props = [];
	const heldByName = /* @__PURE__ */ new Map();
	let closed = true;
	let spreadThis;
	let spreadOf;
	let spreadNode;
	for (let i = 0; i < keys.length; i++) {
		const k = keys[i];
		if (k === "__proto__") return;
		const v = def[k];
		const key = preparseKey(k);
		if (key.kind === "undeclared") {
			if (v !== "reject" && v !== "delete" && v !== "ignore") return;
			if (v !== "ignore") facts.pure = false;
			closed = false;
			entries.unshift(`+${v}`);
			copy[k] = v;
			continue;
		}
		if (key.kind === "spread") {
			if (i) return;
			const d = deferred.get(v);
			if (d ? !d.facts.literal : !isNode(v) || !isInstanceOf(v, BaseRoot) || !v.is("intersection") || !v.structure || v.structure.index || v.structure.sequence || !v.basis?.is("domain") || v.basis.domain !== "object" || v.hasAlias) return;
			if (d ? !d.facts.pure : v.alters) facts.pure = false;
			const spread = d ? d.facts : nodeFacts(v);
			if (spread?.narrowedWithin) facts.narrowedWithin = true;
			if (spread?.unitsWithin) facts.unitsWithin = true;
			facts.ends = joinEnds(facts.ends, spread?.ends);
			if (d?.facts.cyclic) {
				facts.cyclic = d.facts.cyclic;
				spreadThis = d.facts.key;
			}
			closed = false;
			if (d) spreadOf = d.facts;
			else spreadNode = v;
			entries.push(d ? "" : `...@${spreadNode.structure.id}`);
			copy[k] = d?.target ?? v;
			continue;
		}
		if (key.kind !== "required" && key.kind !== "optional") return;
		const name = key.normalized;
		if (names.includes(name)) return;
		if (spreadThis?.includes(sized(name))) return;
		if (spreadNode?.structure.byKey[name]) return;
		names.push(name);
		const isTuple = Array.isArray(v) && v[1] !== "[]";
		if (isTuple && key.kind === "optional") return;
		if (isTuple && !(v[1] === "=" ? v.length === 3 : v[1] === "?" && v.length === 2)) return;
		const held = isTuple ? v[0] : v;
		const self = thisFacts(held);
		const value = self ? [self, held] : valueFacts(held, facts);
		if (!value) return;
		const [of, kept] = value;
		if (of.defaults && (isTuple || key.kind === "optional")) return;
		if (isTuple && v[1] === "=") {
			if (!isThunk(v[2]) && (hasDomain(v[2], "object") || typeof v[2] === "symbol" || !fits(v[2], of))) return;
			facts.pure = false;
		}
		if (!of.pure) facts.pure = false;
		if (of.cyclic && facts.cyclic !== true) facts.cyclic = of.cyclic;
		const optional2 = isTuple || of.defaults || key.kind === "optional";
		const bits = holds(of) | (optional2 ? holdsUnit : 0);
		if (bits) {
			heldByName.set(name, bits);
			if (bits & holdsNarrow) facts.narrowedWithin = true;
			if (bits & holdsUnit) facts.unitsWithin = true;
		}
		facts.ends = joinEnds(facts.ends, of.ends);
		if (optional2 && (of.domains & undefinedBits ? !of.pure || bits & holdsNarrow : !of.pure && of.cyclic === true)) return;
		if (!optional2 && of.values) (facts.tags ??= /* @__PURE__ */ new Map()).set(name, of.values);
		const entry = `${sized(name)}${isTuple && v[1] === "=" ? `:${defaultKey(of, v[2])}` : optional2 && !of.defaults ? `?${of.key}` : `:${of.key}`}`;
		entries.push(entry);
		props.push([name, entry]);
		copy[k] = isTuple ? [kept, ...v.slice(1)] : kept;
	}
	if (outer && !facts.pure) outer.pure = false;
	if (outer && facts.cyclic && outer.cyclic !== true) outer.cyclic = facts.cyclic;
	if (closed) {
		facts.names = names;
		facts.entries = entries;
	}
	facts.props = props;
	if (!spreadOf && !spreadNode) facts.held = heldByName;
	if (spreadOf) {
		const spread = spreadOf.props.map(([name, entry]) => names.includes(name) ? `${sized(name)}~` : entry);
		if (spreadOf.spread) spread.unshift(spreadOf.spread);
		facts.spread = entries[entries.indexOf("")] = `...{${spread.join()}}`;
	}
	facts.key = `{${entries.join()}}`;
	return copy;
};
var disjointByTag = function(l, r) {
	if (l.tags && r.tags) for (const [k, values] of l.tags) {
		const other = r.tags.get(k);
		if (other && !values.some((v) => other.includes(v))) return true;
	}
	return false;
};
var calls = function(l, r) {
	if (l.narrowed && r.units) return true;
	if ((l.narrowed || l.narrowedWithin) && meet(l, r)) return true;
	if (!l.narrowedWithin || !r.unitsWithin) return false;
	if (!l.held || !r.held) return true;
	for (const [name, bits] of l.held) if (bits & holdsNarrow && r.held.get(name) & holdsUnit) return true;
	return false;
};
var determinate = (l, r) => !(l.domains & r.domains) || !calls(l, r) && !calls(r, l) && (l.pure && r.pure || disjointByTag(l, r));
var deferUnion = function(branches, $) {
	if (branches.length < 2 || !canDefer($)) return;
	const all = [];
	const defs = [];
	const terms = [];
	try {
		for (let i = 0; i < branches.length; i++) {
			const branch = branches[i];
			const shell = hasDomain(branch, "object") && !deferred.has(branch) && !isNode(branch) ? deferDefinition(branch, $) : branch;
			if (!shell) return;
			const value = valueFacts(shell, {
				key: "",
				domains: 0,
				pure: true
			});
			if (!value || value[0].defaults || value[0].cyclic === true) return;
			all.push(value[0]);
			defs.push(value[1]);
			if (!insertAll(terms, value[0])) return;
		}
	} catch {
		return;
	}
	let domains = 0;
	let pure = true;
	let values = [];
	let units;
	let narrowed;
	let cyclic;
	let narrowedWithin;
	let unitsWithin;
	let ends;
	let held = /* @__PURE__ */ new Map();
	for (let i = 0; i < all.length; i++) {
		const f = all[i];
		for (let j = i + 1; j < all.length; j++) {
			if (!determinate(f, all[j])) return;
			if (meet(f, all[j])) units = true;
		}
		domains |= f.domains;
		pure &&= f.pure;
		values = f.values && values?.concat(f.values);
		units ||= f.units;
		narrowed ||= f.narrowed;
		cyclic ||= f.cyclic;
		narrowedWithin ||= f.narrowedWithin;
		unitsWithin ||= f.unitsWithin;
		ends = joinEnds(ends, f.ends);
		if (!f.held) held &&= f.narrowedWithin || f.unitsWithin ? void 0 : held;
		else for (const [name, bits] of f.held) held?.set(name, held.get(name) | bits);
	}
	let tags;
	if (all[0].tags) for (const [k, of] of all[0].tags) {
		let union = of;
		for (let i = 1; union && i < all.length; i++) {
			const other = all[i].tags?.get(k);
			union = other && union.concat(other);
		}
		if (union) (tags ??= /* @__PURE__ */ new Map()).set(k, union);
	}
	return defer({
		key: terms.join("|"),
		terms,
		branched: true,
		domains,
		pure,
		tags,
		values,
		units,
		narrowed,
		cyclic,
		narrowedWithin,
		unitsWithin,
		ends,
		held
	}, $, () => $.or(...defs));
};
var boundMethod = function(bases, isMin) {
	return (d, [n, message]) => {
		const { bounds, of, min: min2, max: max2, pure, cyclic } = d.facts;
		const over = of ? d.facts.base : bounds;
		if (message !== void 0 || cyclic === true || !over || !pure && (!of || over !== "array") || !bases.includes(over) || typeof n !== "number" || Object.is(n, -0) || !(over === "number" ? Number.isFinite(n) : Number.isSafeInteger(n) && n >= 0)) return;
		const lo = isMin && !(min2 > n) ? n : min2;
		const hi = !isMin && !(max2 < n) ? n : max2;
		if ((lo ?? -1e400) > (hi ?? 1e400)) return;
		if (!of && lo === hi && (over === "number" || over === "integer")) return;
		return of ? rangeFacts(d.facts, lo, hi) : {
			...d.facts,
			key: `${wrap(d.facts)}${isMin ? ">=" : "<="}${n}`,
			terms: void 0,
			min: lo,
			max: hi,
			ends: over === "number" || over === "integer" ? endsOf(lo, hi) : d.facts.ends
		};
	};
};
var metaFacts = function(d, meta) {
	return {
		...d.facts,
		key: `${wrap(d.facts)}@${JSON.stringify(meta)}`,
		terms: void 0,
		of: void 0,
		names: void 0,
		literal: false
	};
};
var snapshotPlainMeta = function(meta) {
	if (!hasDomain(meta, "object") || !isPlainObject(meta) || Object.getOwnPropertySymbols(meta).length) return;
	const copy = {};
	for (const k of Object.keys(meta)) {
		if (k !== "description" && k !== "expected" && k !== "title" && k !== "label") return;
		const v = meta[k];
		if (typeof v !== "string") return;
		copy[k] = v;
	}
	return copy;
};
var deferredMethods = {
	array: (d) => arrayFacts(d.facts),
	narrow: function({ facts }, [predicate2]) {
		return typeof predicate2 === "function" && !isNode(predicate2) && !facts.units ? {
			key: `${wrap(facts)}:${fnKey(predicate2)}`,
			domains: facts.domains,
			pure: facts.pure,
			cyclic: facts.cyclic,
			tags: facts.tags,
			min: facts.min,
			max: facts.max,
			bounds: facts.of ? facts.base : facts.bounds,
			branched: facts.branched,
			narrowed: true,
			narrowedWithin: facts.narrowedWithin,
			unitsWithin: facts.unitsWithin,
			ends: facts.ends,
			held: facts.held
		} : void 0;
	},
	_pipe: function({ facts }, morphs) {
		return morphs.length && morphs.every((morph2) => typeof morph2 === "function" && !isNode(morph2)) ? {
			key: `${wrap(facts)}|>${morphs.map(fnKey).join()}`,
			domains: facts.domains,
			pure: false,
			...holding(facts)
		} : void 0;
	},
	and: function(d, args) {
		const { facts } = d;
		const [r] = args;
		const string = r instanceof RegExp ? regexFacts(r) : typeof r === "string" ? scanLeaf(r) : void 0;
		if (string) return refinesString(facts) && refinesString(string) && !facts.branched ? andFacts(facts, string) : void 0;
		if (!facts.names) return;
		const shell = deferred.has(r) ? r : hasDomain(r, "object") && !isNode(r) ? deferDefinition(r, d.$) : void 0;
		const rf = shell && deferred.get(shell)?.facts;
		if (!rf?.names) return;
		for (let i = 0; i < rf.names.length; i++) if (facts.names.includes(rf.names[i])) return;
		args[0] = shell;
		const entries = [...facts.entries, ...rf.entries];
		return {
			key: `{${entries.join()}}`,
			domains: objectBits,
			pure: facts.pure && rf.pure,
			cyclic: facts.cyclic || rf.cyclic,
			names: [...facts.names, ...rf.names],
			entries,
			tags: new Map([...facts.tags ?? [], ...rf.tags ?? []]),
			narrowedWithin: facts.narrowedWithin || rf.narrowedWithin,
			unitsWithin: facts.unitsWithin || rf.unitsWithin,
			ends: joinEnds(facts.ends, rf.ends),
			held: facts.held && rf.held && new Map([...facts.held, ...rf.held])
		};
	},
	describe: (d, [description, selector]) => typeof description === "string" && selector === void 0 ? metaFacts(d, { description }) : void 0,
	label: (d, [label, selector]) => typeof label === "string" && selector === void 0 ? metaFacts(d, { label }) : void 0,
	configure: function(d, args) {
		if (args[1] !== void 0) return;
		const copy = snapshotPlainMeta(args[0]);
		if (!copy) return;
		args[0] = copy;
		return metaFacts(d, copy);
	},
	to: function({ facts }, [r]) {
		const to = typeof r === "string" ? scanLeaf(r) : r instanceof RegExp ? regexFacts(r) : deferred.get(r)?.facts;
		return facts.key === "string.trim" && refinesString(to) ? {
			key: `(string.trim>${to.key})`,
			domains: stringBits,
			pure: false,
			units: to.units
		} : void 0;
	},
	onUndeclaredKey: function({ facts }, [rule]) {
		return facts.domains === objectBits && facts.cyclic !== true && (rule === "reject" || rule === "ignore") ? {
			...facts,
			key: `${wrap(facts)}+${rule}`,
			terms: void 0,
			values: void 0,
			of: void 0,
			pure: rule === "ignore" && facts.pure,
			names: void 0,
			entries: void 0,
			literal: false
		} : void 0;
	},
	exclude: function({ facts }, [r]) {
		const excluded = typeof r === "string" ? scanLeaf(r) : void 0;
		if (!facts.terms || !facts.values || !excluded?.values || facts.terms.length !== facts.values.length || facts.terms.some((t) => t[0] === "@")) return;
		const remaining = facts.values.filter((v) => !excluded.values.includes(v));
		const excludedTerms = excluded.terms ?? [excluded.key];
		const kept = facts.terms.filter((t) => !excludedTerms.includes(t));
		if (!kept.length || kept.length !== remaining.length) return;
		let domains = 0;
		for (const v of remaining) domains |= unitBitsOf(domainOf(v));
		return {
			key: kept.join("|"),
			terms: kept.length > 1 ? kept : void 0,
			domains,
			pure: true,
			values: remaining,
			units: true
		};
	},
	atLeastLength: boundMethod("string array", true),
	atMostLength: boundMethod("string array", false),
	atLeast: boundMethod("number integer", true),
	atMost: boundMethod("number integer", false)
};
var deferredForms = {
	default: (self, d, [value]) => isThunk(value) || !hasDomain(value, "object") && fits(value, d.facts) ? [
		self,
		"=",
		value
	] : void 0,
	optional: (self) => [self, "?"],
	or: (self, d, [r]) => deferUnion([self, r], d.$)
};
var composes = "narrow _pipe and or";
var builders = {};
var built = (self, method, args) => builders[method].apply(settled(self), args);
var proto2 = BaseRoot.prototype;
for (const k of [...Object.keys(deferredMethods), ...Object.keys(deferredForms)]) {
	builders[k] = proto2[k];
	proto2[k] = function(...args) {
		const d = deferred.get(this);
		const blocked = d?.facts.cyclic === true ? composes.includes(k) : d?.facts.cyclic ? k === "_pipe" || k === "narrow" : false;
		if (d && !blocked && canDefer(d.$)) {
			if (deferredForms[k]) {
				const form = deferredForms[k](this, d, args);
				if (form) return form;
			} else {
				const facts = deferredMethods[k](d, args);
				if (facts) return defer(facts, d.$, () => built(this, k, args));
			}
		}
		return built(this, k, args);
	};
}
var delegateGet = function(d, target, k) {
	const value = Reflect.get(target, k, target);
	if (typeof value !== "function" || k === "constructor" || k === "pipe" || isNode(value)) return value;
	let bound = d.bound?.get(value);
	if (!bound) (d.bound ??= /* @__PURE__ */ new WeakMap()).set(value, bound = value.bind(target));
	return bound;
};
var shellProto = new Proxy(Object.create(proto2), {
	get: function(target, k, receiver) {
		const d = deferred.get(receiver);
		if (d?.target) return delegateGet(d, d.target, k);
		if (!d?.resolve) return Reflect.get(target, k, receiver);
		if (k === "pipe") return Object.assign((...morphs) => proto2._pipe.apply(receiver, morphs), { try: (...morphs) => settled(receiver).pipe.try(...morphs) });
		if (typeof k === "string" && (deferredMethods[k] || deferredForms[k])) return target[k];
		const resolved = settled(receiver);
		return resolved === receiver ? receiver[k] : delegateGet(d, resolved, k);
	},
	set: (_, k, v, receiver) => {
		return settled(receiver) === receiver ? Reflect.set(receiver, k, v) : false;
	},
	has: (target, k) => k in target || k in intrinsic.object
});
var defer = function(facts, $, resolve) {
	const existing = $.nodesByKey.get(facts.key);
	if (existing && (!deferred.has(existing) || Object.isExtensible(existing))) return existing;
	const { fn, c } = deferredCallable();
	const self = fn;
	Object.setPrototypeOf(self, shellProto);
	deferred.set(self, {
		facts,
		fn,
		c,
		$,
		resolve
	});
	$.nodesByKey.set(facts.key, self);
	if (!$ark.cfg) {
		$.cfg;
		recordFirstType(self, true);
	}
	return self;
};
var canDefer = function($) {
	if (!$.isBuiltin || $.name !== "ark" || $ark.reached || $ark.eagerTypes || settling || inProgress.definitions || inProgress.resolutions) return false;
	for (const k in $ark.config) if (k !== "exactOptionalPropertyTypes" && k !== "jitless") return false;
	return true;
};
var literalOf = function(value) {
	return typeof value === "string" ? value.includes("'") || value.includes("\\") ? "?" : `'${value}'` : typeof value === "number" || value === null || typeof value === "boolean" ? `${value}` : value === void 0 ? "undefined" : "?";
};
var deferUnits = function(values, $) {
	const literals = values.map(literalOf);
	return literals.length === 1 ? deferDefinition(literals[0], $) : deferUnion(literals, $);
};
var deferredRecord = function($, generic) {
	const instantiate = (...args) => {
		const [k, v] = args;
		const into = {
			key: "",
			domains: 0,
			pure: true
		};
		const keyEntry = args.length === 2 && canDefer($) ? valueFacts(k, into) : void 0;
		let valueEntry;
		if (keyEntry) {
			if (typeof v === "string") {
				const facts = scanUnion(v);
				if (facts) valueEntry = [facts, v];
			} else valueEntry = valueFacts(v, into);
		}
		const key = keyEntry?.[0];
		const value = valueEntry?.[0];
		return !value || !key || !key.pure || key.units || key.domains & ~(stringBits | symbolBits) || value.defaults || value.cyclic ? generic()(...args) : defer({
			key: `Record<${key.key === "string" ? "" : `${key.key},`}${value.key}>`,
			domains: objectBits,
			pure: value.pure,
			cyclic: into.cyclic,
			...holding(key, value)
		}, $, () => generic()(keyEntry[1], valueEntry[1]));
	};
	return Object.setPrototypeOf(instantiate, new Proxy({}, {
		get: (_, k) => generic()[k],
		has: (_, k) => k in generic(),
		getPrototypeOf: () => Object.getPrototypeOf(generic())
	}));
};
var deferDefinition = function(def, $) {
	if (!canDefer($)) return;
	if (deferred.has(def)) return def;
	if (typeof def === "string") {
		const facts2 = scanLeaf(def);
		return !facts2 || facts2.defaults ? void 0 : lastCreated ? $.nodesByKey.get(facts2.key) : defer(facts2, $, () => $.parseDef(def));
	}
	if (def instanceof RegExp) {
		const facts2 = regexFacts(def);
		return facts2 && defer(facts2, $, () => $.parseDef(def));
	}
	if (typeof def !== "object" || !def || !isPlainObject(def)) return;
	const facts = {
		key: "",
		domains: objectBits,
		pure: true,
		literal: true
	};
	let literal;
	try {
		literal = walkLiteral(def, facts);
	} catch {
		return;
	}
	if (!literal) return;
	const copy = literal;
	return defer(facts, $, () => $.parseDef(copy));
};
var InternalTypeParser = class extends Callable {
	constructor($) {
		const attach = {
			errors: ArkErrors,
			hkt: Hkt,
			$,
			raw: $.parse,
			module: $.constructor.module,
			scope: $.constructor.scope,
			declare: $.declare,
			define: $.define,
			match: $.match,
			generic: $.generic,
			schema: $.schema,
			keywords: $.ambient,
			unit: ((value) => deferUnits([value], $) ?? $.unit(value)),
			enumerated: ((...values) => deferUnits(values, $) ?? $.enumerated(...values)),
			instanceOf: $.instanceOf,
			valueOf: $.valueOf,
			or: ((...branches) => deferUnion(branches, $) ?? $.or(...branches)),
			and: $.and,
			merge: $.merge,
			pipe: $.pipe,
			fn: $.fn
		};
		super((...args) => {
			if (args.length === 1) return deferDefinition(args[0], $) ?? $.parse(args[0]);
			if (args.length === 2 && typeof args[0] === "string" && args[0][0] === "<" && args[0][args[0].length - 1] === ">") {
				const paramString = args[0].slice(1, -1);
				return new GenericRoot($.parseGenericParams(paramString, {}), args[1], $, $, null);
			}
			return $.parse(args);
		}, { attach });
		const typeAttachments = $.scopeConfig?.ambient === void 0 ? $arkTypeRegistry.typeAttachments : void 0;
		if (typeAttachments) {
			const resolve = (k) => {
				const bound = $.bindKw(typeAttachments[k]);
				return $.resolved ? finalizeExport($, bound) : bound;
			};
			for (const k in typeAttachments) defineLazily(this, k, resolve);
		}
		if ($.scopeConfig?.ambient !== void 0) defineLazily(this, "keywords", () => bindKeywords($.ambient, $));
	}
};
var bindKeywords = function(keywords, $) {
	const bound = hasArkKind(keywords, "module") ? new RootModule({}) : {};
	const resolve = (k) => {
		const keyword = keywords[k];
		if (hasArkKind(keyword, "module")) return bindKeywords(keyword, $);
		const resolution = $.bindKw(keyword);
		return $.resolved ? finalizeExport($, resolution) : resolution;
	};
	for (const k of Object.keys(keywords)) defineLazily(bound, k, resolve);
	return bound;
};
if (setEngine.registry !== void 0 && setEngine.registry !== $ark) throwParseError("The set engine was loaded from a different copy of @ark/schema than arktype. Deduplicate your arktype install.");
$ark.sets ??= setEngine;
var $arkTypeRegistry = $ark;
var InternalScope = class InternalScope extends BaseScope {
	get ambientAttachments() {
		if (!$arkTypeRegistry.typeAttachments || this.scopeConfig?.ambient !== void 0) return;
		return this.memo("ambientAttachments", flatMorph(Object.keys($arkTypeRegistry.typeAttachments), (_, k) => [k, this.type[k]]));
	}
	keywordConfigOf(qualifiedName) {
		const { keywords } = this.cfg;
		return hasOwn(keywords, qualifiedName) ? keywords[qualifiedName] : void 0;
	}
	preparseEntry(alias2, def) {
		const firstParamIndex = alias2.indexOf("<");
		if (firstParamIndex === -1) {
			if (hasArkKind(def, "module") || hasArkKind(def, "generic")) return [alias2, def];
			const qualifiedName = this.name === "ark" ? alias2 : alias2 === "root" ? this.name : `${this.name}.${alias2}`;
			const configured = (def2) => {
				const config = this.keywordConfigOf(qualifiedName);
				return config ? [
					def2,
					"@",
					config
				] : def2;
			};
			if (!isThunk(def)) return [alias2, configured(def)];
			return [alias2, () => {
				const resolution = def();
				if (hasArkKind(resolution, "generic")) return resolution;
				return configured(resolution);
			}];
		}
		if (alias2[alias2.length - 1] !== ">") throwParseError(`'>' must be the last character of a generic declaration in a scope`);
		const name = alias2.slice(0, firstParamIndex);
		if (hasArkKind(def, "generic")) throwParseError(writeParameterizedGenericKeyMessage(name));
		const paramString = alias2.slice(firstParamIndex + 1, -1);
		const genericName = name[0] === "#" ? name.slice(1) : name;
		return [name, new LazyGenericRoot(() => parseGeneric(this.parseGenericParams(paramString, { alias: genericName }), def, this, genericName), { attach: {
			paramsDef: paramString,
			bodyDef: def
		} })];
	}
	parseGenericParams(def, opts) {
		return parseGenericParamName(new Scanner(def), [], this.createParseCtx({
			...opts,
			def,
			prefix: "generic"
		}));
	}
	normValue(resolution) {
		if (isThunk(resolution) && !hasArkKind(resolution, "generic")) return resolution();
		return resolution;
	}
	preparseOwn(def, opts) {
		return {
			...opts,
			def,
			prefix: opts.alias ?? "type"
		};
	}
	parseOwn(def, ctx) {
		if (!(ctx.alias && ctx.alias in this.aliases) && !ctx.args) ctx.args = { this: ctx.id };
		const result = parseInnerDefinition(def, ctx);
		if (isArray(result)) {
			if (result[1] === "=") return throwParseError(shallowDefaultableMessage);
			if (result[1] === "?") return throwParseError(shallowOptionalMessage);
		}
		return result;
	}
	unit = (value) => this.units([value]);
	valueOf = (tsEnum) => this.units(enumValues(tsEnum));
	enumerated = (...values) => this.units(values);
	instanceOf = (ctor) => this.node("proto", { proto: ctor }, { reduced: true });
	or = (...defs) => this.fin(this.node("union", { branches: defs.map((def) => this.parse(def)) }));
	and = (...defs) => defs.reduce((node2, def) => node2.and(this.parse(def)), this.intrinsic.unknown);
	merge = (...defs) => defs.reduce((node2, def) => node2.merge(this.parse(def)), this.intrinsic.object);
	pipe = (...morphs) => this.intrinsic.unknown.pipe(...morphs);
	fn = new InternalFnParser(this);
	match = new InternalMatchParser(this);
	declare = () => ({ type: this.type });
	define(def) {
		return def;
	}
	type = new InternalTypeParser(this);
	static scope = ((def, config = {}) => new InternalScope(def, config));
	static module = ((def, config = {}) => InternalScope.scope(def, config).export());
};
var keywordModule = function(def, config) {
	const module = new RootModule({});
	let exports;
	const resolve = (name) => (exports ??= new InternalScope(def, config, true).exportLazily())[name];
	for (const name in def) if (name[0] !== "#") defineLazily(module, name, resolve, isFinalResolution);
	return module;
};
var writeParameterizedGenericKeyMessage = (name) => `${name} is defined by a generic, so its key must not declare parameters`;
Object.assign(InternalScope.scope, { define: (def) => def });
var tsKeywordDefinitions = {
	bigint: () => intrinsic.bigint,
	boolean: () => intrinsic.boolean,
	false: () => intrinsic.false,
	never: () => intrinsic.never,
	null: () => intrinsic.null,
	number: () => intrinsic.number,
	object: () => intrinsic.object,
	string: () => intrinsic.string,
	symbol: () => intrinsic.symbol,
	true: () => intrinsic.true,
	unknown: () => intrinsic.unknown,
	undefined: () => intrinsic.undefined
};
var unknown = keywordModule({
	root: () => intrinsic.unknown,
	any: () => intrinsic.unknown
}, { name: "unknown" });
var object = keywordModule({
	root: () => intrinsic.object,
	json: keywordModule({
		root: () => intrinsic.jsonObject,
		stringify: () => node("morph", {
			morphs: [intrinsic.jsonObject, stringifyJson],
			declaredOut: intrinsic.string
		})
	}, { name: "object.json" })
}, { name: "object" });
var RecordHkt = class extends Hkt {
	description = "instantiate an object from an index signature and corresponding value type like `Record(\"string\", \"number\")`";
};
var Record = cached(function() {
	return genericNode(["K", intrinsic.key], "V")((args) => ({
		domain: "object",
		...normalizeIndex(args.K, args.V, rootSchemaScope)
	}), RecordHkt);
});
var PickHkt = class extends Hkt {
	description = "pick a set of properties from an object like `Pick(User, \"name | age\")`";
};
var Pick = cached(() => genericNode(["T", intrinsic.object], ["K", intrinsic.key])((args) => args.T.pick(args.K), PickHkt));
var OmitHkt = class extends Hkt {
	description = "omit a set of properties from an object like `Omit(User, \"age\")`";
};
var Omit = cached(() => genericNode(["T", intrinsic.object], ["K", intrinsic.key])((args) => args.T.omit(args.K), OmitHkt));
var PartialHkt = class extends Hkt {
	description = "make all named properties of an object optional like `Partial(User)`";
};
var Partial = cached(() => genericNode(["T", intrinsic.object])((args) => args.T.partial(), PartialHkt));
var RequiredHkt = class extends Hkt {
	description = "make all named properties of an object required like `Required(User)`";
};
var Required = cached(() => genericNode(["T", intrinsic.object])((args) => args.T.required(), RequiredHkt));
var ExcludeHkt = class extends Hkt {
	description = "exclude branches of a union like `Exclude(\"boolean\", \"true\")`";
};
var filterBranches = function(operator, t, u) {
	return !isResolvable(t) || !isResolvable(u) ? throwParseError(writeUnresolvedFilterMessage(operator)) : operator === "Exclude" ? t.exclude(u) : t.extract(u);
};
var Exclude = cached(() => genericNode("T", "U")((args) => filterBranches("Exclude", args.T, args.U), ExcludeHkt));
var ExtractHkt = class extends Hkt {
	description = "extract branches of a union like `Extract(\"0 | false | 1\", \"number\")`";
};
var tsGenericDefinitions = {
	Exclude,
	Extract: cached(() => genericNode("T", "U")((args) => filterBranches("Extract", args.T, args.U), ExtractHkt)),
	Omit,
	Partial,
	Pick,
	Record,
	Required
};
var writeUnresolvedFilterMessage = (operator) => `${operator} can't filter a type still being defined`;
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-MKXB4L7I.js
var epoch$1 = "an integer representing a safe Unix timestamp";
var keywordPhrases = {
	"Array.index": "an array index",
	"FormData.parsed": "an object representing parsed form data",
	"number.epoch": {
		noun: epoch$1,
		expected: function(e) {
			return e.code === "domain" ? "a number representing a Unix timestamp" : e.code === "divisor" ? "an integer representing a Unix timestamp" : e.code === "min" ? `a Unix timestamp after ${e.rule}` : e.code === "max" ? `a Unix timestamp before ${e.rule}` : epoch$1;
		}
	},
	"object.json": "a plain object or array",
	"object.json.stringify": raisedErrorPhrases["object.json.stringify"],
	"string.alpha": "only letters",
	"string.alphanumeric": "only letters and digits 0-9",
	"string.base58": "base58-encoded",
	"string.base64": "base64-encoded",
	"string.base64.url": "base64url-encoded",
	"string.capitalize.preformatted": "capitalized",
	"string.creditCard": "a credit card number",
	"string.date": "a parsable date",
	"string.date.epoch": "an integer string representing a safe Unix timestamp",
	"string.date.iso": "an ISO 8601 date or date-time",
	"string.date.iso.date": "an ISO 8601 date",
	"string.date.parse": "a parsable date",
	"string.digits": "only digits 0-9",
	"string.email": "an email address",
	"string.hex": "hex characters only",
	"string.integer": "a well-formed integer string",
	"string.integer.parse": "an integer in the range Number.MIN_SAFE_INTEGER to Number.MAX_SAFE_INTEGER",
	"string.ip": "an IP address",
	"string.ip.v4": "an IPv4 address",
	"string.ip.v6": "an IPv6 address",
	"string.json": raisedErrorPhrases["string.json"],
	"string.json.parse": raisedErrorPhrases["string.json.parse"],
	"string.lower.preformatted": "lowercase",
	"string.normalize.NFC.preformatted": "NFC-normalized unicode",
	"string.normalize.NFD.preformatted": "NFD-normalized unicode",
	"string.normalize.NFKC.preformatted": "NFKC-normalized unicode",
	"string.normalize.NFKD.preformatted": "NFKD-normalized unicode",
	"string.nonblank": "non-blank",
	"string.numeric": "a well-formed numeric string",
	"string.numeric.parse": "finite",
	"string.regex": raisedErrorPhrases["string.regex"],
	"string.semver": "a semantic version (see https://semver.org/)",
	"string.trim.preformatted": "trimmed",
	"string.upper.preformatted": "uppercase",
	"string.url": "a URL string",
	"string.url.http": "an HTTP or HTTPS URL",
	"string.url.parse": "a URL string",
	"string.uuid": "a UUID",
	"string.uuid.v1": "a UUIDv1",
	"string.uuid.v2": "a UUIDv2",
	"string.uuid.v3": "a UUIDv3",
	"string.uuid.v4": "a UUIDv4",
	"string.uuid.v5": "a UUIDv5",
	"string.uuid.v6": "a UUIDv6",
	"string.uuid.v7": "a UUIDv7",
	"string.uuid.v8": "a UUIDv8"
};
Object.assign(en.keywordPhrases, keywordPhrases);
var nounOf = (alias) => {
	const phrase = keywordPhrases[alias];
	return typeof phrase === "string" ? phrase : phrase.noun;
};
var keywordMeta = (alias) => ({
	description: nounOf(alias),
	keyword: alias
});
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-QCVNSNIP.js
var MergeHkt = class extends Hkt {
	description = "merge an object's properties onto another like `Merge(User, { isAdmin: \"true\" })`";
};
var builtinDefinitions = {
	Key: () => intrinsic.key,
	Merge: cached(() => genericNode(["base", intrinsic.object], ["props", intrinsic.object])((args) => args.base.merge(args.props), MergeHkt))
};
for (const raising of [
	isEpochString,
	isJsonString,
	isRegexPattern,
	parseDate,
	parseInteger,
	parseIsoDate,
	parseJson,
	parseUrl
]) raisesAsNode.add(raising);
var regexStringNode = function(regex2, alias, annotations) {
	return node("intersection", {
		domain: node("domain", { domain: "string" }),
		pattern: [node("pattern", {
			...constraintInputOf("pattern", regex2),
			meta: {
				...keywordMeta(alias),
				...annotations
			}
		})],
		...annotations && { meta: annotations }
	});
};
var predicateStringNode = function(predicate, alias, jsonSchema, meta) {
	return node("intersection", {
		domain: node("domain", { domain: "string" }),
		predicate: [node("predicate", {
			meta: jsonSchema ? {
				...keywordMeta(alias),
				jsonSchema
			} : keywordMeta(alias),
			predicate
		})],
		...meta && { meta }
	});
};
var stringIntegerRoot = cached(() => regexStringNode(wellFormedIntegerMatcher, "string.integer"));
var safeInteger = cached(function() {
	return node("intersection", {
		domain: node("domain", { domain: "number" }),
		divisor: node("divisor", { rule: 1 }),
		min: node("min", { rule: Number.MIN_SAFE_INTEGER }),
		max: node("max", { rule: Number.MAX_SAFE_INTEGER })
	});
});
var stringInteger = keywordModule({
	root: stringIntegerRoot,
	parse: () => node("morph", {
		morphs: [stringIntegerRoot(), parseInteger],
		declaredOut: safeInteger()
	})
}, { name: "string.integer" });
var hex = () => regexStringNode(/^[\dA-Fa-f]+$/, "string.hex");
var base64 = keywordModule({
	root: function() {
		return regexStringNode(/^(?:[\d+/A-Za-z]{4})*(?:[\d+/A-Za-z]{2}==|[\d+/A-Za-z]{3}=)?$/, "string.base64", { contentEncoding: "base64" });
	},
	url: function() {
		return regexStringNode(/^(?:[\w-]{4})*(?:[\w-]{2}(?:==|%3D%3D)?|[\w-]{3}(?:=|%3D)?)?$/, "string.base64.url", { contentEncoding: "base64url" });
	}
}, { name: "string.base64" });
var stringBooleanRoot = cached(() => node("union", { branches: [node("unit", { unit: "false" }), node("unit", { unit: "true" })] }));
var stringBoolean = keywordModule({
	root: stringBooleanRoot,
	parse: () => node("morph", {
		morphs: [stringBooleanRoot(), parseBoolean],
		declaredOut: intrinsic.boolean
	})
}, { name: "string.boolean" });
var preformattedCapitalize = cached(() => regexStringNode(/^(?:[^a-z][\S\s]*)?$/, "string.capitalize.preformatted"));
var capitalize = keywordModule({
	root: () => node("morph", {
		morphs: [intrinsic.string, capitalizeString],
		declaredOut: preformattedCapitalize()
	}),
	preformatted: preformattedCapitalize
}, { name: "string.capitalize" });
var creditCardMatcher = /^(?:4\d{12}(?:\d{3,6})?|(?:5[1-5]|6[27])\d{14}|(?:222[1-9]|22[3-9]\d|2[3-6]\d\d|27[01]\d|2720)\d{12}|6(?:011|5\d\d)\d{12,15}|3[47]\d{13}|3(?:0[0-5]|[68]\d)\d{11}|(?:2131|1800|35\d{3})\d{11}|81\d{14,17})$/;
var creditCard = cached(function() {
	return node("intersection", {
		domain: node("domain", { domain: "string" }),
		pattern: [node("pattern", {
			meta: keywordMeta("string.creditCard"),
			rule: creditCardMatcher.source
		})],
		predicate: [node("predicate", {
			meta: keywordMeta("string.creditCard"),
			predicate: isLuhnValid
		})]
	});
});
var parsableDate = cached(() => predicateStringNode(isParsableDate, "string.date", { format: "date-time" }));
var epochRoot = cached(function() {
	return stringInteger.root.internal.rawConstrain("predicate", {
		meta: keywordMeta("string.date.epoch"),
		predicate: isEpochString
	}).configure(keywordMeta("string.date.epoch"), "self").assertIs("intersection");
});
var epoch = keywordModule({
	root: epochRoot,
	parse: () => node("morph", {
		morphs: [epochRoot(), parseEpoch],
		declaredOut: intrinsic.Date
	})
}, { name: "string.date.epoch" });
var isoRoot = cached(() => regexStringNode(iso8601Matcher, "string.date.iso", { format: "date-time" }).internal.assertIs("intersection"));
var stringDate = keywordModule({
	root: parsableDate,
	parse: function() {
		return node("morph", {
			declaredIn: parsableDate(),
			morphs: [intrinsic.string, parseDate],
			declaredOut: intrinsic.Date
		});
	},
	iso: keywordModule({
		root: isoRoot,
		date: cached(() => regexStringNode(iso8601DateMatcher, "string.date.iso.date", { format: "date" })),
		parse: () => node("morph", {
			morphs: [isoRoot(), parseIsoDate],
			declaredOut: intrinsic.Date
		})
	}, { name: "string.date.iso" }),
	epoch
}, { name: "string.date" });
var email = () => regexStringNode(emailMatcher, "string.email", { format: "email" });
var ip = keywordModule({
	root: [
		"v4 | v6",
		"@",
		keywordMeta("string.ip")
	],
	v4: () => regexStringNode(ipv4Matcher, "string.ip.v4", { format: "ipv4" }),
	v6: () => regexStringNode(ipv6Matcher, "string.ip.v6", { format: "ipv6" })
}, { name: "string.ip" });
var jsonRoot = function() {
	return predicateStringNode(isJsonString, "string.json", {
		type: "string",
		contentMediaType: "application/json"
	}, keywordMeta("string.json"));
};
var json = keywordModule({
	root: jsonRoot,
	parse: function() {
		return node("morph", {
			meta: keywordMeta("string.json.parse"),
			morphs: [intrinsic.string, parseJson],
			declaredOut: intrinsic.jsonData
		});
	}
}, { name: "string.json" });
var preformattedLower = cached(() => regexStringNode(/^[^A-Z]*$/, "string.lower.preformatted"));
var lower = keywordModule({
	root: () => node("morph", {
		morphs: [intrinsic.string, lowercaseString],
		declaredOut: preformattedLower()
	}),
	preformatted: preformattedLower
}, { name: "string.lower" });
var normalizedForms = [
	"NFC",
	"NFD",
	"NFKC",
	"NFKD"
];
var preformattedNodes = flatMorph(normalizedForms, function(i, form) {
	return [form, cached(() => node("intersection", {
		domain: node("domain", { domain: "string" }),
		predicate: [node("predicate", {
			meta: keywordMeta(`string.normalize.${form}.preformatted`),
			predicate: normalizationsByForm[form].predicate
		})],
		meta: keywordMeta(`string.normalize.${form}.preformatted`)
	}))];
});
var normalizeNodes = flatMorph(normalizedForms, function(i, form) {
	return [form, () => node("morph", {
		morphs: [intrinsic.string, normalizationsByForm[form].morphs],
		declaredOut: preformattedNodes[form]()
	})];
});
var normalize = keywordModule({
	root: "NFC",
	NFC: keywordModule({
		root: normalizeNodes.NFC,
		preformatted: preformattedNodes.NFC
	}, { name: "string.normalize.NFC" }),
	NFD: keywordModule({
		root: normalizeNodes.NFD,
		preformatted: preformattedNodes.NFD
	}, { name: "string.normalize.NFD" }),
	NFKC: keywordModule({
		root: normalizeNodes.NFKC,
		preformatted: preformattedNodes.NFKC
	}, { name: "string.normalize.NFKC" }),
	NFKD: keywordModule({
		root: normalizeNodes.NFKD,
		preformatted: preformattedNodes.NFKD
	}, { name: "string.normalize.NFKD" })
}, { name: "string.normalize" });
var numericRoot = cached(() => regexStringNode(numericStringMatcher, "string.numeric"));
var stringNumeric = keywordModule({
	root: numericRoot,
	parse: function() {
		const root = numericRoot();
		return node("morph", {
			morphs: [$ark.cfg.numberAllowsInfinity ? root : node("intersection", {
				...root.inner,
				predicate: [node("predicate", {
					predicate: parsesFinite,
					meta: {
						...keywordMeta("string.numeric.parse"),
						jsonSchema: {}
					}
				})]
			}), parseNumeric],
			declaredOut: intrinsic.number
		});
	}
}, { name: "string.numeric" });
var regex$1 = () => predicateStringNode(isRegexPattern, "string.regex", { format: "regex" });
var semverMatcher = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[A-Za-z-][\dA-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][\dA-Za-z-]*))*))?(?:\+([\dA-Za-z-]+(?:\.[\dA-Za-z-]+)*))?$/;
var semver = () => regexStringNode(semverMatcher, "string.semver");
var preformattedTrim = cached(() => regexStringNode(/^\S[\S\s]*\S$|^\S?$/, "string.trim.preformatted"));
var trim = keywordModule({
	root: () => node("morph", {
		morphs: [intrinsic.string, trimString],
		declaredOut: preformattedTrim()
	}),
	preformatted: preformattedTrim
}, { name: "string.trim" });
var preformattedUpper = cached(() => regexStringNode(/^[^a-z]*$/, "string.upper.preformatted"));
var upper = keywordModule({
	root: () => node("morph", {
		morphs: [intrinsic.string, uppercaseString],
		declaredOut: preformattedUpper()
	}),
	preformatted: preformattedUpper
}, { name: "string.upper" });
var urlRoot = cached(function() {
	return predicateStringNode(isParsableUrl, "string.url", { format: "uri" });
});
var httpUrlMatcher = /^[Hh][Tt]{2}[Pp][Ss]?:\/\/[^\x00- \x7f]*$/;
var httpUrl = cached(function() {
	return node("intersection", {
		domain: node("domain", { domain: "string" }),
		pattern: [node("pattern", {
			meta: keywordMeta("string.url.http"),
			rule: httpUrlMatcher.source
		})],
		predicate: [node("predicate", {
			meta: {
				...keywordMeta("string.url.http"),
				jsonSchema: { format: "uri" }
			},
			predicate: isParsableUrl
		})]
	});
});
var urlProto = cached(() => node("proto", { proto: URL }));
var url = keywordModule({
	root: urlRoot,
	http: httpUrl,
	parse: () => node("morph", {
		declaredIn: urlRoot(),
		morphs: [intrinsic.string, parseUrl],
		declaredOut: urlProto()
	})
}, { name: "string.url" });
var uuidVersions = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8
];
var string = keywordModule({
	root: () => intrinsic.string,
	alpha: () => regexStringNode(/^[A-Za-z]*$/, "string.alpha"),
	alphanumeric: () => regexStringNode(/^[\dA-Za-z]*$/, "string.alphanumeric"),
	hex,
	base58: () => regexStringNode(/^[1-9A-HJ-NP-Za-km-z]+$/, "string.base58"),
	base64,
	boolean: stringBoolean,
	capitalize,
	creditCard,
	date: stringDate,
	digits: () => regexStringNode(/^\d*$/, "string.digits"),
	email,
	integer: stringInteger,
	ip,
	json,
	lower,
	normalize,
	nonblank: () => regexStringNode(/\S/, "string.nonblank"),
	numeric: stringNumeric,
	regex: regex$1,
	semver,
	trim,
	upper,
	url,
	uuid: keywordModule({
		root: [
			uuidMatcher,
			"@",
			{
				...keywordMeta("string.uuid"),
				format: "uuid"
			}
		],
		...flatMorph(uuidVersions, function(i, version) {
			return [`v${version}`, () => regexStringNode(new RegExp(`^[\\dA-Fa-f]{8}-[\\dA-Fa-f]{4}-${version}[\\dA-Fa-f]{3}-[89ABab][\\dA-Fa-f]{3}-[\\dA-Fa-f]{12}$`), `string.uuid.v${version}`, { format: "uuid" })];
		})
	}, { name: "string.uuid" })
}, { name: "string" });
var LiftFromHkt = class extends Hkt {};
var liftFrom = function() {
	return genericNode("element")((args) => {
		const nonArrayElement = args.element.exclude(intrinsic.Array);
		const lifted = nonArrayElement.array();
		return nonArrayElement.rawOr(lifted).pipe(liftArray).distribute((branch) => branch.assertIs("morph").declareOut(lifted), rootSchema);
	}, LiftFromHkt);
};
var arkArray = keywordModule({
	root: () => intrinsic.Array,
	readonly: "root",
	index: () => regexStringNode(arrayIndexMatcher, "Array.index"),
	liftFrom
}, { name: "Array" });
var value = cached(function() {
	return node("union", { branches: [node("domain", { domain: "string" }), node("proto", { proto: registry.FileConstructor })] });
});
var parsedFormDataValue = () => value().rawOr(value().array());
var parsed = cached(function() {
	return node("intersection", {
		meta: keywordMeta("FormData.parsed"),
		domain: node("domain", { domain: "object" }),
		structure: node("structure", { index: [node("index", {
			signature: node("domain", { domain: "string" }),
			value: parsedFormDataValue()
		})] })
	});
});
var arkFormData = keywordModule({
	root: () => ["instanceof", FormData],
	value,
	parsed,
	parse: () => node("morph", {
		morphs: [node("proto", { proto: FormData }), parseFormData],
		declaredOut: parsed()
	})
}, { name: "FormData" });
var TypedArray = keywordModule(flatMorph(typedArrayConstructors, (k, constructor) => [k.slice(0, -5), ["instanceof", constructor]]), { name: "TypedArray" });
var omittedPrototypes = {
	Boolean: 1,
	Number: 1,
	String: 1
};
var instanceOfDefinitions = {};
for (const constructors of [
	ecmascriptConstructors,
	platformConstructors,
	typedArrayConstructors
]) for (const k in constructors) {
	if (k in omittedPrototypes) continue;
	instanceOfDefinitions[k] = () => ["instanceof", constructors[k] ?? throwParseError(writeUnresolvableMessage(k))];
}
var prototypeDefinitions = {
	...instanceOfDefinitions,
	Array: arkArray,
	TypedArray,
	FormData: arkFormData
};
var epoch2 = cached(function() {
	return node("intersection", {
		domain: node("domain", {
			domain: "number",
			meta: {
				description: epochDescriptions.domain,
				keyword: "number.epoch"
			}
		}),
		divisor: node("divisor", {
			rule: 1,
			meta: {
				description: `an integer representing a Unix timestamp`,
				keyword: "number.epoch"
			}
		}),
		min: node("min", {
			rule: -maxEpoch,
			meta: {
				description: epochDescriptions.min,
				keyword: "number.epoch"
			}
		}),
		max: node("max", {
			rule: maxEpoch,
			meta: {
				description: epochDescriptions.max,
				keyword: "number.epoch"
			}
		}),
		meta: keywordMeta("number.epoch")
	});
});
var number = keywordModule({
	root: () => intrinsic.number,
	integer: cached(() => node("intersection", {
		domain: node("domain", { domain: "number" }),
		divisor: node("divisor", { rule: 1 })
	})),
	epoch: epoch2,
	safe: function() {
		return node("intersection", {
			domain: node("domain", {
				domain: "number",
				numberAllowsNaN: false
			}),
			min: node("min", { rule: Number.MIN_SAFE_INTEGER }),
			max: node("max", { rule: Number.MAX_SAFE_INTEGER })
		});
	},
	NaN: ["===", NaN],
	Infinity: ["===", Number.POSITIVE_INFINITY],
	NegativeInfinity: ["===", Number.NEGATIVE_INFINITY]
}, { name: "number" });
var ark = new InternalScope({
	...tsKeywordDefinitions,
	...tsGenericDefinitions,
	...prototypeDefinitions,
	...builtinDefinitions,
	string,
	number,
	object,
	unknown
}, {
	prereducedAliases: true,
	name: "ark"
}, true);
var arkExports = ark.internal.exportLazily();
defineProperties(new RootModule({}), arkExports);
defineProperties($arkTypeRegistry.ambient, arkExports);
var typeAttachments = {};
for (const [k, resolve] of Object.entries({
	string: () => deferDefinition("string", ark.internal) ?? arkExports.string.root,
	number: () => deferDefinition("number", ark.internal) ?? arkExports.number.root,
	bigint: () => deferDefinition("bigint", ark.internal) ?? arkExports.bigint,
	boolean: () => deferDefinition("boolean", ark.internal) ?? arkExports.boolean,
	symbol: () => deferDefinition("symbol", ark.internal) ?? arkExports.symbol,
	undefined: () => deferDefinition("undefined", ark.internal) ?? arkExports.undefined,
	null: () => deferDefinition("null", ark.internal) ?? arkExports.null,
	object: () => deferDefinition("object", ark.internal) ?? arkExports.object.root,
	unknown: () => arkExports.unknown.root,
	false: () => deferDefinition("false", ark.internal) ?? arkExports.false,
	true: () => deferDefinition("true", ark.internal) ?? arkExports.true,
	never: () => arkExports.never,
	arrayIndex: () => arkExports.Array.index,
	Key: () => arkExports.Key,
	Record: () => arkExports.Record,
	Array: () => arkExports.Array.root,
	Date: () => arkExports.Date
})) defineLazily(typeAttachments, k, resolve);
$arkTypeRegistry.typeAttachments = typeAttachments;
var type = defineProperties(ark.type, typeAttachments);
Object.defineProperty(type, "Record", {
	value: deferredRecord(ark.internal, () => arkExports.Record),
	enumerable: true
});
ark.match;
ark.fn;
ark.generic;
ark.schema;
ark.define;
ark.declare;
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-XDZZK6WA.js
var createRegex = (src, flags) => new RegExp(src, flags);
Object.assign(createRegex, { as: createRegex });
// ../schemas/libraries/arktype/download/index.ts
const image = type({
	id: "number",
	created: "Date",
	title: "1<=string<=100",
	type: "'jpg'|'png'",
	size: "number",
	url: "string.url"
});
const rating = type({
	id: "number",
	stars: "1<=number<=5",
	title: "1<=string<=100",
	text: "1<=string<=1000",
	images: image.array()
});
type({
	id: "number",
	created: "Date",
	title: "1<=string<=100",
	brand: "1<=string<=30",
	description: "1<=string<=500",
	price: "1<=number<=10000",
	discount: "1<=number<=100|null",
	quantity: "0<=number<=10",
	tags: "(1<=string<=30)[]",
	images: image.array(),
	ratings: rating.array()
})({});
