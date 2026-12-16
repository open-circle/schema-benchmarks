// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-XMSEXUB7.js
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
var pathAt = (path, key) => {
	if (key !== void 0) path.push(key);
	const copy = path.length === 1 ? [path[0]] : path.length === 2 ? [path[0], path[1]] : path.slice();
	if (key !== void 0) path.pop();
	return copy;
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
var writeInvalidJsonSchemaTargetMessage = (target, targets = supportedJsonSchemaTargets) => {
	const quoted = targets.map((t) => `"${t}"`);
	return `JSONSchema target '${target}' is not supported (must be ${quoted.slice(0, -1).join(", ")} or ${quoted[quoted.length - 1]})`;
};
var validateStandardJsonSchemaTarget = (target) => {
	if (!includes(supportedJsonSchemaTargets, target)) throwParseError(writeInvalidJsonSchemaTargetMessage(target));
	return target;
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-RHNAKTZR.js
var runtimeConfig = {
	jitless: true,
	onFail: null
};
var fixConfig = (() => {
	Object.freeze(runtimeConfig);
});
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-RAUJETK2.js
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
var removedProblemMessage = "problem was removed in 3.0; write message";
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
var throwOnProblem = (input) => {
	if (typeof input === "object" && "problem" in input) throwError(removedProblemMessage);
};
var errorsOf = (ctx) => ctx._errors ??= ctx.createErrors();
var describePredicate = (ctx) => {
	const fn = ctx.predicate ?? ctx.morph;
	return `valid according to ${fn && functionNameOf(fn) || "an anonymous predicate"}`;
};
var pipeApplied = (ctx, node, data) => {
	if (node.allows(data)) return data;
	node.tApply(data, ctx);
	return errorsOf(ctx);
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
var addErrors = (ctx, errors) => {
	if (errors === ctx._errors) return;
	const target = errorsOf(ctx);
	if (target._merge) target._merge(errors, ctx.path);
	else mergeIssues(target, errors, ctx.path);
};
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-6PTB7GHJ.js
var assign = /* @__PURE__ */ (() => Object.assign)();
var freeze = /* @__PURE__ */ (() => Object.freeze)();
var isPrototypeOf = /* @__PURE__ */ (() => Object.prototype.isPrototypeOf)();
var validatorMethods = {
	traverse(data, pipedFromCtx) {
		return this(data, pipedFromCtx, null);
	},
	from(input) {
		return this.assert(input);
	},
	toString() {
		return this.expression !== void 0 ? `Type<${this.expression}>` : "Type";
	}
};
var unreadErrors = (apply, data, onFail, Ctx = issuesClass()) => {
	data = new (unreadOf(Ctx))(data, 0, apply);
	return onFail ? onFail(data) : data;
};
var validatorPrototype = {
	traverse(data, pipedFromCtx) {
		return this(data, pipedFromCtx, null);
	},
	from(input) {
		return this.assert(input);
	},
	toString() {
		return this.expression !== void 0 ? `Type<${this.expression}>` : "Type";
	},
	get assert() {
		return defineValue(this, "assert", (data, pipedFromCtx) => this(data, pipedFromCtx, (errors) => errors.throw()));
	},
	get "~standard"() {
		return defineValue(this, "~standard", {
			vendor: "arktype",
			version: 1,
			validate: (0, (input, options) => {
				const context = options?.libraryOptions?.context;
				const out = context !== void 0 ? inContext(context, () => this(input, void 0, null)) : this(input, void 0, null);
				return definedIssues && out instanceof definedIssues ? {
					issues: out.issues,
					get message() {
						return out.summary;
					}
				} : { value: out };
			})
		});
	},
	withContext() {
		return this;
	}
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
var type = /* @__PURE__ */ freeze({ errors: Issues });
var applyErrors = (apply, data, config, onFail, Ctx) => {
	const ctx = new Ctx(data, config);
	apply(data, ctx);
	const errors = definedIssues && ctx instanceof definedIssues ? ctx : ctx._errors;
	return !errors?.count ? data : onFail ? onFail(errors) : errors;
};
var applyNodeErrors = (node, data, config, onFail, Ctx) => applyErrors(node.tApply, data, config, onFail, Ctx);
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
var unnamed2 = "A value a validator reads";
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
var holesOf = (holder, id, label = unnamed2, kind = "Type") => {
	const created = holesByValue.get(holder);
	if (created?.[0] !== id) return throwError(writeCreationMismatchMessage(label, created ? `another ${kind}` : describeValue(holder), `the ${kind} it was at build`));
	return created[1];
};
var receiverOf = (id, label, kind) => (holder) => holesOf(holder, id, label, kind);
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
var isValidator = (value) => isPrototypeOf.call(validatorMethods, value) || isPrototypeOf.call(validatorPrototype, value);
var describeValue = (value) => isValidator(value) ? Reflect.getOwnPropertyDescriptor(value, "expression") ? String(value) : "a Type" : typeof value === "string" ? JSON.stringify(value) : typeof value === "function" ? "a function" : value !== null && typeof value === "object" ? "an object" : String(value);
var writeCreationMismatchMessage = (label, actual, expected) => `${label} is ${actual}, but was precompiled as ${expected}`;
var bakedJsonSchemaOptionsMessage = `A standalone validator's JSON Schema takes only a target it was built with, and a fallback only where it was built to apply one; set members["toJsonSchema"] true, or build with runtime: "arktype"`;
var deepFreeze = (value) => {
	if (value && typeof value === "object" && !Object.isFrozen(value)) for (const k in freeze(value)) deepFreeze(value[k]);
	return value;
};
export { failsKeyRead as C, runtimeConfig as D, fixConfig as E, baseNameOf as O, failsKeyIn as S, throwOnDefault as T, unreadErrors as _, fallbackThrower as a, addErrors as b, intern as c, own as d, receiverOf as f, type as g, throwJsonSchemaError as h, deepFreeze as i, isValidDate as k, interned as l, standardValidated as m, assign as n, freeze as o, replayedJsonSchema as p, bakedStandardJsonSchema as r, holdHoles as s, applyNodeErrors as t, internedTable as u, Issues as v, pipeApplied as w, failsAtIn as x, Traversal as y };

//# sourceMappingURL=chunk-6PTB7GHJ-04643e22.mjs.map