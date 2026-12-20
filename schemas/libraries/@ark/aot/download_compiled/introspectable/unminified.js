// ../schemas/libraries/@ark/aot/compiled/introspectable/chunk-GFLJ6N4N-961ed2a5.mjs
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
var defineValue = (o, k, value) => (defineProperty(o, k, {
	value,
	writable: true,
	enumerable: true,
	configurable: true
}), value);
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
var segOf = (k, dot) => typeof k === "number" ? `[${k}]` : typeof k === "string" ? !identifierMatcher.test(k) ? `[${JSON.stringify(k)}]` : dot ? "." + k : k : `[${String(k)}]`;
var summaryOf = (issues) => issues.map(issueLineOf).join("\n");
var stopKey$1 = Symbol.for("ark.s");
var failsKey = (ctx, data, key, code, expected, missing = expected) => {
	const value = data[key];
	const isMissing = value === void 0 && !(key in data);
	const p = ctx._p;
	if (p !== void 0) {
		ctx._.push({
			code: isMissing ? "required" : code,
			path: [...p, key],
			data: isMissing ? data : value,
			expected: isMissing ? missing : expected,
			message: void 0
		});
		return ctx[stopKey$1] ? true : void 0;
	}
	const path = ctx.path;
	path.push(key);
	const stops = isMissing ? ctx._e(data, "required", missing) : ctx._e(value, code, expected);
	path.pop();
	return stops;
};
var Issues = class ArkIssues {
	constructor() {
		this._ = [];
		this._p = [];
		this[stopKey$1] = 0;
	}
	get failFast() {
		return this[stopKey$1] ? true : void 0;
	}
	get count() {
		return this._.length;
	}
	get issues() {
		return serializableIssues(this._);
	}
	_e(data, code, expected, message, text) {
		return addIssue(this._, this._p.slice(), data, code, expected, message, text, this[stopKey$1]);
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
var definedIssues = Issues;
var issuesClass = () => Issues;
var throwOnDefault = (errors) => errors.throw();
var pathOf = (issue) => {
	const p = issue.path;
	if (!p.length) return "";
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
var unreadErrors = (apply, data, onFail, Ctx = issuesClass()) => {
	data = new (unreadOf(Ctx))(data, 0, apply);
	return onFail ? onFail(data) : data;
};
var getOwnPropertyDescriptors = /* @__PURE__ */ (() => Object.getOwnPropertyDescriptors)();
var own = (validator, attributes) => Object.defineProperties(validator, getOwnPropertyDescriptors(attributes));
var standardValidated = (validator, input, options) => {
	const context = options?.libraryOptions?.context;
	const out = context !== void 0 ? inContext(context, () => validator(input, void 0, null)) : validator(input, void 0, null);
	return definedIssues && out instanceof definedIssues ? {
		issues: out.issues,
		get message() {
			return out.summary;
		}
	} : { value: out };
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
var stopKey = /* @__PURE__ */ Symbol.for("ark.s");
var unreadClassOf = (Ctx) => {
	const probe2 = new Ctx();
	const stopsFirst = probe2[stopKey] || probe2.failFast ? 1 : 0;
	class Unread {
		constructor(data, at, apply) {
			this._a = apply;
			this._d = data;
			this._f = void 0;
			this._p = void 0;
			this._1 = void 0;
			this._j = at;
			this[stopKey] = stopsFirst;
		}
		get _() {
			return this._f ?? this._r();
		}
		_r() {
			const found = this._f = [];
			this._p = [];
			this._a(this._d, this);
			if (!found.length) this._e(this._d, "predicate", "valid", "is invalid");
			return found;
		}
		get failFast() {
			return this[stopKey] ? true : void 0;
		}
		_e(data, code, expected, message, text) {
			const issue = {
				code,
				path: this._p.slice(),
				data,
				expected,
				message
			};
			this._f.push(issue);
			text?.(issue);
			return this[stopKey] !== 0;
		}
	}
	setPrototypeOf(Unread.prototype, Ctx.prototype);
	Unread.prototype.constructor = Ctx;
	return Unread;
};
var unreadArkErrors;
var unreadClasses = /* @__PURE__ */ new Map();
var unreadOf = (Ctx) => {
	if (Ctx === issuesClass()) return unreadArkErrors ??= unreadClassOf(Ctx);
	let unread = unreadClasses.get(Ctx);
	if (!unread) unreadClasses.set(Ctx, unread = unreadClassOf(Ctx));
	return unread;
};
var checkedDefaultOf = ([id, holes]) => {
	let table = checkedDefaults.next(id);
	for (const hole of holes) table = table.next(hole);
	return table;
};
var holesByValue = /* @__PURE__ */ new WeakMap();
var holdHoles = (value, id, holes = []) => {
	holesByValue.set(value, [id, freeze(holes)]);
	return value;
};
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
var plainUrl = /^https?:\/\/[a-z]+(?:\.[a-z]+){0,2}(?:[#/?]|$)/;
var isParsableUrlFallback = (s) => s.includes(":") && URL.canParse(s);
var isParsableUrl = ((s) => plainUrl.test(s) || isParsableUrlFallback(s));
const intersectionpdo79o1c1cxg7 = [function(data, ctx) {
	return typeof data === "string" && data.length <= 100 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (data.length > 100 && ctx._e(data, "maxLength", "at most 100 characters")) return false;
	if (data.length < 1 && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
const intersection2oysn30hvi2vm = /* @__PURE__ */ (({ 1: intersectionpdo79o1c1cxg7Apply }, { 1: intersection13j65sg1kzcd3iApply }, intersection2oysn30hvi2vmR0, intersection2oysn30hvi2vmR1) => {
	const intersection2oysn30hvi2vmAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				var _v;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && Number.isFinite(data.size) && typeof (_v = data.title) === "string" && _v.length <= 100 && _v.length >= 1 && ((_v = data.type) === "jpg" || _v === "png") && typeof (_v = data.url) === "string" && !!intersection2oysn30hvi2vmR0(_v) && (_v = data.created) instanceof Date && intersection2oysn30hvi2vmR1(_v)) return true;
		}
		return false;
	};
	const intersection2oysn30hvi2vmApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && intersection2oysn30hvi2vmR1(data.created) || !failsKey(ctx, data, "created", "proto", "a Date")) && !ctx._k(intersectionpdo79o1c1cxg7Apply, data, "title", "a string") && (data.type === "jpg" || data.type === "png" || !failsKey(ctx, data, "type", "discriminant", "\"jpg\" or \"png\"")) && (Number.isFinite(data.size) || !failsKey(ctx, data, "size", "domain", "a number")) && !ctx._k(intersection13j65sg1kzcd3iApply, data, "url", "a string");
	};
	return [intersection2oysn30hvi2vmAllows, intersection2oysn30hvi2vmApply];
})(intersectionpdo79o1c1cxg7, /* @__PURE__ */ ((intersection13j65sg1kzcd3iR0) => {
	const intersection13j65sg1kzcd3iAllows = function(data, ctx) {
		return typeof data === "string" && !!intersection13j65sg1kzcd3iR0(data);
	};
	const intersection13j65sg1kzcd3iApply = function(data, ctx) {
		if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
		return !!intersection13j65sg1kzcd3iR0(data) || !ctx._e(data, "predicate", "a URL string");
	};
	return [intersection13j65sg1kzcd3iAllows, intersection13j65sg1kzcd3iApply];
})(isParsableUrl), isParsableUrl, isValidDate);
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
const intersection19karkk1nxapny = [function(data, ctx) {
	return typeof data === "number" && data <= 5 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 5) && ctx._e(data, "max", "at most 5")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}];
const intersection15ysd080tqlekv = [function(data, ctx) {
	return typeof data === "string" && data.length <= 1e3 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (data.length > 1e3 && ctx._e(data, "maxLength", "at most 1000 characters")) return false;
	if (data.length < 1 && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
const intersection163shpf15bygyg = /* @__PURE__ */ (({ 0: intersection2oysn30hvi2vmAllows, 1: intersection2oysn30hvi2vmApply }) => {
	const intersection163shpf15bygygAllows = function(data, ctx) {
		if (!Array.isArray(data)) return false;
		for (let i = 0, len = data.length; i < len; i++) if (!intersection2oysn30hvi2vmAllows(data[i])) return false;
		return true;
	};
	const intersection163shpf15bygygApply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (ctx._k(intersection2oysn30hvi2vmApply, data, i)) return false;
		return true;
	};
	return [intersection163shpf15bygygAllows, intersection163shpf15bygygApply];
})(intersection2oysn30hvi2vm);
const intersectionb2pm4y0asstat = /* @__PURE__ */ (({ 0: intersection2oysn30hvi2vmAllows }, { 1: intersection19karkk1nxapnyApply }, { 1: intersectionpdo79o1c1cxg7Apply }, { 1: intersection15ysd080tqlekvApply }, { 1: intersection163shpf15bygygApply }) => {
	const intersectionb2pm4y0asstatAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				var _v, _a;
				if (!((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && typeof (_v = data.stars) === "number" && _v <= 5 && _v >= 1 && typeof (_v = data.title) === "string" && _v.length <= 100 && _v.length >= 1 && typeof (_v = data.text) === "string" && _v.length <= 1e3 && _v.length >= 1 && Array.isArray(_a = data.images))) break;
				for (let i = 0, len = _a.length; i < len; i++) if (!intersection2oysn30hvi2vmAllows(_a[i])) return false;
				return true;
		}
		return false;
	};
	const intersectionb2pm4y0asstatApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && !ctx._k(intersection19karkk1nxapnyApply, data, "stars", "a number") && !ctx._k(intersectionpdo79o1c1cxg7Apply, data, "title", "a string") && !ctx._k(intersection15ysd080tqlekvApply, data, "text", "a string") && !ctx._k(intersection163shpf15bygygApply, data, "images", "an array");
	};
	return [intersectionb2pm4y0asstatAllows, intersectionb2pm4y0asstatApply];
})(intersection2oysn30hvi2vm, intersection19karkk1nxapny, intersectionpdo79o1c1cxg7, intersection15ysd080tqlekv, intersection163shpf15bygyg);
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
const intersection48225z0yog44s = [function(data, ctx) {
	return typeof data === "string" && data.length <= 30 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (data.length > 30 && ctx._e(data, "maxLength", "at most 30 characters")) return false;
	if (data.length < 1 && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
const intersectionhyjrv20733b0i = /* @__PURE__ */ (({ 0: intersection2oysn30hvi2vmAllows }, { 0: intersectionb2pm4y0asstatAllows }, { 1: intersectionpdo79o1c1cxg7Apply }, { 1: intersection48225z0yog44sApply }, { 1: intersectionhvy1nu0x7jdw8Apply }, { 1: intersection16csmz0srbzo4Apply }, { 1: union4yn4qu06ectebApply }, { 1: intersectionkedteg1cpwofqApply }, { 1: intersection1ect70e1y6c3smApply }, { 1: intersection163shpf15bygygApply }, { 1: intersectione6xem21h7hrdcApply }, intersectionhyjrv20733b0iR0) => {
	const intersectionhyjrv20733b0iAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				var _v, _a;
				if (!((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && typeof (_v = data.price) === "number" && _v <= 1e4 && _v >= 1 && ((_v = data.discount) === null || typeof _v === "number" && _v <= 100 && _v >= 1) && typeof (_v = data.quantity) === "number" && _v <= 10 && _v >= 0 && typeof (_v = data.title) === "string" && _v.length <= 100 && _v.length >= 1 && typeof (_v = data.brand) === "string" && _v.length <= 30 && _v.length >= 1 && typeof (_v = data.description) === "string" && _v.length <= 500 && _v.length >= 1 && (_v = data.created) instanceof Date && intersectionhyjrv20733b0iR0(_v) && Array.isArray(_a = data.tags))) break;
				for (let i = 0, len = _a.length; i < len; i++) {
					const _e = _a[i];
					if (!(typeof _e === "string" && _e.length <= 30 && _e.length >= 1)) return false;
				}
				if (!Array.isArray(_a = data.images)) break;
				for (let i = 0, len = _a.length; i < len; i++) if (!intersection2oysn30hvi2vmAllows(_a[i])) return false;
				if (!Array.isArray(_a = data.ratings)) break;
				for (let i = 0, len = _a.length; i < len; i++) if (!intersectionb2pm4y0asstatAllows(_a[i])) return false;
				return true;
		}
		return false;
	};
	const intersectionhyjrv20733b0iApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && intersectionhyjrv20733b0iR0(data.created) || !failsKey(ctx, data, "created", "proto", "a Date")) && !ctx._k(intersectionpdo79o1c1cxg7Apply, data, "title", "a string") && !ctx._k(intersection48225z0yog44sApply, data, "brand", "a string") && !ctx._k(intersectionhvy1nu0x7jdw8Apply, data, "description", "a string") && !ctx._k(intersection16csmz0srbzo4Apply, data, "price", "a number") && !ctx._k(union4yn4qu06ectebApply, data, "discount", "a number or null") && !ctx._k(intersectionkedteg1cpwofqApply, data, "quantity", "a number") && !ctx._k(intersection1ect70e1y6c3smApply, data, "tags", "an array") && !ctx._k(intersection163shpf15bygygApply, data, "images", "an array") && !ctx._k(intersectione6xem21h7hrdcApply, data, "ratings", "an array");
	};
	return [intersectionhyjrv20733b0iAllows, intersectionhyjrv20733b0iApply];
})(intersection2oysn30hvi2vm, intersectionb2pm4y0asstat, intersectionpdo79o1c1cxg7, intersection48225z0yog44s, [function(data, ctx) {
	return typeof data === "string" && data.length <= 500 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (data.length > 500 && ctx._e(data, "maxLength", "at most 500 characters")) return false;
	if (data.length < 1 && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}], [function(data, ctx) {
	return typeof data === "number" && data <= 1e4 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 1e4) && ctx._e(data, "max", "at most 10000")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}], /* @__PURE__ */ (({ 0: intersection14xx9o30bbg300Allows, 1: intersection14xx9o30bbg300Apply }) => {
	const union4yn4qu06ectebAllows = function(data, ctx) {
		if (data === null) return true;
		if (intersection14xx9o30bbg300Allows(data)) return true;
		return false;
	};
	const union4yn4qu06ectebApply = function(data, ctx) {
		return data === null || (typeof data === "number" ? intersection14xx9o30bbg300Apply(data, ctx) : !ctx._e(data, "discriminant", "a number or null"));
	};
	return [union4yn4qu06ectebAllows, union4yn4qu06ectebApply];
})([function(data, ctx) {
	return typeof data === "number" && data <= 100 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 100) && ctx._e(data, "max", "at most 100")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}]), [function(data, ctx) {
	return typeof data === "number" && data <= 10 && data >= 0;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 10) && ctx._e(data, "max", "at most 10")) return false;
	if (!(data >= 0) && ctx._e(data, "min", "non-negative")) return false;
	return true;
}], /* @__PURE__ */ (({ 0: intersection48225z0yog44sAllows, 1: intersection48225z0yog44sApply }) => {
	const intersection1ect70e1y6c3smAllows = function(data, ctx) {
		if (!Array.isArray(data)) return false;
		for (let i = 0, len = data.length; i < len; i++) {
			const _e0 = data[i];
			if (!(typeof _e0 === "string" && _e0.length <= 30 && _e0.length >= 1)) return false;
		}
		return true;
	};
	const intersection1ect70e1y6c3smApply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (!intersection48225z0yog44sAllows(data[i], ctx) && ctx._k(intersection48225z0yog44sApply, data, i)) return false;
		return true;
	};
	return [intersection1ect70e1y6c3smAllows, intersection1ect70e1y6c3smApply];
})(intersection48225z0yog44s), intersection163shpf15bygyg, /* @__PURE__ */ (({ 0: intersectionb2pm4y0asstatAllows, 1: intersectionb2pm4y0asstatApply }) => {
	const intersectione6xem21h7hrdcAllows = function(data, ctx) {
		if (!Array.isArray(data)) return false;
		for (let i = 0, len = data.length; i < len; i++) if (!intersectionb2pm4y0asstatAllows(data[i])) return false;
		return true;
	};
	const intersectione6xem21h7hrdcApply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (ctx._k(intersectionb2pm4y0asstatApply, data, i)) return false;
		return true;
	};
	return [intersectione6xem21h7hrdcAllows, intersectione6xem21h7hrdcApply];
})(intersectionb2pm4y0asstat), isValidDate);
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
		return interned("mtt73j1jen5ym", () => create1flkcgf0md7i98(intersection2oysn30hvi2vm, {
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
		}, "eq2aii08"));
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
		return interned("12peymj1kb3hfq", () => create1flkcgf0md7i98(intersectionb2pm4y0asstat, {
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
		}, "1mspwet0"));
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
		return interned("vwu4fm0i16dl5", () => create1flkcgf0md7i98(intersectionhyjrv20733b0i, {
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
		}, "1uk8jje0"));
	})() : created2;
});
function getArkTypeSchema() {
	get0();
	get1();
	return get2();
}
// ../schemas/libraries/@ark/aot/download/introspectable.ts
getArkTypeSchema().assert({});
