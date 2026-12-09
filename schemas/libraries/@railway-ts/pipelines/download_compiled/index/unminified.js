// ../node_modules/.pnpm/@railway-ts+pipelines@0.8.1_typescript@7.0.2/node_modules/@railway-ts/pipelines/dist/option-BwSKfXch.mjs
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
// ../node_modules/.pnpm/@railway-ts+pipelines@0.8.1_typescript@7.0.2/node_modules/@railway-ts/pipelines/dist/schema/index.mjs
/** From the global registry, so a second copy of the package still reads the parts another copy set. */
const PARTS = Symbol.for("@railway-ts/pipelines/parts");
/** What every validator that checks one value says: this one frozen object. */
const VALUE = Object.freeze({ kind: "value" });
const isObject = (value) => typeof value === "object" && value !== null;
/** Whether a member is a validator. What it returns is checked where it is called. */
const isPart = (value) => typeof value === "function";
/** Whether something is a validator that takes any value, as an object's field does. */
const isFieldPart = (value) => isPart(value);
/** Whether a member is a list. Its entries are checked by {@link namesValidators}. */
const isListOf = (value) => Array.isArray(value);
/** Whether a member is a record. Its entries are checked by {@link namesValidators}. */
const isRecordOf = (value) => isObject(value);
/**
* A frozen shallow copy of a list of validators, or `false` when an entry of the list is no validator. The list is read
* as `union` reads it when it runs: the entry at each index from 0 up, each read once, and the length before each. No
* method of the list is called, so a list with an iterator or an `entries` of its own is copied by its indexes. The
* copy stops at the first entry that is no validator, a hole included, and no index after it is read: such a list says
* nothing, however long it is. The validators are kept as they are.
*/
const frozenList = (list) => {
	const copy = [];
	for (let index = 0; index < list.length; index += 1) {
		const entry = Reflect.get(list, index);
		if (!isPart(entry)) return false;
		copy.push(entry);
	}
	return isListOf(copy) && Object.freeze(copy);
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
* A frozen shallow copy of a record of validators, with no prototype ({@link bareRecord}). It holds the record's own
* enumerable keys, each entry read once and kept as it is.
*/
const frozenRecord = (record) => Object.freeze(Object.assign(bareRecord(), record));
/**
* What a getter of a record gives now, or nothing when it throws. For asking, which throws nothing: a getter that
* names a schema that isn't there yet throws, and so may any getter. An error it throws is not lost to the schema,
* which reads the getter itself when it runs.
*/
const tried = (record, key) => {
	try {
		return Reflect.get(record, key);
	} catch {
		return;
	}
};
/**
* The validator said for a key of a record that is a getter. A getter is read when the schema is used, never as it is
* built: it may name a schema that isn't there yet, build a schema each time it is read, or keep the one it built, and
* each of those goes wrong when it is read too early. So the key holds this validator, which stands for whatever the
* getter gives, and reads the getter with the record as its receiver, as the schema does:
*
* - Called, it runs the validator the getter gives then, as the schema does each time it runs. While the getter gives
*   no validator, it throws a `TypeError`.
* - Asked what it says, it says what the validator the getter gives then says ({@link partsOf}), and nothing while the
*   getter throws or gives none. It holds a getter of its own under the parts key for that, where every other
*   validator holds its parts.
*
* So what is said below such a key is not fixed when the schema is built, and it can lead back to the schema.
*/
const standIn = (record, key) => Object.defineProperty((value, ...[path]) => {
	const entry = Reflect.get(record, key);
	if (!isFieldPart(entry)) throw new TypeError(`The getter of ${String(key)} gives no validator`);
	return entry(value, path);
}, PARTS, { get: () => partsOf(tried(record, key)) });
/**
* Whether `object()` and `discriminatedUnion()` say a record as it is given: no key of its own is a getter or holds an
* entry they skip, and none is a symbol. Almost every record is one. No getter of the record is run to find out: a key
* is asked for the value it holds, and a getter holds none. (A Proxy answers that from its own traps.)
*/
const runsAsGiven = (record) => Object.getOwnPropertySymbols(record).length === 0 && Object.keys(record).every((key) => Boolean(Object.getOwnPropertyDescriptor(record, key)?.value));
/**
* A frozen copy of a record as `object()` and `discriminatedUnion()` run it, with no prototype ({@link bareRecord}). It
* holds the record's own enumerable keys, each data entry read once. A key that is a getter holds a {@link standIn}:
* the getter isn't run. An entry they skip when they run, which is one that is `undefined`, `null` or otherwise falsy,
* is left out. So what they say names the validators they run.
*
* A record they say as it is given ({@link runsAsGiven}) is copied as any other is, by {@link frozenRecord}, which is
* one call. The walk below gives the same copy of such a record that is no Proxy, more slowly. A key that is a symbol
* is no field or variant: the walk keeps it as `frozenRecord` does, whatever it holds, but for its getter, which isn't
* run either.
*/
const frozenRunRecord = (record) => {
	if (runsAsGiven(record)) return frozenRecord(record);
	const copy = bareRecord();
	for (const key of Reflect.ownKeys(record)) {
		const described = Reflect.getOwnPropertyDescriptor(record, key);
		if (described?.enumerable !== true) continue;
		const entry = described.get === void 0 ? Reflect.get(record, key) : standIn(record, key);
		if (entry || typeof key === "symbol") Reflect.set(copy, key, entry);
	}
	return Object.freeze(copy);
};
/**
* The parts {@link bodyOf} read, frozen, with each list in them a frozen shallow copy, and each record the copy
* `copyRecord` makes. `value` is always {@link VALUE}. `false` when a list in them has an entry that is no validator
* ({@link frozenList}); the entries of a record are checked on its copy, by {@link namesValidators}. A kind added to or
* taken from {@link SchemaParts} fails to compile here until it is covered.
*/
const frozen = (parts, copyRecord) => {
	switch (parts.kind) {
		case "object": return Object.freeze({
			...parts,
			fields: copyRecord(parts.fields)
		});
		case "tuple": {
			const items = frozenList(parts.items);
			return items && Object.freeze({
				...parts,
				items
			});
		}
		case "union": {
			const members = frozenList(parts.members);
			return members && Object.freeze({
				...parts,
				members
			});
		}
		case "discriminatedUnion": return Object.freeze({
			...parts,
			variants: copyRecord(parts.variants)
		});
		case "chain": {
			const steps = frozenList(parts.steps);
			return steps && Object.freeze({
				...parts,
				steps
			});
		}
		case "array":
		case "required":
		case "optional":
		case "emptyAsOptional":
		case "wrapper": return Object.freeze({ ...parts });
		case "value": return VALUE;
	}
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
* The parts of `kind` a body says: the kind and that kind's members, each read once, wherever it lives on the body (an
* inherited member or a getter counts), and nothing else. False when a member isn't the container its kind's parts
* must have. It doesn't read the entries of a list or a record: {@link namesValidators} checks them on the copy
* {@link mark} keeps and on what {@link partsOf} reads. A kind added to or taken from {@link SchemaParts} fails to
* compile here until its members are read.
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
			const length = read(body, "length");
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
/** Whether every entry of a list, read by index from 0 up to its length, is a validator. A hole is none. */
const isPartAtEveryIndex = (list) => {
	for (let index = 0; index < list.length; index += 1) if (!isPart(Reflect.get(list, index))) return false;
	return true;
};
/**
* Whether every entry under one of a record's own enumerable string keys is a validator: the entries `Object.values`
* reads, each once. No other key is looked at: one the record inherits, one it doesn't enumerate, or a symbol.
*/
const isPartUnderEveryKey = (record) => {
	for (const entry of Object.values(record)) if (!isPart(entry)) return false;
	return true;
};
/**
* Whether parts name validators only: every entry of the list or the record their kind holds (`fields`, `items`,
* `members`, `variants`, `steps`) is a validator. Parts of the other kinds hold one validator or none, which
* {@link bodyOf} has checked. A kind added to or taken from {@link SchemaParts} fails to compile here until it is
* covered.
*/
const namesValidators = (parts) => {
	switch (parts.kind) {
		case "object": return isPartUnderEveryKey(parts.fields);
		case "tuple": return isPartAtEveryIndex(parts.items);
		case "union": return isPartAtEveryIndex(parts.members);
		case "discriminatedUnion": return isPartUnderEveryKey(parts.variants);
		case "chain": return isPartAtEveryIndex(parts.steps);
		case "array":
		case "required":
		case "optional":
		case "emptyAsOptional":
		case "wrapper":
		case "value": return true;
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
* Whether something is parts of a kind this copy knows, with the body that kind has, that name validators only. The
* entries checked are those of the list or the record {@link readParts} read, so no member is read twice.
*/
const isParts = (value) => {
	const said = readParts(value);
	return said !== void 0 && namesValidators(said);
};
/**
* Records on a validator a frozen copy of the parts it is given, its records copied by `copyRecord`. It reads the parts
* with {@link readParts}, so what is recorded is what {@link partsOf} reads back, and nothing of a list or a record is
* read unless the parts can be: the copy then reads each entry once, a list up to its first entry that is no validator,
* and it is the copy's entries that {@link namesValidators} checks. Given parts that can't be read, `undefined` among
* them, or whose list or record has an entry that is no validator, it records nothing and returns the validator as it
* is, so the validator says nothing. An error thrown by the list or the record as it is read, or by a getter of the
* parts, reaches the caller.
*/
const marked = (validator, parts, copyRecord) => {
	const said = readParts(parts);
	if (said === void 0) return validator;
	const copy = frozen(said, copyRecord);
	if (copy === false || !namesValidators(copy)) return validator;
	return Object.defineProperty(validator, PARTS, { value: copy });
};
/**
* What a combinator records on the function it has just built ({@link marked}). A combinator builds whatever it is
* given, as it did before a validator said anything: when reading its list or its record throws (a getter at an index
* that names a schema that isn't there yet, a Proxy whose trap throws), the validator says nothing, and the error comes
* when the validator runs and reads them again.
*/
const markedByCombinator = (validator, parts, copyRecord) => {
	try {
		return marked(validator, parts, copyRecord);
	} catch {
		return validator;
	}
};
/**
* Records what a validator says about itself, on the validator. For the function a combinator of this package has just
* built, and for nothing else: a validator is marked once, as it is built, so what it says never changes, and it can
* only name validators that were there before it. What it keeps is a frozen copy of the parts ({@link marked}), so a
* list or a record changed afterwards changes nothing. Given parts that can't be read, or whose list or record has an
* entry that is no validator, which the types reject, or can't be read without an error, the validator says nothing
* ({@link markedByCombinator}). Given `undefined`, it records nothing: that is for a combinator that says something
* for some of its arguments and nothing for others, as `literal()` says nothing for an object. One that never says
* anything returns its function unmarked.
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
const mark = (validator, parts) => markedByCombinator(validator, parts, frozenRecord);
/**
* As {@link mark}, for `object()` and `discriminatedUnion()`, which read their record again each time they run. The
* copy kept here runs no getter of the record: it says a getter's key with a validator that runs what the getter gives
* when it is called, and says what the getter gives when it is asked. It leaves out an entry that is `undefined`,
* `null` or otherwise falsy, which the two skip when they run. So what they say names the validators they run. The
* record they were given is left as it was.
*
* @param validator - The function the combinator just built
* @param parts - What it says, its record as the combinator was given it
* @returns The same function
*/
const markSkipping = (validator, parts) => markedByCombinator(validator, parts, frozenRunRecord);
function withParts(validator, parts) {
	return marked((value, ...[path]) => validator(value, path), parts, frozenRecord);
}
/**
* What a validator says about itself, or undefined when it says nothing. It reads the parts only when the validator
* holds them as its own: a function that inherits them, from its prototype or from `Function.prototype`, says nothing.
* It returns the parts the validator holds, the same object, when they are parts of a kind this copy knows, with the
* body that kind has, that name validators only: parts whose list or record has an entry that is no validator say
* nothing.
*
* The validator `object()` and `discriminatedUnion()` say for a key that is a getter holds no parts of its own. Asked,
* it reads the getter and answers with the parts of the validator the getter gives then, so the answer can differ from
* one call to the next, and it is undefined while the getter throws or gives no validator.
*
* @example
* const user = object({ name: required(string()) });
* const parts = partsOf(user);
* // { kind: 'object', fields: { name }, strict: true }: each field is a validator of its own
* if (parts?.kind === 'object') parts.fields['name']?.('Ada'); // ok('Ada')
*
* @param validator - Any validator
* @returns Its parts, or undefined
*/
const partsOf = (validator) => {
	if (typeof validator !== "function" || !Object.hasOwn(validator, PARTS)) return void 0;
	const said = Reflect.get(validator, PARTS);
	return isParts(said) ? said : void 0;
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
	return markSkipping((obj, parentPath = []) => {
		if (!isObjectRecord(obj)) return err([{
			path: parentPath,
			message: "Expected an object"
		}]);
		const abortEarly = _getAbortEarly();
		const allErrors = [];
		const validatedObj = {};
		if (strict !== false) {
			const extraKeys = Object.keys(obj).filter((key) => !Object.hasOwn(schema, key));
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
		for (const key in schema) {
			if (!Object.hasOwn(schema, key)) continue;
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
	return mark((value, path = []) => {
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
	return mark((value, parentPath = []) => {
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
