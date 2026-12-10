// ../node_modules/.pnpm/@railway-ts+pipelines@0.9.0_typescript@7.0.2/node_modules/@railway-ts/pipelines/dist/option-BwSKfXch.mjs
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
/**
* Type guard that checks if a Result is an Error variant.
*
* @example
* const result: Result<number, string> = err("error");
* if (isErr(result)) {
*   // TypeScript knows result.error exists here
*   console.log(result.error);
* }
*
* @param result - The result to check
* @returns A type predicate indicating if the result is an Error variant
*/
function isErr(result) {
	return !result.ok;
}
// ../node_modules/.pnpm/@railway-ts+pipelines@0.9.0_typescript@7.0.2/node_modules/@railway-ts/pipelines/dist/schema/index.mjs
/** From the global registry, so a second copy of the package still reads the parts another copy set. */
const PARTS = Symbol.for("@railway-ts/pipelines/parts");
/** What every validator that checks one value says: this one frozen object. */
const VALUE = Object.freeze({ kind: "value" });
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
	const keys = Object.keys(record);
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
* on the function it has just built, when its parts hold no list or record. That is a validator that checks one value,
* which says {@link VALUE}, and one whose parts hold the one validator it runs: `required()`, `optional()`,
* `emptyAsOptional()`, `array()` and `tupleOf()`. A combinator whose parts hold a list or a record reads them when
* asked ({@link markAsked}). {@link partsOf} reads what `mark` records again at each ask, as it reads any parts it
* finds under the key as a value.
*
* Given parts that can't be read, such as a wrapper of something that is no validator, which the types reject, the
* validator says nothing. Given `undefined`, it records nothing: that is for a combinator that says something for some
* of its arguments and nothing for others, as `literal()` says nothing for an object. One that never says anything
* returns its function unmarked.
*
* The function is written where it is passed, never assigned to a name first: a function assigned to a `const` takes
* that name, and a validator has none.
*
* Not part of the package's API: {@link withParts} is.
*
* @param validator - The function the combinator just built
* @param parts - What it says, or `undefined` when it says nothing
* @returns The same function
*/
const mark = (validator, parts) => {
	const answer = parts === VALUE ? VALUE : answerNow(parts, true);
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
function withParts(validator, parts) {
	return markAsked((value, ...[path]) => validator(value, path), parts);
}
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
let _abortEarly = false;
/** @internal */
function _getAbortEarly() {
	return _abortEarly;
}
/** @internal - Sets abortEarly for the duration of fn's synchronous execution */
function _withAbortEarly(enabled, fn) {
	const prev = _abortEarly;
	_abortEarly = enabled;
	try {
		return fn();
	} finally {
		_abortEarly = prev;
	}
}
function object(schema, { strict = true } = {}) {
	return markAsked((obj, parentPath = []) => {
		if (!isObjectRecord(obj)) return err([{
			path: parentPath,
			message: "Expected an object"
		}]);
		const abortEarly = _getAbortEarly();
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
		if (abortEarly && allErrors.length > 0) return err(allErrors);
		const pendingResults = [];
		for (const key of fields) {
			const validator = schema[key];
			if (!validator) continue;
			if (abortEarly && allErrors.length > 0) break;
			const present = Object.hasOwn(obj, key);
			const result = validator(present ? obj[key] : void 0, [...parentPath, key]);
			if (result instanceof Promise) {
				if (abortEarly && allErrors.length > 0) continue;
				pendingResults.push(result.then((r) => {
					if (isOk(r)) {
						if (present || r.value !== void 0) setKey(validatedObj, key, r.value);
					} else allErrors.push(...r.error);
				}));
			} else if (isOk(result)) {
				if (present || result.value !== void 0) setKey(validatedObj, key, result.value);
			} else {
				allErrors.push(...result.error);
				if (abortEarly) break;
			}
		}
		if (pendingResults.length > 0) return Promise.all(pendingResults).then(() => {
			if (allErrors.length > 0) return err(allErrors);
			return ok(validatedObj);
		});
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
	return mark((value, path = []) => {
		if (value !== null) return err([{
			path,
			message
		}]);
		return ok(null);
	}, VALUE);
}
/**
* Combine multiple validators into a single validator, applying them in sequence.
* Each validator's output feeds into the next. Short-circuits on first error.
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
	return markAsked((value, path = []) => {
		let result = ok(value);
		for (const validator of validators) {
			if (isErr(result)) return result;
			const nextResult = validator(result.value, path);
			result = isErr(nextResult) ? nextResult : ok(nextResult.value);
		}
		return result;
	}, {
		kind: "chain",
		steps: validators
	});
}
function validate(value, validator, pathOrOptions = [], maybeOptions) {
	const path = Array.isArray(pathOrOptions) ? pathOrOptions : [];
	if ((Array.isArray(pathOrOptions) ? maybeOptions : pathOrOptions)?.abortEarly) return _withAbortEarly(true, () => validator(value, path));
	return validator(value, path);
}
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
	return mark((value, path = []) => {
		if (typeof value !== "string") return err([{
			path,
			message
		}]);
		return ok(value);
	}, VALUE);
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
function array(itemValidator) {
	return mark((value, parentPath = []) => {
		if (!Array.isArray(value)) return err([{
			path: parentPath,
			message: "Expected an array"
		}]);
		const abortEarly = _getAbortEarly();
		const allErrors = [];
		const validatedItems = Array.from({ length: value.length });
		const pendingResults = [];
		for (let i = 0; i < value.length; i += 1) {
			if (abortEarly && allErrors.length > 0) break;
			const result = itemValidator(value[i], [...parentPath, i.toString()]);
			if (result instanceof Promise) {
				if (abortEarly && allErrors.length > 0) continue;
				const index = i;
				pendingResults.push(result.then((r) => {
					if (isOk(r)) validatedItems[index] = r.value;
					else allErrors.push(...r.error);
				}));
			} else if (isOk(result)) validatedItems[i] = result.value;
			else {
				allErrors.push(...result.error);
				if (abortEarly) break;
			}
		}
		if (pendingResults.length > 0) return Promise.all(pendingResults).then(() => {
			if (allErrors.length > 0) return err(allErrors);
			return ok(validatedItems);
		});
		if (allErrors.length > 0) return err(allErrors);
		return ok(validatedItems);
	}, {
		kind: "array",
		item: itemValidator
	});
}
/**
* Create a validator that ensures a value is a string and one of the allowed enum values.
*
* @example
* const validate = stringEnum(['admin', 'user']);
* validate('admin'); // ok("admin")
* validate(42);      // err([{ path: [], message: 'Value must be a string' }])
* validate('other'); // err([{ path: [], message: 'Value must be one of: admin, user' }])
*
* @param allowedValues - Array of acceptable string enum values
* @param message - Custom error message
* @returns A validator that checks if a value is a string and in the allowed list
*/
function stringEnum(allowedValues, message = `Value must be one of: ${allowedValues.join(", ")}`) {
	return withParts(chain(string("Value must be a string"), (value, path = []) => {
		if (!allowedValues.includes(value)) return err([{
			path,
			message
		}]);
		return ok(value);
	}), VALUE);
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
	return mark((value, path = []) => {
		if (typeof value !== "number" || Number.isNaN(value)) return err([{
			path,
			message
		}]);
		return ok(value);
	}, VALUE);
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
* Create a validator that ensures a value is a valid Date object.
*
* @example
* const validate = date();
* validate(new Date());      // ok(Date)
* validate('not a date');    // err([{ path: [], message: 'Must be a Date object' }])
*
* @param message - Custom error message
* @returns A validator that checks if value is a valid Date
*/
function date(message = "Must be a Date object") {
	return mark((value, path = []) => {
		if (!(value instanceof Date)) return err([{
			path,
			message
		}]);
		if (Number.isNaN(value.getTime())) return err([{
			path,
			message: "Invalid Date"
		}]);
		return ok(value);
	}, VALUE);
}
function union(validators, options) {
	const { collectAllErrors = true, errorPrefix } = options || {};
	const buildError = (allErrors) => {
		const reported = (collectAllErrors ? allErrors : allErrors.slice(0, 1)).flat();
		return err(errorPrefix ? reported.map((error) => ({
			...error,
			message: `${errorPrefix}: ${error.message}`
		})) : reported);
	};
	return markAsked((value, parentPath = []) => {
		if (validators.length === 0) return buildError([[{
			path: parentPath,
			message: "No validators provided to union"
		}]]);
		const allErrors = [];
		for (let i = 0; i < validators.length; i++) {
			const result = validators[i](value, parentPath);
			if (result instanceof Promise) return (async () => {
				for (let j = i; j < validators.length; j++) {
					const r = await (j === i ? result : validators[j](value, parentPath));
					if (isOk(r)) return r;
					allErrors.push(r.error);
				}
				return buildError(allErrors);
			})();
			if (isOk(result)) return result;
			allErrors.push(result.error);
		}
		return buildError(allErrors);
	}, {
		kind: "union",
		members: validators
	});
}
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
