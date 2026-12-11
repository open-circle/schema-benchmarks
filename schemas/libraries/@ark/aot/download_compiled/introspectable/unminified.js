// ../schemas/libraries/@ark/aot/compiled/introspectable/chunk-52ZDHHN2-d6a0a9e1.mjs
var includes = (array, element) => array.includes(element);
var hasDomain = (data, kind) => domainOf(data) === kind;
var domainOf = (data) => {
	const builtinType = typeof data;
	return builtinType === "object" ? data === null ? "null" : "object" : builtinType === "function" ? "object" : builtinType;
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
var isDate = (value) => value instanceof Date;
var prototypeOf = (o) => Object.getPrototypeOf(o);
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
var expressionOf = (o) => "expression" in o && typeof o.expression === "string" ? o.expression : void 0;
var toJsonMethodOf = (o) => {
	const toJson = o.toJSON;
	return typeof toJson === "function" ? toJson : void 0;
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
var hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
var defineProperties = ((base, merged) => Object.defineProperties(base, Object.getOwnPropertyDescriptors(merged)));
var defineProperty = /* @__PURE__ */ (() => Object.defineProperty)();
var setPrototypeOf = /* @__PURE__ */ (() => Object.setPrototypeOf)();
var defineValue = (o, k, value) => defineProperty(o, k, {
	value,
	writable: true,
	enumerable: true,
	configurable: true
});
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
var builtins;
var builtinsOf = () => builtins ??= defineProperties(defineProperties(Object.assign({}, ecmascriptConstructorsOf()), platformConstructorsOf()), typedArrayConstructorsOf());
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
var isArray = /* @__PURE__ */ (() => Array.isArray)();
var dateGetTime = /* @__PURE__ */ (() => Date.prototype.getTime)();
var isValidDate = (date) => {
	try {
		return !Number.isNaN(date.getTime === dateGetTime ? date.getTime() : dateGetTime.call(date));
	} catch {
		return false;
	}
};
var lastString;
var lastSerialized;
var serializePrimitive = (value) => typeof value === "string" ? value === lastString ? lastSerialized : lastSerialized = JSON.stringify(lastString = value) : typeof value === "bigint" ? `${value}n` : `${value}`;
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
	return expressionOf(value) ?? ctorName;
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
var writeInvalidJsonSchemaTargetMessage = (target, targets = supportedJsonSchemaTargets) => {
	const quoted = targets.map((t) => `"${t}"`);
	return `JSONSchema target '${target}' is not supported (must be ${quoted.slice(0, -1).join(", ")} or ${quoted[quoted.length - 1]})`;
};
var validateStandardJsonSchemaTarget = (target) => {
	if (!includes(supportedJsonSchemaTargets, target)) throwParseError(writeInvalidJsonSchemaTargetMessage(target));
	return target;
};
var runtimeConfig = {
	jitless: true,
	onFail: null
};
var fixConfig = (() => {
	Object.freeze(runtimeConfig);
});
var failsKey = (ctx, data, key, code, expected, missing = expected) => {
	const path = ctx._p ?? ctx.path;
	path.push(key);
	const value = data[key];
	const stops = value === void 0 && !(key in data) ? ctx._e(data, "required", missing) : ctx._e(value, code, expected);
	path.pop();
	return stops;
};
var Issues = class ArkIssues {
	constructor() {
		this._ = [];
		this._p = [];
	}
	get count() {
		return this._.length;
	}
	get issues() {
		return serializableIssues(this._);
	}
	_e(data, code, expected, message, text) {
		this._.push({
			code,
			path: this._p.slice(),
			data,
			expected,
			message
		});
		text?.(this._[this._.length - 1]);
	}
	_k(apply, data, key, expected, message, text) {
		this._p.push(key);
		const value = data[key];
		const stops = value === void 0 && arguments.length > 3 && !(key in data) ? this._e(data, "required", expected, message, text) : !apply(value, this);
		this._p.pop();
		return stops;
	}
	get summary() {
		return this._.reduce((summary, issue, i) => summary + (i ? "\n" : "") + issueLineOf(issue), "");
	}
	summaryIn(locale) {
		if (locale !== void 0) throw Error(typeof locale !== "object" || !locale || Array.isArray(locale) ? "Expected a Locale object" : "import \"arktype/i18n\" to write errors in locales other than en");
		return this.summary;
	}
	throw() {
		throw new ThrownIssues(this);
	}
	toJSON() {
		return this.issues.map(jsonIssueOf);
	}
	[Symbol.iterator]() {
		return this.issues[Symbol.iterator]();
	}
	toString() {
		return this.summary;
	}
};
var jsonIssueOf = (issue) => ({
	code: issue.code,
	path: issue.path.map((k) => typeof k === "symbol" ? String(k) : k),
	...issue.expected !== void 0 && { expected: issue.expected },
	message: issue.message ?? messageOf(issue),
	...issue.errors?.length ? { errors: issue.errors.map(jsonIssueOf) } : {}
});
var issuesToJson = {
	value() {
		return this.map(jsonIssueOf);
	},
	writable: true,
	configurable: true
};
var serializableIssues = (issues) => {
	for (const issue of issues) issue.message ??= messageOf(issue);
	return issues.toJSON ? issues : defineProperty(issues, "toJSON", issuesToJson);
};
var issuesOf = (apply, data, errors) => {
	apply(data, errors);
	if (!errors._.length) errors._e(data, "predicate", "valid", "is invalid");
	return errors._;
};
var throwOnDefault = (errors) => errors.throw();
var pathOf = (issue) => {
	let path = "";
	for (const k of issue.path) path += typeof k === "number" ? `[${k}]` : !identifierMatcher.test(String(k)) ? `[${JSON.stringify(k) ?? String(k)}]` : (path && ".") + String(k);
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
	const defaultMessage = messageOf(issue);
	const message = issue.message ?? defaultMessage;
	const path = pathOf(issue);
	return issue._l !== void 0 ? issue._l : isLabeledIssue(issue, message, defaultMessage) ? labeledPathOf(issue) + message : path ? path + (message !== defaultMessage && !(message === "is invalid" && issue.expected === "valid") && !message.startsWith(defaultMessage) ? ": " : " ") + message : message;
};
var messageOf = (issue) => issue.expected !== void 0 ? "must be " + issue.expected + (issue.code === "required" ? " (was missing)" : "") : issue.code === "required" ? "is missing" : "is invalid";
var ThrownIssues = /* @__PURE__ */ (() => class TraversalError extends Error {
	constructor(errors) {
		super(errors.summary);
		this.name = "TraversalError";
		defineProperty(this, "arkErrors", { value: errors });
	}
})();
var labeledPathOf = (issue) => {
	const { path } = issue;
	const prefix = pathOf(typeof path[path.length - 1] === "string" ? { path: path.slice(0, -1) } : issue);
	return prefix && prefix + ": ";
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
var freeze = /* @__PURE__ */ (() => Object.freeze)();
var getOwnPropertyDescriptors = /* @__PURE__ */ (() => Object.getOwnPropertyDescriptors)();
var own = (validator, attributes) => Object.defineProperties(validator, getOwnPropertyDescriptors(attributes));
var failureMessage = {
	get() {
		return this._s();
	},
	enumerable: true
};
var standardValidated = (validator, input, options) => {
	const context = options?.libraryOptions?.context;
	const out = context !== void 0 ? inContext(context, () => validator(input, void 0, null)) : validator(input, void 0, null);
	return out instanceof Issues ? defineProperty(defineProperty({ issues: out.issues }, "_s", {
		value: () => out.summary,
		writable: true
	}), "message", failureMessage) : { value: out };
};
var bakedTargetOf = (opts, allowsFallback) => {
	let target;
	let hasUndefinedDialect = false;
	for (const k in opts) {
		const value = opts[k];
		if (k === "target") {
			if (value !== void 0) target = supportedJsonSchemaTargets.indexOf(value);
		} else if (k === "dialect") {
			if (value === void 0) hasUndefinedDialect = true;
			else throwError(bakedJsonSchemaOptionsMessage);
		} else if (k === "fallback") {
			if (!allowsFallback && value !== void 0 && value !== null) throwError(bakedJsonSchemaOptionsMessage);
		} else throwError(bakedJsonSchemaOptionsMessage);
	}
	if (hasUndefinedDialect && target === void 0) throwError(bakedJsonSchemaOptionsMessage);
	return target;
};
var replayedJsonSchema = (write, byTarget, replays) => freeze((opts) => {
	const target = bakedTargetOf(opts, true);
	const fallback = opts?.fallback;
	if (fallback === void 0 || fallback === null) {
		const written = target === void 0 ? write : byTarget[target];
		return written ? written() : throwError(bakedJsonSchemaOptionsMessage);
	}
	const replay = replays[target ?? byTarget.length];
	return replay ? replay(fallingBackTo(fallback)) : throwError(bakedJsonSchemaOptionsMessage);
});
var fallingBackTo = (fallback) => {
	const byCode = typeof fallback === "function" ? { default: fallback } : fallback;
	return (code, ctx, configured) => {
		const handler = byCode[code] ?? byCode.default ?? configured;
		return handler ? handler(ctx) : throwError(bakedJsonSchemaOptionsMessage);
	};
};
var bakedStandardJsonSchema = (input, output) => freeze({
	input: freeze((opts) => writeStandardJsonSchema(input, opts)),
	output: freeze((opts) => writeStandardJsonSchema(output, opts))
});
var writeStandardJsonSchema = (writers, opts) => {
	const i = supportedJsonSchemaTargets.indexOf(validateStandardJsonSchemaTarget(opts.target));
	if (opts.libraryOptions && Object.keys(opts.libraryOptions).length) throwError(bakedJsonSchemaOptionsMessage);
	return writers[i]();
};
var throwJsonSchemaError = (code, message, context) => {
	throw new ToJsonSchemaError(code, context, "", message);
};
var fallbackThrower = (code, header) => (ctx) => throwJsonSchemaError(code, header + printable(ctx, {
	quoteKeys: false,
	indent: 4
}), ctx);
var unreadClassOf = (Ctx) => {
	class Unread {
		constructor(data, config, apply) {
			this._a = apply;
			this._d = data;
		}
		get _() {
			return this._f ??= issuesOf(this._a, this._d, new Ctx());
		}
	}
	setPrototypeOf(Unread.prototype, Ctx.prototype);
	Unread.prototype.constructor = Ctx;
	return Unread;
};
var unreadArkErrors;
var unreadClasses = /* @__PURE__ */ new Map();
var unreadOf = (Ctx) => {
	if (Ctx === Issues) return unreadArkErrors ??= unreadClassOf(Ctx);
	let unread = unreadClasses.get(Ctx);
	if (!unread) unreadClasses.set(Ctx, unread = unreadClassOf(Ctx));
	return unread;
};
var unreadErrors = (apply, data, onFail, Ctx = Issues) => {
	const errors = new (unreadOf(Ctx))(data, 0, apply);
	return onFail ? onFail(errors) : errors;
};
var checkedDefaultOf = ([id, holes]) => {
	let table = checkedDefaults.next(id);
	for (const hole of holes) table = table.next(hole);
	return table;
};
var holesByValue = /* @__PURE__ */ new WeakMap();
var holdHoles = ((value, id, holes = []) => {
	holesByValue.set(value, [id, freeze(holes)]);
	return value;
});
var InternTable = class InternTable {
	value = void 0;
	tablesByObject = /* @__PURE__ */ new WeakMap();
	tablesByValue = /* @__PURE__ */ new Map();
	next(hole) {
		const tables = hasDomain(hole, "object") ? this.tablesByObject : this.tablesByValue;
		let next = tables.get(hole);
		if (!next) tables.set(hole, next = new InternTable());
		return next;
	}
};
var tablesByKey = /* @__PURE__ */ new Map();
var internedTable = (key) => {
	let table = tablesByKey.get(key);
	if (!table) tablesByKey.set(key, table = new InternTable());
	return table;
};
var checkedDefaults = /* @__PURE__ */ new InternTable();
var intern = (table, holes, create, defaults = []) => {
	for (const hole of holes) table = table.next(hole);
	if (table.value !== void 0 && defaults.some((key) => !checkedDefaultOf(key).value)) create();
	return table.value ??= create();
};
var interned = (key, create, ...args) => intern(internedTable(key), [], () => create(...args));
var bakedJsonSchemaOptionsMessage = `A standalone validator's JSON Schema takes only a target it was built with, and a fallback only where it was built to apply one; set members["toJsonSchema"] true, or build with runtime: "arktype"`;
var deepFreeze = (value) => {
	if (value && typeof value === "object" && !Object.isFrozen(value)) for (const k in freeze(value)) deepFreeze(value[k]);
	return value;
};
// ../schemas/libraries/@ark/aot/compiled/introspectable/index.mjs
var plainUrl = /^https?:\/\/[a-z]+(?:\.[a-z]+)*(?:[#/?]|$)/;
var isParsableUrl = ((s) => plainUrl.test(s) || s.includes(":") && URL.canParse(s));
const intersection1j56g0c1nt7rlc = [function(data, ctx) {
	return typeof data === "string" && data.length <= 100 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 100) && ctx._e(data, "maxLength", "at most 100 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
const intersectionxowcvx18313e4 = /* @__PURE__ */ (({ 0: intersection1j56g0c1nt7rlcAllows, 1: intersection1j56g0c1nt7rlcApply }, { 0: intersectionj80sd91l9lkx2Allows, 1: intersectionj80sd91l9lkx2Apply }, intersectionxowcvx18313e4R0) => {
	const intersectionxowcvx18313e4Allows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && Number.isFinite(data.size) && intersection1j56g0c1nt7rlcAllows(data.title) && (data.type === "jpg" || data.type === "png") && intersectionj80sd91l9lkx2Allows(data.url) && data.created instanceof Date && intersectionxowcvx18313e4R0(data.created)) return true;
		}
		return false;
	};
	const intersectionxowcvx18313e4Apply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && intersectionxowcvx18313e4R0(data.created) || !failsKey(ctx, data, "created", "proto", "a Date")) && !ctx._k(intersection1j56g0c1nt7rlcApply, data, "title", "a string") && (data.type === "jpg" || data.type === "png" || !failsKey(ctx, data, "type", "discriminant", "\"jpg\" or \"png\"")) && (Number.isFinite(data.size) || !failsKey(ctx, data, "size", "domain", "a number")) && !ctx._k(intersectionj80sd91l9lkx2Apply, data, "url", "a string");
	};
	return [intersectionxowcvx18313e4Allows, intersectionxowcvx18313e4Apply];
})(intersection1j56g0c1nt7rlc, /* @__PURE__ */ ((intersectionj80sd91l9lkx2R1) => {
	const intersectionj80sd91l9lkx2Allows = function(data, ctx) {
		return typeof data === "string" && !!predicateodokjt184f7scAllows(data);
	};
	const intersectionj80sd91l9lkx2Apply = function(data, ctx) {
		if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
		return predicateodokjt184f7scApply(data, ctx);
	};
	const predicateodokjt184f7scAllows = function(data, ctx) {
		return intersectionj80sd91l9lkx2R1(data, ctx);
	};
	const predicateodokjt184f7scApply = function(data, ctx) {
		return !!intersectionj80sd91l9lkx2R1(data, ctx) || !ctx._e(data, "predicate", "a URL string");
	};
	return [intersectionj80sd91l9lkx2Allows, intersectionj80sd91l9lkx2Apply];
})(isParsableUrl), isValidDate);
const expressionvyg7tg07xv9os = (() => {
	return "{ created: Date, id: number, size: number, title: 1 <= string <= 100, type: \"jpg\" | \"png\", url: string.url }";
});
const json3a8vhi0wc19dl = /* @__PURE__ */ (() => deepFreeze({
	"required": [
		{
			"key": "created",
			"value": "Date"
		},
		{
			"key": "id",
			"value": "number"
		},
		{
			"key": "size",
			"value": "number"
		},
		{
			"key": "title",
			"value": {
				"domain": "string",
				"maxLength": 100,
				"minLength": 1
			}
		},
		{
			"key": "type",
			"value": [{ "unit": "jpg" }, { "unit": "png" }]
		},
		{
			"key": "url",
			"value": {
				"domain": "string",
				"predicate": [{
					"predicate": "$ark.isParsableUrl",
					"meta": {
						"description": "a URL string",
						"keyword": "string.url",
						"jsonSchema": "$ark.object"
					}
				}]
			}
		}
	],
	"domain": "object"
}))();
const schemac2r7880770t1z = () => {
	return {
		"type": "string",
		"maxLength": 100,
		"minLength": 1
	};
};
const schema1epgbgc1rue64q = () => {
	return {
		"type": "string",
		"enum": ["jpg", "png"]
	};
};
const schemacdzo9o1gpos1b = () => {
	return {
		"type": "string",
		"format": "uri"
	};
};
const schemag4sjwu0fb29vt = () => {
	return {
		"created": {},
		"id": { "type": "number" },
		"size": { "type": "number" },
		"title": schemac2r7880770t1z(),
		"type": schema1epgbgc1rue64q(),
		"url": schemacdzo9o1gpos1b()
	};
};
const schema166y0jr1bdcbyy = () => {
	return [
		"created",
		"id",
		"size",
		"title",
		"type",
		"url"
	];
};
const schemanoshdt0nk46zz = () => {
	return {
		"code": "date",
		"base": {}
	};
};
const create1flkcgf0md7i98 = (({ 0: allows, 1: apply }, attributes, id, holes = [], configuredOnFail = runtimeConfig.onFail) => {
	const validator = (data, pipedFromCtx, onFail = configuredOnFail) => allows(data) ? data : unreadErrors(apply, data, pipedFromCtx ? (errors) => pipedFromCtx.piped(errors) : onFail);
	validator.assert = freeze((data, pipedFromCtx) => validator(data, pipedFromCtx, throwOnDefault));
	own(validator, attributes);
	validator.allows = freeze(allows);
	validator["~standard"] = freeze({
		vendor: "arktype",
		version: 1,
		validate: freeze((input, options) => standardValidated(validator, input, options)),
		...attributes["~standard"]
	});
	return holdHoles(freeze(validator), id, holes);
});
const intersectionx3frvc0joxv09 = [function(data, ctx) {
	return Number.isFinite(data) && data <= 5 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 5) && ctx._e(data, "max", "at most 5")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}];
const intersection1r2qc71gmo1b8 = [function(data, ctx) {
	return typeof data === "string" && data.length <= 1e3 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 1e3) && ctx._e(data, "maxLength", "at most 1000 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
const intersectionmstfyv0stnktq = /* @__PURE__ */ (({ 0: intersectionxowcvx18313e4Allows, 1: intersectionxowcvx18313e4Apply }) => {
	const intersectionmstfyv0stnktqAllows = function(data, ctx) {
		for (;;) {
			if (!Array.isArray(data)) break;
			for (let i = 0; i < data.length; i++) if (!intersectionxowcvx18313e4Allows(data[i])) return false;
			return true;
		}
		return false;
	};
	const intersectionmstfyv0stnktqApply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (ctx._k(intersectionxowcvx18313e4Apply, data, i)) return false;
		return true;
	};
	return [intersectionmstfyv0stnktqAllows, intersectionmstfyv0stnktqApply];
})(intersectionxowcvx18313e4);
const intersection15r4niu1u96siu = /* @__PURE__ */ (({ 0: intersectionx3frvc0joxv09Allows, 1: intersectionx3frvc0joxv09Apply }, { 0: intersection1j56g0c1nt7rlcAllows, 1: intersection1j56g0c1nt7rlcApply }, { 0: intersection1r2qc71gmo1b8Allows, 1: intersection1r2qc71gmo1b8Apply }, { 0: intersectionmstfyv0stnktqAllows, 1: intersectionmstfyv0stnktqApply }) => {
	const intersection15r4niu1u96siuAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && intersectionx3frvc0joxv09Allows(data.stars) && intersection1j56g0c1nt7rlcAllows(data.title) && intersection1r2qc71gmo1b8Allows(data.text) && intersectionmstfyv0stnktqAllows(data.images)) return true;
		}
		return false;
	};
	const intersection15r4niu1u96siuApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && !ctx._k(intersectionx3frvc0joxv09Apply, data, "stars", "a number") && !ctx._k(intersection1j56g0c1nt7rlcApply, data, "title", "a string") && !ctx._k(intersection1r2qc71gmo1b8Apply, data, "text", "a string") && !ctx._k(intersectionmstfyv0stnktqApply, data, "images", "an array");
	};
	return [intersection15r4niu1u96siuAllows, intersection15r4niu1u96siuApply];
})(intersectionx3frvc0joxv09, intersection1j56g0c1nt7rlc, intersection1r2qc71gmo1b8, intersectionmstfyv0stnktq);
const expressionkrn4h51r4697a = (() => {
	return expressionvyg7tg07xv9os() + "[]";
});
const expression1fohvm00wog0w0 = (() => {
	return "{ id: number, images: " + expressionkrn4h51r4697a() + ", stars: 1 <= number <= 5, text: 1 <= string <= 1000, title: 1 <= string <= 100 }";
});
const description5263vv01mnctg = (() => {
	return "{ created: Date, id: number, size: number, title: 1 <= string <= 100, type: \"jpg\" | \"png\", url: string.url }[]";
});
const descriptiononq1a80bje5dt = (() => {
	return "{ id: a number, images: " + description5263vv01mnctg() + ", stars: at least 1 and at most 5, text: a string and at most 1000 characters and non-empty, title: a string and at most 100 characters and non-empty }";
});
const json1ozkqxq05xm6mb = /* @__PURE__ */ (() => deepFreeze({
	"key": "id",
	"value": "number"
}))();
const jsonprpt4q122keps = /* @__PURE__ */ (() => deepFreeze({
	"key": "title",
	"value": {
		"domain": "string",
		"maxLength": 100,
		"minLength": 1
	}
}))();
const jsonuoh9tu1ubbu4p = /* @__PURE__ */ (() => deepFreeze({
	"required": [
		json1ozkqxq05xm6mb,
		{
			"key": "images",
			"value": {
				"sequence": {
					"required": [
						{
							"key": "created",
							"value": "Date"
						},
						json1ozkqxq05xm6mb,
						{
							"key": "size",
							"value": "number"
						},
						jsonprpt4q122keps,
						{
							"key": "type",
							"value": [{ "unit": "jpg" }, { "unit": "png" }]
						},
						{
							"key": "url",
							"value": {
								"domain": "string",
								"predicate": [{
									"predicate": "$ark.isParsableUrl",
									"meta": {
										"description": "a URL string",
										"keyword": "string.url",
										"jsonSchema": "$ark.object"
									}
								}]
							}
						}
					],
					"domain": "object"
				},
				"proto": "Array"
			}
		},
		{
			"key": "stars",
			"value": {
				"domain": "number",
				"max": 5,
				"min": 1
			}
		},
		{
			"key": "text",
			"value": {
				"domain": "string",
				"maxLength": 1e3,
				"minLength": 1
			}
		},
		jsonprpt4q122keps
	],
	"domain": "object"
}))();
const schema14f79qp13rwnw9 = () => {
	return {
		"type": "number",
		"maximum": 5,
		"minimum": 1
	};
};
const schema2wpccl09fg6ik = () => {
	return {
		"type": "string",
		"maxLength": 1e3,
		"minLength": 1
	};
};
const schema1aom24c0puaxqb = () => {
	return {
		"id": { "type": "number" },
		"images": {
			"type": "array",
			"items": {
				"type": "object",
				"properties": {
					"created": {},
					"id": { "type": "number" },
					"size": { "type": "number" },
					"title": schemac2r7880770t1z(),
					"type": schema1epgbgc1rue64q(),
					"url": schemacdzo9o1gpos1b()
				},
				"required": schema166y0jr1bdcbyy()
			}
		},
		"stars": schema14f79qp13rwnw9(),
		"text": schema2wpccl09fg6ik(),
		"title": schemac2r7880770t1z()
	};
};
const schema13e76ji1rz88jp = () => {
	return [
		"id",
		"images",
		"stars",
		"text",
		"title"
	];
};
const intersection16ndv6r04vcw8a = [function(data, ctx) {
	return Number.isFinite(data) && data <= 1e4 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 1e4) && ctx._e(data, "max", "at most 10000")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}];
