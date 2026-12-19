// ../node_modules/.pnpm/@railway-ts+pipelines@0.17.1_typescript@7.1.2/node_modules/@railway-ts/pipelines/dist/option-DA5ojBZm.mjs
/**
* Whether an answer settles later: a value whose `then` is a function, as a `Promise` of any realm has, such as an
* iframe's or `node:vm`'s, and as any other thenable has, such as a library's lazy query. This is
* `@railway-ts/use-form`'s rule too. A `Result` or an `Option` has no `then`, so it is never one. `Promise.resolve`
* turns one into a native promise of this realm.
*
* Not part of the package's API.
*
* @param answer - What a validator or a callback returned
* @returns Whether it settles later
*/
const isPromiseLike = (answer) => (typeof answer === "object" || typeof answer === "function") && answer !== null && "then" in answer && typeof answer.then === "function";
/**
* Applies `onAnswer` to an answer now, or once it settles: an answer that settles later ({@link isPromiseLike}),
* whatever thenable it is, becomes a native promise of this realm, and `onFail`, when given, handles its rejection. A
* sync throw from `onAnswer` reaches the caller. This is `@railway-ts/use-form`'s `mapAnswer`.
*
* Not part of the package's API.
*
* @param answer - The answer, or a thenable of it
* @param onAnswer - Maps the settled answer
* @param onFail - Handles a rejection. Without it, the promise rejects.
* @returns What `onAnswer` returned, or a native promise of it
*/
const mapAnswer = (answer, onAnswer, onFail) => isPromiseLike(answer) ? Promise.resolve(answer).then(onAnswer, onFail) : onAnswer(answer);
/** Does nothing with a rejection's reason. */
const ignore = () => {};
/**
* Marks each answer that settles later as handled, so that its rejection isn't reported as unhandled: for answers a
* helper started and then abandoned, because a later one threw before it could wait for them. The throw is what the
* caller gets.
*
* Not part of the package's API.
*
* @param answers - Answers a helper started, some of which may settle later
*/
const ignoreRejections = (answers) => {
	for (const answer of answers) if (isPromiseLike(answer)) Promise.resolve(answer).catch(ignore);
};
/**
* Symbol used to identify Result objects.
*
* Not meant to be used directly, but it must stay in the published type
* declarations: `Result` refers to it, and without it a plain
* `{ ok: true, value }` object would type-check as a `Result`.
*
* `Symbol.for` makes every copy of this module (each entry point, or a second
* installed copy of the package) share one symbol, so Results compare equal no
* matter which copy created them.
*/
const RESULT_BRAND = Symbol.for("@railway-ts/pipelines/RESULT_BRAND");
/**
* Creates a Result containing a value.
*
* @example
* const result: Result<number, string> = ok(123);
*
* @param value - The value to contain
* @returns A Result containing the value
*/
function ok(value) {
	return {
		ok: true,
		value,
		[RESULT_BRAND]: "ok"
	};
}
/**
* Creates a Result containing an error.
*
* @example
* const error: Result<number, string> = err("An error occurred");
*
* @param error - The error to contain
* @returns A Result containing the error
*/
function err(error) {
	return {
		ok: false,
		error,
		[RESULT_BRAND]: "error"
	};
}
/**
* Type guard that checks if a Result is an Ok variant containing a value.
*
* @example
* const result: Result<number, string> = ok(123);
* if (isOk(result)) {
*   // TypeScript knows result.value exists here
*   console.log(result.value);
* }
*
* @param result - The result to check
* @returns A type predicate indicating if the result is an Ok variant
*/
function isOk(result) {
	return result.ok;
}
// ../node_modules/.pnpm/@railway-ts+pipelines@0.17.1_typescript@7.1.2/node_modules/@railway-ts/pipelines/dist/schema/index.mjs
/** No run: what holds while no entry and no union runs. Nothing is ever kept by its answers. */
const OUTSIDE = {
	abortEarly: false,
	answers: {},
	belowAUnion: false
};
let current = OUTSIDE;
/** Whether validators may stop at the first failure now. */
const getAbortEarly = () => current.abortEarly;
/**
* The run validators share now, no run included: a combinator that goes on after an `await` keeps it to enter it
* again, and a union keeps its answers by it.
*
* @returns The run that holds now
*/
const currentRun = () => current;
/**
* Calls `validator(value, path)` in `run`, and puts back the run that held when it returns or throws: for a combinator
* that goes on after an `await` and calls one validator at a time, and for whatever starts a run.
*
* @param run - The run while the validator runs
* @param validator - The validator to call
* @param value - Its value
* @param path - Its path
* @returns What the validator answers
*/
const callInRun = (run, validator, value, path) => {
	const before = current;
	current = run;
	try {
		return validator(value, path);
	} finally {
		current = before;
	}
};
/**
* Runs `fn` in a new run with the setting at `enabled`: no union has answered in it yet.
*
* @param enabled - The setting while `fn` runs
* @param fn - What runs with it
* @returns What `fn` returns
*/
const withAbortEarly = (enabled, fn) => callInRun({
	abortEarly: enabled,
	answers: {},
	belowAUnion: false
}, fn, void 0, void 0);
/**
* Runs `fn` in a new run with the setting as it is now: what an entry does when its options don't set it.
*
* @param fn - What runs in it
* @returns What `fn` returns
*/
const inNewRun = (fn) => withAbortEarly(current.abortEarly, fn);
/**
* The run that holds now as a union's members see it: below a union, where a union reached again gives the answer it
* gave. Outside any run, a new one.
*
* @returns The run below a union
*/
const belowAUnion = () => ({
	abortEarly: current.abortEarly,
	answers: current === OUTSIDE ? {} : current.answers,
	belowAUnion: true
});
/**
* Runs `then` once `answer` settles, in the run that holds now: for a combinator that goes on after a step or a
* predicate that answers later. A native promise of what `then` answers.
*
* @param answer - What answers later
* @param then - What runs with its settled value
* @returns A native promise of what `then` answers
*/
const afterAnswer = (answer, then) => {
	const run = current;
	return Promise.resolve(answer).then((settled) => callInRun(run, then, settled, void 0));
};
/**
* What `run` gives for an index with no child, such as an `object()` field whose validator is missing, and what stands
* in a later answer's place until it settles. Apart from every value a child can give, so a child that answers
* `undefined`, or a promise of it, is read as a Result and throws, as it does before `first`.
*
* Not part of the package's API.
*/
const NO_ANSWER = Symbol("no answer");
/** The message of the error a combinator gives at a path of {@link DEEPEST} keys or more. */
const TOO_DEEP = `Nested too deep: 500 keys or more`;
/**
* The error a combinator gives at a path of {@link DEEPEST} keys or more, without reading its value.
*
* @param path - The combinator's path, {@link DEEPEST} keys or more
* @returns One error at that path
*/
const tooDeep = (path) => err([{
	path,
	message: TOO_DEEP
}]);
/**
* Adds a child's errors to a combinator's, one by one: spread into one call, a list of more than about 100,000, as a
* list of that many failing items gives, runs the stack out and throws a `RangeError`.
*
* Not part of the package's API.
*
* @param errors - The combinator's errors, added to
* @param more - The child's errors
*/
const addErrors = (errors, more) => {
	for (const error of more) errors.push(error);
};
/**
* Finishes a combinator's run from its first child that answers later, so that `object()`, `array()`, `tuple()` and
* `tupleOf()` give the same answer whether a child is sync or async. Each runs its children in a loop of its own while
* they answer now, and hands over here at the first that answers later: this runs the children after it, in order,
* then waits for every answer from `first` on and takes them in order, so each passing child's value is kept in the
* children's order and the errors come in that order too, after the ones found before `first`.
*
* With `abortEarly`, a child that fails now stops the loop: no later child starts. A child started before it, async
* ones included, is still awaited, and its errors take their place in order. A child that throws ends the run with its
* throw, and the answers started before it are marked handled, so their rejections aren't reported as unhandled.
*
* Not part of the package's API.
*
* @param first - The index of the first child that answered later
* @param answer - What it answered
* @param count - How many children there are
* @param run - Runs the child at an index and gives its answer, or `NO_ANSWER` for an index with no child
* @param take - Keeps a passing child's value
* @param errors - The errors found before `first`, which come first
* @param abortEarly - Whether a child that fails now stops the loop
* @param output - The combinator's value, which `take` fills, given once every child passed
* @returns A native promise of the combinator's answer
*/
const finishInOrder = (first, answer, count, run, take, errors, abortEarly, output) => {
	const results = [NO_ANSWER];
	const later = [answer];
	const laterAt = [0];
	try {
		for (let i = first + 1; i < count; i += 1) {
			const next = run(i);
			if (next !== NO_ANSWER && isPromiseLike(next)) {
				laterAt.push(results.length);
				later.push(next);
				results.push(NO_ANSWER);
				continue;
			}
			results.push(next);
			if (next !== NO_ANSWER && !next.ok && abortEarly) break;
		}
	} catch (error) {
		ignoreRejections(later);
		throw error;
	}
	return Promise.all(later).then((settled) => {
		for (const [n, result] of settled.entries()) results[laterAt[n]] = result;
		for (const [k, result] of results.entries()) {
			if (result === NO_ANSWER) continue;
			if (result.ok) take(first + k, result.value);
			else addErrors(errors, result.error);
		}
		return errors.length > 0 ? err(errors) : ok(output);
	});
};
/** From the global registry, so a second copy of the package still reads the parts another copy set. */
const PARTS = Symbol.for("@railway-ts/pipelines/parts");
/** What every validator that checks one value says: this one frozen object. */
const VALUE = /* @__PURE__ */ Object.freeze({ kind: "value" });
/**
* Records on a validator that checks one value, as it is built, that it says {@link VALUE}. It reaches nothing else of
* this module, so a bundle that imports only such validators leaves out what reads parts. Other parts are recorded by
* {@link mark} and {@link markAsked}; a validator that says nothing, such as `literal()` of an object, isn't marked.
*
* The function is never written as the value of a `const`: a function written so takes the `const`'s name, and a
* validator has none.
*
* Not part of the package's API: {@link withParts} is.
*
* @param validator - The function the combinator just built
* @returns The same function
*/
const markValue = (validator) => Object.defineProperty(validator, PARTS, { value: VALUE });
const isObject = (value) => typeof value === "object" && value !== null;
/** Whether a member is a validator. What it returns is checked where it is called. */
const isPart = (value) => typeof value === "function";
/** Whether a member is a list. Its entries are read by {@link listOf}. */
const isListOf = (value) => Array.isArray(value);
/** Whether a member is a record. Its entries are read by {@link recordOf}. */
const isRecordOf = (value) => isObject(value);
/**
* Spends `cost` of a budget, or nothing when there is none: whether the read may go on. A budget that can't pay is
* spent whole, so no later read goes on either.
*/
const spend = (budget, cost) => {
	if (budget === void 0) return true;
	if (budget.left >= cost) {
		budget.left -= cost;
		return true;
	}
	budget.left = 0;
	return false;
};
/**
* The budget of the {@link partsOf} call under way, for the getter it runs ({@link markAsked}) to read by. `partsOf`
* puts its own here for the whole call, as it reads the key and the parts it finds there, and puts back what was
* here as the call ends, so a call made from a getter in a list reads by its own budget, and the call around it by its
* own again.
*/
let budgetNow;
/**
* For each list read at an ask of parts found under the key as a value, the frozen copy that ask made of it. A
* WeakMap, so a copy lives as long as its list does.
*/
const listsSaid = /* @__PURE__ */ new WeakMap();
/**
* A list of validators read as its combinator reads it when it runs: the entry at each index from 0 up, each read
* once, and the length as `lengthRead` says. No method of the list is called, so a list with an iterator or an
* `entries` of its own is read by its indexes. A frozen copy, or `false` when an entry is no validator, a hole
* included: no index after it is read, and such a list says nothing, however long it is. So it is `false` when the
* budget can't pay for the next index ({@link PartsBudget}).
*
* When every entry read is the one the last ask read at its index, and the list is as long as it was, the copy that
* ask made is returned: freezing a list costs more than reading it on some engines. Otherwise the copy is a new one,
* and the entries that matched are taken from the last copy, so no entry is read twice. The copy is kept where `keep`
* says ({@link Keep}).
*/
const listOf = (list, lengthRead, keep, budget) => {
	let said;
	if (keep === true) said = listsSaid.get(list);
	else said = keep.list;
	const last = isListOf(said) ? said : void 0;
	const lengthAtStart = lengthRead === "once" ? list.length : void 0;
	let copy;
	let index = 0;
	for (; index < (lengthAtStart ?? list.length); index += 1) {
		if (!spend(budget, 1)) return false;
		const entry = list[index];
		if (!isPart(entry)) return false;
		if (copy === void 0) {
			if (last !== void 0 && index < last.length && last[index] === entry) continue;
			copy = last?.slice(0, index) ?? [];
		}
		copy.push(entry);
	}
	if (copy === void 0) {
		if (last?.length === index) return last;
		copy = last?.slice(0, index) ?? [];
	}
	const fresh = Object.freeze(copy);
	if (keep === true) listsSaid.set(list, fresh);
	else keep.list = fresh;
	return fresh;
};
/**
* A record with no prototype, to copy validators into: a key it doesn't hold reads as undefined however it is spelled,
* and a key named `__proto__` is one of its own.
*/
const bareRecord = () => {
	const bare = Object.create(null);
	return isRecordOf(bare) ? bare : {};
};
/**
* For each record read at an ask of parts found under the key as a value, what it gave then ({@link RecordSaid}), as
* {@link listsSaid} keeps a list's copy.
*/
const recordsSaid = /* @__PURE__ */ new WeakMap();
/**
* For each budget, the keys {@link keysOf} gave of each record read on it, so a walk lists a record's keys once
* ({@link PartsBudget}). Keyed weakly, so a budget dropped, as a walk's is when it ends, takes them with it.
*/
const keysRead = /* @__PURE__ */ new WeakMap();
/**
* The keys `Object.keys` gives of a record, listed once for each budget: a later read of the record on the same budget
* reuses them, so a record shared by many members costs one listing in a walk, however many keys of its own it holds
* that `Object.keys` steps over. With no budget, or one whose `left` is `Infinity`, which bounds nothing, they are
* listed on every read.
*/
const keysOf = (record, budget) => {
	if (budget === void 0 || budget.left === 1e400) return Object.keys(record);
	let read = keysRead.get(budget);
	if (read === void 0) {
		read = /* @__PURE__ */ new WeakMap();
		keysRead.set(budget, read);
	}
	let keys = read.get(record);
	if (keys === void 0) {
		keys = Object.keys(record);
		read.set(record, keys);
	}
	return keys;
};
/**
* A record of validators read as `object()` and `discriminatedUnion()` read it when they run: the keys `Object.keys`
* gives, each entry read once with the record as its receiver, so a getter runs. An entry they skip, which is one that
* is `undefined`, `null` or otherwise falsy, is left out. A frozen copy with no prototype ({@link bareRecord}), or
* `false` when an entry is something else that is no validator, or when the budget can't pay for every key
* ({@link PartsBudget}), and then no entry is read.
*
* When the keys kept and their entries are the ones the last ask read, in the same order, the copy that ask made is
* returned, as {@link listOf} returns its last copy. They are compared with the entries that ask kept beside its copy,
* so the copy itself isn't read. The copy is kept where `keep` says ({@link Keep}).
*/
const recordOf = (record, keep, budget) => {
	let said;
	if (keep === true) said = recordsSaid.get(record);
	else said = keep.record;
	const lastEntries = said !== void 0 && isListOf(said.entries) ? said.entries : void 0;
	const lastCopy = said !== void 0 && isRecordOf(said.copy) ? said.copy : void 0;
	let entries;
	let kept = 0;
	const keys = keysOf(record, budget);
	if (!spend(budget, keys.length)) return false;
	for (const key of keys) {
		const entry = record[key];
		if (!entry) continue;
		if (!isPart(entry)) return false;
		if (entries === void 0) {
			const last = lastEntries !== void 0 && kept < lastEntries.length ? lastEntries[kept] : void 0;
			if (last?.[0] === key && last[1] === entry) {
				kept += 1;
				continue;
			}
			entries = lastEntries?.slice(0, kept) ?? [];
		}
		entries.push([key, entry]);
		kept += 1;
	}
	if (entries === void 0) {
		if (lastCopy !== void 0 && lastEntries?.length === kept) return lastCopy;
		entries = lastEntries?.slice(0, kept) ?? [];
	}
	const copy = bareRecord();
	for (const [key, entry] of entries) copy[key] = entry;
	const fresh = Object.freeze(copy);
	if (keep === true) recordsSaid.set(record, {
		entries,
		copy: fresh
	});
	else keep.record = {
		entries,
		copy: fresh
	};
	return fresh;
};
/**
* Every kind this copy of the package knows. A kind added to or taken from {@link SchemaParts} fails to compile here.
*/
const KINDS = {
	object: true,
	array: true,
	tuple: true,
	union: true,
	discriminatedUnion: true,
	required: true,
	optional: true,
	emptyAsOptional: true,
	wrapper: true,
	chain: true,
	value: true
};
const isKind = (kind) => Object.hasOwn(KINDS, kind);
/** What is under a key of a body. The parts sit under a global key, so a body can hold anything. */
const read = (body, key) => Reflect.get(body, key);
/**
* What is under an optional member's key of a body: read once, wherever it lives, as {@link read} reads, but while
* `Object.prototype` holds the key, only as the body's own. A value planted there would be the member of every body
* that lacks its own, so then nothing else is read: no prototype of the body is looked at, and a getter planted there
* never runs. `Object.prototype` has no prototype and can't be given one, so `in` there asks only for its own keys, and
* runs no getter.
*/
const readOptional = (body, key) => key in Object.prototype && !Object.hasOwn(body, key) ? void 0 : read(body, key);
/**
* The parts of `kind` a body says: the kind and that kind's members, each read once, wherever it lives on the body (an
* inherited member or a getter counts, but an optional member whose key `Object.prototype` holds counts only as the
* body's own: {@link readOptional}), and nothing else. False when a member isn't the container its kind's parts must
* have. It doesn't read the entries of a list or a record: {@link answerOf} reads them. A kind added to or taken from
* {@link SchemaParts} fails to compile here until its members are read.
*/
const bodyOf = (kind, body) => {
	switch (kind) {
		case "object": {
			const fields = read(body, "fields");
			const strict = read(body, "strict");
			return isRecordOf(fields) && typeof strict === "boolean" && {
				kind,
				fields,
				strict
			};
		}
		case "array": {
			const item = read(body, "item");
			const length = readOptional(body, "length");
			if (!isPart(item)) return false;
			return length === void 0 ? {
				kind,
				item
			} : typeof length === "number" && {
				kind,
				item,
				length
			};
		}
		case "tuple": {
			const items = read(body, "items");
			return isListOf(items) && {
				kind,
				items
			};
		}
		case "union": {
			const members = read(body, "members");
			return isListOf(members) && {
				kind,
				members
			};
		}
		case "discriminatedUnion": {
			const field = read(body, "field");
			const variants = read(body, "variants");
			return typeof field === "string" && isRecordOf(variants) && {
				kind,
				field,
				variants
			};
		}
		case "required":
		case "optional":
		case "emptyAsOptional":
		case "wrapper": {
			const inner = read(body, "inner");
			return isPart(inner) && {
				kind,
				inner
			};
		}
		case "chain": {
			const steps = read(body, "steps");
			return isListOf(steps) && {
				kind,
				steps
			};
		}
		case "value": return VALUE;
	}
};
/**
* The parts something says, when they are parts of a kind this copy knows, with the body that kind has ({@link bodyOf}):
* the kind and its members, as read, and nothing else. Undefined otherwise.
*/
const readParts = (value) => {
	if (!isObject(value)) return void 0;
	const kind = read(value, "kind");
	if (typeof kind !== "string" || !isKind(kind)) return void 0;
	return bodyOf(kind, value) || void 0;
};
/**
* The answer a validator gives for the parts {@link bodyOf} read: frozen, with each list in them read by {@link listOf}
* and each record by {@link recordOf}, their copies kept where `keep` says, each entry spent from `budget`. `value` is
* always {@link VALUE}. `false` when a list or a record in them has an entry that is no validator. A kind added to or
* taken from {@link SchemaParts} fails to compile here until it is covered.
*/
const answerOf = (parts, keep, budget) => {
	switch (parts.kind) {
		case "object": {
			const fields = recordOf(parts.fields, keep, budget);
			return fields && Object.freeze({
				kind: parts.kind,
				fields,
				strict: parts.strict
			});
		}
		case "tuple": {
			const items = listOf(parts.items, "once", keep, budget);
			return items && Object.freeze({
				kind: parts.kind,
				items
			});
		}
		case "union": {
			const members = listOf(parts.members, "each", keep, budget);
			return members && Object.freeze({
				kind: parts.kind,
				members
			});
		}
		case "discriminatedUnion": {
			const variants = recordOf(parts.variants, keep, budget);
			return variants && Object.freeze({
				kind: parts.kind,
				field: parts.field,
				variants
			});
		}
		case "chain": {
			const steps = listOf(parts.steps, "each", keep, budget);
			return steps && Object.freeze({
				kind: parts.kind,
				steps
			});
		}
		case "array":
		case "required":
		case "optional":
		case "emptyAsOptional":
		case "wrapper": return Object.freeze(parts);
		case "value": return VALUE;
	}
};
/**
* What parts say, read now: the kind and its members ({@link readParts}), then each list and record in them
* ({@link answerOf}). Undefined when they aren't parts of a kind this copy knows with that kind's body, when a list or
* a record in them holds something that is no validator, when `budget` can't pay for reading them
* ({@link PartsBudget}), or when reading them throws. It throws nothing. The copies it makes of a list or a record are
* kept where `keep` says ({@link Keep}).
*/
const answerNow = (parts, keep, budget) => {
	try {
		const said = readParts(parts);
		return said && answerOf(said, keep, budget) || void 0;
	} catch {
		return;
	}
};
/**
* Records what a validator says about itself, on the validator, read as it is built: for a combinator of this package,
* on the function it has just built, when its parts hold the one validator it runs and no list or record: `required()`,
* `optional()`, `emptyAsOptional()`, `array()` and `tupleOf()`. A validator that checks one value says {@link VALUE},
* recorded by {@link markValue}. A combinator whose parts hold a list or a record reads them when asked
* ({@link markAsked}). {@link partsOf} reads what `mark` records again at each ask, as it reads any parts it
* finds under the key as a value.
*
* Given parts that can't be read, such as a wrapper of something that is no validator, which the types reject, the
* validator says nothing. A combinator that never says anything returns its function unmarked.
*
* The function is written where it is passed, never assigned to a name first: a function assigned to a `const` takes
* that name, and a validator has none.
*
* Not part of the package's API: {@link withParts} is.
*
* @param validator - The function the combinator just built
* @param parts - What it says
* @returns The same function
*/
const mark = (validator, parts) => {
	const answer = answerNow(parts, true);
	return answer === void 0 ? validator : Object.defineProperty(validator, PARTS, { value: answer });
};
/**
* Records where a validator reads what it says, on the validator, and reads nothing as it is built. For a combinator
* whose parts hold a list or a record: `object()`, `discriminatedUnion()`, `union()` and `tuple()`, which read the
* record or the list their caller holds again each time they run, `chain()` and `chainAsync()`, whose list of steps
* is their own, so it is copied once, at the first ask, and never as they are built, and {@link withParts}. Each time
* the validator is asked ({@link partsOf}), the parts are read again, as {@link answerNow} reads them, so what it says
* is what it runs then: a list or a record changed afterwards is said as it is then, a getter in it runs then, and
* while reading throws, the validator says nothing. The validator keeps what its last ask said of its list or its
* record ({@link Memo}), for its next ask to return while what it reads there is the same.
*
* Not part of the package's API: {@link withParts} is.
*
* @param validator - The function the combinator just built
* @param parts - What it says, its list or its record as the combinator was given it
* @returns The same function
*/
const markAsked = (validator, parts) => {
	let memo;
	return Object.defineProperty(validator, PARTS, { get: () => answerNow(parts, memo ??= {
		list: void 0,
		record: void 0
	}, budgetNow) });
};
/**
* The type tag of an object, as `Object.prototype.toString` gives it, such as `[object Date]`. Reading it reads the
* object's `Symbol.toStringTag`, which runs a getter or a Proxy's `get` trap: where that throws, the tag is
* `[object Object]`, the tag of an object read by its own keys.
*
* Not part of the package's API.
*
* @param value - The object
* @returns Its type tag
*/
const tagOf = (value) => {
	try {
		return Object.prototype.toString.call(value);
	} catch {
		return "[object Object]";
	}
};
/**
* Whether a value is a record, an object read by its own keys: a non-null object that is no list, whose type tag is
* `Object`, as `Object.prototype.toString` gives it. An object literal, what `JSON.parse` gives for `{…}`, an
* `Object.create(null)`, an instance of a class that sets no type tag of its own, Node's `process.env` and an object
* literal from another realm, such as an iframe or `node:vm`, are records. So is an object whose tag can't be read,
* such as a strict config object behind a Proxy that throws for a key it doesn't hold: it is read by its own keys.
*
* A list is not, whatever its prototype or its tag was set to. Nor is a value with a type tag of its own: a `Date`, a
* `Map`, a `Set`, a `RegExp`, a typed array, a `FormData`, a `URLSearchParams`, an `Error`, a promise, `Math`, `JSON`
* or `arguments`. Nor is a `Blob`, a `File` among them, even where a DOM library such as happy-dom builds one without a
* tag of its own. happy-dom builds a `FormData` without a tag too, and there it is a record with no fields of its own:
* a test run under happy-dom that gives one to `object()` sees its fields missing, where Node and the browsers give
* `Expected an object`.
*
* `object()`, `discriminatedUnion()` and `decodeResult()` take a record only.
*
* Every plain object ({@link isPlainObject}) is a record.
*
* The guard is meant for a value typed `unknown`. Given a value whose type is already an object type alias, such as an
* `InferSchemaType`, TypeScript takes the `false` branch for unreachable (`never`), though a list or a `Date` with those
* fields gets there when the code runs.
*
* @example
* isObjectRecord({ name: 'Ada' });         // true
* isObjectRecord(new (class User {})());   // true
* isObjectRecord([]);                      // false
* isObjectRecord(new Date());              // false
* isObjectRecord(new Map());               // false
* isObjectRecord(null);                    // false
*
* @param value - Any value
* @returns Whether the value is a record, which narrows it to a record read by key
*/
const isObjectRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value) && tagOf(value) === "[object Object]" && !(typeof Blob !== "undefined" && value instanceof Blob);
/**
* The name a record gives itself, as `String` reads it when a default message names it. There is none for any other
* object, for an empty name or a type tag such as `[object Object]`, or where telling a record or reading its name
* throws: a revoked Proxy fails the record check, and an object without a prototype or with a `toString` that throws
* fails `String`.
*
* @param value - The object a schema was given
* @returns Its own name, or `undefined`
*/
const recordName = (value) => {
	try {
		if (!isObjectRecord(value)) return void 0;
		const name = String(value);
		return name === "" || name.startsWith("[object ") ? void 0 : name;
	} catch {
		return;
	}
};
/**
* How a default message names a value that a schema was given. It never throws.
*
* - A primitive, as `String` names it, between two `quote`s.
* - A function, as `the expected function`, with no quotes. Its code never runs.
* - A record ({@link isObjectRecord}) by its own name ({@link recordName}), between two `quote`s.
* - Any other object, such as a list, a `Date`, a `URL`, an `Error` or a boxed primitive, and a record with no name,
*   as `the expected object`, with no quotes.
*
* Not part of the package's API.
*
* @param value - The value the schema was given
* @param quote - What a name the value gives is put between
* @returns The value's name in a message
*/
const nameInMessage = (value, quote = "") => {
	if (typeof value === "function") return "the expected function";
	const name = typeof value === "object" && value !== null ? recordName(value) : String(value);
	return name === void 0 ? "the expected object" : `${quote}${name}${quote}`;
};
/**
* How a default message names the values of a list: each value once, as `includes` matches them, so `NaN` once and
* `0` and `-0` as one value, named as the first of them; each as {@link nameInMessage} names it, joined by `, `. Two
* objects are two values, though both may be named `the expected object`. It reads the list by its indexes, up to the
* length it has when naming starts, as `join` does: a value whose own code adds to the list while it is named doesn't
* make naming go on. A hole is named `undefined`, the value `includes` matches there.
*
* Not part of the package's API.
*
* @param values - The list the schema was given
* @returns The names in a message
*/
const namesInMessage = (values) => {
	const names = [];
	const named = /* @__PURE__ */ new Set();
	const { length } = values;
	for (let i = 0; i < length; i += 1) {
		const value = values[i];
		if (named.has(value)) continue;
		named.add(value);
		names.push(nameInMessage(value));
	}
	return names.join(", ");
};
/**
* The default message of a check that a value is one of a list's values, made when a value fails, from the list as it
* is then: `Value must be one of: ` and its values, each once ({@link namesInMessage}), or `No value is allowed` for an
* empty list. It never throws.
*
* Not part of the package's API.
*
* @param values - The list the check read
* @returns The message
*/
const oneOfMessage = (values) => values.length === 0 ? "No value is allowed" : `Value must be one of: ${namesInMessage(values)}`;
/**
* Whether a value is a primitive, `null` included, whose name in a message can't change.
*
* Not part of the package's API.
*
* @param value - The value
* @returns Whether it is a primitive
*/
const isPrimitive = (value) => !isObjectLike(value);
/**
* Whether a value is an object or a function, `null` left out: a value with an identity, and keys of its own.
*
* Not part of the package's API.
*
* @param value - The value
* @returns Whether it is an object or a function
*/
const isObjectLike = (value) => typeof value === "object" && value !== null || typeof value === "function";
/**
* Whether a list holds `named`, value by value, as {@link sameValueZero} matches them, and no more. It reads the list
* by its indexes and makes nothing.
*
* Not part of the package's API.
*
* @param values - The list as it is now
* @param named - The values a message was made from
* @returns Whether the list holds the same values
*/
const holdsSame = (values, named) => {
	const { length } = values;
	if (length !== named.length) return false;
	for (let i = 0; i < length; i += 1) {
		const value = values[i];
		const kept = named[i];
		if (value !== kept && !(Number.isNaN(value) && Number.isNaN(kept))) return false;
	}
	return true;
};
/**
* A copy of a list's values, read by its indexes, when every one is a primitive, or `undefined` when one is an object
* or a function, whose name its own code gives and may give differently next time.
*
* Not part of the package's API.
*
* @param values - The list
* @returns The copy, or `undefined`
*/
const primitivesOf = (values) => {
	const copy = [];
	const { length } = values;
	for (let i = 0; i < length; i += 1) {
		const value = values[i];
		if (!isPrimitive(value)) return void 0;
		copy.push(value);
	}
	return copy;
};
/**
* One validator's default message for a list, made by `make` from the list as it is when a value fails, and given
* again while a later failure finds the list holding the same values ({@link holdsSame}). It is kept only for a list
* of primitives ({@link primitivesOf}): a list that holds an object is named at each failure. So a failing value costs
* a pass through the list, not a new message, and failing values share one message, whatever the list's length.
*
* Not part of the package's API.
*
* @param make - Makes the message from the list
* @returns The validator's message for a list
*/
const rememberedMessage = (make) => {
	let named;
	let message = "";
	return (values) => {
		if (named !== void 0 && holdsSame(values, named)) return message;
		named = primitivesOf(values);
		message = make(named ?? values);
		return message;
	};
};
/**
* Writes `key` of an object as a key of its own. Assigning a key named `__proto__` sets the object's prototype and
* writes no key, so that one is defined. Every other key is assigned, which is the fast way.
*
* Not part of the package's API, as {@link isObjectRecord} and {@link isPlainObject} are.
*
* @param target - The object to write to
* @param key - The key, whatever it is named
* @param value - What the key holds afterwards
*/
const setKey = (target, key, value) => {
	if (key === "__proto__") Object.defineProperty(target, key, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
	else target[key] = value;
};
/**
* Whether a key is a field of a record: one of its own enumerable keys, which are the keys `Object.keys` gives. A key
* the record inherits, or holds and doesn't enumerate, is none. `object()` and `discriminatedUnion()` count the keys of
* their record by it when they run, and say the same keys (`partsOf`).
*
* Not part of the package's API, as {@link isObjectRecord} and {@link isPlainObject} are.
*
* @param record - The record
* @param key - The key
*/
const isOwnField = (record, key) => Object.prototype.propertyIsEnumerable.call(record, key);
/**
* The keys of a value that are no field of a record ({@link isOwnField}), in the order `Object.keys` gives them. The
* record is looked at only when the value has a key. Where the record holds no key of its own, but for a symbol, beyond
* the keys `Object.keys` gave for it, `Object.hasOwn` answers what `isOwnField` does, faster, so it is asked instead.
*
* Not part of the package's API.
*
* @param value - The value whose keys are looked at
* @param record - The record whose fields they are checked against
* @param fields - The keys `Object.keys` gave for the record
*/
const keysNotFieldsOf = (value, record, fields) => {
	const keys = Object.keys(value);
	if (keys.length === 0) return keys;
	return Object.getOwnPropertyNames(record).length === fields.length ? keys.filter((key) => !Object.hasOwn(record, key)) : keys.filter((key) => !isOwnField(record, key));
};
function object(schema, { strict = true } = {}) {
	return markAsked((obj, parentPath = []) => {
		if (parentPath.length >= 500) return tooDeep(parentPath);
		if (!isObjectRecord(obj)) return err([{
			path: parentPath,
			message: "Expected an object"
		}]);
		const abortEarly = getAbortEarly();
		const allErrors = [];
		const validatedObj = {};
		const fields = Object.keys(schema);
		if (strict !== false) {
			const extraKeys = keysNotFieldsOf(obj, schema, fields);
			if (extraKeys.length > 0) {
				if (abortEarly) return err([{
					path: [...parentPath, extraKeys[0]],
					message: `Unexpected field: '${extraKeys[0]}'`
				}]);
				for (const key of extraKeys) allErrors.push({
					path: [...parentPath, key],
					message: `Unexpected field: '${key}'`
				});
			}
		}
		for (let i = 0; i < fields.length; i += 1) {
			const key = fields[i];
			const validator = schema[key];
			if (!validator) continue;
			const present = Object.hasOwn(obj, key);
			const result = validator(present ? obj[key] : void 0, [...parentPath, key]);
			if (isPromiseLike(result)) {
				const presentAt = [];
				presentAt[i] = present;
				return finishInOrder(i, result, fields.length, (j) => {
					const nextKey = fields[j];
					const next = schema[nextKey];
					if (!next) return NO_ANSWER;
					presentAt[j] = Object.hasOwn(obj, nextKey);
					return next(presentAt[j] ? obj[nextKey] : void 0, [...parentPath, nextKey]);
				}, (j, value) => {
					if (presentAt[j] || value !== void 0) setKey(validatedObj, fields[j], value);
				}, allErrors, abortEarly, validatedObj);
			}
			if (isOk(result)) {
				if (present || result.value !== void 0) setKey(validatedObj, key, result.value);
			} else {
				addErrors(allErrors, result.error);
				if (abortEarly) break;
			}
		}
		if (allErrors.length > 0) return err(allErrors);
		return ok(validatedObj);
	}, {
		kind: "object",
		fields: schema,
		strict
	});
}
function required(validator, message = "Field is required") {
	return mark((value, path = []) => {
		if (value === void 0 || value === null) return err([{
			path,
			message
		}]);
		return validator(value, path);
	}, {
		kind: "required",
		inner: validator
	});
}
/**
* Create a validator that only accepts null values.
*
* @example
* const validate = nullable();
* validate(null);        // ok(null)
* validate('some value'); // err([{ path: [], message: 'Must be null' }])
*
* @param message - Custom error message
* @returns A validator that ensures the value is exactly null
*/
function nullable(message = "Must be null") {
	return markValue((value, path = []) => {
		if (value !== null) return err([{
			path,
			message
		}]);
		return ok(null);
	});
}
/** A failing result cut to its first error, as `abortEarly` gives it. */
const toFirstError = (result) => result.ok || result.error.length <= 1 ? result : err([result.error[0]]);
/**
* Combine multiple validators into a single validator, applying them in sequence.
* Each validator's output feeds into the next. Short-circuits on first error.
*
* A step may answer later, as `object()` reads one: the chain waits for it and goes on with the next step, and its
* answer is then a native promise of the `Result`. While each step answers now, the chain answers now. Use
* {@link chainAsync} for a chain that always gives a promise.
*
* @example
* const validate = chain(string(), nonEmpty(), minLength(8));
* validate('password123'); // ok("password123")
* validate('abc');         // err([{ path: [], message: 'Must be at least 8 characters' }])
*
* @param validators - A list of validators to compose
* @returns A combined validator that applies all validators in sequence
*/
function chain(...validators) {
	return markAsked((value, path = []) => stepsFrom(validators, 0, value, path), {
		kind: "chain",
		steps: validators
	});
}
/**
* Runs a chain's steps from `next` on once `answer`, a step's answer that came later, settles, in the run that step ran
* in, with its `abortEarly` and the answers its unions keep. Outside {@link stepsFrom}'s loop, so a chain whose steps
* answer now makes no closure.
*/
const stepsAfter = (validators, next, answer, path) => afterAnswer(answer, (result) => result.ok ? stepsFrom(validators, next, result.value, path) : result);
/**
* Runs a chain's steps from `from` on, given `current`: now while each answers now, and once a step that answers later
* settles, on from the step after it, in the run that step ran in.
*/
const stepsFrom = (validators, from, current, path) => {
	for (let i = from; i < validators.length; i += 1) {
		const answer = validators[i](current, path);
		if (isPromiseLike(answer)) return stepsAfter(validators, i + 1, answer, path);
		if (!answer.ok) return answer;
		current = answer.value;
	}
	return ok(current);
};
function validate(value, validator, pathOrOptions = [], maybeOptions) {
	const path = Array.isArray(pathOrOptions) ? pathOrOptions : [];
	if ((Array.isArray(pathOrOptions) ? maybeOptions : pathOrOptions)?.abortEarly) return mapAnswer(withAbortEarly(true, () => validator(value, path)), toFirstError);
	const answer = inNewRun(() => validator(value, path));
	return isPromiseLike(answer) ? Promise.resolve(answer) : answer;
}
function array(itemValidator) {
	return mark((value, parentPath = []) => {
		if (parentPath.length >= 500) return tooDeep(parentPath);
		if (!Array.isArray(value)) return err([{
			path: parentPath,
			message: "Expected an array"
		}]);
		const abortEarly = getAbortEarly();
		const allErrors = [];
		const validatedItems = Array.from({ length: value.length });
		for (let i = 0; i < value.length; i += 1) {
			const result = itemValidator(value[i], [...parentPath, i.toString()]);
			if (isPromiseLike(result)) return finishInOrder(i, result, value.length, (j) => itemValidator(value[j], [...parentPath, j.toString()]), (j, item) => {
				validatedItems[j] = item;
			}, allErrors, abortEarly, validatedItems);
			if (isOk(result)) validatedItems[i] = result.value;
			else {
				addErrors(allErrors, result.error);
				if (abortEarly) break;
			}
		}
		if (allErrors.length > 0) return err(allErrors);
		return ok(validatedItems);
	}, {
		kind: "array",
		item: itemValidator
	});
}
/**
* Throws a `TypeError` that names the function, `name`, when `values` is no list. The types rule out anything but a
* list, but a JavaScript caller can pass a string, whose `includes()` would match any substring of it.
*/
const checkList = (values, name) => {
	if (!Array.isArray(values)) throw new TypeError(`${name}() takes a list of the allowed values`);
};
/**
* Create a validator that ensures a value is one of the allowed values.
*
* Values compare as `includes` compares them: `NaN` matches `NaN`, and `0` and `-0` match each other. An object, a list
* or a function matches by reference. The list is read each time the validator runs, so a value added to it afterwards
* passes, and one taken out fails. The default message is made when a value fails, from the list as it is then, and
* given again while a later failure finds the list holding the same primitives, so failing values share one message: it
* names each allowed value once, as `includes` matches them, as `literal()` names it, without quotes, and a hole in the
* list as `undefined`: `Value must be one of: pending, approved`. For an empty list it is `No value is allowed`.
* Naming the values never throws, so a failing value always gets its message.
*
* @example
* const validate = oneOf(['pending', 'approved', 'rejected']);
* validate('approved'); // ok("approved")
* validate('unknown');  // err([{ path: [], message: 'Value must be one of: pending, approved, rejected' }])
*
* @param allowedValues - Array of acceptable values
* @param message - Custom error message
* @returns A validator that checks if a value is in the allowed list
* @throws {TypeError} When `allowedValues` is not a list
*/
function oneOf(allowedValues, message) {
	checkList(allowedValues, "oneOf");
	const messageOf = rememberedMessage(oneOfMessage);
	return (value, path = []) => {
		if (!allowedValues.includes(value)) return err([{
			path,
			message: message ?? messageOf(allowedValues)
		}]);
		return ok(value);
	};
}
/**
* Create a validator that ensures a value is a string and one of the allowed enum values.
*
* The list is read each time the validator runs, and the default message is made when a value fails, from the list as
* it is then, as `oneOf()` makes it: each value once, or `No value is allowed` for an empty list.
*
* @example
* const validate = stringEnum(['admin', 'user']);
* validate('admin'); // ok("admin")
* validate(42);      // err([{ path: [], message: 'Value must be a string' }])
* validate('other'); // err([{ path: [], message: 'Value must be one of: admin, user' }])
* stringEnum(['admin', 'user'], 'Pick a role')(42); // err([{ path: [], message: 'Pick a role' }])
*
* @param allowedValues - Array of acceptable string enum values
* @param message - Custom error message, for every failure, a value that is no string included. When none is given, a
* value that is no string fails with `'Value must be a string'`, and any other with `'Value must be one of: '` and the
* allowed values.
* @returns A validator that checks if a value is a string and in the allowed list
* @throws {TypeError} When `allowedValues` is not a list
*/
function stringEnum(allowedValues, message = void 0) {
	checkList(allowedValues, "stringEnum");
	const isAllowed = oneOf(allowedValues, message);
	return markValue((value, path = []) => typeof value === "string" ? isAllowed(value, path) : err([{
		path,
		message: message ?? "Value must be a string"
	}]));
}
/**
* Create a validator that ensures a value is a number and not NaN.
*
* @example
* const validate = number();
* validate(25);           // ok(25)
* validate('not a number'); // err([{ path: [], message: 'Must be a number' }])
*
* @param message - Custom error message
* @returns A validator that checks if a value is a number
*/
function number(message = "Must be a number") {
	return markValue((value, path = []) => {
		if (typeof value !== "number" || Number.isNaN(value)) return err([{
			path,
			message
		}]);
		return ok(value);
	});
}
/**
* Create a validator that ensures a number is at least a minimum value.
*
* @example
* const validate = min(18);
* validate(21); // ok(21)
* validate(16); // err([{ path: [], message: 'Must be at least 18' }])
*
* @param value - The minimum value (inclusive)
* @param message - Custom error message
* @returns A validator that checks if a number is at least the minimum
*/
function min(value, message = `Must be at least ${value}`) {
	return (input, path = []) => {
		if (input < value) return err([{
			path,
			message
		}]);
		return ok(input);
	};
}
/**
* Create a validator that ensures a number is at most a maximum value.
*
* @example
* const validate = max(100);
* validate(75);  // ok(75)
* validate(150); // err([{ path: [], message: 'Must be at most 100' }])
*
* @param value - The maximum value (inclusive)
* @param message - Custom error message
* @returns A validator that checks if a number is at most the maximum
*/
function max(value, message = `Must be at most ${value}`) {
	return (input, path = []) => {
		if (input > value) return err([{
			path,
			message
		}]);
		return ok(input);
	};
}
/**
* The constructor of the dates `make` gives, found through the date it gives: the constructor of the last prototype on
* its chain that holds a `getTime` of its own, when that constructor's prototype is that prototype. So a subclass of
* `Date` leads to `Date`, one that overrides `getTime` included, and so does the real date a clock fake written as a
* plain function gives; a replacement that wraps a date, as timezone-mock's does, leads to itself. A root object, one
* whose own prototype is `null`, such as `Object.prototype`, is no date's prototype, so a `getTime` set on it leads
* nowhere. `undefined` when `make` throws, or gives anything else.
*
* Not part of the package's API.
*
* @param make - Makes a date, as `() => new Date(0)` does
* @returns The constructor of the date it made, or `undefined`
*/
const dateConstructorOf = (make) => {
	try {
		const made = make();
		if (typeof made !== "object" || made === null) return void 0;
		let found;
		let prototype = Reflect.getPrototypeOf(made);
		while (prototype !== null) {
			const above = Reflect.getPrototypeOf(prototype);
			if (above !== null && Object.hasOwn(prototype, "getTime")) found = prototype;
			prototype = above;
		}
		if (found === void 0) return void 0;
		const constructor = Reflect.get(found, "constructor");
		return isConstructorOf(constructor, found) ? constructor : void 0;
	} catch {
		return;
	}
};
/** Whether `value` is a function whose `prototype` is `prototype`: a `Date` when that prototype is a date's. */
const isConstructorOf = (value, prototype) => typeof value === "function" && Reflect.get(value, "prototype") === prototype;
/** Whether a value can be called as a method. */
const isMethod = (value) => typeof value === "function";
/** What reads time where the `Date` in effect makes no date: it throws for anything, as a date's does for what is none. */
const readsNoTime = () => {
	throw new TypeError("The Date in effect makes no date");
};
/**
* The `valueOf` the prototype of a `Date` holds: a date's time, as `getTime` gives it, with the same check. One that
* throws for anything when that prototype holds no `valueOf`.
*
* Not part of the package's API.
*
* @param DateOfDates - The `Date` whose prototype holds it
* @returns Its `valueOf`
*/
const valueOfDates = (DateOfDates) => {
	try {
		const valueOf = Reflect.get(DateOfDates.prototype, "valueOf");
		return isMethod(valueOf) ? valueOf : readsNoTime;
	} catch {
		return readsNoTime;
	}
};
/**
* The constructor of the dates `inEffect` makes, found through its `prototype`, without calling it: a subclass of `Date`
* leads to `Date`, and a replacement that wraps a date of its own, as timezone-mock's does, to itself. `undefined` when
* that prototype holds no date's `getTime`, as a plain function's or a spy's doesn't.
*/
const throughPrototype = (inEffect) => dateConstructorOf(() => {
	const prototype = typeof inEffect === "function" ? Reflect.get(inEffect, "prototype") : void 0;
	return typeof prototype === "object" && prototype !== null ? Object.create(prototype) : void 0;
});
/** The {@link Dates} of a `Date` whose dates `Make` makes, with the `valueOf` their prototype holds now. */
const datesOf = (inEffect, Make) => ({
	inEffect,
	Make,
	read: Make === void 0 ? readsNoTime : valueOfDates(Make)
});
/**
* The global `Date` as it is now, or `undefined` in a realm that has none, where naming `Date` throws a
* `ReferenceError`.
*/
const globalDate = () => typeof Date === "undefined" ? void 0 : Date;
/**
* The {@link Dates} of `inEffect`, the `Date` in effect as this module loads: found through its prototype, or, when
* that holds none, as under a clock fake written as a plain function and installed before, through the date it makes,
* the one call this module makes to learn what a `Date` is. Its `valueOf` is taken now, so a mock of
* `Date.prototype.valueOf` set after this module loads changes nothing; one set before is the `valueOf` taken. In a
* realm with no `Date`, the module still loads, and nothing is a date.
*
* Not part of the package's API.
*
* @param inEffect - The global `Date` as the module loads, or `undefined` where there is none
* @returns Its dates
*/
const datesAtLoad = (inEffect) => datesOf(inEffect, throughPrototype(inEffect) ?? dateConstructorOf(() => typeof inEffect === "function" ? Reflect.construct(inEffect, [0]) : void 0));
/** The {@link Dates} of the `Date` in effect as this module loaded. */
const loaded = /* @__PURE__ */ datesAtLoad(globalDate());
/** The {@link Dates} of the `Date` in effect last seen. */
let lastSeen = loaded;
/**
* The dates of the global `Date` as it is at this call, found again through its `prototype` each time it is another
* than the last seen, without calling it. So the `Date` in effect decides what a date is. With `Date` as the realm
* gives it, a `Date` of any realm is one, read with the `valueOf` taken as this module loaded, which runs none of a
* value's own code. A test double that replaces `Date` with a subclass, as Jest's, Vitest's and Sinon's clock fakes
* are, leads to the same `Date`, and one whose prototype holds no date, a plain function or a spy, to the dates found
* as this module loaded: whatever it does when called, no check calls it but one against now ({@link nowTime}), so a
* one-shot implementation is left to the code under test until then. A replacement that wraps a date of its own, such
* as timezone-mock's, makes what is a date while it is in effect, read with the `valueOf` its prototype held when it
* came into effect. Installed before this module loads or after, a double stops counting once it is removed.
*
* Not part of the package's API.
*/
const datesInEffect = () => {
	const inEffect = globalDate();
	if (lastSeen.inEffect === inEffect) return lastSeen;
	const Make = throughPrototype(inEffect);
	lastSeen = Make === void 0 || Make === loaded.Make ? {
		...loaded,
		inEffect
	} : datesOf(inEffect, Make);
	return lastSeen;
};
/**
* The time `valueOf` gives a value, or `undefined` when it gives none: for what is no object, for what it throws for,
* and for what it gives anything other than a number for.
*
* Not part of the package's API.
*
* @param valueOf - What reads the time ({@link valueOfDates})
* @param value - The value to read
* @returns The time, or `undefined`
*/
const timeReadWith = (valueOf, value) => {
	if (typeof value !== "object" || value === null) return void 0;
	try {
		const time = valueOf.call(value);
		return typeof time === "number" ? time : void 0;
	} catch {
		return;
	}
};
/**
* Whether a value is a `Date`, valid or not, as the `Date` in effect makes them. With `Date` as the realm gives it,
* that is a `Date` of any realm, such as an iframe or `node:vm` makes, told without running the value's own code; a
* value that only inherits from `Date.prototype`, such as `Object.create(Date.prototype)`, is none. Under a test double
* that replaces `Date`, it is what the double makes: a real date for a clock fake that makes them, as Jest's, Vitest's
* and Sinon's do, and the double's own date for one that wraps a date, as timezone-mock does, told with that date's
* `valueOf`. `date()` and `parseDate()` tell a `Date` with it, and so does `@railway-ts/use-form`.
*
* @example
* isDate(new Date());             // true
* isDate(new Date('nope'));       // true: an invalid date is a Date
* isDate('2023-06-15');           // false
*
* @param value - The value to check
* @returns Whether the value is a `Date`
*/
const isDate = (value) => timeReadWith(datesInEffect().read, value) !== void 0;
/** The latest time a `Date` holds, and minus it the earliest: a real `Date` holds any other time as `NaN`. */
const MAX_TIME = 864e13;
/**
* The time of a `Date` ({@link isDate}), as its `getTime()` gives it, or `NaN` for an invalid date and for anything that
* is no `Date`. A time past what a `Date` holds, ±8.64e15 ms, is `NaN` too, as a real `Date` holds it, so a test double
* that holds a time past it, such as `Infinity`, holds an invalid date. It reads with the `valueOf` of the dates the
* `Date` in effect makes: `Date.prototype.valueOf`, which runs none of the value's own code, so a subclass whose
* `getTime` says another time is read by the time it holds, and a mock of `Date.prototype.getTime` changes nothing. A
* mock of `Date.prototype.valueOf` set after the schema module loads changes nothing either; one set before is the
* `valueOf` it reads with. The date validators read every time with it.
*
* @example
* timeOf(new Date('2023-06-15T00:00:00Z')); // 1686787200000
* timeOf(new Date('nope'));                 // NaN
* timeOf(1686787200000);                    // NaN: a number is no Date
*
* @param value - The value to read
* @returns The date's time in milliseconds since the epoch, or `NaN`
*/
const timeOf = (value) => {
	const time = timeReadWith(datesInEffect().read, value) ?? NaN;
	return Math.abs(time) <= MAX_TIME ? time : NaN;
};
/**
* Create a validator that ensures a value is a string.
*
* @example
* const validate = string();
* validate('John'); // ok("John")
* validate(42);     // err([{ path: [], message: 'Must be a string' }])
*
* @param message - Custom error message
* @returns A validator that checks if a value is a string
*/
function string(message = "Must be a string") {
	return markValue((value, path = []) => {
		if (typeof value !== "string") return err([{
			path,
			message
		}]);
		return ok(value);
	});
}
/**
* Create a validator that ensures a string's length is at least a minimum value.
*
* @example
* const validate = minLength(3);
* validate('john_doe'); // ok("john_doe")
* validate('jo');       // err([{ path: [], message: 'Must be at least 3 characters' }])
*
* @param min - The minimum length (inclusive)
* @param message - Custom error message
* @returns A validator that checks if a string meets the minimum length
*/
function minLength(min, message = `Must be at least ${min} characters`) {
	return (value, path = []) => {
		if (value.length < min) return err([{
			path,
			message
		}]);
		return ok(value);
	};
}
/**
* Create a validator that ensures a string's length is at most a maximum value.
*
* @example
* const validate = maxLength(10);
* validate('short');                // ok("short")
* validate('this is too long!!!'); // err([{ path: [], message: 'Must be at most 10 characters' }])
*
* @param max - The maximum length (inclusive)
* @param message - Custom error message
* @returns A validator that checks if a string meets the maximum length
*/
function maxLength(max, message = `Must be at most ${max} characters`) {
	return (value, path = []) => {
		if (value.length > max) return err([{
			path,
			message
		}]);
		return ok(value);
	};
}
/**
* Create a validator that ensures a string is a valid URL.
*
* @example
* const validate = url();
* validate('https://example.com');  // ok("https://example.com")
* validate('not-a-url');            // err([{ path: [], message: 'Invalid URL format' }])
*
* @param message - Custom error message
* @returns A validator that checks if a string is a valid URL
*/
function url(message = "Invalid URL format") {
	return (value, path = []) => {
		try {
			new URL(value);
			return ok(value);
		} catch {
			return err([{
				path,
				message
			}]);
		}
	};
}
/**
* Create a validator that ensures a value is a valid Date object.
*
* A `Date` from another realm is one, and its time is read without running the value's own code. Under a test double
* that replaces `Date`, what it makes is a date ({@link isDate}).
*
* @example
* const validate = date();
* validate(new Date());      // ok(Date)
* validate('not a date');    // err([{ path: [], message: 'Must be a Date object' }])
* validate(new Date('nope')); // err([{ path: [], message: 'Invalid Date' }])
* date('Pick a date')(new Date('nope')); // err([{ path: [], message: 'Pick a date' }])
*
* @param message - Custom error message, for every failure: a value that is no `Date` and an invalid date. When none is
* given, the first fails with `'Must be a Date object'` and the second with `'Invalid Date'`.
* @returns A validator that checks if value is a valid Date
*/
function date(message = void 0) {
	return markValue((value, path = []) => {
		if (!isDate(value)) return err([{
			path,
			message: message ?? "Must be a Date object"
		}]);
		if (Number.isNaN(timeOf(value))) return err([{
			path,
			message: message ?? "Invalid Date"
		}]);
		return ok(value);
	});
}
function union(validators, options) {
	const { collectAllErrors = true, errorPrefix } = options || {};
	const buildError = (allErrors) => {
		const reported = onceEach(collectAllErrors ? allErrors : allErrors.slice(0, 1));
		return err(errorPrefix ? reported.map((error) => ({
			...error,
			message: `${errorPrefix}: ${error.message}`
		})) : reported);
	};
	const tryEach = (value, parentPath) => {
		if (validators.length === 0) return buildError([[{
			path: parentPath,
			message: "No validators provided to union"
		}]]);
		const allErrors = [];
		for (let i = 0; i < validators.length; i++) {
			const result = validators[i](value, parentPath);
			if (isPromiseLike(result)) {
				const run = currentRun();
				return (async () => {
					for (let j = i; j < validators.length; j++) {
						const r = await (j === i ? result : callInRun(run, validators[j], value, parentPath));
						if (isOk(r)) return r;
						allErrors.push(r.error);
					}
					return buildError(allErrors);
				})();
			}
			if (isOk(result)) return result;
			allErrors.push(result.error);
		}
		return buildError(allErrors);
	};
	const kept = /* @__PURE__ */ new WeakMap();
	return markAsked((value, parentPath = []) => {
		if (!isObjectLike(value)) return tryEach(value, parentPath);
		const run = currentRun();
		if (!run.belowAUnion) return callInRun(belowAUnion(), tryEach, value, parentPath);
		return answerIn(kept, run.answers, value, parentPath, tryEach);
	}, {
		kind: "union",
		members: validators
	});
}
/**
* Whether two paths name the same place: the same segments, in order.
*
* @param a - A path
* @param b - Another
* @returns Whether they are the same
*/
const samePath = (a, b) => {
	if (a === b) return true;
	if (a.length !== b.length) return false;
	for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return false;
	return true;
};
/**
* Keeps `answer` for `value` at `path`, against what `answers` holds for `value` now: a union reached again for this
* value from inside its answer, at another path, may have kept one meanwhile.
*
* @param answers - The run's answers, by value
* @param value - The value
* @param path - Its path
* @param key - Its key among the value's other paths, when already made
* @param answer - What the union answered
*/
const keep = (answers, value, path, key, answer) => {
	const entry = answers.get(value);
	if (entry === void 0) answers.set(value, {
		path,
		answer,
		others: void 0
	});
	else if (samePath(entry.path, path)) entry.answer = answer;
	else (entry.others ??= /* @__PURE__ */ new Map()).set(key ?? JSON.stringify(path), answer);
};
/**
* The answer kept in this run for `value` at `path`, or, when none is, what `answer` gives, kept there: at once, or
* for an answer that settles later, once it settles, so that the union reached again for this value at this path from
* inside that answer tries again rather than waiting for itself.
*
* @param kept - The answers kept, by run
* @param run - What the run keeps answers by
* @param value - The value: an object or a function
* @param path - Its path, compared segment by segment
* @param answer - What gives the answer when none is kept
* @returns The answer kept, or the one given
*/
const answerIn = (kept, run, value, path, answer) => {
	let answers = kept.get(run);
	if (answers === void 0) kept.set(run, answers = /* @__PURE__ */ new Map());
	const entry = answers.get(value);
	let key;
	if (entry !== void 0) {
		if (samePath(entry.path, path)) return entry.answer;
		key = JSON.stringify(path);
		const other = entry.others?.get(key);
		if (other !== void 0) return other;
	}
	const given = answer(value, path);
	if (!isPromiseLike(given)) {
		keep(answers, value, path, key, given);
		return given;
	}
	const settled = () => keep(answers, value, path, key, given);
	given.then(settled, settled);
	return given;
};
/** The most errors {@link onceEach} searches for one before it keeps them in a set. */
const SEARCHED = 16;
/**
* The errors of `lists`, each error once, in the order it first comes: an answer kept for a value at a path is one
* list, reached through every member that reaches it.
*
* @param lists - The errors of each member
* @returns Each error once
*/
const onceEach = (lists) => {
	const errors = [];
	let seen;
	for (const list of lists) for (const error of list) {
		if (seen === void 0 ? errors.includes(error) : seen.has(error)) continue;
		errors.push(error);
		if (seen !== void 0) seen.add(error);
		else if (errors.length > SEARCHED) seen = new Set(errors);
	}
	return errors;
};
// ../schemas/libraries/@railway-ts/pipelines/download/index.ts
const imageSchema = object({
	id: required(number()),
	created: required(date()),
	title: required(chain(string(), minLength(1), maxLength(100))),
	type: required(stringEnum(["jpg", "png"])),
	size: required(number()),
	url: required(chain(string(), url()))
});
const ratingSchema = object({
	id: required(number()),
	stars: required(chain(number(), min(1), max(5))),
	title: required(chain(string(), minLength(1), maxLength(100))),
	text: required(chain(string(), minLength(1), maxLength(1e3))),
	images: required(array(imageSchema))
});
validate({}, object({
	id: required(number()),
	created: required(date()),
	title: required(chain(string(), minLength(1), maxLength(100))),
	brand: required(chain(string(), minLength(1), maxLength(30))),
	description: required(chain(string(), minLength(1), maxLength(500))),
	price: required(chain(number(), min(1), max(1e4))),
	discount: union([chain(number(), min(1), max(100)), nullable()]),
	quantity: required(chain(number(), min(0), max(10))),
	tags: required(array(chain(string(), minLength(1), maxLength(30)))),
	images: required(array(imageSchema)),
	ratings: required(array(ratingSchema))
}));
