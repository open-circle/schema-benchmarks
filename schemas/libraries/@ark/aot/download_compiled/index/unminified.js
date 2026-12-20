// ../schemas/libraries/@ark/aot/compiled/chunk-GFLJ6N4N-dc86f883.mjs
var hasDomain = (data, kind) => domainOf(data) === kind;
var domainOf = (data) => {
	const builtinType = typeof data;
	return builtinType === "object" ? data === null ? "null" : "object" : builtinType === "function" ? "object" : builtinType;
};
var defineProperty = /* @__PURE__ */ (() => Object.defineProperty)();
var setPrototypeOf = /* @__PURE__ */ (() => Object.setPrototypeOf)();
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
// ../schemas/libraries/@ark/aot/compiled/index.mjs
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
const create5lkklb13t0n74 = (({ 0: allows, 1: apply }, id, holes = [], configuredOnFail = runtimeConfig.onFail) => {
	const validator = (data, pipedFromCtx, onFail = configuredOnFail) => allows(data) ? data : unreadErrors(apply, data, pipedFromCtx ? (errors) => pipedFromCtx.piped(errors) : onFail);
	validator.assert = freeze((data, pipedFromCtx) => validator(data, pipedFromCtx, throwOnDefault));
	validator.allows = freeze(allows);
	validator["~standard"] = freeze({
		vendor: "arktype",
		version: 1,
		validate: freeze((input, options) => standardValidated(validator, input, options))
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
var created0;
var created1;
var created2;
const get0 = (() => {
	return created0 === void 0 ? created0 = (() => {
		fixConfig();
		return interned("1azq2uh1qpvpn2", () => create5lkklb13t0n74(intersection2oysn30hvi2vm, "eq2aii08"));
	})() : created0;
});
const get1 = (() => {
	return created1 === void 0 ? created1 = (() => {
		fixConfig();
		return interned("10kxa4c0ktbjzw", () => create5lkklb13t0n74(intersectionb2pm4y0asstat, "1mspwet0"));
	})() : created1;
});
const get2 = (() => {
	return created2 === void 0 ? created2 = (() => {
		fixConfig();
		return interned("qdxw200a0c1rq", () => create5lkklb13t0n74(intersectionhyjrv20733b0i, "1uk8jje0"));
	})() : created2;
});
function getArkTypeSchema() {
	get0();
	get1();
	return get2();
}
// ../schemas/libraries/@ark/aot/download/index.ts
getArkTypeSchema().assert({});
