// ../schemas/libraries/@ark/aot/compiled/smallest/chunk-52ZDHHN2-Bmqo9gWu.mjs
var hasDomain = (data, kind) => domainOf(data) === kind;
var domainOf = (data) => {
	const builtinType = typeof data;
	return builtinType === "object" ? data === null ? "null" : "object" : builtinType === "function" ? "object" : builtinType;
};
var dateGetTime = /* @__PURE__ */ (() => Date.prototype.getTime)();
var isValidDate = (date) => {
	try {
		return !Number.isNaN(date.getTime === dateGetTime ? date.getTime() : dateGetTime.call(date));
	} catch {
		return false;
	}
};
var defineProperty = /* @__PURE__ */ (() => Object.defineProperty)();
var failsKey = (ctx, data, key, code, expected, missing = expected) => ctx._k((value, ctx2) => !ctx2._e(value, code, expected), data, key, missing);
var Issues = class ArkErrors {
	_ = [];
	_p = [];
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
		return this._.map(issueLineOf).join("\n");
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
	toString() {
		return this.summary;
	}
	[Symbol.iterator]() {
		return this.issues[Symbol.iterator]();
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
var foundErrors = (apply, data, onFail, Ctx = Issues) => {
	const errors = new Ctx();
	apply(data, errors);
	if (!errors._.length) errors._e(data, "predicate", "valid", "is invalid");
	return onFail ? onFail(errors) : errors;
};
var throwOnDefault = (errors) => errors.throw();
var identMatcher = /^[$_a-z][\w$]*$/i;
var pathOf = (issue) => {
	let path = "";
	for (const k of issue.path) path += typeof k === "number" ? `[${k}]` : !identMatcher.test(String(k)) ? `[${JSON.stringify(k) ?? String(k)}]` : (path && ".") + String(k);
	return path;
};
var isLabeledIssue = (issue, message, defaultMessage) => {
	if (issue._n !== void 0) return true;
	const meta = issue.code === "required" ? issue.valueMeta : issue.meta;
	if (typeof meta?.label === "string" && meta.message === void 0 && message.startsWith(meta.label + " ")) return true;
	return !("data" in issue) && (issue.expected !== void 0 || issue.code === "required") && message.length > defaultMessage.length + 1 && (message.endsWith(" " + defaultMessage) || message.includes(" " + defaultMessage + " "));
};
var issueLineOf = (issue) => {
	if (issue._l !== void 0) return issue._l;
	const path = pathOf(issue);
	if (issue.message !== void 0) {
		const defaultMessage = messageOf(issue);
		if (isLabeledIssue(issue, issue.message, defaultMessage)) return labeledPathOf(issue) + issue.message;
		if (path && !(issue.message === "is invalid" && issue.expected === "valid") && !issue.message.startsWith(defaultMessage)) return path + ": " + issue.message;
	}
	const message = issue.message ?? messageOf(issue);
	return path ? path + " " + message : message;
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
var runtimeConfig = {
	jitless: true,
	onFail: null
};
var fixConfig = (() => {
	Object.freeze(runtimeConfig);
});
var freeze = /* @__PURE__ */ (() => Object.freeze)();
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
var failsWith = ((ctx, ...failure) => !ctx?._e || ctx._e(...failure));
var failsKeyWith = ((ctx, ...failure) => !ctx?._e || failsKey(ctx, ...failure));
var failsIn = ((ctx, apply, data, key, ...missing) => ctx?._e ? ctx._k(apply, data, key, ...missing) : !apply(data[key]));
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
// ../schemas/libraries/@ark/aot/compiled/smallest/index.mjs
var plainUrl = /^https?:\/\/[a-z]+(?:\.[a-z]+)*(?:[#/?]|$)/;
var isParsableUrl = ((s) => plainUrl.test(s) || s.includes(":") && URL.canParse(s));
const intersection1dh1f9u0hsf1ixAllows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (!(data.length <= 100) && failsWith(ctx, data, "maxLength", "at most 100 characters")) return false;
	if (!(data.length >= 1) && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
const intersection1ctjwh41yxr4y6Allows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	return predicatewt96k60pvcrujAllows(data, ctx);
};
const predicatewt96k60pvcrujAllows = (data, ctx) => {
	return !!isParsableUrl(data, ctx) || !failsWith(ctx, data, "predicate", "a URL string");
};
const unions8k9ib041ec5tAllows = (data, ctx) => {
	switch (data) {
		case "jpg":
		case "png": return true;
	}
	return !failsWith(ctx, data, "discriminant", "\"jpg\" or \"png\"");
};
const intersection177p9ae1iuupfsAllows = (data, ctx) => {
	if (!(data instanceof Object || Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && isValidDate(data.created) || !failsKeyWith(ctx, data, "created", "proto", "a Date")) && !failsIn(ctx, intersection1dh1f9u0hsf1ixAllows, data, "title", "a string") && (data.type === "jpg" || data.type === "png" || !failsIn(ctx, unions8k9ib041ec5tAllows, data, "type", "\"jpg\" or \"png\"")) && (Number.isFinite(data.size) || !failsKeyWith(ctx, data, "size", "domain", "a number")) && !failsIn(ctx, intersection1ctjwh41yxr4y6Allows, data, "url", "a string");
};
const create1nb2lgz0p1vb58 = (allows, id, holes = [], configuredOnFail = runtimeConfig.onFail) => {
	const validator = (data, pipedFromCtx, onFail = configuredOnFail) => allows(data) ? data : foundErrors(allows, data, pipedFromCtx ? (errors) => pipedFromCtx.piped(errors) : onFail);
	validator.assert = freeze((data, pipedFromCtx) => validator(data, pipedFromCtx, throwOnDefault));
	validator.allows = freeze(allows);
	validator["~standard"] = freeze({
		vendor: "arktype",
		version: 1,
		validate: freeze((input, options) => standardValidated(validator, input, options))
	});
	return holdHoles(freeze(validator), id, holes);
};
const intersection7711831a87o8xAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 5) && failsWith(ctx, data, "max", "at most 5")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
const intersection1iks8g81py0iwjAllows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (!(data.length <= 1e3) && failsWith(ctx, data, "maxLength", "at most 1000 characters")) return false;
	if (!(data.length >= 1) && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
const intersectionvmu9ut111444zAllows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (failsIn(ctx, intersection177p9ae1iuupfsAllows, data, i)) return false;
	return true;
};
const intersectionm6ek1i0flynkwAllows = (data, ctx) => {
	if (!(data instanceof Object || Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && !failsIn(ctx, intersection7711831a87o8xAllows, data, "stars", "a number") && !failsIn(ctx, intersection1dh1f9u0hsf1ixAllows, data, "title", "a string") && !failsIn(ctx, intersection1iks8g81py0iwjAllows, data, "text", "a string") && !failsIn(ctx, intersectionvmu9ut111444zAllows, data, "images", "an array");
};
const intersectionpmynkf1f9h92rAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 1e4) && failsWith(ctx, data, "max", "at most 10000")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
const intersection1ghp98x1dn2panAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 100) && failsWith(ctx, data, "max", "at most 100")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
const union13kvbxr0bysapfAllows = (data, ctx) => {
	return data === null || (typeof data === "number" ? intersection1ghp98x1dn2panAllows(data, ctx) : !failsWith(ctx, data, "discriminant", "a number or null"));
};
const intersection1wbbiq0kg9qu6Allows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 10) && failsWith(ctx, data, "max", "at most 10")) return false;
	if (!(data >= 0) && failsWith(ctx, data, "min", "non-negative")) return false;
	return true;
};
const intersection3qrzkp0pajhw4Allows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (!(data.length <= 30) && failsWith(ctx, data, "maxLength", "at most 30 characters")) return false;
	if (!(data.length >= 1) && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
const intersection1jtu29d0z97q4uAllows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (!(data.length <= 500) && failsWith(ctx, data, "maxLength", "at most 500 characters")) return false;
	if (!(data.length >= 1) && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
const intersection1npla1401wtly0Allows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (!intersection3qrzkp0pajhw4Allows(data[i]) && failsIn(ctx, intersection3qrzkp0pajhw4Allows, data, i)) return false;
	return true;
};
const intersection1n8all301u0b10Allows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (failsIn(ctx, intersectionm6ek1i0flynkwAllows, data, i)) return false;
	return true;
};
const intersection1ca6e611l3p06dAllows = (data, ctx) => {
	if (!(data instanceof Object || Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && isValidDate(data.created) || !failsKeyWith(ctx, data, "created", "proto", "a Date")) && !failsIn(ctx, intersection1dh1f9u0hsf1ixAllows, data, "title", "a string") && !failsIn(ctx, intersection3qrzkp0pajhw4Allows, data, "brand", "a string") && !failsIn(ctx, intersection1jtu29d0z97q4uAllows, data, "description", "a string") && !failsIn(ctx, intersectionpmynkf1f9h92rAllows, data, "price", "a number") && !failsIn(ctx, union13kvbxr0bysapfAllows, data, "discount", "a number or null") && !failsIn(ctx, intersection1wbbiq0kg9qu6Allows, data, "quantity", "a number") && !failsIn(ctx, intersection1npla1401wtly0Allows, data, "tags", "an array") && !failsIn(ctx, intersectionvmu9ut111444zAllows, data, "images", "an array") && !failsIn(ctx, intersection1n8all301u0b10Allows, data, "ratings", "an array");
};
const created2 = /* @__PURE__ */ (() => {
	fixConfig();
	return interned("yq03ay0tu7xhl", () => create1nb2lgz0p1vb58(intersection1ca6e611l3p06dAllows, "6qjajc18"));
})();
function getArkTypeSchema() {
	return created2;
}
// ../schemas/libraries/@ark/aot/download/smallest.ts
getArkTypeSchema().assert({});