const union1p4ax8x0vzpnoq = /* @__PURE__ */ (({ 0: intersection1bh3p7p1hwyhdyAllows, 1: intersection1bh3p7p1hwyhdyApply }) => {
	const union1p4ax8x0vzpnoqAllows = function(data, ctx) {
		if (data === null) return true;
		if (intersection1bh3p7p1hwyhdyAllows(data)) return true;
		return false;
	};
	const union1p4ax8x0vzpnoqApply = function(data, ctx) {
		return data === null || (typeof data === "number" ? intersection1bh3p7p1hwyhdyApply(data, ctx) : !ctx._e(data, "discriminant", "a number or null"));
	};
	return [union1p4ax8x0vzpnoqAllows, union1p4ax8x0vzpnoqApply];
})([function(data, ctx) {
	return Number.isFinite(data) && data <= 100 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 100) && ctx._e(data, "max", "at most 100")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}]);
const intersectioniop12g1croezs = [function(data, ctx) {
	return Number.isFinite(data) && data <= 10 && data >= 0;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 10) && ctx._e(data, "max", "at most 10")) return false;
	if (!(data >= 0) && ctx._e(data, "min", "non-negative")) return false;
	return true;
}];
const intersection1ruaa221f5kl1y = [function(data, ctx) {
	return typeof data === "string" && data.length <= 30 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 30) && ctx._e(data, "maxLength", "at most 30 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
const intersection10gcor80ta04rv = /* @__PURE__ */ (({ 0: intersection16ndv6r04vcw8aAllows, 1: intersection16ndv6r04vcw8aApply }, { 0: union1p4ax8x0vzpnoqAllows, 1: union1p4ax8x0vzpnoqApply }, { 0: intersectioniop12g1croezsAllows, 1: intersectioniop12g1croezsApply }, { 0: intersection1j56g0c1nt7rlcAllows, 1: intersection1j56g0c1nt7rlcApply }, { 0: intersection1ruaa221f5kl1yAllows, 1: intersection1ruaa221f5kl1yApply }, { 0: intersectionrbpxvy1kdiyvzAllows, 1: intersectionrbpxvy1kdiyvzApply }, { 0: intersection14d9y6n0uxxhu8Allows, 1: intersection14d9y6n0uxxhu8Apply }, { 0: intersectionmstfyv0stnktqAllows, 1: intersectionmstfyv0stnktqApply }, { 0: intersection3gije51dmr7i7Allows, 1: intersection3gije51dmr7i7Apply }, intersection10gcor80ta04rvR0) => {
	const intersection10gcor80ta04rvAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && intersection16ndv6r04vcw8aAllows(data.price) && union1p4ax8x0vzpnoqAllows(data.discount) && intersectioniop12g1croezsAllows(data.quantity) && intersection1j56g0c1nt7rlcAllows(data.title) && intersection1ruaa221f5kl1yAllows(data.brand) && intersectionrbpxvy1kdiyvzAllows(data.description) && data.created instanceof Date && intersection10gcor80ta04rvR0(data.created) && intersection14d9y6n0uxxhu8Allows(data.tags) && intersectionmstfyv0stnktqAllows(data.images) && intersection3gije51dmr7i7Allows(data.ratings)) return true;
		}
		return false;
	};
	const intersection10gcor80ta04rvApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && intersection10gcor80ta04rvR0(data.created) || !failsKey(ctx, data, "created", "proto", "a Date")) && !ctx._k(intersection1j56g0c1nt7rlcApply, data, "title", "a string") && !ctx._k(intersection1ruaa221f5kl1yApply, data, "brand", "a string") && !ctx._k(intersectionrbpxvy1kdiyvzApply, data, "description", "a string") && !ctx._k(intersection16ndv6r04vcw8aApply, data, "price", "a number") && !ctx._k(union1p4ax8x0vzpnoqApply, data, "discount", "a number or null") && !ctx._k(intersectioniop12g1croezsApply, data, "quantity", "a number") && !ctx._k(intersection14d9y6n0uxxhu8Apply, data, "tags", "an array") && !ctx._k(intersectionmstfyv0stnktqApply, data, "images", "an array") && !ctx._k(intersection3gije51dmr7i7Apply, data, "ratings", "an array");
	};
	return [intersection10gcor80ta04rvAllows, intersection10gcor80ta04rvApply];
})(intersection16ndv6r04vcw8a, union1p4ax8x0vzpnoq, intersectioniop12g1croezs, intersection1j56g0c1nt7rlc, intersection1ruaa221f5kl1y, [function(data, ctx) {
	return typeof data === "string" && data.length <= 500 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 500) && ctx._e(data, "maxLength", "at most 500 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}], /* @__PURE__ */ (({ 0: intersection1ruaa221f5kl1yAllows, 1: intersection1ruaa221f5kl1yApply }) => {
	const intersection14d9y6n0uxxhu8Allows = function(data, ctx) {
		for (;;) {
			if (!Array.isArray(data)) break;
			for (let i = 0; i < data.length; i++) if (!intersection1ruaa221f5kl1yAllows(data[i])) return false;
			return true;
		}
		return false;
	};
	const intersection14d9y6n0uxxhu8Apply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (!intersection1ruaa221f5kl1yAllows(data[i], ctx) && ctx._k(intersection1ruaa221f5kl1yApply, data, i)) return false;
		return true;
	};
	return [intersection14d9y6n0uxxhu8Allows, intersection14d9y6n0uxxhu8Apply];
})(intersection1ruaa221f5kl1y), intersectionmstfyv0stnktq, /* @__PURE__ */ (({ 0: intersection15r4niu1u96siuAllows, 1: intersection15r4niu1u96siuApply }) => {
	const intersection3gije51dmr7i7Allows = function(data, ctx) {
		for (;;) {
			if (!Array.isArray(data)) break;
			for (let i = 0; i < data.length; i++) if (!intersection15r4niu1u96siuAllows(data[i])) return false;
			return true;
		}
		return false;
	};
	const intersection3gije51dmr7i7Apply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (ctx._k(intersection15r4niu1u96siuApply, data, i)) return false;
		return true;
	};
	return [intersection3gije51dmr7i7Allows, intersection3gije51dmr7i7Apply];
})(intersection15r4niu1u96siu), isValidDate);
const expression1wq9sg50ieoc80 = (() => {
	return expression1fohvm00wog0w0() + "[]";
});
const expressionxh1qi613kmxag = (() => {
	return "{ brand: 1 <= string <= 30, created: Date, description: 1 <= string <= 500, discount: 1 <= number <= 100 | null, id: number, images: " + expressionkrn4h51r4697a() + ", price: 1 <= number <= 10000, quantity: 0 <= number <= 10, ratings: " + expression1wq9sg50ieoc80() + ", tags: (1 <= string <= 30)[], title: 1 <= string <= 100 }";
});
const description10xcrjv1uk3cgt = (() => {
	return "{ id: number, images: " + description5263vv01mnctg() + ", stars: 1 <= number <= 5, text: 1 <= string <= 1000, title: 1 <= string <= 100 }[]";
});
const description11yosge1fpjwt6 = (() => {
	return "{ brand: a string and at most 30 characters and non-empty, created: a Date, description: a string and at most 500 characters and non-empty, discount: at least 1 and at most 100 or null, id: a number, images: " + description5263vv01mnctg() + ", price: at least 1 and at most 10000, quantity: non-negative and at most 10, ratings: " + description10xcrjv1uk3cgt() + ", tags: (1 <= string <= 30)[], title: a string and at most 100 characters and non-empty }";
});
const json10pmd9e0jiaylg = /* @__PURE__ */ (() => deepFreeze({
	"domain": "string",
	"maxLength": 30,
	"minLength": 1
}))();
const json1ry2maf1crv9mu = /* @__PURE__ */ (() => deepFreeze({
	"key": "created",
	"value": "Date"
}))();
const json23lvey0nn2v0c = /* @__PURE__ */ (() => deepFreeze({
	"key": "images",
	"value": {
		"sequence": {
			"required": [
				json1ry2maf1crv9mu,
				json1ozkqxq05xm6mb,
				{
					"key": "size",
					"value": "number"
				},
				jsonprpt4q122keps,
				{
					"key": "type",
					"value": [{ "unit": "jpg" }, { "unit": "png" }]
				},
				{
					"key": "url",
					"value": {
						"domain": "string",
						"predicate": [{
							"predicate": "$ark.isParsableUrl",
							"meta": {
								"description": "a URL string",
								"keyword": "string.url",
								"jsonSchema": "$ark.object"
							}
						}]
					}
				}
			],
			"domain": "object"
		},
		"proto": "Array"
	}
}))();
const json1omqj3h1fdm93r = /* @__PURE__ */ (() => deepFreeze({
	"required": [
		{
			"key": "brand",
			"value": json10pmd9e0jiaylg
		},
		json1ry2maf1crv9mu,
		{
			"key": "description",
			"value": {
				"domain": "string",
				"maxLength": 500,
				"minLength": 1
			}
		},
		{
			"key": "discount",
			"value": [{
				"domain": "number",
				"max": 100,
				"min": 1
			}, { "unit": null }]
		},
		json1ozkqxq05xm6mb,
		json23lvey0nn2v0c,
		{
			"key": "price",
			"value": {
				"domain": "number",
				"max": 1e4,
				"min": 1
			}
		},
		{
			"key": "quantity",
			"value": {
				"domain": "number",
				"max": 10,
				"min": 0
			}
		},
		{
			"key": "ratings",
			"value": {
				"sequence": {
					"required": [
						json1ozkqxq05xm6mb,
						json23lvey0nn2v0c,
						{
							"key": "stars",
							"value": {
								"domain": "number",
								"max": 5,
								"min": 1
							}
						},
						{
							"key": "text",
							"value": {
								"domain": "string",
								"maxLength": 1e3,
								"minLength": 1
							}
						},
						jsonprpt4q122keps
					],
					"domain": "object"
				},
				"proto": "Array"
			}
		},
		{
			"key": "tags",
			"value": {
				"sequence": json10pmd9e0jiaylg,
				"proto": "Array"
			}
		},
		jsonprpt4q122keps
	],
	"domain": "object"
}))();
const schema1mjaaoo1var5fr = () => {
	return {
		"type": "string",
		"maxLength": 30,
		"minLength": 1
	};
};
const schema16c6utg1413f3z = () => {
	return {
		"type": "string",
		"maxLength": 500,
		"minLength": 1
	};
};
const schema2zq3ko17zycyo = () => {
	return { "anyOf": [{
		"type": "number",
		"maximum": 100,
		"minimum": 1
	}, { "type": "null" }] };
};
const schemaoiu0201lt5kyx = () => {
	return {
		"type": "array",
		"items": {
			"type": "object",
			"properties": {
				"created": {},
				"id": { "type": "number" },
				"size": { "type": "number" },
				"title": schemac2r7880770t1z(),
				"type": schema1epgbgc1rue64q(),
				"url": schemacdzo9o1gpos1b()
			},
			"required": schema166y0jr1bdcbyy()
		}
	};
};
const schema1g3wzt9036z8s3 = () => {
	return {
		"type": "number",
		"maximum": 1e4,
		"minimum": 1
	};
};
const schema1tt6o5f1gkygyf = () => {
	return {
		"type": "number",
		"maximum": 10,
		"minimum": 0
	};
};
const schemarygxa105vx4ow = () => {
	return {
		"type": "array",
		"items": {
			"type": "object",
			"properties": {
				"id": { "type": "number" },
				"images": schemaoiu0201lt5kyx(),
				"stars": schema14f79qp13rwnw9(),
				"text": schema2wpccl09fg6ik(),
				"title": schemac2r7880770t1z()
			},
			"required": schema13e76ji1rz88jp()
		}
	};
};
const schema1jg14oc0kc9v36 = () => {
	return {
		"brand": schema1mjaaoo1var5fr(),
		"created": {},
		"description": schema16c6utg1413f3z(),
		"discount": schema2zq3ko17zycyo(),
		"id": { "type": "number" },
		"images": schemaoiu0201lt5kyx(),
		"price": schema1g3wzt9036z8s3(),
		"quantity": schema1tt6o5f1gkygyf(),
		"ratings": schemarygxa105vx4ow(),
		"tags": {
			"type": "array",
			"items": schema1mjaaoo1var5fr()
		},
		"title": schemac2r7880770t1z()
	};
};
const schema54ixc908w0qu2 = () => {
	return [
		"brand",
		"created",
		"description",
		"discount",
		"id",
		"images",
		"price",
		"quantity",
		"ratings",
		"tags",
		"title"
	];
};
const schemaiug4gn1f93ty6 = () => {
	return {
		"type": "number",
		"maximum": 100,
		"minimum": 1,
		"nullable": true
	};
};
var created0;
var created1;
var created2;
const get0 = (() => {
	return created0 === void 0 ? created0 = (() => {
		fixConfig();
		const jsonSchema0 = fallbackThrower("date", "Can't convert \"date\" at created to JSON Schema. Configure fallback.date to write it:\n");
		const jsonSchema1 = () => ({
			"$schema": "https://json-schema.org/draft/2020-12/schema",
			"type": "object",
			"properties": schemag4sjwu0fb29vt(),
			"required": schema166y0jr1bdcbyy()
		});
		const jsonSchema2 = () => ({
			"$schema": "http://json-schema.org/draft-07/schema#",
			"type": "object",
			"properties": schemag4sjwu0fb29vt(),
			"required": schema166y0jr1bdcbyy()
		});
		const jsonSchema3 = () => ({
			"type": "object",
			"properties": schemag4sjwu0fb29vt(),
			"required": schema166y0jr1bdcbyy()
		});
		const jsonSchema4 = () => throwJsonSchemaError("date", "Can't convert \"date\" at created to JSON Schema. Configure fallback.date to write it:\n{\n    code: \"date\",\n    base: {}\n}", {
			"code": "date",
			"base": {}
		});
		const jsonSchema5 = (f) => {
			"use strict";
			return {
				"$schema": "https://json-schema.org/draft/2020-12/schema",
				"type": "object",
				"properties": {
					"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
						code: "proto",
						base: {},
						proto: globalThis["Date"]
					}),
					"id": { "type": "number" },
					"size": { "type": "number" },
					"title": schemac2r7880770t1z(),
					"type": schema1epgbgc1rue64q(),
					"url": schemacdzo9o1gpos1b()
				},
				"required": schema166y0jr1bdcbyy()
			};
		};
		const jsonSchema6 = (f) => {
			"use strict";
			return {
				"$schema": "http://json-schema.org/draft-07/schema#",
				"type": "object",
				"properties": {
					"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
						code: "proto",
						base: {},
						proto: globalThis["Date"]
					}),
					"id": { "type": "number" },
					"size": { "type": "number" },
					"title": schemac2r7880770t1z(),
					"type": schema1epgbgc1rue64q(),
					"url": schemacdzo9o1gpos1b()
				},
				"required": schema166y0jr1bdcbyy()
			};
		};
		const jsonSchema7 = (f) => {
			"use strict";
			return {
				"type": "object",
				"properties": {
					"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
						code: "proto",
						base: {},
						proto: globalThis["Date"]
					}),
					"id": { "type": "number" },
					"size": { "type": "number" },
					"title": schemac2r7880770t1z(),
					"type": schema1epgbgc1rue64q(),
					"url": schemacdzo9o1gpos1b()
				},
				"required": schema166y0jr1bdcbyy()
			};
		};
		return interned("11aqh8c0jvns1l", () => create1flkcgf0md7i98(intersectionxowcvx18313e4, {
			expression: expressionvyg7tg07xv9os(),
			description: "{ created: a Date, id: a number, size: a number, title: a string and at most 100 characters and non-empty, type: \"jpg\" or \"png\", url: a URL string }",
			json: json3a8vhi0wc19dl,
			toJSON: freeze(() => json3a8vhi0wc19dl),
			toJsonSchema: replayedJsonSchema(jsonSchema4, [
				jsonSchema4,
				jsonSchema4,
				jsonSchema4
			], [
				jsonSchema5,
				jsonSchema6,
				jsonSchema7,
				jsonSchema5
			]),
			"~standard": { jsonSchema: bakedStandardJsonSchema([
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			], [
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			]) }
		}, "1u1etut0"));
	})() : created0;
});
const get1 = (() => {
	return created1 === void 0 ? created1 = (() => {
		fixConfig();
		const jsonSchema0 = fallbackThrower("date", "Can't convert \"date\" at images[number].created to JSON Schema. Configure fallback.date to write it:\n");
		const jsonSchema1 = () => ({
			"$schema": "https://json-schema.org/draft/2020-12/schema",
			"type": "object",
			"properties": schema1aom24c0puaxqb(),
			"required": schema13e76ji1rz88jp()
		});
		const jsonSchema2 = () => ({
			"$schema": "http://json-schema.org/draft-07/schema#",
			"type": "object",
			"properties": schema1aom24c0puaxqb(),
			"required": schema13e76ji1rz88jp()
		});
		const jsonSchema3 = () => ({
			"type": "object",
			"properties": schema1aom24c0puaxqb(),
			"required": schema13e76ji1rz88jp()
		});
		const jsonSchema4 = () => throwJsonSchemaError("date", "Can't convert \"date\" at images[number].created to JSON Schema. Configure fallback.date to write it:\n{\n    code: \"date\",\n    base: {}\n}", {
			"code": "date",
			"base": {}
		});
		const jsonSchema5 = (f) => {
			"use strict";
			return {
				"$schema": "https://json-schema.org/draft/2020-12/schema",
				"type": "object",
				"properties": {
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
									code: "proto",
									base: {},
									proto: globalThis["Date"]
								}),
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"stars": schema14f79qp13rwnw9(),
					"text": schema2wpccl09fg6ik(),
					"title": schemac2r7880770t1z()
				},
				"required": schema13e76ji1rz88jp()
			};
		};
		const jsonSchema6 = (f) => {
			"use strict";
			return {
				"$schema": "http://json-schema.org/draft-07/schema#",
				"type": "object",
				"properties": {
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
									code: "proto",
									base: {},
									proto: globalThis["Date"]
								}),
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"stars": schema14f79qp13rwnw9(),
					"text": schema2wpccl09fg6ik(),
					"title": schemac2r7880770t1z()
				},
				"required": schema13e76ji1rz88jp()
			};
		};
		const jsonSchema7 = (f) => {
			"use strict";
			return {
				"type": "object",
				"properties": {
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
									code: "proto",
									base: {},
									proto: globalThis["Date"]
								}),
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"stars": schema14f79qp13rwnw9(),
					"text": schema2wpccl09fg6ik(),
					"title": schemac2r7880770t1z()
				},
				"required": schema13e76ji1rz88jp()
			};
		};
		return interned("1erox8n1bmuqct", () => create1flkcgf0md7i98(intersection15r4niu1u96siu, {
			expression: expression1fohvm00wog0w0(),
			description: descriptiononq1a80bje5dt(),
			json: jsonuoh9tu1ubbu4p,
			toJSON: freeze(() => jsonuoh9tu1ubbu4p),
			toJsonSchema: replayedJsonSchema(jsonSchema4, [
				jsonSchema4,
				jsonSchema4,
				jsonSchema4
			], [
				jsonSchema5,
				jsonSchema6,
				jsonSchema7,
				jsonSchema5
			]),
			"~standard": { jsonSchema: bakedStandardJsonSchema([
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			], [
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			]) }
		}, "i0c2yx0k"));
	})() : created1;
});
const get2 = (() => {
	return created2 === void 0 ? created2 = (() => {
		fixConfig();
		const jsonSchema0 = fallbackThrower("date", "Can't convert \"date\" at created to JSON Schema. Configure fallback.date to write it:\n");
		const jsonSchema1 = () => ({
			"$schema": "https://json-schema.org/draft/2020-12/schema",
			"type": "object",
			"properties": schema1jg14oc0kc9v36(),
			"required": schema54ixc908w0qu2()
		});
		const jsonSchema2 = () => ({
			"$schema": "http://json-schema.org/draft-07/schema#",
			"type": "object",
			"properties": schema1jg14oc0kc9v36(),
			"required": schema54ixc908w0qu2()
		});
		const jsonSchema3 = () => ({
			"type": "object",
			"properties": {
				"brand": schema1mjaaoo1var5fr(),
				"created": {},
				"description": schema16c6utg1413f3z(),
				"discount": schemaiug4gn1f93ty6(),
				"id": { "type": "number" },
				"images": schemaoiu0201lt5kyx(),
				"price": schema1g3wzt9036z8s3(),
				"quantity": schema1tt6o5f1gkygyf(),
				"ratings": schemarygxa105vx4ow(),
				"tags": {
					"type": "array",
					"items": schema1mjaaoo1var5fr()
				},
				"title": schemac2r7880770t1z()
			},
			"required": schema54ixc908w0qu2()
		});
		const jsonSchema4 = () => throwJsonSchemaError("date", "Can't convert \"date\" at created to JSON Schema. Configure fallback.date to write it:\n{\n    code: \"date\",\n    base: {}\n}", {
			"code": "date",
			"base": {}
		});
		const jsonSchema5 = (f) => {
			"use strict";
			const h0 = f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h1 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h2 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			return {
				"$schema": "https://json-schema.org/draft/2020-12/schema",
				"type": "object",
				"properties": {
					"brand": schema1mjaaoo1var5fr(),
					"created": h0,
					"description": schema16c6utg1413f3z(),
					"discount": schema2zq3ko17zycyo(),
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": h1,
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"price": schema1g3wzt9036z8s3(),
					"quantity": schema1tt6o5f1gkygyf(),
					"ratings": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"id": { "type": "number" },
								"images": {
									"type": "array",
									"items": {
										"type": "object",
										"properties": {
											"created": h2,
											"id": { "type": "number" },
											"size": { "type": "number" },
											"title": schemac2r7880770t1z(),
											"type": schema1epgbgc1rue64q(),
											"url": schemacdzo9o1gpos1b()
										},
										"required": schema166y0jr1bdcbyy()
									}
								},
								"stars": schema14f79qp13rwnw9(),
								"text": schema2wpccl09fg6ik(),
								"title": schemac2r7880770t1z()
							},
							"required": schema13e76ji1rz88jp()
						}
					},
					"tags": {
						"type": "array",
						"items": schema1mjaaoo1var5fr()
					},
					"title": schemac2r7880770t1z()
				},
				"required": schema54ixc908w0qu2()
			};
		};
		const jsonSchema6 = (f) => {
			"use strict";
			const h0 = f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h1 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h2 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			return {
				"$schema": "http://json-schema.org/draft-07/schema#",
				"type": "object",
				"properties": {
					"brand": schema1mjaaoo1var5fr(),
					"created": h0,
					"description": schema16c6utg1413f3z(),
					"discount": schema2zq3ko17zycyo(),
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": h1,
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"price": schema1g3wzt9036z8s3(),
					"quantity": schema1tt6o5f1gkygyf(),
					"ratings": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"id": { "type": "number" },
								"images": {
									"type": "array",
									"items": {
										"type": "object",
										"properties": {
											"created": h2,
											"id": { "type": "number" },
											"size": { "type": "number" },
											"title": schemac2r7880770t1z(),
											"type": schema1epgbgc1rue64q(),
											"url": schemacdzo9o1gpos1b()
										},
										"required": schema166y0jr1bdcbyy()
									}
								},
								"stars": schema14f79qp13rwnw9(),
								"text": schema2wpccl09fg6ik(),
								"title": schemac2r7880770t1z()
							},
							"required": schema13e76ji1rz88jp()
						}
					},
					"tags": {
						"type": "array",
						"items": schema1mjaaoo1var5fr()
					},
					"title": schemac2r7880770t1z()
				},
				"required": schema54ixc908w0qu2()
			};
		};
		const jsonSchema7 = (f) => {
			"use strict";
			const h0 = f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h1 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h2 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			return {
				"type": "object",
				"properties": {
					"brand": schema1mjaaoo1var5fr(),
					"created": h0,
					"description": schema16c6utg1413f3z(),
					"discount": schemaiug4gn1f93ty6(),
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": h1,
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"price": schema1g3wzt9036z8s3(),
					"quantity": schema1tt6o5f1gkygyf(),
					"ratings": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"id": { "type": "number" },
								"images": {
									"type": "array",
									"items": {
										"type": "object",
										"properties": {
											"created": h2,
											"id": { "type": "number" },
											"size": { "type": "number" },
											"title": schemac2r7880770t1z(),
											"type": schema1epgbgc1rue64q(),
											"url": schemacdzo9o1gpos1b()
										},
										"required": schema166y0jr1bdcbyy()
									}
								},
								"stars": schema14f79qp13rwnw9(),
								"text": schema2wpccl09fg6ik(),
								"title": schemac2r7880770t1z()
							},
							"required": schema13e76ji1rz88jp()
						}
					},
					"tags": {
						"type": "array",
						"items": schema1mjaaoo1var5fr()
					},
					"title": schemac2r7880770t1z()
				},
				"required": schema54ixc908w0qu2()
			};
		};
		return interned("1pa7nuv07lw2ji", () => create1flkcgf0md7i98(intersection10gcor80ta04rv, {
			expression: expressionxh1qi613kmxag(),
			description: description11yosge1fpjwt6(),
			json: json1omqj3h1fdm93r,
			toJSON: freeze(() => json1omqj3h1fdm93r),
			toJsonSchema: replayedJsonSchema(jsonSchema4, [
				jsonSchema4,
				jsonSchema4,
				jsonSchema4
			], [
				jsonSchema5,
				jsonSchema6,
				jsonSchema7,
				jsonSchema5
			]),
			"~standard": { jsonSchema: bakedStandardJsonSchema([
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			], [
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			]) }
		}, "6qjajc18"));
	})() : created2;
});
function getArkTypeSchema() {
	get0();
	get1();
	return get2();
}
// ../schemas/libraries/@ark/aot/download/introspectable.ts
getArkTypeSchema().assert({});
