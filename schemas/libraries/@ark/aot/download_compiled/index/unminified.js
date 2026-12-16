// ../schemas/libraries/@ark/aot/compiled/chunk-6PTB7GHJ-b62f9f71.mjs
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
// ../schemas/libraries/@ark/aot/compiled/index.mjs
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
var created0;
var created1;
var created2;
const get0 = (() => {
	return created0 === void 0 ? created0 = (() => {
		fixConfig();
		return interned("k3imbj1ybzgh4", () => create5lkklb13t0n74(intersection1oroxfz07mld6e, "152krr00"));
	})() : created0;
});
const get1 = (() => {
	return created1 === void 0 ? created1 = (() => {
		fixConfig();
		return interned("n0renv088lnnv", () => create5lkklb13t0n74(intersection5jwuws0xjxxjq, "1511jvs1"));
	})() : created1;
});
const get2 = (() => {
	return created2 === void 0 ? created2 = (() => {
		fixConfig();
		return interned("15jezue1cpectr", () => create5lkklb13t0n74(intersectioniyqz4r1hg6yiv, "aqxpf0y0"));
	})() : created2;
});
function getArkTypeSchema() {
	get0();
	get1();
	return get2();
}
// ../schemas/libraries/@ark/aot/download/index.ts
getArkTypeSchema().assert({});
