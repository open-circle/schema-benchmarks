// ../node_modules/.pnpm/arktype@3.0.1/node_modules/arktype/out/chunk-R53NOHWF.js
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
var defineValue = (o, k, value) => Object.defineProperty(o, k, {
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
var pathAt = (path, key) => {
	if (key !== void 0) path.push(key);
	const copy = path.length === 1 ? [path[0]] : path.length === 2 ? [path[0], path[1]] : path.slice();
	if (key !== void 0) path.pop();
	return copy;
};
// ../node_modules/.pnpm/arktype@3.0.1/node_modules/arktype/out/chunk-NSPPWOJD.js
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
// ../node_modules/.pnpm/arktype@3.0.1/node_modules/arktype/out/chunk-QXNL4KG5.js
var runtimeConfig = {
	jitless: true,
	onFail: null
};
var fixConfig = (() => {
	Object.freeze(runtimeConfig);
});
// ../node_modules/.pnpm/arktype@3.0.1/node_modules/arktype/out/chunk-H27QGYLT.js
var refuseLocale = (locale) => {
	if (locale === void 0) return;
	if (typeof locale !== "object" || locale === null || Array.isArray(locale)) throw Error("Expected a Locale object");
	throw Error("import \"arktype/i18n\" to write errors in locales other than en");
};
var failsKey = (ctx, data, key, code, expected, missing = expected) => ctx._k((value, ctx2) => !ctx2._e(value, code, expected), data, key, missing);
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
	_k(apply, data, key, ...missing) {
		this._p.push(key);
		const stops = missing.length && !(key in data) ? this._e(data, "required", ...missing) : !apply(data[key], this);
		this._p.pop();
		return stops;
	}
	get summary() {
		let summary = "";
		for (const issue of this._) summary += (summary && "\n") + issueLineOf(issue);
		return summary;
	}
	summaryIn(locale) {
		refuseLocale(locale);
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
	return issues.toJSON ? issues : Object.defineProperty(issues, "toJSON", issuesToJson);
};
var issuesOf = (apply, data, errors) => {
	apply(data, errors);
	if (!errors._.length) errors._e(data, "predicate", "valid", "is invalid");
	return errors._;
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
var codedIssue = (issue) => Object.defineProperty(issue, "_c", { value: 2 });
var notedAs = (issue, copy) => issue._n !== void 0 ? labeledIssue(copy, issue._n) : issue._c ? codedIssue(copy) : copy;
var movedIssue = (issue, path) => notedAs(issue, {
	code: issue.code,
	path,
	data: issue.data,
	expected: issue.expected,
	message: issue.message
});
var pathOf = (issue) => {
	let path = "";
	for (const k of issue.path) path += typeof k === "number" ? `[${k}]` : !/^[$_a-z][\w$]*$/i.test(String(k)) ? `[${JSON.stringify(k) ?? String(k)}]` : (path && ".") + String(k);
	return path;
};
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
	return issue._l !== void 0 ? issue._l : isLabeledIssue(issue, message, defaultMessage) ? labeledPathOf(issue) + message : path ? path + (!(message === "is invalid" && issue.expected === "valid") && !message.startsWith(defaultMessage) ? ": " : " ") + message : message;
};
var messageOf = (issue) => issue.expected !== void 0 ? "must be " + issue.expected + (issue.code === "required" ? " (was missing)" : "") : issue.code === "required" ? "is missing" : "is invalid";
var ThrownIssues = /* @__PURE__ */ (() => class TraversalError extends Error {
	constructor(errors) {
		super(errors.summary);
		this.name = "TraversalError";
		Object.defineProperty(this, "arkErrors", { value: errors });
	}
})();
var labeledIssue = (issue, label) => Object.defineProperty(issue, "_n", {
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
	_k(apply, data, key, ...missing) {
		this.path.push(key);
		const value = data[key];
		const stops = value === void 0 && missing.length && !(key in data) ? this._e(data, "required", ...missing) : !apply(value, this);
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
var withContextOf$1 = (t, context) => {
	const standard = t["~standard"];
	return Object.assign((data) => inContext(context, () => t(data)), {
		assert: (data) => inContext(context, () => t.assert(data)),
		allows: (data) => inContext(context, () => t.allows(data)),
		"~standard": Object.defineProperties({}, {
			...Object.getOwnPropertyDescriptors(standard),
			validate: {
				value: (value, options) => inContext(context, () => standard.validate(value, options)),
				enumerable: true
			}
		})
	});
};
var addErrors = (ctx, errors) => {
	if (errors === ctx._errors) return;
	const target = errorsOf(ctx);
	if (target._merge) target._merge(errors, ctx.path);
	else mergeIssues(target, errors, ctx.path);
};
// ../node_modules/.pnpm/arktype@3.0.1/node_modules/arktype/out/chunk-YDF7EYRN.js
var assign = /* @__PURE__ */ (() => Object.assign)();
var freeze = /* @__PURE__ */ (() => Object.freeze)();
var setPrototypeOf = /* @__PURE__ */ (() => Object.setPrototypeOf)();
var Validator = class {
	traverse(data, pipedFromCtx) {
		return this(data, pipedFromCtx, null);
	}
	from(input) {
		return this.assert(input);
	}
	toString() {
		return this.expression !== void 0 ? `Type<${this.expression}>` : "Type";
	}
};
var getOwnPropertyDescriptors = /* @__PURE__ */ (() => Object.getOwnPropertyDescriptors)();
var own = (validator, attributes) => Object.defineProperties(validator, getOwnPropertyDescriptors(attributes));
var failureMessage = {
	get() {
		return this._s();
	},
	enumerable: true
};
var failureToJson = {
	value() {
		return {
			issues: this._s(true),
			message: this._s()
		};
	},
	writable: true,
	configurable: true
};
var standardResultOf = (out) => {
	if (!(out instanceof Issues)) return { value: out };
	const issues = out.issues;
	return Object.defineProperty(Object.defineProperty(Object.defineProperty({ issues }, "_s", {
		value: (json) => json ? typeof out.toJSON === "function" ? out.toJSON() : issues.toJSON() : out.summary,
		writable: true
	}), "message", failureMessage), "toJSON", failureToJson);
};
var withContextOf = (validator, context) => withContextOf$1(validator, context);
var standardValidated = (validator, input, options) => {
	const context = options?.libraryOptions?.context;
	return standardResultOf(context !== void 0 ? inContext(context, () => validator(input, void 0, null)) : validator(input, void 0, null));
};
var standardOf = (validator, attributes) => freeze({
	vendor: "arktype",
	version: 1,
	validate: freeze((input, options) => standardValidated(validator, input, options)),
	...attributes["~standard"]
});
var createValidatorWith = ((make, parts, id, attributes = { meta: emptyMeta }, holes) => {
	const validator = setPrototypeOf(make(parts, attributes.meta.onFail ?? runtimeConfig.onFail), freeze(Validator.prototype));
	validator.assert = freeze((data, pipedFromCtx) => validator(data, pipedFromCtx, throwOnDefault));
	own(validator, attributes);
	validator.allows = freeze(parts[0]);
	validator["~standard"] = standardOf(validator, attributes);
	validator.withContext = freeze((context) => withContextOf(validator, context));
	return holdHoles(freeze(validator), id, holes);
});
var pipedInto = (ctx) => (errors) => ctx.piped(errors);
var callingRootApply = (([, rootApply], configuredOnFail) => ((data, ...args) => !args.length ? rootApply(data, configuredOnFail) : args[0] ? rootApply(data, pipedInto(args[0])) : rootApply(data, args[1] === void 0 ? configuredOnFail : args[1])));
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
	const errors = ctx instanceof Issues ? ctx : ctx._errors;
	return !errors?.count ? data : onFail ? onFail(errors) : errors;
};
var applyNodeErrors = (node, data, config, onFail, Ctx) => applyErrors(node.tApply, data, config, onFail, Ctx);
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
var unreadCallErrors = (apply, data, args, onFail, Ctx = Issues) => {
	const errors = new (unreadOf(Ctx))(data, 0, apply);
	if (args.length) {
		if (args[0]) return args[0].piped(errors);
		if (args[1] !== void 0) onFail = args[1];
	}
	return onFail ? onFail(errors) : errors;
};
var emptyMeta = /* @__PURE__ */ freeze({});
var unnamed2 = "A value a validator reads";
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
var holesOf = ((holder, id, label = unnamed2, kind = "Type") => {
	const created = holesByValue.get(holder);
	if (created?.[0] !== id) return throwError(writeCreationMismatchMessage(label, created ? `another ${kind}` : describeValue(holder), `the ${kind} it was at build`));
	return created[1];
});
var receiverOf = ((id, label, kind) => ((holder) => holesOf(holder, id, label, kind)));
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
var isValidator = (value) => value instanceof Validator;
var describeValue = (value) => isValidator(value) ? Reflect.getOwnPropertyDescriptor(value, "expression") ? String(value) : "a Type" : typeof value === "string" ? JSON.stringify(value) : typeof value === "function" ? "a function" : value !== null && typeof value === "object" ? "an object" : String(value);
var writeCreationMismatchMessage = (label, actual, expected) => `${label} is ${actual}, but was precompiled as ${expected}`;
var bakedJsonSchemaOptionsMessage = `A standalone validator's JSON Schema takes only a target it was built with, and a fallback only where it was built to apply one; set members["toJsonSchema"] true, or build with runtime: "arktype"`;
var deepFreeze = (value) => {
	if (value && typeof value === "object" && !Object.isFrozen(value)) for (const k in freeze(value)) deepFreeze(value[k]);
	return value;
};
// ../node_modules/.pnpm/arktype@3.0.1/node_modules/arktype/out/chunk-HHY5LDF7.js
var plainUrl = /^[Hh][Tt]{2}[Pp][Ss]?:\/\/(?:[\dA-Za-z]+(?:-[\dA-Za-z]+)*\.)*[A-Za-z]+(?::\d{1,4})?(?:[#/?]|$)/;
var isParsableUrl = ((s) => plainUrl.test(s) || s.includes(":") && URL.canParse(s));
// \0~arktype/domain1mu881r0ab445z
const domain1mu881r0ab445z = [function(data, ctx) {
	return typeof data === "bigint";
}, function(data, ctx) {
	return typeof data === "bigint" || !ctx._e(data, "domain", "a bigint");
}];
const domain1mu881r0ab445zNode = /* @__PURE__ */ (() => freeze({
	tApply: domain1mu881r0ab445z[1],
	allows: domain1mu881r0ab445z[0]
}))();
// \0~arktype/domainwf1rf311hsq3l
const domainwf1rf311hsq3l = [function(data, ctx) {
	return typeof data === "string";
}, function(data, ctx) {
	return typeof data === "string" || !ctx._e(data, "domain", "a string");
}];
const domainwf1rf311hsq3lNode = /* @__PURE__ */ (() => freeze({
	tApply: domainwf1rf311hsq3l[1],
	allows: domainwf1rf311hsq3l[0]
}))();
// \0~arktype/localzl1nvi0e7d86j
const localzl1nvi0e7d86j = ({ 0: domainwf1rf311hsq3lAllows, 1: domainwf1rf311hsq3lApply }, ...refs) => {
	const morph1undq4r1i1yt4rR0 = refs[0];
	const morph1undq4r1i1yt4rR1 = refs[1];
	const morph1undq4r1i1yt4rR2 = refs[2];
	const morph1undq4r1i1yt4rR3 = refs[3];
	const morph1undq4r1i1yt4rR4 = refs[4];
	const morph1undq4r1i1yt4rAllows = function(data, ctx) {
		return domainwf1rf311hsq3lAllows(data);
	};
	const morph1undq4r1i1yt4rApply = function(data, ctx) {
		return domainwf1rf311hsq3lApply(data, ctx);
	};
	const morph1undq4r1i1yt4rTransform = function(data, ctx) {
		"use strict";
		const morphed1 = morph1undq4r1i1yt4rR0(data);
		if (morphed1 instanceof morph1undq4r1i1yt4rR1) {
			morph1undq4r1i1yt4rR2(ctx, morphed1);
			return data;
		}
		const morphed2 = morph1undq4r1i1yt4rR3(ctx, morph1undq4r1i1yt4rR4, morphed1);
		if (ctx._errors !== void 0 && morphed2 === ctx._errors) return data;
		return morphed2;
	};
	return [
		morph1undq4r1i1yt4rAllows,
		morph1undq4r1i1yt4rApply,
		morph1undq4r1i1yt4rTransform
	];
};
// \0~arktype/expression6s43py1ajk3lh
const expression6s43py1ajk3lh = (() => {
	return "(In: string) => To<bigint>";
});
// \0~arktype/schemad6i26c0xdzgq3
const schemad6i26c0xdzgq3 = () => {
	return {
		"code": "domain",
		"base": {},
		"domain": "bigint"
	};
};
// \0~arktype/apply106evgj07p5a3x
const apply106evgj07p5a3x = ((node, allows = node.allows, tTransform = node.tTransform) => {
	return function RootApply(data, onFail) {
		if (!allows(data)) return applyNodeErrors(node, data, runtimeConfig, onFail, Traversal);
		const ctx = new Traversal(data, runtimeConfig);
		const result = tTransform(data, ctx);
		return ctx.hasError() ? ctx.fin(onFail) : result;
	};
});
// \0~arktype/receive109kunr1eh46md
const receive109kunr1eh46md = /* @__PURE__ */ receiverOf("1bv1vc81", "`bigintStringCodec`");
// \0~arktype/local1dxw9dp1nkqkb0
const local1dxw9dp1nkqkb0 = ({ 0: domain1mu881r0ab445zAllows, 1: domain1mu881r0ab445zApply }, ...refs) => {
	const morphqiy00c1yso0jjR0 = refs[0];
	const morphqiy00c1yso0jjR1 = refs[1];
	const morphqiy00c1yso0jjR2 = refs[2];
	const morphqiy00c1yso0jjR3 = refs[3];
	const morphqiy00c1yso0jjR4 = refs[4];
	const morphqiy00c1yso0jjAllows = function(data, ctx) {
		return domain1mu881r0ab445zAllows(data);
	};
	const morphqiy00c1yso0jjApply = function(data, ctx) {
		return domain1mu881r0ab445zApply(data, ctx);
	};
	const morphqiy00c1yso0jjTransform = function(data, ctx) {
		"use strict";
		const morphed1 = morphqiy00c1yso0jjR0(data);
		if (morphed1 instanceof morphqiy00c1yso0jjR1) {
			morphqiy00c1yso0jjR2(ctx, morphed1);
			return data;
		}
		const morphed2 = morphqiy00c1yso0jjR3(ctx, morphqiy00c1yso0jjR4, morphed1);
		if (ctx._errors !== void 0 && morphed2 === ctx._errors) return data;
		return morphed2;
	};
	return [
		morphqiy00c1yso0jjAllows,
		morphqiy00c1yso0jjApply,
		morphqiy00c1yso0jjTransform
	];
};
// \0~arktype/expression26rchq0akarlk
const expression26rchq0akarlk = (() => {
	return "(In: bigint) => To<string>";
});
// \0~arktype/16wvtgm1od9hqf
const factory0 = ((p0, p1) => {
	fixConfig();
	return intern(internedTable("izwtfe1ggkftr"), [p0, p1], () => {
		const shape0 = {};
		const json0 = deepFreeze({
			"inverse": "$ark." + baseNameOf(p1),
			"morphs": [
				"string",
				"$ark." + baseNameOf(p0),
				"bigint"
			]
		});
		const jsonSchema0 = fallbackThrower("domain", "Can't convert \"domain\" to JSON Schema. Configure fallback.domain to write it:\n");
		const jsonSchema1 = fallbackThrower("morph", "Can't convert \"morph\" to JSON Schema. Configure fallback.morph to write it:\n");
		const jsonSchema2 = () => ({
			"$schema": "https://json-schema.org/draft/2020-12/schema",
			"type": "string"
		});
		const jsonSchema3 = () => ({
			"$schema": "http://json-schema.org/draft-07/schema#",
			"type": "string"
		});
		const jsonSchema4 = () => ({ "type": "string" });
		const jsonSchema5 = () => ({ "$schema": "https://json-schema.org/draft/2020-12/schema" });
		const jsonSchema6 = () => ({ "$schema": "http://json-schema.org/draft-07/schema#" });
		const jsonSchema7 = () => ({});
		const jsonSchema8 = () => throwJsonSchemaError("domain", "Can't convert \"domain\" to JSON Schema. Configure fallback.domain to write it:\n{\n    code: \"domain\",\n    base: {},\n    domain: \"bigint\"\n}", {
			"code": "domain",
			"base": {},
			"domain": "bigint"
		});
		const jsonSchema9 = (f) => {
			"use strict";
			return {
				"$schema": "https://json-schema.org/draft/2020-12/schema",
				...f("morph", {
					"code": "morph",
					"base": { "type": "string" },
					"out": f("domain", schemad6i26c0xdzgq3(), jsonSchema0)
				}, jsonSchema1)
			};
		};
		const jsonSchema10 = (f) => {
			"use strict";
			return {
				"$schema": "http://json-schema.org/draft-07/schema#",
				...f("morph", {
					"code": "morph",
					"base": { "type": "string" },
					"out": f("domain", schemad6i26c0xdzgq3(), jsonSchema0)
				}, jsonSchema1)
			};
		};
		const jsonSchema11 = (f) => {
			"use strict";
			return { ...f("morph", {
				"code": "morph",
				"base": { "type": "string" },
				"out": f("domain", schemad6i26c0xdzgq3(), jsonSchema0)
			}, jsonSchema1) };
		};
		const traversals0 = localzl1nvi0e7d86j(domainwf1rf311hsq3l, p0, type.errors, addErrors, pipeApplied, domain1mu881r0ab445zNode);
		freeze(assign(shape0, {
			tfs: true,
			tApply: traversals0[1],
			tTransform: traversals0[2],
			allows: traversals0[0]
		}));
		return createValidatorWith(callingRootApply, [shape0.allows, apply106evgj07p5a3x(shape0)], "1bv1vc81", {
			meta: emptyMeta,
			expression: expression6s43py1ajk3lh(),
			description: "a morph from a string to a bigint",
			json: json0,
			toJSON: freeze(() => json0),
			toJsonSchema: replayedJsonSchema(jsonSchema8, [
				jsonSchema8,
				jsonSchema8,
				jsonSchema8
			], [
				jsonSchema9,
				jsonSchema10,
				jsonSchema11,
				jsonSchema9
			]),
			"~standard": { jsonSchema: bakedStandardJsonSchema([
				jsonSchema2,
				jsonSchema3,
				jsonSchema4
			], [
				jsonSchema5,
				jsonSchema6,
				jsonSchema7
			]) }
		}, [p0, p1]);
	});
});
const factory1 = ((p0) => {
	fixConfig();
	const holes0 = receive109kunr1eh46md(p0);
	return intern(internedTable("vbyqkb12o10wa"), [holes0[1], holes0[0]], () => {
		const shape0 = {};
		const json0 = deepFreeze({
			"inverse": "$ark." + baseNameOf(holes0[0]),
			"morphs": [
				"bigint",
				"$ark." + baseNameOf(holes0[1]),
				"string"
			]
		});
		const jsonSchema0 = fallbackThrower("domain", "Can't convert \"domain\" to JSON Schema. Configure fallback.domain to write it:\n");
		const jsonSchema1 = fallbackThrower("morph", "Can't convert \"morph\" to JSON Schema. Configure fallback.morph to write it:\n");
		const jsonSchema2 = () => ({ "$schema": "https://json-schema.org/draft/2020-12/schema" });
		const jsonSchema3 = () => ({ "$schema": "http://json-schema.org/draft-07/schema#" });
		const jsonSchema4 = () => ({});
		const jsonSchema5 = () => ({
			"$schema": "https://json-schema.org/draft/2020-12/schema",
			"type": "string"
		});
		const jsonSchema6 = () => ({
			"$schema": "http://json-schema.org/draft-07/schema#",
			"type": "string"
		});
		const jsonSchema7 = () => ({ "type": "string" });
		const jsonSchema8 = () => throwJsonSchemaError("domain", "Can't convert \"domain\" to JSON Schema. Configure fallback.domain to write it:\n{\n    code: \"domain\",\n    base: {},\n    domain: \"bigint\"\n}", {
			"code": "domain",
			"base": {},
			"domain": "bigint"
		});
		const jsonSchema9 = (f) => {
			"use strict";
			return {
				"$schema": "https://json-schema.org/draft/2020-12/schema",
				...f("morph", {
					"code": "morph",
					"base": f("domain", schemad6i26c0xdzgq3(), jsonSchema0),
					"out": { "type": "string" }
				}, jsonSchema1)
			};
		};
		const jsonSchema10 = (f) => {
			"use strict";
			return {
				"$schema": "http://json-schema.org/draft-07/schema#",
				...f("morph", {
					"code": "morph",
					"base": f("domain", schemad6i26c0xdzgq3(), jsonSchema0),
					"out": { "type": "string" }
				}, jsonSchema1)
			};
		};
		const jsonSchema11 = (f) => {
			"use strict";
			return { ...f("morph", {
				"code": "morph",
				"base": f("domain", schemad6i26c0xdzgq3(), jsonSchema0),
				"out": { "type": "string" }
			}, jsonSchema1) };
		};
		const traversals0 = local1dxw9dp1nkqkb0(domain1mu881r0ab445z, holes0[1], type.errors, addErrors, pipeApplied, domainwf1rf311hsq3lNode);
		freeze(assign(shape0, {
			tfs: true,
			tApply: traversals0[1],
			tTransform: traversals0[2],
			allows: traversals0[0]
		}));
		return createValidatorWith(callingRootApply, [shape0.allows, apply106evgj07p5a3x(shape0)], "1av722b1", {
			meta: emptyMeta,
			expression: expression26rchq0akarlk(),
			description: "a morph from a bigint to a string",
			json: json0,
			toJSON: freeze(() => json0),
			toJsonSchema: replayedJsonSchema(jsonSchema8, [
				jsonSchema8,
				jsonSchema8,
				jsonSchema8
			], [
				jsonSchema9,
				jsonSchema10,
				jsonSchema11,
				jsonSchema9
			]),
			"~standard": { jsonSchema: bakedStandardJsonSchema([
				jsonSchema2,
				jsonSchema3,
				jsonSchema4
			], [
				jsonSchema5,
				jsonSchema6,
				jsonSchema7
			]) }
		}, [holes0[1], holes0[0]]);
	});
});
// \0~arktype/intersection1j56g0c1nt7rlc
const intersection1j56g0c1nt7rlc = [function(data, ctx) {
	return typeof data === "string" && data.length <= 100 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 100) && ctx._e(data, "maxLength", "at most 100 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
// \0~arktype/intersectiont9aj8a1jh80fl
const intersectiont9aj8a1jh80fl = /* @__PURE__ */ (({ 0: intersection1j56g0c1nt7rlcAllows, 1: intersection1j56g0c1nt7rlcApply }, { 0: intersection1rkch9808xkkqnAllows, 1: intersection1rkch9808xkkqnApply }, intersectiont9aj8a1jh80flR0) => {
	const intersectiont9aj8a1jh80flAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && Number.isFinite(data.size) && intersection1j56g0c1nt7rlcAllows(data.title) && (data.type === "jpg" || data.type === "png") && intersection1rkch9808xkkqnAllows(data.url) && data.created instanceof Date && intersectiont9aj8a1jh80flR0(data.created)) return true;
		}
		return false;
	};
	const intersectiont9aj8a1jh80flApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && intersectiont9aj8a1jh80flR0(data.created) || !failsKey(ctx, data, "created", "proto", "a Date")) && !ctx._k(intersection1j56g0c1nt7rlcApply, data, "title", "a string") && (data.type === "jpg" || data.type === "png" || !failsKey(ctx, data, "type", "discriminant", "\"jpg\" or \"png\"")) && (Number.isFinite(data.size) || !failsKey(ctx, data, "size", "domain", "a number")) && !ctx._k(intersection1rkch9808xkkqnApply, data, "url", "a string");
	};
	return [intersectiont9aj8a1jh80flAllows, intersectiont9aj8a1jh80flApply];
})(intersection1j56g0c1nt7rlc, /* @__PURE__ */ ((intersection1rkch9808xkkqnR1) => {
	const intersection1rkch9808xkkqnAllows = function(data, ctx) {
		for (;;) {
			if (!(typeof data === "string")) break;
			if (!predicateodokjt184f7scAllows(data)) break;
			return true;
		}
		return false;
	};
	const intersection1rkch9808xkkqnApply = function(data, ctx) {
		if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
		return predicateodokjt184f7scApply(data, ctx);
	};
	const predicateodokjt184f7scAllows = function(data, ctx) {
		return intersection1rkch9808xkkqnR1(data, ctx);
	};
	const predicateodokjt184f7scApply = function(data, ctx) {
		return !!intersection1rkch9808xkkqnR1(data, ctx) || !ctx._e(data, "predicate", "a URL string");
	};
	return [intersection1rkch9808xkkqnAllows, intersection1rkch9808xkkqnApply];
})(isParsableUrl), isValidDate);
// \0~arktype/apply1jdwk3d07u1v4j
const apply1jdwk3d07u1v4j = (({ 0: allows, 1: apply }, onFail) => {
	return (data, ...args) => allows(data) ? data : unreadCallErrors(apply, data, args, onFail);
});
// \0~arktype/intersectionx3frvc0joxv09
const intersectionx3frvc0joxv09 = [function(data, ctx) {
	return Number.isFinite(data) && data <= 5 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 5) && ctx._e(data, "max", "at most 5")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}];
// \0~arktype/intersection1r2qc71gmo1b8
const intersection1r2qc71gmo1b8 = [function(data, ctx) {
	return typeof data === "string" && data.length <= 1e3 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 1e3) && ctx._e(data, "maxLength", "at most 1000 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
// \0~arktype/intersectionahhcr218r3k6f
const intersectionahhcr218r3k6f = /* @__PURE__ */ (({ 0: intersectiont9aj8a1jh80flAllows, 1: intersectiont9aj8a1jh80flApply }) => {
	const intersectionahhcr218r3k6fAllows = function(data, ctx) {
		for (;;) {
			if (!Array.isArray(data)) break;
			for (let i = 0; i < data.length; i++) if (!intersectiont9aj8a1jh80flAllows(data[i])) return false;
			return true;
		}
		return false;
	};
	const intersectionahhcr218r3k6fApply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (ctx._k(intersectiont9aj8a1jh80flApply, data, i)) return false;
		return true;
	};
	return [intersectionahhcr218r3k6fAllows, intersectionahhcr218r3k6fApply];
})(intersectiont9aj8a1jh80fl);
// \0~arktype/intersection1omst330oq0by3
const intersection1omst330oq0by3 = /* @__PURE__ */ (({ 0: intersectionx3frvc0joxv09Allows, 1: intersectionx3frvc0joxv09Apply }, { 0: intersection1j56g0c1nt7rlcAllows, 1: intersection1j56g0c1nt7rlcApply }, { 0: intersection1r2qc71gmo1b8Allows, 1: intersection1r2qc71gmo1b8Apply }, { 0: intersectionahhcr218r3k6fAllows, 1: intersectionahhcr218r3k6fApply }) => {
	const intersection1omst330oq0by3Allows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && intersectionx3frvc0joxv09Allows(data.stars) && intersection1j56g0c1nt7rlcAllows(data.title) && intersection1r2qc71gmo1b8Allows(data.text) && intersectionahhcr218r3k6fAllows(data.images)) return true;
		}
		return false;
	};
	const intersection1omst330oq0by3Apply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && !ctx._k(intersectionx3frvc0joxv09Apply, data, "stars", "a number") && !ctx._k(intersection1j56g0c1nt7rlcApply, data, "title", "a string") && !ctx._k(intersection1r2qc71gmo1b8Apply, data, "text", "a string") && !ctx._k(intersectionahhcr218r3k6fApply, data, "images", "an array");
	};
	return [intersection1omst330oq0by3Allows, intersection1omst330oq0by3Apply];
})(intersectionx3frvc0joxv09, intersection1j56g0c1nt7rlc, intersection1r2qc71gmo1b8, intersectionahhcr218r3k6f);
// \0~arktype/apply1lytzb81sbihub
const apply1lytzb81sbihub = (({ 0: allows, 1: apply }, onFail) => {
	return (data, ...args) => allows(data) ? data : unreadCallErrors(apply, data, args, onFail);
});
// \0~arktype/intersection16ndv6r04vcw8a
const intersection16ndv6r04vcw8a = [function(data, ctx) {
	return Number.isFinite(data) && data <= 1e4 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 1e4) && ctx._e(data, "max", "at most 10000")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}];
