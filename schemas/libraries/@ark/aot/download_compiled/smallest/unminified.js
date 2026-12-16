// ../schemas/libraries/@ark/aot/compiled/smallest/chunk-6PTB7GHJ-7495f965.mjs
var hasDomain = (data, kind) => domainOf(data) === kind;
var domainOf = (data) => {
	const builtinType = typeof data;
	return builtinType === "object" ? data === null ? "null" : "object" : builtinType === "function" ? "object" : builtinType;
};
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
var defineProperty = /* @__PURE__ */ (() => Object.defineProperty)();
var setPrototypeOf = /* @__PURE__ */ (() => Object.setPrototypeOf)();
var summaryOf = (0, (issues) => {
	let out = "";
	for (let i = 0; i < issues.length; i++) {
		const issue = issues[i];
		const { path, expected, code, message } = issue;
		const w = written[i];
		const before = out;
		let keys;
		let j = path.length;
		let hit = !(issue._l !== void 0 || issue._n !== void 0) && w?.[4] === out && w[2] === code && w[1] === expected && w[3] === message && (keys = w[0]).length === j;
		for (let key; hit && j--;) hit = typeof (key = path[j]) === "number" ? key === keys[j] : keys[j] === key;
		if (hit) out = w[5];
		else {
			out += (i ? "\n" : "") + issueLineOf(issue);
			if (i < 64 && !(issue._l !== void 0 || issue._n !== void 0)) written[i] = [
				path.slice(),
				expected,
				code,
				message,
				before,
				out
			];
		}
	}
	return out;
});
var jsonIssueOf = (0, (issue) => ({
	code: issue.code,
	path: issue.path.map((k) => typeof k === "symbol" ? String(k) : k),
	...issue.expected !== void 0 && { expected: issue.expected },
	message: issue.message ?? messageOf(issue),
	...issue.errors?.length && { errors: issue.errors.map(jsonIssueOf) }
}));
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
var definedIssues;
var definedThrown;
var thrownErrorClass = () => definedThrown ??= class TraversalError extends Error {
	constructor(errors) {
		super(errors.summary);
		this.name = "TraversalError";
		defineProperty(this, "arkErrors", { value: errors });
	}
};
var issueLineOf = (0, (issue) => {
	if (issue._l !== void 0) return issue._l;
	const path = pathOf(issue);
	const msg = issue.message;
	if (msg !== void 0) {
		const defaultMessage = messageOf(issue);
		if (isLabeledIssue(issue, msg, defaultMessage)) return labeledPathOf(issue) + msg;
		if (path && !(msg === "is invalid" && issue.expected === "valid") && !msg.startsWith(defaultMessage)) return path + ": " + msg;
	}
	return (path && path + " ") + (msg ?? messageOf(issue));
});
var messageOf = ({ code, expected }) => expected !== void 0 ? "must be " + expected + (code === "required" ? " (was missing)" : "") : code === "required" ? "is missing" : "is invalid";
var pathOf = (issue) => issue.path.reduce((out, k) => typeof k === "number" ? out + "[" + k + "]" : !isIdent(String(k)) ? out + `[${JSON.stringify(k) ?? String(k)}]` : (out && out + ".") + String(k), "");
var written = [];
var isIdent = (k) => {
	let i = k.length;
	while (i--) {
		const c = k.charCodeAt(i);
		const l = c | 32;
		if (!(l > 96 && l < 123 || c === 36 || c === 95 || i && c > 47 && c < 58)) return false;
	}
	return k > "";
};
var isLabeledIssue = (issue, message, defaultMessage) => {
	if (issue._n !== void 0) return true;
	const meta = issue.code === "required" ? issue.valueMeta : issue.meta;
	if (typeof meta?.label === "string" && meta.message === void 0 && message.startsWith(meta.label + " ")) return true;
	return !("data" in issue) && (issue.expected !== void 0 || issue.code === "required") && message.length > defaultMessage.length + 1 && (message.endsWith(" " + defaultMessage) || message.includes(" " + defaultMessage + " "));
};
function issuesClass() {
	if (definedIssues) return definedIssues;
	return definedIssues = class ArkErrors {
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
			return this.failFast;
		}
		_k(apply, data, key, ...missing) {
			this._p.push(key);
			var stops = (stops = data[key]) === void 0 && missing.length && !(key in data) ? this._e(data, "required", ...missing) : !apply(stops, this);
			this._p.pop();
			return stops;
		}
		get summary() {
			return summaryOf(this._);
		}
		summaryIn(locale) {
			if (locale !== void 0) throw Error(typeof locale !== "object" || !locale || Array.isArray(locale) ? "Expected a Locale object" : "import \"arktype/i18n\" to write errors in locales other than en");
			return summaryOf(this._);
		}
		throw() {
			throw new (thrownErrorClass())(this);
		}
		toJSON() {
			return serializableIssues(this._).map(jsonIssueOf);
		}
		toString() {
			return summaryOf(this._);
		}
		[Symbol.iterator]() {
			return serializableIssues(this._).values();
		}
	};
}
var throwOnDefault = (errors) => errors.throw();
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
var failsWith = ((ctx, data, code, expected, message, text) => !ctx?._e || ctx._e(data, code, expected, message, text));
var unreadErrors = (apply, data, onFail, Ctx = issuesClass()) => {
	data = new (unreadOf(Ctx))(data, 0, apply);
	return onFail ? onFail(data) : data;
};
var failsKeyWith = (ctx, data, key, code, expected, missing) => !ctx?._e || ctx._k((value, ctx2) => !ctx2._e(value, code, expected), data, key, missing ?? expected);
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
var failsIn = ((ctx, apply, data, key, ...missing) => ctx?._e ? ctx._k(apply, data, key, ...missing) : !apply(data[key]));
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
// ../schemas/libraries/@ark/aot/compiled/smallest/index.mjs
var plainUrl = /^https?:\/\/[a-z]+(?:\.[a-z]+){0,2}(?:[#/?]|$)/;
var isParsableUrlFallback = (s) => s.includes(":") && URL.canParse(s);
var isParsableUrl = ((s) => plainUrl.test(s) || isParsableUrlFallback(s));
const intersectionh9ugcf1xe49ckAllows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (data.length > 100 && failsWith(ctx, data, "maxLength", "at most 100 characters")) return false;
	if (data.length < 1 && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
const intersection12itr3j1y72oh9Allows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	return !!isParsableUrl(data) || !failsWith(ctx, data, "predicate", "a URL string");
};
const intersectionbjpydp1oi3uafAllows = (data, ctx) => {
	if (!(Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && isValidDate(data.created) || !failsKeyWith(ctx, data, "created", "proto", "a Date")) && !failsIn(ctx, intersectionh9ugcf1xe49ckAllows, data, "title", "a string") && (data.type === "jpg" || data.type === "png" || !failsKeyWith(ctx, data, "type", "discriminant", "\"jpg\" or \"png\"")) && (Number.isFinite(data.size) || !failsKeyWith(ctx, data, "size", "domain", "a number")) && !failsIn(ctx, intersection12itr3j1y72oh9Allows, data, "url", "a string");
};
const create8pj881mr0b14 = (allows, id, holes = [], configuredOnFail = runtimeConfig.onFail) => {
	const validator = (data, pipedFromCtx, onFail = configuredOnFail) => allows(data) ? data : unreadErrors(allows, data, pipedFromCtx ? (errors) => pipedFromCtx.piped(errors) : onFail);
	validator.assert = freeze((data, pipedFromCtx) => validator(data, pipedFromCtx, throwOnDefault));
	validator.allows = freeze(allows);
	validator["~standard"] = freeze({
		vendor: "arktype",
		version: 1,
		validate: freeze((input, options) => standardValidated(validator, input, options))
	});
	return holdHoles(freeze(validator), id, holes);
};
const intersectionsmy7tv0q8bmupAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 5) && failsWith(ctx, data, "max", "at most 5")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
const intersection22ryq80d6bcj3Allows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (data.length > 1e3 && failsWith(ctx, data, "maxLength", "at most 1000 characters")) return false;
	if (data.length < 1 && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
const intersectionnssqt500seseqAllows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (failsIn(ctx, intersectionbjpydp1oi3uafAllows, data, i)) return false;
	return true;
};
const intersectionjrippk1cxcn9fAllows = (data, ctx) => {
	if (!(Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && !failsIn(ctx, intersectionsmy7tv0q8bmupAllows, data, "stars", "a number") && !failsIn(ctx, intersectionh9ugcf1xe49ckAllows, data, "title", "a string") && !failsIn(ctx, intersection22ryq80d6bcj3Allows, data, "text", "a string") && !failsIn(ctx, intersectionnssqt500seseqAllows, data, "images", "an array");
};
const intersection8texgi0d2pr8pAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 1e4) && failsWith(ctx, data, "max", "at most 10000")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
const intersection1lu60mq1get87wAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 100) && failsWith(ctx, data, "max", "at most 100")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
const unionfh7aom1uzn05tAllows = (data, ctx) => {
	return data === null || (typeof data === "number" ? intersection1lu60mq1get87wAllows(data, ctx) : !failsWith(ctx, data, "discriminant", "a number or null"));
};
const intersection1dxoawi1ez5zr9Allows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 10) && failsWith(ctx, data, "max", "at most 10")) return false;
	if (!(data >= 0) && failsWith(ctx, data, "min", "non-negative")) return false;
	return true;
};
const intersection1w9cra51rbras4Allows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (data.length > 30 && failsWith(ctx, data, "maxLength", "at most 30 characters")) return false;
	if (data.length < 1 && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
const intersectionwtu19s1uq1lkfAllows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (data.length > 500 && failsWith(ctx, data, "maxLength", "at most 500 characters")) return false;
	if (data.length < 1 && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
const intersection1lrtvi0gy9dt1Allows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (failsIn(ctx, intersection1w9cra51rbras4Allows, data, i)) return false;
	return true;
};
const intersection7vmz2f16ghxbuAllows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (failsIn(ctx, intersectionjrippk1cxcn9fAllows, data, i)) return false;
	return true;
};
const intersectiongui5od0uns180Allows = (data, ctx) => {
	if (!(Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && isValidDate(data.created) || !failsKeyWith(ctx, data, "created", "proto", "a Date")) && !failsIn(ctx, intersectionh9ugcf1xe49ckAllows, data, "title", "a string") && !failsIn(ctx, intersection1w9cra51rbras4Allows, data, "brand", "a string") && !failsIn(ctx, intersectionwtu19s1uq1lkfAllows, data, "description", "a string") && !failsIn(ctx, intersection8texgi0d2pr8pAllows, data, "price", "a number") && !failsIn(ctx, unionfh7aom1uzn05tAllows, data, "discount", "a number or null") && !failsIn(ctx, intersection1dxoawi1ez5zr9Allows, data, "quantity", "a number") && !failsIn(ctx, intersection1lrtvi0gy9dt1Allows, data, "tags", "an array") && !failsIn(ctx, intersectionnssqt500seseqAllows, data, "images", "an array") && !failsIn(ctx, intersection7vmz2f16ghxbuAllows, data, "ratings", "an array");
};
const created2 = /* @__PURE__ */ (() => {
	fixConfig();
	return interned("6do85o1mszxa5", () => create8pj881mr0b14(intersectiongui5od0uns180Allows, "aqxpf0y0"));
})();
function getArkTypeSchema() {
	return created2;
}
// ../schemas/libraries/@ark/aot/download/smallest.ts
getArkTypeSchema().assert({});
