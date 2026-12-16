// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-XMSEXUB7.js
var hasDomain = (data, kind) => domainOf(data) === kind;
var domainOf = (data) => {
	const builtinType = typeof data;
	return builtinType === "object" ? data === null ? "null" : "object" : builtinType === "function" ? "object" : builtinType;
};
var throwError$1 = (message, ctor = Error) => {
	throw new ctor(message);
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
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/schemaRuntimeLean.js
var throwError = (message, ctor = Error) => {
	throw new ctor(message);
};
var functionNameOf = (fn) => fn.name;
var defineProperty = /* @__PURE__ */ (() => Object.defineProperty)();
var setPrototypeOf = /* @__PURE__ */ (() => Object.setPrototypeOf)();
var defineValue = (o, k, value) => (defineProperty(o, k, {
	value,
	writable: true,
	enumerable: true,
	configurable: true
}), value);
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
var Issues = /* @__PURE__ */ issuesClass();
var issueAt = (path, site, data, key) => {
	let context = site.v ?? site;
	if (key !== void 0) {
		path.push(key);
		if (site.m && !(key in data)) context = site.m;
		else data = data[key];
	}
	const issue = {
		code: context.code,
		path: path.slice(),
		data,
		expected: context.description,
		message: context.x
	};
	context.text?.(issue);
	if (key !== void 0) path.pop();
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
var runtimeConfig = {
	jitless: true,
	onFail: null
};
var fixConfig = (() => {
	Object.freeze(runtimeConfig);
});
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
var failsWith = ((ctx, data, code, expected, message, text) => !ctx?._e || ctx._e(data, code, expected, message, text));
var unreadErrors = (apply, data, onFail, Ctx = issuesClass()) => {
	data = new (unreadOf(Ctx))(data, 0, apply);
	return onFail ? onFail(data) : data;
};
var failsKeyWith = (ctx, data, key, code, expected, missing) => !ctx?._e || ctx._k((value, ctx2) => !ctx2._e(value, code, expected), data, key, missing ?? expected);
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
var type = /* @__PURE__ */ freeze({ errors: Issues });
var failsIn = ((ctx, apply, data, key, ...missing) => ctx?._e ? ctx._k(apply, data, key, ...missing) : !apply(data[key]));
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
	if (created?.[0] !== id) return throwError$1(writeCreationMismatchMessage(label, created ? `another ${kind}` : describeValue(holder), `the ${kind} it was at build`));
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
export { isValidDate as S, addErrors as _, failsWith as a, runtimeConfig as b, intern as c, receiverOf as d, standardValidated as f, Traversal as g, Issues as h, failsKeyWith as i, interned as l, unreadErrors as m, assign as n, freeze as o, type as p, failsIn as r, holdHoles as s, applyNodeErrors as t, internedTable as u, fixConfig as v, throwOnDefault as x, pipeApplied as y };

//# sourceMappingURL=chunk-6PTB7GHJ-7495f965.mjs.map