// \0~arktype/union1p4ax8x0vzpnoq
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
// \0~arktype/intersectioniop12g1croezs
const intersectioniop12g1croezs = [function(data, ctx) {
	return Number.isFinite(data) && data <= 10 && data >= 0;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 10) && ctx._e(data, "max", "at most 10")) return false;
	if (!(data >= 0) && ctx._e(data, "min", "non-negative")) return false;
	return true;
}];
// \0~arktype/intersection1ruaa221f5kl1y
const intersection1ruaa221f5kl1y = [function(data, ctx) {
	return typeof data === "string" && data.length <= 30 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 30) && ctx._e(data, "maxLength", "at most 30 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
// \0~arktype/intersection1arwjc51sd19gy
const intersection1arwjc51sd19gy = /* @__PURE__ */ (({ 0: intersection16ndv6r04vcw8aAllows, 1: intersection16ndv6r04vcw8aApply }, { 0: union1p4ax8x0vzpnoqAllows, 1: union1p4ax8x0vzpnoqApply }, { 0: intersectioniop12g1croezsAllows, 1: intersectioniop12g1croezsApply }, { 0: intersection1j56g0c1nt7rlcAllows, 1: intersection1j56g0c1nt7rlcApply }, { 0: intersection1ruaa221f5kl1yAllows, 1: intersection1ruaa221f5kl1yApply }, { 0: intersectionrbpxvy1kdiyvzAllows, 1: intersectionrbpxvy1kdiyvzApply }, { 0: intersection14d9y6n0uxxhu8Allows, 1: intersection14d9y6n0uxxhu8Apply }, { 0: intersectionahhcr218r3k6fAllows, 1: intersectionahhcr218r3k6fApply }, { 0: intersection16mvaaw1x24rmhAllows, 1: intersection16mvaaw1x24rmhApply }, intersection1arwjc51sd19gyR0) => {
	const intersection1arwjc51sd19gyAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && intersection16ndv6r04vcw8aAllows(data.price) && union1p4ax8x0vzpnoqAllows(data.discount) && intersectioniop12g1croezsAllows(data.quantity) && intersection1j56g0c1nt7rlcAllows(data.title) && intersection1ruaa221f5kl1yAllows(data.brand) && intersectionrbpxvy1kdiyvzAllows(data.description) && data.created instanceof Date && intersection1arwjc51sd19gyR0(data.created) && intersection14d9y6n0uxxhu8Allows(data.tags) && intersectionahhcr218r3k6fAllows(data.images) && intersection16mvaaw1x24rmhAllows(data.ratings)) return true;
		}
		return false;
	};
	const intersection1arwjc51sd19gyApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && intersection1arwjc51sd19gyR0(data.created) || !failsKey(ctx, data, "created", "proto", "a Date")) && !ctx._k(intersection1j56g0c1nt7rlcApply, data, "title", "a string") && !ctx._k(intersection1ruaa221f5kl1yApply, data, "brand", "a string") && !ctx._k(intersectionrbpxvy1kdiyvzApply, data, "description", "a string") && !ctx._k(intersection16ndv6r04vcw8aApply, data, "price", "a number") && !ctx._k(union1p4ax8x0vzpnoqApply, data, "discount", "a number or null") && !ctx._k(intersectioniop12g1croezsApply, data, "quantity", "a number") && !ctx._k(intersection14d9y6n0uxxhu8Apply, data, "tags", "an array") && !ctx._k(intersectionahhcr218r3k6fApply, data, "images", "an array") && !ctx._k(intersection16mvaaw1x24rmhApply, data, "ratings", "an array");
	};
	return [intersection1arwjc51sd19gyAllows, intersection1arwjc51sd19gyApply];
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
})(intersection1ruaa221f5kl1y), intersectionahhcr218r3k6f, /* @__PURE__ */ (({ 0: intersection1omst330oq0by3Allows, 1: intersection1omst330oq0by3Apply }) => {
	const intersection16mvaaw1x24rmhAllows = function(data, ctx) {
		for (;;) {
			if (!Array.isArray(data)) break;
			for (let i = 0; i < data.length; i++) if (!intersection1omst330oq0by3Allows(data[i])) return false;
			return true;
		}
		return false;
	};
	const intersection16mvaaw1x24rmhApply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (ctx._k(intersection1omst330oq0by3Apply, data, i)) return false;
		return true;
	};
	return [intersection16mvaaw1x24rmhAllows, intersection16mvaaw1x24rmhApply];
})(intersection1omst330oq0by3), isValidDate);
// \0~arktype/applyiyvy171teemcr
const applyiyvy171teemcr = (({ 0: allows, 1: apply }, onFail) => {
	return (data, ...args) => allows(data) ? data : unreadCallErrors(apply, data, args, onFail);
});
// \0~arktype/expressionvyg7tg07xv9os
const expressionvyg7tg07xv9os = (() => {
	return "{ created: Date, id: number, size: number, title: 1 <= string <= 100, type: \"jpg\" | \"png\", url: string.url }";
});
// \0~arktype/expressionkrn4h51r4697a
const expressionkrn4h51r4697a = (() => {
	return expressionvyg7tg07xv9os() + "[]";
});
// \0~arktype/expression1fohvm00wog0w0
const expression1fohvm00wog0w0 = (() => {
	return "{ id: number, images: " + expressionkrn4h51r4697a() + ", stars: 1 <= number <= 5, text: 1 <= string <= 1000, title: 1 <= string <= 100 }";
});
// \0~arktype/expression1wq9sg50ieoc80
const expression1wq9sg50ieoc80 = (() => {
	return expression1fohvm00wog0w0() + "[]";
});
// \0~arktype/expressionxh1qi613kmxag
const expressionxh1qi613kmxag = (() => {
	return "{ brand: 1 <= string <= 30, created: Date, description: 1 <= string <= 500, discount: 1 <= number <= 100 | null, id: number, images: " + expressionkrn4h51r4697a() + ", price: 1 <= number <= 10000, quantity: 0 <= number <= 10, ratings: " + expression1wq9sg50ieoc80() + ", tags: (1 <= string <= 30)[], title: 1 <= string <= 100 }";
});
// \0~arktype/description5263vv01mnctg
const description5263vv01mnctg = (() => {
	return "{ created: Date, id: number, size: number, title: 1 <= string <= 100, type: \"jpg\" | \"png\", url: string.url }[]";
});
// \0~arktype/description10xcrjv1uk3cgt
const description10xcrjv1uk3cgt = (() => {
	return "{ id: number, images: " + description5263vv01mnctg() + ", stars: 1 <= number <= 5, text: 1 <= string <= 1000, title: 1 <= string <= 100 }[]";
});
// \0~arktype/description11yosge1fpjwt6
const description11yosge1fpjwt6 = (() => {
	return "{ brand: a string and at most 30 characters and non-empty, created: a Date, description: a string and at most 500 characters and non-empty, discount: at least 1 and at most 100 or null, id: a number, images: " + description5263vv01mnctg() + ", price: at least 1 and at most 10000, quantity: non-negative and at most 10, ratings: " + description10xcrjv1uk3cgt() + ", tags: (1 <= string <= 30)[], title: a string and at most 100 characters and non-empty }";
});
// \0~arktype/json10pmd9e0jiaylg
const json10pmd9e0jiaylg = /* @__PURE__ */ (() => deepFreeze({
	"domain": "string",
	"maxLength": 30,
	"minLength": 1
}))();
// \0~arktype/json1ry2maf1crv9mu
const json1ry2maf1crv9mu = /* @__PURE__ */ (() => deepFreeze({
	"key": "created",
	"value": "Date"
}))();
// \0~arktype/json1ozkqxq05xm6mb
const json1ozkqxq05xm6mb = /* @__PURE__ */ (() => deepFreeze({
	"key": "id",
	"value": "number"
}))();
// \0~arktype/jsonprpt4q122keps
const jsonprpt4q122keps = /* @__PURE__ */ (() => deepFreeze({
	"key": "title",
	"value": {
		"domain": "string",
		"maxLength": 100,
		"minLength": 1
	}
}))();
// \0~arktype/json23lvey0nn2v0c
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
// \0~arktype/json1omqj3h1fdm93r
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
// \0~arktype/schema1mjaaoo1var5fr
const schema1mjaaoo1var5fr = () => {
	return {
		"type": "string",
		"maxLength": 30,
		"minLength": 1
	};
};
// \0~arktype/schema16c6utg1413f3z
const schema16c6utg1413f3z = () => {
	return {
		"type": "string",
		"maxLength": 500,
		"minLength": 1
	};
};
// \0~arktype/schema2zq3ko17zycyo
const schema2zq3ko17zycyo = () => {
	return { "anyOf": [{
		"type": "number",
		"maximum": 100,
		"minimum": 1
	}, { "type": "null" }] };
};
// \0~arktype/schemac2r7880770t1z
const schemac2r7880770t1z = () => {
	return {
		"type": "string",
		"maxLength": 100,
		"minLength": 1
	};
};
// \0~arktype/schema1epgbgc1rue64q
const schema1epgbgc1rue64q = () => {
	return {
		"type": "string",
		"enum": ["jpg", "png"]
	};
};
// \0~arktype/schemacdzo9o1gpos1b
const schemacdzo9o1gpos1b = () => {
	return {
		"type": "string",
		"format": "uri"
	};
};
// \0~arktype/schema166y0jr1bdcbyy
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
// \0~arktype/schemaoiu0201lt5kyx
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
// \0~arktype/schema1g3wzt9036z8s3
const schema1g3wzt9036z8s3 = () => {
	return {
		"type": "number",
		"maximum": 1e4,
		"minimum": 1
	};
};
// \0~arktype/schema1tt6o5f1gkygyf
const schema1tt6o5f1gkygyf = () => {
	return {
		"type": "number",
		"maximum": 10,
		"minimum": 0
	};
};
// \0~arktype/schema14f79qp13rwnw9
const schema14f79qp13rwnw9 = () => {
	return {
		"type": "number",
		"maximum": 5,
		"minimum": 1
	};
};
// \0~arktype/schema2wpccl09fg6ik
const schema2wpccl09fg6ik = () => {
	return {
		"type": "string",
		"maxLength": 1e3,
		"minLength": 1
	};
};
// \0~arktype/schema13e76ji1rz88jp
const schema13e76ji1rz88jp = () => {
	return [
		"id",
		"images",
		"stars",
		"text",
		"title"
	];
};
// \0~arktype/schemarygxa105vx4ow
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
// \0~arktype/schema1jg14oc0kc9v36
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
// \0~arktype/schema54ixc908w0qu2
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
// \0~arktype/schemaiug4gn1f93ty6
const schemaiug4gn1f93ty6 = () => {
	return {
		"type": "number",
		"maximum": 100,
		"minimum": 1,
		"nullable": true
	};
};
// \0~arktype/schemanoshdt0nk46zz
const schemanoshdt0nk46zz = () => {
	return {
		"code": "date",
		"base": {}
	};
};
// \0~arktype/132fl1c0p07zb0
var created0;
var created1;
var created2;
const get0 = (() => {
	return created0 === void 0 ? created0 = (() => {
		fixConfig();
		return interned("1bdgeq11xeqwfk", () => createValidatorWith(apply1jdwk3d07u1v4j, intersectiont9aj8a1jh80fl, "y1kp830r"));
	})() : created0;
});
const get1 = (() => {
	return created1 === void 0 ? created1 = (() => {
		fixConfig();
		return interned("fluxfj0y62k7y", () => createValidatorWith(apply1lytzb81sbihub, intersection1omst330oq0by3, "1uckp1i0"));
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
		return interned("1rgkww60gztfqk", () => createValidatorWith(applyiyvy171teemcr, intersection1arwjc51sd19gy, "1sapq4k0", {
			meta: emptyMeta,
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
		}));
	})() : created2;
});
// libraries/arktype/index.ts
function getArkTypeSchema() {
	get0();
	get1();
	return get2();
}
// libraries/@ark/aot/index.ts
const schema = getArkTypeSchema();
fixConfig();
const bigintStringCodec = /* @__PURE__ */ factory0((value) => BigInt(value), (value) => value.toString());
const bigintStringCodecEncoder = factory1(bigintStringCodec);
export { Issues as ArkErrors, bigintStringCodec, bigintStringCodecEncoder, schema };

//# sourceMappingURL=index.mjs.map