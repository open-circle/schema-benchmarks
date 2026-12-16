// ../schemas/libraries/@ark/aot/compiled/introspectable/chunk-6PTB7GHJ-04643e22.mjs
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
var copyPath = (p) => p.length === 0 ? [] : p.length === 1 ? [p[0]] : p.length === 2 ? [p[0], p[1]] : p.length === 3 ? [
	p[0],
	p[1],
	p[2]
] : p.slice();
var copyPathWith = (p, k) => p.length === 0 ? [k] : p.length === 1 ? [p[0], k] : p.length === 2 ? [
	p[0],
	p[1],
	k
] : p.length === 3 ? [
	p[0],
	p[1],
	p[2],
	k
] : p.length === 4 ? [
	p[0],
	p[1],
	p[2],
	p[3],
	k
] : [...p, k];
var emptyList$1 = () => new Array();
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
var stopKey$1 = Symbol.for("ark.s");
var failsKeyRead = (ctx, data, key, value, code, expected, missing) => {
	const p = ctx._p;
	if (value === void 0 || p === void 0 || p.length !== 0) return failsKeyReadAt(ctx, data, key, value, code, expected, missing);
	ctx._.push({
		code,
		path: [key],
		data: value,
		expected,
		message: void 0
	});
	return ctx[stopKey$1] ? true : void 0;
};
var failsKeyReadAt = (ctx, data, key, value, code, expected, missing = expected) => {
	const isMissing = value === void 0 && (code === "required" || !(key in data));
	const p = ctx._p;
	if (p !== void 0) {
		ctx._.push({
			code: isMissing ? "required" : code,
			path: copyPathWith(p, key),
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
var failsKeyIn = (ctx, data, key, value, rel, code, expected, missing) => {
	const p = ctx._p;
	if (value === void 0 || p === void 0 || p.length !== 0) return failsKeyInAt(ctx, data, key, value, rel, code, expected, missing);
	ctx._.push({
		code,
		path: rel,
		data: value,
		expected,
		message: void 0
	});
	return ctx[stopKey$1] ? true : void 0;
};
var failsKeyInAt = (ctx, data, key, value, rel, code, expected, missing = expected) => {
	const p = ctx._p;
	if (p !== void 0) {
		const isMissing = value === void 0 && (code === "required" || !(key in data));
		ctx._.push({
			code: isMissing ? "required" : code,
			path: p.length === 0 ? rel : [...p, ...rel],
			data: isMissing ? data : value,
			expected: isMissing ? missing : expected,
			message: void 0
		});
		return ctx[stopKey$1] ? true : void 0;
	}
	const path = ctx.path;
	const above = rel.length - 1;
	for (let i = 0; i < above; i++) path.push(rel[i]);
	const stops = failsKeyReadAt(ctx, data, key, value, code, expected, missing);
	for (let i = 0; i < above; i++) path.pop();
	return stops;
};
var failsAtIn = (ctx, data, rel, code, expected, message, text) => {
	const p = ctx._p;
	if (p === void 0 || p.length !== 0 || text !== void 0) return failsAtInAt(ctx, data, rel, code, expected, message, text);
	ctx._.push({
		code,
		path: rel,
		data,
		expected,
		message
	});
	return ctx[stopKey$1] ? true : void 0;
};
var failsAtInAt = (ctx, data, rel, code, expected, message, text) => {
	const p = ctx._p;
	if (p !== void 0) return addIssue(ctx._, p.length === 0 ? rel : [...p, ...rel], data, code, expected, message, text, ctx[stopKey$1]);
	const path = ctx.path;
	for (let i = 0; i < rel.length; i++) path.push(rel[i]);
	const stops = ctx._e(data, code, expected, message, text);
	for (let i = 0; i < rel.length; i++) path.pop();
	return stops;
};
var seeded = (Ctx) => {
	return Ctx;
};
var Issues = /* @__PURE__ */ seeded(class ArkIssues {
	constructor() {
		this._ = emptyList$1();
		this._p = emptyList$1();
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
		return addIssue(this._, copyPath(this._p), data, code, expected, message, text, this[stopKey$1]);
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
});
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
var emptyList = () => new Array();
var noPath = /* @__PURE__ */ (() => {
	for (let i = 8; i--;) emptyList().push("");
	return emptyList();
})();
var unreadClassOf = (Ctx) => {
	const probe2 = new Ctx();
	const stopsFirst = probe2[stopKey] || probe2.failFast ? 1 : 0;
	class Unread {
		constructor(data, at, apply) {
			this._a = apply;
			this._d = data;
			this._f = void 0;
			this._p = null;
			this._1 = void 0;
			this._j = at;
			this[stopKey] = stopsFirst;
		}
		get _() {
			return this._f ?? this._r();
		}
		_r() {
			const found = this._f = emptyList();
			this._p = atPathFree(this._j) ? noPath : emptyList();
			this._a(this._d, this);
			if (!found.length) this._e(this._d, "predicate", "valid", "is invalid");
			return found;
		}
		get failFast() {
			return this[stopKey] ? true : void 0;
		}
		_e(data, code, expected, message, text) {
			const p = this._p;
			const n = p.length;
			const issue2 = {
				code,
				path: n === 1 ? [p[0]] : n === 2 ? [p[0], p[1]] : n === 3 ? [
					p[0],
					p[1],
					p[2]
				] : n === 4 ? [
					p[0],
					p[1],
					p[2],
					p[3]
				] : n === 5 ? [
					p[0],
					p[1],
					p[2],
					p[3],
					p[4]
				] : p.slice(),
				data,
				expected,
				message
			};
			this._f.push(issue2);
			text?.(issue2);
			return this[stopKey] !== 0;
		}
	}
	setPrototypeOf(Unread.prototype, Ctx.prototype);
	Unread.prototype.constructor = Ctx;
	const seed = new Unread(0, 0, () => true);
	seed._d = seed._j = void 0;
	seed._f = emptyList();
	seed._p = emptyList();
	seed[stopKey] = 1;
	const issue = {
		code: "domain",
		path: [],
		data: 0,
		expected: "",
		message: void 0
	};
	issue.data = issue.message = "";
	seed._1 = issue;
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
var atPathFree = (at) => at < 0;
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
const intersection1oroxfz07mld6e = /* @__PURE__ */ ((intersection1oroxfz07mld6eR0, intersection1oroxfz07mld6eR1) => {
	const intersection1oroxfz07mld6eAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				var _v;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && Number.isFinite(data.size) && typeof (_v = data.title) === "string" && _v.length <= 100 && _v.length >= 1 && ((_v = data.type) === "jpg" || _v === "png") && typeof (_v = data.url) === "string" && !!intersection1oroxfz07mld6eR0(_v) && (_v = data.created) instanceof Date && intersection1oroxfz07mld6eR1(_v)) return true;
		}
		return false;
	};
	const intersection1oroxfz07mld6eApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		let _v;
		if (!(Number.isFinite(data.id) || !failsKeyRead(ctx, data, "id", data.id, "domain", "a number"))) return false;
		if (!(data.created instanceof Date && intersection1oroxfz07mld6eR1(data.created) || !failsKeyRead(ctx, data, "created", data.created, "proto", "a Date"))) return false;
		_v = data.title;
		if (_v === void 0 && !("title" in data)) {
			if (failsKeyRead(ctx, data, "title", _v, "required", "a string")) return false;
		} else {
			const _d1 = _v;
			_l1: {
				const data = _d1;
				if (!(typeof data === "string")) {
					if (!!failsAtIn(ctx, data, ["title"], "domain", "a string")) return false;
					break _l1;
				}
				if (data.length > 100 && failsAtIn(ctx, data, ["title"], "maxLength", "at most 100 characters")) return false;
				if (data.length < 1 && failsAtIn(ctx, data, ["title"], "minLength", "non-empty")) return false;
				break _l1;
			}
		}
		if (!(data.type === "jpg" || data.type === "png" || !failsKeyRead(ctx, data, "type", data.type, "discriminant", "\"jpg\" or \"png\""))) return false;
		if (!(Number.isFinite(data.size) || !failsKeyRead(ctx, data, "size", data.size, "domain", "a number"))) return false;
		_v = data.url;
		if (_v === void 0 && !("url" in data)) {
			if (failsKeyRead(ctx, data, "url", _v, "required", "a string")) return false;
		} else {
			const _d2 = _v;
			_l2: {
				const data = _d2;
				if (!(typeof data === "string")) {
					if (!!failsAtIn(ctx, data, ["url"], "domain", "a string")) return false;
					break _l2;
				}
				if (!(!!intersection1oroxfz07mld6eR0(data) || !failsAtIn(ctx, data, ["url"], "predicate", "a URL string"))) return false;
				break _l2;
			}
		}
		return true;
	};
	return [intersection1oroxfz07mld6eAllows, intersection1oroxfz07mld6eApply];
})(isParsableUrl, isValidDate);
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
const intersection5jwuws0xjxxjq = /* @__PURE__ */ (({ 0: intersection1oroxfz07mld6eAllows }, intersection5jwuws0xjxxjqR14, intersection5jwuws0xjxxjqR19) => {
	const intersection5jwuws0xjxxjqAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				var _v, _a;
				if (!((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && typeof (_v = data.stars) === "number" && _v <= 5 && _v >= 1 && typeof (_v = data.title) === "string" && _v.length <= 100 && _v.length >= 1 && typeof (_v = data.text) === "string" && _v.length <= 1e3 && _v.length >= 1 && Array.isArray(_a = data.images))) break;
				for (let i = 0, len = _a.length; i < len; i++) if (!intersection1oroxfz07mld6eAllows(_a[i])) return false;
				return true;
		}
		return false;
	};
	const intersection5jwuws0xjxxjqApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		let _v;
		if (!(Number.isFinite(data.id) || !failsKeyRead(ctx, data, "id", data.id, "domain", "a number"))) return false;
		_v = data.stars;
		if (_v === void 0 && !("stars" in data)) {
			if (failsKeyRead(ctx, data, "stars", _v, "required", "a number")) return false;
		} else {
			const _d1 = _v;
			_l1: {
				const data = _d1;
				if (!Number.isFinite(data)) {
					if (!!failsAtIn(ctx, data, ["stars"], "domain", "a number")) return false;
					break _l1;
				}
				if (!(data <= 5) && failsAtIn(ctx, data, ["stars"], "max", "at most 5")) return false;
				if (!(data >= 1) && failsAtIn(ctx, data, ["stars"], "min", "at least 1")) return false;
				break _l1;
			}
		}
		_v = data.title;
		if (_v === void 0 && !("title" in data)) {
			if (failsKeyRead(ctx, data, "title", _v, "required", "a string")) return false;
		} else {
			const _d2 = _v;
			_l2: {
				const data = _d2;
				if (!(typeof data === "string")) {
					if (!!failsAtIn(ctx, data, ["title"], "domain", "a string")) return false;
					break _l2;
				}
				if (data.length > 100 && failsAtIn(ctx, data, ["title"], "maxLength", "at most 100 characters")) return false;
				if (data.length < 1 && failsAtIn(ctx, data, ["title"], "minLength", "non-empty")) return false;
				break _l2;
			}
		}
		_v = data.text;
		if (_v === void 0 && !("text" in data)) {
			if (failsKeyRead(ctx, data, "text", _v, "required", "a string")) return false;
		} else {
			const _d3 = _v;
			_l3: {
				const data = _d3;
				if (!(typeof data === "string")) {
					if (!!failsAtIn(ctx, data, ["text"], "domain", "a string")) return false;
					break _l3;
				}
				if (data.length > 1e3 && failsAtIn(ctx, data, ["text"], "maxLength", "at most 1000 characters")) return false;
				if (data.length < 1 && failsAtIn(ctx, data, ["text"], "minLength", "non-empty")) return false;
				break _l3;
			}
		}
		_v = data.images;
		if (_v === void 0 && !("images" in data)) {
			if (failsKeyRead(ctx, data, "images", _v, "required", "an array")) return false;
		} else {
			const _d4 = _v;
			_l4: {
				const data = _d4;
				if (!Array.isArray(data)) {
					if (!!failsAtIn(ctx, data, ["images"], "proto", "an array")) return false;
					break _l4;
				}
				for (let i = 0; i < data.length; i++) {
					const _e1 = data[i];
					const _k5 = i;
					const _d5 = _e1;
					_l5: {
						const data = _d5;
						if (!(data instanceof Object || Object(data) === data)) {
							if (!!failsAtIn(ctx, data, ["images", _k5], "domain", "an object")) return false;
							break _l5;
						}
						let _v;
						if (!(Number.isFinite(data.id) || !failsKeyIn(ctx, data, "id", data.id, [
							"images",
							_k5,
							"id"
						], data.id === void 0 && !("id" in data) ? "required" : "domain", "a number"))) return false;
						if (!(data.created instanceof Date && intersection5jwuws0xjxxjqR14(data.created) || !failsKeyIn(ctx, data, "created", data.created, [
							"images",
							_k5,
							"created"
						], data.created === void 0 && !("created" in data) ? "required" : "proto", "a Date"))) return false;
						_v = data.title;
						if (_v === void 0 && !("title" in data)) {
							if (failsKeyIn(ctx, data, "title", _v, [
								"images",
								_k5,
								"title"
							], "required", "a string")) return false;
						} else {
							const _d6 = _v;
							_l6: {
								const data = _d6;
								if (!(typeof data === "string")) {
									if (!!failsAtIn(ctx, data, [
										"images",
										_k5,
										"title"
									], "domain", "a string")) return false;
									break _l6;
								}
								if (data.length > 100 && failsAtIn(ctx, data, [
									"images",
									_k5,
									"title"
								], "maxLength", "at most 100 characters")) return false;
								if (data.length < 1 && failsAtIn(ctx, data, [
									"images",
									_k5,
									"title"
								], "minLength", "non-empty")) return false;
								break _l6;
							}
						}
						if (!(data.type === "jpg" || data.type === "png" || !failsKeyIn(ctx, data, "type", data.type, [
							"images",
							_k5,
							"type"
						], data.type === void 0 && !("type" in data) ? "required" : "discriminant", "\"jpg\" or \"png\""))) return false;
						if (!(Number.isFinite(data.size) || !failsKeyIn(ctx, data, "size", data.size, [
							"images",
							_k5,
							"size"
						], data.size === void 0 && !("size" in data) ? "required" : "domain", "a number"))) return false;
						_v = data.url;
						if (_v === void 0 && !("url" in data)) {
							if (failsKeyIn(ctx, data, "url", _v, [
								"images",
								_k5,
								"url"
							], "required", "a string")) return false;
						} else {
							const _d7 = _v;
							_l7: {
								const data = _d7;
								if (!(typeof data === "string")) {
									if (!!failsAtIn(ctx, data, [
										"images",
										_k5,
										"url"
									], "domain", "a string")) return false;
									break _l7;
								}
								if (!(!!intersection5jwuws0xjxxjqR19(data) || !failsAtIn(ctx, data, [
									"images",
									_k5,
									"url"
								], "predicate", "a URL string"))) return false;
								break _l7;
							}
						}
						break _l5;
					}
				}
				break _l4;
			}
		}
		return true;
	};
	return [intersection5jwuws0xjxxjqAllows, intersection5jwuws0xjxxjqApply];
})(intersection1oroxfz07mld6e, isValidDate, isParsableUrl);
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
const intersectioniyqz4r1hg6yiv = /* @__PURE__ */ (({ 0: intersection1oroxfz07mld6eAllows }, { 0: intersection5jwuws0xjxxjqAllows }, { 0: intersection48225z0yog44sAllows, 1: intersection48225z0yog44sApply }, { 0: union4yn4qu06ectebAllows, 1: union4yn4qu06ectebApply }, intersectioniyqz4r1hg6yivR0, intersectioniyqz4r1hg6yivR26) => {
	const intersectioniyqz4r1hg6yivAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				var _v, _a;
				if (!((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && typeof (_v = data.price) === "number" && _v <= 1e4 && _v >= 1 && ((_v = data.discount) === null || typeof _v === "number" && _v <= 100 && _v >= 1) && typeof (_v = data.quantity) === "number" && _v <= 10 && _v >= 0 && typeof (_v = data.title) === "string" && _v.length <= 100 && _v.length >= 1 && typeof (_v = data.brand) === "string" && _v.length <= 30 && _v.length >= 1 && typeof (_v = data.description) === "string" && _v.length <= 500 && _v.length >= 1 && (_v = data.created) instanceof Date && intersectioniyqz4r1hg6yivR0(_v) && Array.isArray(_a = data.tags))) break;
				for (let i = 0, len = _a.length; i < len; i++) {
					const _e = _a[i];
					if (!(typeof _e === "string" && _e.length <= 30 && _e.length >= 1)) return false;
				}
				if (!Array.isArray(_a = data.images)) break;
				for (let i = 0, len = _a.length; i < len; i++) if (!intersection1oroxfz07mld6eAllows(_a[i])) return false;
				if (!Array.isArray(_a = data.ratings)) break;
				for (let i = 0, len = _a.length; i < len; i++) if (!intersection5jwuws0xjxxjqAllows(_a[i])) return false;
				return true;
		}
		return false;
	};
	const intersectioniyqz4r1hg6yivApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		const _p = ctx._p ?? ctx.path;
		let _v;
		if (!(Number.isFinite(data.id) || !failsKeyRead(ctx, data, "id", data.id, "domain", "a number"))) return false;
		if (!(data.created instanceof Date && intersectioniyqz4r1hg6yivR0(data.created) || !failsKeyRead(ctx, data, "created", data.created, "proto", "a Date"))) return false;
		_v = data.title;
		if (_v === void 0 && !("title" in data)) {
			if (failsKeyRead(ctx, data, "title", _v, "required", "a string")) return false;
		} else {
			const _d1 = _v;
			_l1: {
				const data = _d1;
				if (!(typeof data === "string")) {
					if (!!failsAtIn(ctx, data, ["title"], "domain", "a string")) return false;
					break _l1;
				}
				if (data.length > 100 && failsAtIn(ctx, data, ["title"], "maxLength", "at most 100 characters")) return false;
				if (data.length < 1 && failsAtIn(ctx, data, ["title"], "minLength", "non-empty")) return false;
				break _l1;
			}
		}
		_v = data.brand;
		if (_v === void 0 && !("brand" in data)) {
			if (failsKeyRead(ctx, data, "brand", _v, "required", "a string")) return false;
		} else if (!intersection48225z0yog44sAllows(_v, ctx)) {
			_p.push("brand");
			if (!intersection48225z0yog44sApply(_v, ctx)) {
				_p.pop();
				return false;
			}
			_p.pop();
		}
		_v = data.description;
		if (_v === void 0 && !("description" in data)) {
			if (failsKeyRead(ctx, data, "description", _v, "required", "a string")) return false;
		} else {
			const _d2 = _v;
			_l2: {
				const data = _d2;
				if (!(typeof data === "string")) {
					if (!!failsAtIn(ctx, data, ["description"], "domain", "a string")) return false;
					break _l2;
				}
				if (data.length > 500 && failsAtIn(ctx, data, ["description"], "maxLength", "at most 500 characters")) return false;
				if (data.length < 1 && failsAtIn(ctx, data, ["description"], "minLength", "non-empty")) return false;
				break _l2;
			}
		}
		_v = data.price;
		if (_v === void 0 && !("price" in data)) {
			if (failsKeyRead(ctx, data, "price", _v, "required", "a number")) return false;
		} else {
			const _d3 = _v;
			_l3: {
				const data = _d3;
				if (!Number.isFinite(data)) {
					if (!!failsAtIn(ctx, data, ["price"], "domain", "a number")) return false;
					break _l3;
				}
				if (!(data <= 1e4) && failsAtIn(ctx, data, ["price"], "max", "at most 10000")) return false;
				if (!(data >= 1) && failsAtIn(ctx, data, ["price"], "min", "at least 1")) return false;
				break _l3;
			}
		}
		_v = data.discount;
		if (_v === void 0 && !("discount" in data)) {
			if (failsKeyRead(ctx, data, "discount", _v, "required", "a number or null")) return false;
		} else if (!union4yn4qu06ectebAllows(_v, ctx)) {
			_p.push("discount");
			if (!union4yn4qu06ectebApply(_v, ctx)) {
				_p.pop();
				return false;
			}
			_p.pop();
		}
		_v = data.quantity;
		if (_v === void 0 && !("quantity" in data)) {
			if (failsKeyRead(ctx, data, "quantity", _v, "required", "a number")) return false;
		} else {
			const _d4 = _v;
			_l4: {
				const data = _d4;
				if (!Number.isFinite(data)) {
					if (!!failsAtIn(ctx, data, ["quantity"], "domain", "a number")) return false;
					break _l4;
				}
				if (!(data <= 10) && failsAtIn(ctx, data, ["quantity"], "max", "at most 10")) return false;
				if (!(data >= 0) && failsAtIn(ctx, data, ["quantity"], "min", "non-negative")) return false;
				break _l4;
			}
		}
		_v = data.tags;
		if (_v === void 0 && !("tags" in data)) {
			if (failsKeyRead(ctx, data, "tags", _v, "required", "an array")) return false;
		} else {
			const _d5 = _v;
			_l5: {
				const data = _d5;
				if (!Array.isArray(data)) {
					if (!!failsAtIn(ctx, data, ["tags"], "proto", "an array")) return false;
					break _l5;
				}
				const _p = ctx._p ?? ctx.path;
				for (let i = 0; i < data.length; i++) {
					const _e1 = data[i];
					if (!intersection48225z0yog44sAllows(_e1, ctx)) {
						_p.push("tags", i);
						if (!intersection48225z0yog44sApply(_e1, ctx)) {
							_p.pop();
							_p.pop();
							return false;
						}
						_p.pop();
						_p.pop();
					}
				}
				break _l5;
			}
		}
		_v = data.images;
		if (_v === void 0 && !("images" in data)) {
			if (failsKeyRead(ctx, data, "images", _v, "required", "an array")) return false;
		} else {
			const _d6 = _v;
			_l6: {
				const data = _d6;
				if (!Array.isArray(data)) {
					if (!!failsAtIn(ctx, data, ["images"], "proto", "an array")) return false;
					break _l6;
				}
				for (let i = 0; i < data.length; i++) {
					const _e1 = data[i];
					const _k7 = i;
					const _d7 = _e1;
					_l7: {
						const data = _d7;
						if (!(data instanceof Object || Object(data) === data)) {
							if (!!failsAtIn(ctx, data, ["images", _k7], "domain", "an object")) return false;
							break _l7;
						}
						let _v;
						if (!(Number.isFinite(data.id) || !failsKeyIn(ctx, data, "id", data.id, [
							"images",
							_k7,
							"id"
						], data.id === void 0 && !("id" in data) ? "required" : "domain", "a number"))) return false;
						if (!(data.created instanceof Date && intersectioniyqz4r1hg6yivR0(data.created) || !failsKeyIn(ctx, data, "created", data.created, [
							"images",
							_k7,
							"created"
						], data.created === void 0 && !("created" in data) ? "required" : "proto", "a Date"))) return false;
						_v = data.title;
						if (_v === void 0 && !("title" in data)) {
							if (failsKeyIn(ctx, data, "title", _v, [
								"images",
								_k7,
								"title"
							], "required", "a string")) return false;
						} else {
							const _d8 = _v;
							_l8: {
								const data = _d8;
								if (!(typeof data === "string")) {
									if (!!failsAtIn(ctx, data, [
										"images",
										_k7,
										"title"
									], "domain", "a string")) return false;
									break _l8;
								}
								if (data.length > 100 && failsAtIn(ctx, data, [
									"images",
									_k7,
									"title"
								], "maxLength", "at most 100 characters")) return false;
								if (data.length < 1 && failsAtIn(ctx, data, [
									"images",
									_k7,
									"title"
								], "minLength", "non-empty")) return false;
								break _l8;
							}
						}
						if (!(data.type === "jpg" || data.type === "png" || !failsKeyIn(ctx, data, "type", data.type, [
							"images",
							_k7,
							"type"
						], data.type === void 0 && !("type" in data) ? "required" : "discriminant", "\"jpg\" or \"png\""))) return false;
						if (!(Number.isFinite(data.size) || !failsKeyIn(ctx, data, "size", data.size, [
							"images",
							_k7,
							"size"
						], data.size === void 0 && !("size" in data) ? "required" : "domain", "a number"))) return false;
						_v = data.url;
						if (_v === void 0 && !("url" in data)) {
							if (failsKeyIn(ctx, data, "url", _v, [
								"images",
								_k7,
								"url"
							], "required", "a string")) return false;
						} else {
							const _d9 = _v;
							_l9: {
								const data = _d9;
								if (!(typeof data === "string")) {
									if (!!failsAtIn(ctx, data, [
										"images",
										_k7,
										"url"
									], "domain", "a string")) return false;
									break _l9;
								}
								if (!(!!intersectioniyqz4r1hg6yivR26(data) || !failsAtIn(ctx, data, [
									"images",
									_k7,
									"url"
								], "predicate", "a URL string"))) return false;
								break _l9;
							}
						}
						break _l7;
					}
				}
				break _l6;
			}
		}
		_v = data.ratings;
		if (_v === void 0 && !("ratings" in data)) {
			if (failsKeyRead(ctx, data, "ratings", _v, "required", "an array")) return false;
		} else {
			const _d10 = _v;
			_l10: {
				const data = _d10;
				if (!Array.isArray(data)) {
					if (!!failsAtIn(ctx, data, ["ratings"], "proto", "an array")) return false;
					break _l10;
				}
				for (let i = 0; i < data.length; i++) {
					const _e1 = data[i];
					const _k11 = i;
					const _d11 = _e1;
					_l11: {
						const data = _d11;
						if (!(data instanceof Object || Object(data) === data)) {
							if (!!failsAtIn(ctx, data, ["ratings", _k11], "domain", "an object")) return false;
							break _l11;
						}
						let _v;
						if (!(Number.isFinite(data.id) || !failsKeyIn(ctx, data, "id", data.id, [
							"ratings",
							_k11,
							"id"
						], data.id === void 0 && !("id" in data) ? "required" : "domain", "a number"))) return false;
						_v = data.stars;
						if (_v === void 0 && !("stars" in data)) {
							if (failsKeyIn(ctx, data, "stars", _v, [
								"ratings",
								_k11,
								"stars"
							], "required", "a number")) return false;
						} else {
							const _d12 = _v;
							_l12: {
								const data = _d12;
								if (!Number.isFinite(data)) {
									if (!!failsAtIn(ctx, data, [
										"ratings",
										_k11,
										"stars"
									], "domain", "a number")) return false;
									break _l12;
								}
								if (!(data <= 5) && failsAtIn(ctx, data, [
									"ratings",
									_k11,
									"stars"
								], "max", "at most 5")) return false;
								if (!(data >= 1) && failsAtIn(ctx, data, [
									"ratings",
									_k11,
									"stars"
								], "min", "at least 1")) return false;
								break _l12;
							}
						}
						_v = data.title;
						if (_v === void 0 && !("title" in data)) {
							if (failsKeyIn(ctx, data, "title", _v, [
								"ratings",
								_k11,
								"title"
							], "required", "a string")) return false;
						} else {
							const _d13 = _v;
							_l13: {
								const data = _d13;
								if (!(typeof data === "string")) {
									if (!!failsAtIn(ctx, data, [
										"ratings",
										_k11,
										"title"
									], "domain", "a string")) return false;
									break _l13;
								}
								if (data.length > 100 && failsAtIn(ctx, data, [
									"ratings",
									_k11,
									"title"
								], "maxLength", "at most 100 characters")) return false;
								if (data.length < 1 && failsAtIn(ctx, data, [
									"ratings",
									_k11,
									"title"
								], "minLength", "non-empty")) return false;
								break _l13;
							}
						}
						_v = data.text;
						if (_v === void 0 && !("text" in data)) {
							if (failsKeyIn(ctx, data, "text", _v, [
								"ratings",
								_k11,
								"text"
							], "required", "a string")) return false;
						} else {
							const _d14 = _v;
							_l14: {
								const data = _d14;
								if (!(typeof data === "string")) {
									if (!!failsAtIn(ctx, data, [
										"ratings",
										_k11,
										"text"
									], "domain", "a string")) return false;
									break _l14;
								}
								if (data.length > 1e3 && failsAtIn(ctx, data, [
									"ratings",
									_k11,
									"text"
								], "maxLength", "at most 1000 characters")) return false;
								if (data.length < 1 && failsAtIn(ctx, data, [
									"ratings",
									_k11,
									"text"
								], "minLength", "non-empty")) return false;
								break _l14;
							}
						}
						_v = data.images;
						if (_v === void 0 && !("images" in data)) {
							if (failsKeyIn(ctx, data, "images", _v, [
								"ratings",
								_k11,
								"images"
							], "required", "an array")) return false;
						} else {
							const _d15 = _v;
							_l15: {
								const data = _d15;
								if (!Array.isArray(data)) {
									if (!!failsAtIn(ctx, data, [
										"ratings",
										_k11,
										"images"
									], "proto", "an array")) return false;
									break _l15;
								}
								for (let i = 0; i < data.length; i++) {
									const _e2 = data[i];
									const _k16 = i;
									const _d16 = _e2;
									_l16: {
										const data = _d16;
										if (!(data instanceof Object || Object(data) === data)) {
											if (!!failsAtIn(ctx, data, [
												"ratings",
												_k11,
												"images",
												_k16
											], "domain", "an object")) return false;
											break _l16;
										}
										let _v;
										if (!(Number.isFinite(data.id) || !failsKeyIn(ctx, data, "id", data.id, [
											"ratings",
											_k11,
											"images",
											_k16,
											"id"
										], data.id === void 0 && !("id" in data) ? "required" : "domain", "a number"))) return false;
										if (!(data.created instanceof Date && intersectioniyqz4r1hg6yivR0(data.created) || !failsKeyIn(ctx, data, "created", data.created, [
											"ratings",
											_k11,
											"images",
											_k16,
											"created"
										], data.created === void 0 && !("created" in data) ? "required" : "proto", "a Date"))) return false;
										_v = data.title;
										if (_v === void 0 && !("title" in data)) {
											if (failsKeyIn(ctx, data, "title", _v, [
												"ratings",
												_k11,
												"images",
												_k16,
												"title"
											], "required", "a string")) return false;
										} else {
											const _d17 = _v;
											_l17: {
												const data = _d17;
												if (!(typeof data === "string")) {
													if (!!failsAtIn(ctx, data, [
														"ratings",
														_k11,
														"images",
														_k16,
														"title"
													], "domain", "a string")) return false;
													break _l17;
												}
												if (data.length > 100 && failsAtIn(ctx, data, [
													"ratings",
													_k11,
													"images",
													_k16,
													"title"
												], "maxLength", "at most 100 characters")) return false;
												if (data.length < 1 && failsAtIn(ctx, data, [
													"ratings",
													_k11,
													"images",
													_k16,
													"title"
												], "minLength", "non-empty")) return false;
												break _l17;
											}
										}
										if (!(data.type === "jpg" || data.type === "png" || !failsKeyIn(ctx, data, "type", data.type, [
											"ratings",
											_k11,
											"images",
											_k16,
											"type"
										], data.type === void 0 && !("type" in data) ? "required" : "discriminant", "\"jpg\" or \"png\""))) return false;
										if (!(Number.isFinite(data.size) || !failsKeyIn(ctx, data, "size", data.size, [
											"ratings",
											_k11,
											"images",
											_k16,
											"size"
										], data.size === void 0 && !("size" in data) ? "required" : "domain", "a number"))) return false;
										_v = data.url;
										if (_v === void 0 && !("url" in data)) {
											if (failsKeyIn(ctx, data, "url", _v, [
												"ratings",
												_k11,
												"images",
												_k16,
												"url"
											], "required", "a string")) return false;
										} else {
											const _d18 = _v;
											_l18: {
												const data = _d18;
												if (!(typeof data === "string")) {
													if (!!failsAtIn(ctx, data, [
														"ratings",
														_k11,
														"images",
														_k16,
														"url"
													], "domain", "a string")) return false;
													break _l18;
												}
												if (!(!!intersectioniyqz4r1hg6yivR26(data) || !failsAtIn(ctx, data, [
													"ratings",
													_k11,
													"images",
													_k16,
													"url"
												], "predicate", "a URL string"))) return false;
												break _l18;
											}
										}
										break _l16;
									}
								}
								break _l15;
							}
						}
						break _l11;
					}
				}
				break _l10;
			}
		}
		return true;
	};
	return [intersectioniyqz4r1hg6yivAllows, intersectioniyqz4r1hg6yivApply];
})(intersection1oroxfz07mld6e, intersection5jwuws0xjxxjq, [function(data, ctx) {
	return typeof data === "string" && data.length <= 30 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (data.length > 30 && ctx._e(data, "maxLength", "at most 30 characters")) return false;
	if (data.length < 1 && ctx._e(data, "minLength", "non-empty")) return false;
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
}]), isValidDate, isParsableUrl);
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
		return interned("129kbf70u3y10h", () => create1flkcgf0md7i98(intersection1oroxfz07mld6e, {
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
		}, "152krr00"));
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
		return interned("7ba5ed0dn5m87", () => create1flkcgf0md7i98(intersection5jwuws0xjxxjq, {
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
		}, "1511jvs1"));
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
		return interned("xz3m1r0jd25cm", () => create1flkcgf0md7i98(intersectioniyqz4r1hg6yiv, {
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
		}, "aqxpf0y0"));
	})() : created2;
});
function getArkTypeSchema() {
	get0();
	get1();
	return get2();
}
// ../schemas/libraries/@ark/aot/download/introspectable.ts
getArkTypeSchema().assert({});
