// ../schemas/libraries/@ark/aot/compiled/chunk-52ZDHHN2-Btvf9qoJ.mjs
var hasDomain = (data, kind) => domainOf(data) === kind;
var domainOf = (data) => {
	const builtinType = typeof data;
	return builtinType === "object" ? data === null ? "null" : "object" : builtinType === "function" ? "object" : builtinType;
};
var defineProperty = /* @__PURE__ */ (() => Object.defineProperty)();
var setPrototypeOf = /* @__PURE__ */ (() => Object.setPrototypeOf)();
var dateGetTime = /* @__PURE__ */ (() => Date.prototype.getTime)();
var isValidDate = (date) => {
	try {
		return !Number.isNaN(date.getTime === dateGetTime ? date.getTime() : dateGetTime.call(date));
	} catch {
		return false;
	}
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
// ../schemas/libraries/@ark/aot/compiled/index.mjs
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
var created0;
var created1;
var created2;
const get0 = (() => {
	return created0 === void 0 ? created0 = (() => {
		fixConfig();
		return interned("lzg2og17t295h", () => create5lkklb13t0n74(intersectionxowcvx18313e4, "1u1etut0"));
	})() : created0;
});
const get1 = (() => {
	return created1 === void 0 ? created1 = (() => {
		fixConfig();
		return interned("12h8p7u1en7gyi", () => create5lkklb13t0n74(intersection15r4niu1u96siu, "i0c2yx0k"));
	})() : created1;
});
const get2 = (() => {
	return created2 === void 0 ? created2 = (() => {
		fixConfig();
		return interned("ryn74b0lzc9bb", () => create5lkklb13t0n74(intersection10gcor80ta04rv, "6qjajc18"));
	})() : created2;
});
function getArkTypeSchema() {
	get0();
	get1();
	return get2();
}
// ../schemas/libraries/@ark/aot/download/index.ts
getArkTypeSchema().assert({});
