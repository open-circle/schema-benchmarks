// ../node_modules/.pnpm/@railway-ts+pipelines@0.18.1_typescript@7.1.2/node_modules/@railway-ts/pipelines/dist/option-DA5ojBZm.mjs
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
// ../node_modules/.pnpm/@railway-ts+pipelines@0.18.1_typescript@7.1.2/node_modules/@railway-ts/pipelines/dist/schema/index.mjs
/**
* A path one key below another: the path above, the key, and how many keys the path has, the root's included. A class,
* so that a link is known by how it was made: an object of the same shape given from outside the library is no path.
*/
var Link = class {
	above;
	key;
	depth;
	/**
	* @param above - The path above
	* @param key - The key below it
	* @param depth - How many keys the path has, the root's included
	*/
	constructor(above, key, depth) {
		this.above = above;
		this.key = key;
		this.depth = depth;
	}
};
/**
* How many keys a path has, the root's included: what the 500-key limit counts. A root that is no array has none.
*
* @param at - The path
* @returns Its keys
*/
const depthOf = (at) => {
	if (Array.isArray(at)) return at.length;
	return at instanceof Link ? at.depth : 0;
};
/**
* The path one key below `at`: a new link, the keys above it not copied.
*
* @param at - The path above
* @param key - The key below it
* @returns The link
*/
const below = (at, key) => new Link(at, key, depthOf(at) + 1);
/**
* A path as an array: a root as it was given, `[]` for a root that is no array, and a link as a new array of every key
* from the root's first, made in a loop (a path 500 keys deep takes no frames), so each error and each validator of
* your own gets one of its own.
*
* @param at - The path
* @returns Its keys, in order
*/
const pathOf = (at) => {
	if (Array.isArray(at)) return at;
	if (!(at instanceof Link)) return [];
	const path = new Array(at.depth);
	let index = at.depth;
	let up = at;
	while (index > 0 && !Array.isArray(up)) {
		index -= 1;
		path[index] = up.key;
		up = up.above;
	}
	if (Array.isArray(up)) for (let i = 0; i < index; i += 1) path[i] = up[i];
	return path;
};
/** Whether a piece is a list. */
const isList = (piece) => Array.isArray(piece);
/**
* A combinator's errors as one piece: its one piece as it came, or the pieces gathered in order.
*
* @param pieces - Its own errors and its children's pieces, in order: one or more
* @returns One piece
*/
const gathered = (pieces) => pieces.length === 1 ? pieces[0] : {
	kind: "gathered",
	pieces
};
/**
* A list a validator not in the registry gave, copied once, by reading it as `addErrors()` read it on 0.17.1: one by
* one, so an `error` that is no list throws a `TypeError`, a list that can be read once is read once, and a list
* changed afterwards is taken as it was.
*
* @param more - The list it gave
* @returns A list of the same errors, the library's own
*/
const arrived = (more) => {
	const list = [];
	for (const error of more) list.push(error);
	return list;
};
/**
* A piece, with the list a validator not in the registry gave read and copied: for a combinator that reads its
* children's errors, where it read them on 0.17.1.
*
* @param piece - What a child's failing answer holds
* @returns The piece to keep
*/
const settled = (piece) => !isList(piece) && piece.kind === "given" ? arrived(piece.list) : piece;
/**
* A validator's answer as one of the library's own reads it: a failing answer of a validator not in the registry holds
* its list as it was given ({@link Given}), and a passing one is as it came.
*
* @param result - What the validator answered
* @returns The answer, for the library's own
*/
const asGiven = (result) => result.ok ? result : err({
	kind: "given",
	list: result.error
});
/**
* The first error of a check's failing answer, which is a list: what a union reads of a check that set a member aside.
* Undefined for any other piece.
*
* @param piece - What the check's failing answer holds
* @returns Its first error, or undefined
*/
const firstOf = (piece) => isList(piece) ? piece[0] : void 0;
/** Each prefixed union's node's copies, made once and given wherever the node is met. */
const copiesOf = /* @__PURE__ */ new WeakMap();
/** Lists errors in order, but those the union's record above them has listed already. */
const addAll$1 = (into, errors) => {
	const { list, seen } = into;
	if (seen === void 0) {
		for (const error of errors) list.push(error);
		return;
	}
	for (const error of errors) {
		const { size } = seen;
		seen.add(error);
		if (seen.size > size) list.push(error);
	}
};
/**
* Starts on a piece: lists a list's errors, and puts a node's pieces on the stack, but a union's node its record has
* met before, which listed then all it holds.
*/
const enter$1 = (piece, into, stack) => {
	if (isList(piece)) {
		addAll$1(into, piece);
		return;
	}
	if (piece.kind === "gathered") {
		stack.push({
			pieces: piece.pieces,
			next: 0,
			into,
			prefixed: void 0
		});
		return;
	}
	if (into.seen !== void 0) {
		const { size } = into.seen;
		if (into.seen.add(piece).size === size) return;
	}
	if (piece.prefix === void 0) {
		const record = into.seen === void 0 ? {
			list: into.list,
			seen: /* @__PURE__ */ new Set()
		} : into;
		stack.push({
			pieces: piece.pieces,
			next: 0,
			into: record,
			prefixed: void 0
		});
		return;
	}
	const copies = copiesOf.get(piece);
	if (copies !== void 0) {
		addAll$1(into, copies);
		return;
	}
	stack.push({
		pieces: piece.pieces,
		next: 0,
		into: {
			list: [],
			seen: /* @__PURE__ */ new Set()
		},
		prefixed: {
			node: piece,
			above: into
		}
	});
};
/**
* The list a node of lists holds, without the walk: every error in order, each once below a union's node, as
* {@link listOf} lists it. Undefined for a node that holds another node.
*
* @param piece - A node, gathered or a union's with no prefix
* @returns Its errors, a new list, or undefined
*/
const listsOf = (piece) => {
	const { pieces } = piece;
	if (!allLists(pieces)) return void 0;
	if (pieces.length === 1 && (piece.kind !== "union" || pieces[0].length <= 1)) return [...pieces[0]];
	const into = {
		list: [],
		seen: piece.kind === "union" ? /* @__PURE__ */ new Set() : void 0
	};
	for (const each of pieces) addAll$1(into, each);
	return into.list;
};
/** Whether each piece of a node is a list. */
const allLists = (pieces) => {
	for (const each of pieces) if (!isList(each)) return false;
	return true;
};
/**
* A failing union's node, its prefixed copies made now when it has a prefix ({@link listOf}), as 0.17.1 made them as the
* union failed: an error that is no object, or whose message throws as it is read, throws then, before anything after
* the union runs, and a message changed afterwards is listed as it was. A node with no prefix is listed where the
* answer leaves the library.
*
* @param node - The union's node
* @returns The same node
*/
const failedUnion = (node) => {
	if (node.prefix !== void 0) listOf$1(node);
	return node;
};
/**
* The list a piece holds, made once, as the function users call gives it: every error in order, each once from the
* outermost union's node down, as unions listed them on 0.17.1. Below a union's node, an error listed before is left
* out, and so is a union's node met before (an answer kept and reached again), at the cost of meeting it. A prefixed
* union lists the errors below it once each, by a record of its own, and gives copies with its prefix, made once for
* its node and given wherever it is met, which the record above it holds. Outside any union's node nothing is left
* out. Each error is the object the validator that made it made, but for a prefixed union's copies.
*
* A loop with a stack of its own: a piece as deep as the 500-key limit takes no frames.
*
* @param piece - What a failing answer holds
* @returns Its errors, a new list
*/
const listOf$1 = (piece) => {
	if (isList(piece)) return [...piece];
	if (piece.kind !== "union" || piece.prefix === void 0) {
		const listed = listsOf(piece);
		if (listed !== void 0) return listed;
	}
	const top = {
		list: [],
		seen: void 0
	};
	const stack = [];
	enter$1(piece, top, stack);
	while (stack.length > 0) {
		const frame = stack.at(-1);
		if (frame.next < frame.pieces.length) {
			const next = frame.pieces[frame.next];
			frame.next += 1;
			enter$1(next, frame.into, stack);
			continue;
		}
		stack.pop();
		if (frame.prefixed === void 0) continue;
		const { node, above } = frame.prefixed;
		const copies = frame.into.list.map((error) => ({
			...error,
			message: `${node.prefix}: ${error.message}`
		}));
		copiesOf.set(node, copies);
		addAll$1(above, copies);
	}
	return top.list;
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
* @param at - The combinator's path, {@link DEEPEST} keys or more
* @returns One error at that path
*/
const tooDeep = (at) => err([{
	path: pathOf(at),
	message: TOO_DEEP
}]);
/**
* The message of the error `object()` and `discriminatedUnion()` give for a value that is no record, and of why a union
* sets one aside for it.
*
* Not part of the package's API.
*/
const EXPECTED_OBJECT = "Expected an object";
/**
* The message of the error `array()`, `tuple()` and `tupleOf()` give for a value that is no array, and of why a union
* sets one aside for it.
*
* Not part of the package's API.
*/
const EXPECTED_ARRAY = "Expected an array";
/**
* The error `object()` and `discriminatedUnion()` give for a value that is no record.
*
* @param at - The combinator's path
* @returns One error at that path
*/
const notARecord = (at) => err([{
	path: pathOf(at),
	message: EXPECTED_OBJECT
}]);
/**
* The error `array()`, `tuple()` and `tupleOf()` give for a value that is no array.
*
* @param at - The combinator's path
* @returns One error at that path
*/
const notAnArray = (at) => err([{
	path: pathOf(at),
	message: EXPECTED_ARRAY
}]);
/**
* Finishes a combinator's run from its first child that answers later, so that `object()`, `array()`, `tuple()` and
* `tupleOf()` give the same answer whether a child is sync or async. Each runs its children in a loop of its own while
* they answer now, and hands over here at the first that answers later: this runs the children after it, in order,
* then waits for every answer from `first` on and takes them in order, so each passing child's value is kept in the
* children's order and the errors come in that order too, after the ones found before `first`. Each failing child's
* piece is kept as it came, but a list a validator not in the registry gave, which is read and copied here, as it was
* read on 0.17.1, once every answer has settled.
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
* @param pieces - The errors found before `first`, which come first, as pieces
* @param abortEarly - Whether a child that fails now stops the loop
* @param output - The combinator's value, which `take` fills, given once every child passed
* @returns A native promise of the combinator's answer
*/
const finishInOrder = (first, answer, count, run, take, pieces, abortEarly, output) => {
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
	return Promise.all(later).then((answers) => {
		for (const [n, result] of answers.entries()) results[laterAt[n]] = result;
		for (const [k, result] of results.entries()) {
			if (result === NO_ANSWER) continue;
			if (result.ok) take(first + k, result.value);
			else pieces.push(settled(result.error));
		}
		return pieces.length > 0 ? err(gathered(pieces)) : ok(output);
	});
};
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
* Whether two values are the same as `includes` and a `Set` match them: `NaN` is `NaN`, and `0` is `-0`.
*
* Not part of the package's API.
*
* @param a - A value
* @param b - Another
* @returns Whether they are the same
*/
const sameValueZero = (a, b) => a === b || Number.isNaN(a) && Number.isNaN(b);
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
/**
* A {@link CheckMisfit} that holds what its message is made of: for a check at a field, the property there, which the
* check runs on when asked; for a check that ran to tell, its message, kept from that run. A class where it pays: each
* reason is one object, its message a method of all of them, where a function made for each was a closure and its
* context more, for each member a union sets aside. A failing union([string(), number()]) called on its own took 77-79
* ns under Bun, where it takes 68-69 (Node: 84-86, 82-84).
*/
var Reason = class {
	by;
	key;
	expected;
	matched;
	check;
	given;
	told;
	/**
	* @param by - How the check set the member aside
	* @param key - The field, for `field`
	* @param expected - What the check expected there
	* @param matched - For `field`, how many fields of fixed values matched before it
	* @param check - The check to run on `given` for its message, or undefined for one `told`
	* @param given - The value, or the property at the field
	* @param told - The message, for no `check`
	*/
	constructor(by, key, expected, matched, check, given, told) {
		this.by = by;
		this.key = key;
		this.expected = expected;
		this.matched = matched;
		this.check = check;
		this.given = given;
		this.told = told;
	}
	message() {
		const { check, told } = this;
		return check === void 0 ? told : messageOf(check(this.given, ROOT));
	}
};
/**
* Why a check that says what it takes once set a member aside, by its kind or by its values ({@link checkMisfit}): it
* holds nothing of the value, so one for each check and each way serves every value, and setting a member aside makes
* nothing. Its message is the check's, run on the value the union reports for when asked.
*/
var Aside = class {
	by;
	key;
	expected;
	matched;
	check;
	/**
	* @param by - How the check sets a member aside
	* @param expected - What the check expects
	* @param check - The check, run on the value for the message
	*/
	constructor(by, expected, check) {
		this.by = by;
		this.key = void 0;
		this.expected = expected;
		this.matched = 0;
		this.check = check;
	}
	message(value) {
		return messageOf(this.check(value, ROOT));
	}
};
/**
* What a union answers, as it is about to try it, for a member it can tell the fit of only by trying it: a union, there
* or below `lazy()`, `required()`, `optional()` or `emptyAsOptional()`, which decides which of its members the value
* fits as it runs, and answers that it fits none of them when it fits none ({@link decided}).
*/
const TRYING = Symbol("trying");
/**
* What says a member is set aside when the union asking reports nothing of it: a member the value fits is before it, or
* the union only looks ahead for one. A union that reported it would fail at once, as it holds no check.
*/
const SET_ASIDE = /* @__PURE__ */ Object.freeze({
	by: "members",
	misfits: /* @__PURE__ */ Object.freeze([]),
	voice: void 0
});
/** Each validator of the library's own, with its inner form, how it is set aside, and what it says it takes. */
const known = /* @__PURE__ */ new WeakMap();
/**
* An entry of the registry, with every field {@link Known} has as its own, those it doesn't hold `undefined`: so no field
* is read from `Object.prototype`, where a key planted by a merge of JSON's `__proto__`, such as `said`, `taken` or
* `byKind`, would set aside a member that passes, or make a union that reports it throw.
*
* @param inner - Its inner form
* @param misfit - For a combinator, how it is set aside
* @param rule - For a combinator, how a field holding it tells a property, `false` for one that reads no fixed values;
* undefined for a check of one value, whose rule is made at the first ask
* @param said - For a check of one value, what it says it takes
* @param handsOn - Whether it is a check that takes every value of its kind and hands it on as it is
* @returns The entry
*/
const entryOf = (inner, misfit, rule, said, handsOn) => ({
	inner,
	misfit,
	rule,
	handsOn,
	said,
	taken: void 0,
	lastSaid: void 0,
	lastTaken: void 0,
	byKind: void 0,
	byValue: void 0
});
function own(...args) {
	const [validator] = args;
	known.set(validator, args.length === 1 ? entryOf(args[0], void 0, void 0, void 0, false) : entryOf(args[1], args[2], args[3] ?? false, void 0, false));
	return validator;
}
/**
* What the registry holds of a validator, when it is one of the library's own: its inner form, the function to call
* with a link, and how it is set aside ({@link decided}).
*
* @param validator - Any validator
* @returns What the registry holds of it, or undefined for a validator of your own, a Proxy, or another copy's
*/
const knownOf = (validator) => known.get(validator);
/**
* A validator's inner form, when it is one of the library's own: the function to call with a link.
*
* @param validator - Any validator
* @returns Its inner form, or undefined for a validator of your own, a Proxy, or another copy's
*/
const innerOf = (validator) => knownOf(validator)?.inner;
/**
* The inner form of the validator a combinator read last at each index of its list or record, for `object()` and
* `tuple()`, which read theirs again at each run ({@link innerOf}): read from the registry again only for another
* validator at that index, as a validator's inner form is the same always. One for each combinator, made as it is
* built, and called before the child runs, so it puts no frame between them. `union()` keeps its own, of what the
* registry holds of each member: through this one, its fit check of 50 tagged objects on 100,000 rows took 6% more
* under Bun.
*
* @returns The inner form of the validator at an index, or undefined for one not in the registry
*/
const slots = () => {
	const held = [];
	const inners = [];
	return (i, validator) => {
		if (held[i] === validator) return inners[i];
		const inner = innerOf(validator);
		held[i] = validator;
		inners[i] = inner;
		return inner;
	};
};
/**
* Registers a check of one value the library just built as one of its own, its own inner form, as {@link own} registers
* a check, with what it says it takes, for the library's own to read ({@link Known}'s `said`): a marked check is
* registered here, and never by {@link own} too. Its type asks for a function that takes its path as a link, as every
* check the library registers does. Set as the check is marked, and never by `withParts()`: what that says is a
* caller's, and nothing the library trusts.
*
* @param validator - The check the library just built
* @param description - What it says, or what reads it at each call
* @param handsOn - Whether it takes every value of the kind it says and hands it on as it is ({@link Known})
*/
const describeAs = (validator, description, handsOn) => {
	known.set(validator, entryOf(validator, void 0, void 0, description, handsOn));
};
/**
* The kind and the values a check says, read as the description's own: a kind or values planted on `Object.prototype`
* are none. What a member it sets aside expects is its values, or, where it says none beside a kind, that kind.
*/
const takenOf = (said, once) => {
	const takes = Object.hasOwn(said, "takes") ? said.takes : void 0;
	const values = Object.hasOwn(said, "values") ? said.values : void 0;
	return {
		takes,
		values,
		expected: values !== void 0 && (values.length > 0 || takes === void 0) ? values : takes,
		once
	};
};
/**
* The kind and the values an entry of the registry says, read now: kept at the first read for a check that says them
* once, and read at each for one that reads its list each time, kept while it says the same object.
*/
const takenBy = (entry) => {
	if (entry === void 0 || entry.taken !== void 0) return entry?.taken;
	const said = entry.said;
	if (typeof said !== "function") return said === void 0 ? void 0 : entry.taken = takenOf(said, true);
	const now = said();
	if (now === void 0) return void 0;
	if (entry.lastSaid !== now) {
		entry.lastSaid = now;
		entry.lastTaken = takenOf(now, false);
	}
	return entry.lastTaken;
};
/**
* The message of what a check answered, when it failed: its first error's. Empty for an answer that passed or comes
* later, which no check that sets a member aside gives.
*/
const messageOf = (answer) => (isPromiseLike(answer) || answer.ok ? void 0 : firstOf(answer.error)?.message) ?? "";
/**
* Whether a value is of the kind a check of one value takes ({@link ValueKind}), told as the checks tell it, for a
* union: `number()` takes a number that isn't `NaN`, as every check that says `'number'` and no values fails `NaN`
* (`number()`, `integer()`, `finite()`), while a check that says values is told by them (`literal(NaN)` takes `NaN`).
*/
const isOfKind = (value, kind, values) => {
	if (kind === "null") return value === null;
	if (kind === "date") return isDate(value);
	return typeof value === kind && (kind !== "number" || values !== void 0 || !Number.isNaN(value));
};
/** Whether a check that says its values once takes a value: one of them, as `literal()` matches its value. */
const holds = (values, value) => {
	for (let i = 0; i < values.length; i += 1) if (sameValueZero(values[i], value)) return true;
	return false;
};
/**
* The root path a union runs a check at to tell whether a member fits, and makes the message of a check that set a
* member aside at: one array, made once, which the error the check makes holds, and which is never read, since only its
* message is.
*/
const ROOT = [];
/**
* Whether the value a union checks its members against is a record ({@link isObjectRecord}), read once for all of
* them: its type tag is read once, whatever getter it is.
*
* @param facts - What the check has read of the value
* @param value - The value
* @returns Whether it is a record
*/
const isRecord = (facts, value) => facts.record ??= isObjectRecord(value);
/**
* Why a check of one value is set aside for a value, by what it says it takes ({@link takenBy}): by its kind, when
* it says one and the value isn't of it ({@link isOfKind}); by its values, when it says some and the value isn't one of
* them, told by them ({@link holds}): one reason for each way, made at the first ({@link Aside}). A check that reads
* its values from a list each time it runs is decided by running it ({@link listMisfit}).
*/
const checkMisfit = (entry, value, why) => {
	if (typeof entry.said === "function") return listMisfit(entry, value, why);
	const taken = takenBy(entry);
	const expected = taken?.expected;
	if (taken === void 0 || expected === void 0) return void 0;
	const { takes, values } = taken;
	if (takes !== void 0 && !isOfKind(value, takes, values)) return why ? entry.byKind ??= new Aside("kind", expected, entry.inner) : SET_ASIDE;
	if (values === void 0 || holds(values, value)) return void 0;
	return why ? entry.byValue ??= new Aside("value", expected, entry.inner) : SET_ASIDE;
};
/**
* Why a check that reads its values from a list each time it runs is set aside for a value, as `oneOf()` and
* `stringEnum()` are: decided by running it, as a list can be an `Array` whose `includes` says otherwise, so a value it
* passes fits, and its list is not read. For a value it fails, the list is read by its indexes, as `partsOf()` reads
* it: the check is set aside while the list holds primitives only, which it says, by its kind when it says one the
* value isn't of, else by its values, with the message it gave; a list that holds something else says nothing, and
* the member is tried.
*/
const listMisfit = (entry, value, why) => {
	const answer = entry.inner(value, ROOT);
	if (isPromiseLike(answer) || answer.ok) return void 0;
	const taken = takenBy(entry);
	const expected = taken?.expected;
	if (taken === void 0 || expected === void 0) return void 0;
	if (!why) return SET_ASIDE;
	const { takes, values } = taken;
	return new Reason(takes !== void 0 && !isOfKind(value, takes, values) ? "kind" : "value", void 0, expected, 0, void 0, void 0, messageOf(answer));
};
function decided(entry, value, facts, trying, why) {
	if (entry === void 0) return void 0;
	try {
		return entry.misfit === void 0 ? checkMisfit(entry, value, why) : entry.misfit(value, facts, trying, why);
	} catch {
		return;
	}
}
/**
* How a union tells that a field holding a validator certainly fails a property ({@link FieldRule}), or none for one
* that reads no fixed values: a combinator's, made as it was built; a check's, made at the first ask from what it says
* and kept on what the registry holds of it, as what a check says once is the same always, and one that reads its
* values from a list reads them at each ask. Neither reads anything that can change as it is made: what `lazy()`'s
* `get` gives and a union's members are read at each ask, by their rules ({@link LiveRule}).
*
* @param entry - What the registry holds of the validator
* @returns Its rule, or undefined
*/
const ruleOf = (entry) => {
	entry.rule ??= checkRule(entry) ?? false;
	return entry.rule === false ? void 0 : entry.rule;
};
/** A check's rule ({@link CheckRule}): none for a check that says nothing, or says its values once, and none. */
const checkRule = (entry) => {
	const { said } = entry;
	if (said === void 0) return void 0;
	const taken = typeof said === "function" ? void 0 : takenBy(entry);
	if (taken !== void 0 && taken.values === void 0) return void 0;
	return {
		check: entry,
		taken,
		runs: entry.inner,
		refuses: false,
		tell: void 0,
		now: void 0
	};
};
/**
* A field's rule as it reads now: a rule read when asked, read ({@link LiveRule}), or the rule itself.
*
* @param rule - The rule
* @returns The rule as it reads now, or undefined where it reads no fixed values now
*/
const ruleNow = (rule) => rule.now === void 0 ? rule : rule.now();
/**
* How a union tells that a field's validator certainly fails a property ({@link FieldRule}): `object()` keeps it while
* the field holds the same validator.
*
* @param validator - The field's validator
* @returns Its rule, or undefined for a validator that reads no fixed values
*/
const fieldRuleOf = (validator) => {
	const entry = knownOf(validator);
	return entry === void 0 ? void 0 : ruleOf(entry);
};
/**
* Why an `object()` is set aside at one of its fields, for a record: when the field's validator certainly fails the
* record's own property there, read as `object()` reads it, `undefined` when it has none ({@link FieldRule}). The
* property is read only once the rule says the validator reads fixed values now: for a rule read at each ask, once it
* is read. By the values of a check, as {@link byValues} tells them; through a combinator, by how it tells
* ({@link AtField}). `true` for a property that is one of the values, and `false` when the field may take it. The
* check's rule is written out here, and not through byValues(): through it, a union of 3 tagged objects whose third
* passes took 191–197 ns a call under Bun, where it takes 187–189 (cfda74e3: 181–188).
*
* @param rule - How the union tells it for the field's validator
* @param record - The value
* @param key - The field
* @param why - Whether the union reports why: else {@link SET_ASIDE} says it is set aside
* @param matched - How many fields of fixed values before it the record's properties were one of
* @returns Why the object is set aside there, or whether the property is one of the field's values
*/
const misfitAt = (rule, record, key, why, matched) => {
	if (rule.check === void 0) {
		const now = rule.now === void 0 ? rule : rule.now();
		if (now === void 0) return false;
		const given = Object.hasOwn(record, key) ? record[key] : void 0;
		return now.check === void 0 ? now.tell(given, key, why, matched) : byValues(now, given, key, why, matched);
	}
	const { check, runs } = rule;
	const taken = rule.taken ?? takenBy(check);
	const values = taken?.values;
	if (taken === void 0 || values === void 0) return false;
	const given = Object.hasOwn(record, key) ? record[key] : void 0;
	const expected = taken.expected ?? values;
	if (taken.once || rule.refuses && (given === void 0 || given === null)) {
		if (holds(values, given)) return true;
		return why ? new Reason("field", key, expected, matched, runs, given, "") : SET_ASIDE;
	}
	const answer = runs(given, ROOT);
	if (isPromiseLike(answer) || answer.ok) return true;
	return why ? new Reason("field", key, expected, matched, void 0, void 0, messageOf(answer)) : SET_ASIDE;
};
/**
* Why an `object()` is set aside at its field for a property, by a field's rule as it reads now, or whether the
* property is one of the values it reads ({@link misfitAt}): through a combinator by how it tells, by a check's values
* as {@link byValues} tells them.
*
* @param rule - The field's rule, as it reads now
* @param given - The property
* @param key - The field
* @param why - Whether the union reports why: else {@link SET_ASIDE} says it is set aside
* @param matched - How many fields of fixed values before it the record's properties were one of
* @returns Why the object is set aside there, or whether the property is one of the values
*/
const tellBy = (rule, given, key, why, matched) => rule.check === void 0 ? rule.tell(given, key, why, matched) : byValues(rule, given, key, why, matched);
/**
* Why an `object()` is set aside at its field for a property, by the values a check says, or whether the property is
* one of them: told by them for a check that says them once, and by running the check for one that reads them from a
* list; under `required()`, `null` and `undefined` by them too, which it never runs the check for. The message is what
* the field's check, or `required()` of it, says, made when a union reports it.
*
* @param rule - The field's rule
* @param given - The property
* @param key - The field
* @param why - Whether the union reports why: else {@link SET_ASIDE} says it is set aside
* @param matched - How many fields of fixed values before it the record's properties were one of
* @returns Why the object is set aside there, or whether the property is one of the values
*/
const byValues = (rule, given, key, why, matched) => {
	const { check, runs } = rule;
	const taken = rule.taken ?? takenBy(check);
	const values = taken?.values;
	if (taken === void 0 || values === void 0) return false;
	const expected = taken.expected ?? values;
	if (taken.once || rule.refuses && (given === void 0 || given === null)) {
		if (holds(values, given)) return true;
		return why ? new Reason("field", key, expected, matched, runs, given, "") : SET_ASIDE;
	}
	const answer = runs(given, ROOT);
	if (isPromiseLike(answer) || answer.ok) return true;
	return why ? new Reason("field", key, expected, matched, void 0, void 0, messageOf(answer)) : SET_ASIDE;
};
/**
* The values a field's rule reads now ({@link ThroughRule}'s `values`, a check's values), or undefined where it reads
* none now.
*
* @param rule - The rule, as it reads now
* @returns Its values
*/
const valuesOf = (rule) => rule.check === void 0 ? rule.values() : (rule.taken ?? takenBy(rule.check))?.values;
/**
* A combinator's rule over the rule of the validator it hands a property to: made now over a rule that reads the same
* always; over one read when asked, read so too, and made again only when that one reads otherwise.
*
* @param rule - The validator's rule
* @param make - Makes the combinator's rule over the validator's, as it reads now
* @returns The combinator's rule
*/
const through = (rule, make) => {
	const read = rule.now;
	if (read === void 0) return make(rule);
	let last;
	let made;
	return {
		check: void 0,
		tell: void 0,
		now: () => {
			const now = read();
			if (now === void 0) return;
			if (now !== last) {
				made = make(now);
				last = now;
			}
			return made;
		}
	};
};
/**
* A combinator's rule over the validator it hands a property to ({@link through}), made as the combinator is built:
* what the registry holds of the validator, and its rule, are the same always, a rule read at each ask included. None
* where the validator reads no fixed values.
*
* @param validator - The validator it hands a property to
* @param make - Makes the combinator's rule over the validator's, as it reads now
* @returns The combinator's rule, or undefined
*/
const atFieldOf = (validator, make) => {
	const entry = knownOf(validator);
	const rule = entry === void 0 ? void 0 : ruleOf(entry);
	return rule === void 0 ? void 0 : through(rule, make);
};
/**
* What `required()` of a validator that reads fixed values expects of `null` or `undefined`, which it refuses without
* running the validator: the values the validator reads now, `true` where one of them is the value, as a check's
* values under `required()` tell it, and `false` where it reads none now. Through a combinator, the list given before
* while it holds the same values, so a union that reports it again finds what it kept ({@link Voice}).
*
* @param rule - The validator's rule, as it reads now
* @param given - `null` or `undefined`
* @param refused - What it expected before
* @returns What it expects, or whether it takes the value
*/
const expectedOf = (rule, given, refused) => {
	if (rule.check !== void 0) {
		const taken = rule.taken ?? takenBy(rule.check);
		const values = taken?.values;
		if (taken === void 0 || values === void 0) return false;
		return holds(values, given) || (taken.expected ?? values);
	}
	const values = rule.values();
	if (values === void 0) return false;
	if (holds(values, given)) return true;
	if (refused.last === void 0 || !holdsSame(values, refused.last)) refused.last = values;
	return refused.last;
};
/**
* What a field holding `required()` tells of a property: one that is neither `null` nor `undefined` as its validator
* does; one that is, by the values its validator reads ({@link expectedOf}), with `required()`'s message. Over a check,
* a check's rule, which `object()` reads written out ({@link misfitAt}), whose check still runs alone on a property
* `required()` hands on: a check reached through a chain, as `required(chain(oneOf(…), transform(…)))`'s, fails the
* chain when it fails, and no step after it runs as a union tells.
*
* @param rule - The validator's rule, as it reads now
* @param runs - `required()`'s inner form, which gives its message
* @returns Its rule
*/
const refusing = (rule, runs) => {
	if (rule.check !== void 0) {
		const check = rule.runs;
		return {
			check: rule.check,
			taken: rule.taken,
			runs: (value, at) => value === void 0 || value === null ? runs(value, at) : check(value, at),
			refuses: true,
			tell: void 0,
			now: void 0
		};
	}
	const refused = { last: void 0 };
	return {
		check: void 0,
		tell: (given, key, why, matched) => {
			if (given !== void 0 && given !== null) return rule.tell(given, key, why, matched);
			const expected = expectedOf(rule, given, refused);
			if (typeof expected === "boolean") return expected;
			return why ? new Reason("field", key, expected, matched, runs, given, "") : SET_ASIDE;
		},
		values: rule.values,
		now: void 0
	};
};
/**
* How a field holding `required()` tells a property ({@link refusing}), made as it is built: none where its validator
* reads no fixed values.
*
* @param validator - The validator it runs
* @param runs - `required()`'s inner form
* @returns Its rule, or undefined
*/
const requiredAtField = (validator, runs) => atFieldOf(validator, (rule) => refusing(rule, runs));
/** Why an `object()` or a `discriminatedUnion()` is set aside for a value that is no record: one object. */
const NO_RECORD = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ new Reason("kind", void 0, "object", 0, void 0, void 0, EXPECTED_OBJECT));
/** Why an `array()`, a `tuple()` or a `tupleOf()` is set aside for a value that is no array: one object. */
const NO_ARRAY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ new Reason("kind", void 0, "array", 0, void 0, void 0, EXPECTED_ARRAY));
/**
* How an `array()`, a `tuple()` or a `tupleOf()` is set aside: for a value that is no array.
*
* @param value - The value
* @returns Why, or undefined for a list
*/
const noArray = (value) => Array.isArray(value) ? void 0 : NO_ARRAY;
/**
* How `required()` is set aside: as its validator is, for a value it runs it for, one that is neither `null` nor
* `undefined`, and tried as it is; for one that is, which it refuses without running its validator, when the values
* its validator reads now don't hold it ({@link expectedOf}): by its value, expecting them, with its own message.
*
* @param validator - The validator it runs
* @param runs - `required()`'s inner form, which gives its message
* @returns Why a value certainly fails it
*/
const asRequired = (validator, runs) => {
	const entry = knownOf(validator);
	const refused = { last: void 0 };
	return (value, facts, trying, why) => {
		if (value !== void 0 && value !== null) return decided(entry, value, facts, trying, why);
		const rule = entry === void 0 ? void 0 : ruleOf(entry);
		const now = rule === void 0 ? void 0 : ruleNow(rule);
		const expected = now === void 0 ? false : expectedOf(now, value, refused);
		if (typeof expected === "boolean") return;
		return why ? new Reason("value", void 0, expected, 0, runs, value, "") : SET_ASIDE;
	};
};
/**
* What a union reads of a chain's steps: its leading kind checks, each of which takes every value of its kind and
* hands it on as it is ({@link Known}'s `handsOn`), and what the registry holds of the step after them, undefined when
* there is none or it is not the library's. Read as the chain is built: its steps are its own list, and what the
* registry holds of a validator is the same always.
*
* @param steps - The chain's steps
* @returns Its leading kind checks, and the step after them
*/
const stepsOf = (steps) => {
	const kinds = [];
	for (const step of steps) {
		const entry = knownOf(step);
		const takes = entry?.handsOn === true ? takenBy(entry)?.takes : void 0;
		if (entry === void 0 || takes === void 0) return [kinds, entry];
		kinds.push({
			entry,
			takes
		});
	}
	return [kinds, void 0];
};
/**
* How a chain is set aside: as its leading kind checks are, each of which fails the chain for a value not of its kind
* and hands any other on as it is, and then as the step after them is, which fails the chain when it fails
* ({@link stepsOf}); never tried to tell, as the chain gives the answer of its last step. A chain read past a parser
* that says a kind would set aside a value the parser changes into one the next step takes: it stops at any step but
* those kind checks. A chain of no steps fits, and one of kind checks only fits a value of their kinds.
*
* @param steps - The chain's steps
* @returns Why a value certainly fails it
*/
const asItsSteps = (steps) => {
	const [kinds, next] = stepsOf(steps);
	const asked = next?.misfit === void 0 && next?.said === void 0 ? void 0 : next;
	return (value, facts, _trying, why) => {
		for (let i = 0; i < kinds.length; i += 1) {
			const misfit = checkMisfit(kinds[i].entry, value, why);
			if (misfit !== void 0) return misfit;
		}
		return asked === void 0 ? void 0 : decided(asked, value, facts, false, why);
	};
};
/**
* How a field holding a chain tells a property ({@link ThroughRule}), made as the chain is built: by its leading kind
* checks, a property not of a kind setting the object aside there as the chain fails at that check, then as the step
* after them does ({@link stepsOf}). None where that step reads no fixed values, or there is none: a chain of kind
* checks only takes every value of their kinds. A step after a parser is never read, as the parser hands on another
* value.
*
* @param steps - The chain's steps
* @returns Its rule, or undefined
*/
const stepsAtField = (steps) => {
	const [kinds, next] = stepsOf(steps);
	const rule = next === void 0 ? void 0 : ruleOf(next);
	if (rule === void 0) return;
	return kinds.length === 0 ? rule : through(rule, (now) => pastKinds(kinds, now));
};
/**
* What a field holding a chain whose leading kind checks lead to a validator that reads fixed values tells of a
* property ({@link stepsAtField}).
*
* @param kinds - The chain's leading kind checks
* @param rule - The rule of the step after them, as it reads now
* @returns Its rule
*/
const pastKinds = (kinds, rule) => ({
	check: void 0,
	tell: (given, key, why, matched) => {
		for (let i = 0; i < kinds.length; i += 1) {
			const { entry, takes } = kinds[i];
			if (!isOfKind(given, takes, void 0)) return why ? new Reason("field", key, takes, matched, entry.inner, given, "") : SET_ASIDE;
		}
		return tellBy(rule, given, key, why, matched);
	},
	values: () => valuesOf(rule),
	now: void 0
});
/**
* What a validator not in the registry answered, as the library's own read it: now, or once it settles, as a native
* promise. A failing answer holds its list as it was given, which the combinator that reads it copies ({@link settled}).
*
* @param answer - What the validator answered
* @returns The same answer, for the library's own
*/
const asAnswer = (answer) => mapAnswer(answer, asGiven);
/**
* A validator as the library's own call it: its inner form, or, for any other, a function that calls it with the path
* as an array made for it. For a combinator whose child is the same at each run, chosen once as it is built, so that
* each run makes one call, and each level of a value takes the frames it took with a path; `lazy()`, whose child is
* read at each run, chooses at each run, and calls what this returns.
*
* @param validator - The combinator's child
* @returns What the combinator calls with a link
*/
const toInner = (validator) => innerOf(validator) ?? ((value, at) => asAnswer(validator(value, pathOf(at))));
/**
* A failing answer's list, made once, as the function users call gives it.
*
* @param answer - What an inner form answered
* @returns The answer with its errors as a list
*/
const listed = (answer) => answer.ok ? answer : err(listOf$1(settled(answer.error)));
/**
* What an inner form answered, as the function users call gives it: a failing answer's list made once, now or once it
* settles. Written out, and not through mapAnswer() as asAnswer() is: every call of a combinator from outside the
* library comes here, and through it an object() of five fields called directly took 2% more under Bun (221 ns, where
* it takes 217: medians of eight runs). An answer that comes later is an inner form's, a native promise.
*
* @param answer - What an inner form answered, now or later
* @returns The answer with its errors as a list, now or later
*/
const listedNowOrLater = (answer) => isPromiseLike(answer) ? answer.then(listed) : listed(answer);
/**
* The function users call for a combinator whose inner form is `inner`: it runs the inner form with the path it is
* given, and makes the list of a failing answer once, now or once it settles. Written where it is returned, so it has
* no name, and its path has a default, so its length is 1.
*
* @param inner - The combinator's inner form
* @returns The function users call
*/
const outer = (inner) => (value, path = []) => listedNowOrLater(inner(value, path));
/** No run: what holds while no entry and no union runs. Nothing is ever kept in it, so its count stays 0. */
const OUTSIDE = {
	abortEarly: false,
	answers: { count: 0 },
	keeping: false,
	ask: void 0,
	from: 0
};
let current = OUTSIDE;
/**
* Whether a union above asks the union that runs now why the value fits none of its members: it tries that union to
* tell, by its answer, there or below `lazy()`, `required()` or `optional()`, which hand the answer on. A union that
* fits none answers with why each member was set aside then, which the union above reads; else with its errors alone. A
* union says it while it calls each member ({@link askWhy}): true for one it tries so, false for any other, and puts
* back what held when the member returns or throws. Outside any union, and after an `await`, nothing asks.
*/
let asking = false;
/**
* Whether a union above asks the union that runs now why the value fits none of its members ({@link asking}).
*
* @returns Whether one asks
*/
const askingWhy = () => asking;
/**
* Says whether the union asks the member it calls now why the value fits none of its members ({@link asking}), and
* gives what held, which the union puts back when the member returns or throws.
*
* @param now - Whether the union tries the member to tell
* @returns What held before
*/
const askWhy = (now) => {
	const before = asking;
	asking = now;
	return before;
};
/** Whether validators may stop at the first failure now. */
const getAbortEarly = () => current.abortEarly;
/**
* The run validators share now, no run included: a combinator that goes on after an `await` keeps it to enter it
* again, and a union keeps and looks up its answers by it.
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
	answers: { count: 0 },
	keeping: false,
	ask: void 0,
	from: 0
}, fn, void 0, void 0);
/**
* Runs `fn` in a new run with the setting as it is now: what an entry does when its options don't set it.
*
* @param fn - What runs in it
* @returns What `fn` returns
*/
const inNewRun = (fn) => withAbortEarly(current.abortEarly, fn);
/**
* Whether the unions below keep their answers now in `run`, asking the union above the first time, for a run its member
* runs in: then, when a later member fits the value too, the run keeps them in the table the union gives.
*
* @param run - The run that holds
* @returns Whether the unions in it keep their answers
*/
const keepingNow = (run) => {
	const { ask } = run;
	if (ask === void 0) return run.keeping;
	run.ask = void 0;
	const answers = ask.answersFrom(run.from);
	if (answers === void 0) return false;
	run.answers = answers;
	run.keeping = true;
	return true;
};
/**
* The table a union's members keep their answers in, in `run`: `run`'s own, or, outside any run, a new one, which goes
* with the union's answer.
*
* @param run - The run the union runs in
* @returns The table
*/
const tableIn = (run) => run.answers === OUTSIDE.answers ? { count: 0 } : run.answers;
/**
* Makes `run` the run that holds, and gives the one that held, for a union, which calls its member in the run it made
* for it, and not through a helper, so each level of a value takes no frame more ({@link leave}).
*
* @param run - The run while the member runs
* @returns The run that held
*/
const enter = (run) => {
	const before = current;
	current = run;
	return before;
};
/**
* Makes the run that held before {@link enter} hold again, when the member returns or throws.
*
* @param before - The run {@link enter} gave
*/
const leave = (before) => {
	current = before;
};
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
/** From the global registry, so a second copy of the package still reads the parts another copy set. */
const PARTS = Symbol.for("@railway-ts/pipelines/parts");
/** What a validator that checks one value and says no kind or values says, `parseNumber()` and the like: one object. */
const VALUE = /* @__PURE__ */ Object.freeze({ kind: "value" });
/** What every check of one value that takes strings only says, and no values: this one frozen object. */
const TAKES_STRING = /* @__PURE__ */ Object.freeze({
	kind: "value",
	takes: "string"
});
/** What every check of one value that takes numbers only says, and no values: this one frozen object. */
const TAKES_NUMBER = /* @__PURE__ */ Object.freeze({
	kind: "value",
	takes: "number"
});
/** What every check of one value that takes booleans only says, and no values: this one frozen object. */
const TAKES_BOOLEAN = /* @__PURE__ */ Object.freeze({
	kind: "value",
	takes: "boolean"
});
/** What every check of one value that takes bigints only says, and no values: this one frozen object. */
const TAKES_BIGINT = /* @__PURE__ */ Object.freeze({
	kind: "value",
	takes: "bigint"
});
/** What every check of one value that takes `null` only says, and no values: this one frozen object. */
const TAKES_NULL = /* @__PURE__ */ Object.freeze({
	kind: "value",
	takes: "null"
});
/** What every check of one value that takes `Date`s only says, and no values: this one frozen object. */
const TAKES_DATE = /* @__PURE__ */ Object.freeze({
	kind: "value",
	takes: "date"
});
/**
* Records on a validator that checks one value, as it is built, what it says, {@link VALUE} or the object of the kind it
* takes, such as {@link TAKES_STRING}, and registers it with that for the library's own ({@link describeAs}). It
* reaches nothing else of this module, so a bundle that imports only such validators leaves out what reads parts. Other
* parts are recorded by {@link mark}, {@link markAsked}, {@link markFixed} and {@link markValuesAsked}; a validator that
* says nothing, such as `literal()` of an object, isn't marked.
*
* The function is never written as the value of a `const`: a function written so takes the `const`'s name, and a
* validator has none.
*
* Not part of the package's API: {@link withParts} is.
*
* @param validator - The function the combinator just built
* @param said - What it says: {@link VALUE}, or one of the objects above for the kind it takes. Given at each call, and
* not by default, so a bundle of a check of one kind holds that kind's object alone
* @returns The same function
*/
const markValue = (validator, said) => {
	describeAs(validator, said, false);
	return Object.defineProperty(validator, PARTS, { value: said });
};
/**
* Records on a check of one kind, as {@link markValue} does, that it says the kind it takes, and registers it with that
* for the library's own, as a check that takes every value of its kind and hands it on as it is: `string()`,
* `number()`, `boolean()` and `bigint()`, and no other, so a union reads a chain past it. A parser that says a kind, such
* as `parseISODate()`, hands on another value, and is marked by `markValue`.
*
* Not part of the package's API.
*
* @param validator - The function the combinator just built
* @param said - The object of the kind it takes, such as {@link TAKES_STRING}
* @returns The same function
*/
const markKind = (validator, said) => {
	describeAs(validator, said, true);
	return Object.defineProperty(validator, PARTS, { value: said });
};
/**
* What a check of one value says of the values it takes, and their kind when it says one: a kind that is undefined is
* left out, as the parts a check says have no `takes` then.
*
* @param takes - The kind every value it takes is, or undefined
* @param values - The values it takes
* @returns What it says
*/
const valueParts = (takes, values) => takes === void 0 ? {
	kind: "value",
	values
} : {
	kind: "value",
	takes,
	values
};
const isObject = (value) => typeof value === "object" && value !== null;
/** Whether a member is a validator. What it returns is checked where it is called. */
const isPart = (value) => typeof value === "function";
/** Whether an entry of a list of validators is one: what {@link listOf} reads such a list by. */
const isPartOf = (entry) => isPart(entry);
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
* budget can't pay for the next index ({@link PartsBudget}). A check's list of values is read the same way, `isEntry`
* being what an entry must be, a primitive, so that a hole is read as `undefined`, as `includes` reads it.
*
* When every entry read is the one the last ask read at its index (`Object.is`, so `NaN` is `NaN`), and the list is as
* long as it was, the copy that ask made is returned: freezing a list costs more than reading it on some engines.
* Otherwise the copy is a new one, and the entries that matched are taken from the last copy, so no entry is read
* twice. The copy is kept where `keep` says ({@link Keep}).
*/
const listOf = (list, lengthRead, keep, budget, isEntry = isPartOf) => {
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
		if (!isEntry(entry)) return false;
		if (copy === void 0) {
			if (last !== void 0 && index < last.length && Object.is(last[index], entry)) continue;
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
/**
* What a check of one value that takes each kind, and says no values, says: one frozen object a kind. A kind added to
* or taken from {@link ValueKind} fails to compile here.
*/
const VALUES_TAKING = {
	string: TAKES_STRING,
	number: TAKES_NUMBER,
	boolean: TAKES_BOOLEAN,
	bigint: TAKES_BIGINT,
	null: TAKES_NULL,
	date: TAKES_DATE
};
const isValueKind = (kind) => typeof kind === "string" && Object.hasOwn(VALUES_TAKING, kind);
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
		case "value": {
			const takes = readOptional(body, "takes");
			const values = readOptional(body, "values");
			if (takes !== void 0 && !isValueKind(takes) || values !== void 0 && !isListOf(values)) return false;
			if (values !== void 0) return valueParts(takes, values);
			return takes === void 0 ? VALUE : VALUES_TAKING[takes];
		}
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
* and each record by {@link recordOf}, their copies kept where `keep` says, each entry spent from `budget`. `value`
* with no values is the one object of its kind ({@link VALUE}, {@link TAKES_STRING} and the like). `false` when a list
* or a record in them has an entry that is no validator, or a list of values one that is no primitive. A kind added to
* or taken from {@link SchemaParts} fails to compile here until it is covered.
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
		case "value": {
			const takes = Object.hasOwn(parts, "takes") ? parts.takes : void 0;
			const given = Object.hasOwn(parts, "values") ? parts.values : void 0;
			if (given === void 0) return parts;
			const values = listOf(given, "once", keep, budget, isPrimitive);
			return values && Object.freeze(valueParts(takes, values));
		}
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
* `optional()`, `emptyAsOptional()`, `array()` and `tupleOf()`. A validator that checks one value says what it takes,
* recorded by {@link markValue}, {@link markFixed} or {@link markValuesAsked}. A combinator whose parts hold a list or a
* record reads them when asked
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
* What reads parts at each ask, as {@link answerNow} reads them, keeping what the last ask said of their list or record
* in a memo of its own ({@link Memo}), made at the first ask, so a validator never asked keeps nothing.
*
* @param parts - What a validator says
* @returns What reads them, spending from a budget when given one
*/
const askerOf = (parts) => {
	let memo;
	return (budget) => answerNow(parts, memo ??= {
		list: void 0,
		record: void 0
	}, budget);
};
/**
* Records where a validator reads what it says, on the validator, and reads nothing as it is built. For a combinator
* whose parts hold a list or a record: `object()`, `discriminatedUnion()`, `union()` and `tuple()`, which read the
* record or the list their caller holds again each time they run, `chain()` and `chainAsync()`, whose list of steps
* is their own, so it is copied once, at the first ask, and never as they are built, and {@link withParts}; and for
* `lazy()`, whose parts read the validator its `get` gives through a getter, as it reads it each time it runs. Each time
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
	const ask = askerOf(parts);
	return Object.defineProperty(validator, PARTS, { get: () => ask(budgetNow) });
};
/**
* Records on a check of fixed values read from a list, as `oneOf()` and `stringEnum()` are, that it says them, read
* from the list each time it is asked, as the check reads it each time it runs ({@link markAsked}), and registers it
* with that for the library's own, read at each call ({@link describeAs}). With `takes`, it says that kind too. While the list
* holds something that is no primitive, it says nothing.
*
* Not part of the package's API.
*
* @param validator - The function the combinator just built
* @param values - The list the check reads
* @param takes - The kind every value it takes is, when its first test is that kind's
* @returns The same function
*/
const markValuesAsked = (validator, values, takes) => {
	const ask = askerOf({
		kind: "value",
		takes,
		values
	});
	let memo;
	let said;
	describeAs(validator, () => {
		let copy;
		try {
			copy = isListOf(values) && listOf(values, "once", memo ??= {
				list: void 0,
				record: void 0
			}, void 0, isPrimitive);
		} catch {
			return;
		}
		if (copy === false) return;
		if (said?.values !== copy) said = Object.freeze(valueParts(takes, copy));
		return said;
	}, false);
	return Object.defineProperty(validator, PARTS, { get: () => ask(budgetNow) });
};
function object(schema, { strict = true } = {}) {
	let scannedKeys = [];
	let dataFields = [];
	let held = [];
	let rules = [];
	const fieldsMisfit = (record, fields, why) => {
		let same = fields.length === scannedKeys.length;
		for (let i = 0; same && i < fields.length; i += 1) same = fields[i] === scannedKeys[i];
		if (!same) {
			dataFields = fields.filter((key) => {
				const field = Object.getOwnPropertyDescriptor(schema, key);
				return field !== void 0 && Object.hasOwn(field, "value");
			});
			scannedKeys = fields;
			held = [];
			rules = [];
		}
		let matched = 0;
		for (let i = 0; i < dataFields.length; i += 1) {
			const key = dataFields[i];
			const validator = schema[key];
			if (!validator) continue;
			if (validator !== held[i]) {
				held[i] = validator;
				rules[i] = fieldRuleOf(validator);
			}
			const rule = rules[i];
			if (rule === void 0) continue;
			const found = misfitAt(rule, record, key, why, matched);
			if (found === true) matched += 1;
			else if (found !== false) return found;
		}
	};
	const innerAt = slots();
	const inner = (obj, at) => {
		if (depthOf(at) >= 500) return tooDeep(at);
		if (!isObjectRecord(obj)) return notARecord(at);
		const abortEarly = getAbortEarly();
		const pieces = [];
		const validatedObj = {};
		const fields = Object.keys(schema);
		if (strict !== false) {
			const extraKeys = keysNotFieldsOf(obj, schema, fields);
			if (extraKeys.length > 0) {
				if (abortEarly) return err([{
					path: pathOf(below(at, extraKeys[0])),
					message: `Unexpected field: '${extraKeys[0]}'`
				}]);
				const unexpected = [];
				for (const key of extraKeys) unexpected.push({
					path: pathOf(below(at, key)),
					message: `Unexpected field: '${key}'`
				});
				pieces.push(unexpected);
			}
		}
		for (let i = 0; i < fields.length; i += 1) {
			const key = fields[i];
			const validator = schema[key];
			if (!validator) continue;
			const present = Object.hasOwn(obj, key);
			const fieldInner = innerAt(i, validator);
			const result = fieldInner === void 0 ? asAnswer(validator(present ? obj[key] : void 0, pathOf(below(at, key)))) : fieldInner(present ? obj[key] : void 0, below(at, key));
			if (isPromiseLike(result)) {
				const presentAt = [];
				presentAt[i] = present;
				return finishInOrder(i, result, fields.length, (j) => {
					const nextKey = fields[j];
					const next = schema[nextKey];
					if (!next) return NO_ANSWER;
					presentAt[j] = Object.hasOwn(obj, nextKey);
					const nextInner = innerAt(j, next);
					return nextInner === void 0 ? asAnswer(next(presentAt[j] ? obj[nextKey] : void 0, pathOf(below(at, nextKey)))) : nextInner(presentAt[j] ? obj[nextKey] : void 0, below(at, nextKey));
				}, (j, value) => {
					if (presentAt[j] || value !== void 0) setKey(validatedObj, fields[j], value);
				}, pieces, abortEarly, validatedObj);
			}
			if (isOk(result)) {
				if (present || result.value !== void 0) setKey(validatedObj, key, result.value);
			} else {
				pieces.push(settled(result.error));
				if (abortEarly) break;
			}
		}
		if (pieces.length > 0) return err(gathered(pieces));
		return ok(validatedObj);
	};
	return markAsked(own(outer(inner), inner, (value, facts, _trying, why) => isRecord(facts, value) ? fieldsMisfit(value, Object.keys(schema), why) : NO_RECORD), {
		kind: "object",
		fields: schema,
		strict
	});
}
function required(validator, message = "Field is required") {
	const inner = toInner(validator);
	const refuses = (value, at) => value === void 0 || value === null ? err([{
		path: pathOf(at),
		message
	}]) : inner(value, at);
	return mark(own((value, path = []) => value === void 0 || value === null ? err([{
		path: pathOf(path),
		message
	}]) : validator(value, pathOf(path)), refuses, asRequired(validator, refuses), requiredAtField(validator, refuses)), {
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
	return markValue((value, at = []) => {
		if (value !== null) return err([{
			path: pathOf(at),
			message
		}]);
		return ok(null);
	}, TAKES_NULL);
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
	const inners = validators.map((step) => toInner(step));
	return markAsked(own((value, path = []) => stepsFrom(validators, 0, value, pathOf(path)), (value, at) => stepsFrom(inners, 0, value, at), asItsSteps(validators), stepsAtField(validators)), {
		kind: "chain",
		steps: validators
	});
}
/**
* Runs a chain's steps from `next` on once `answer`, a step's answer that came later, settles, in the run that step ran
* in, with its `abortEarly` and the answers its unions keep. Outside {@link stepsFrom}'s loop, so a chain whose steps
* answer now makes no closure.
*/
const stepsAfter = (steps, next, answer, at) => afterAnswer(answer, (result) => result.ok ? stepsFrom(steps, next, result.value, at) : result);
/**
* Runs a chain's steps from `from` on, given `current`: now while each answers now, and once a step that answers later
* settles, on from the step after it, in the run that step ran in.
*/
const stepsFrom = (steps, from, current, at) => {
	for (let i = from; i < steps.length; i += 1) {
		const answer = steps[i](current, at);
		if (isPromiseLike(answer)) return stepsAfter(steps, i + 1, answer, at);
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
	const item = toInner(itemValidator);
	const inner = (value, at) => {
		if (depthOf(at) >= 500) return tooDeep(at);
		if (!Array.isArray(value)) return notAnArray(at);
		const abortEarly = getAbortEarly();
		const pieces = [];
		const validatedItems = Array.from({ length: value.length });
		for (let i = 0; i < value.length; i += 1) {
			const result = item(value[i], below(at, i.toString()));
			if (isPromiseLike(result)) return finishInOrder(i, result, value.length, (j) => item(value[j], below(at, j.toString())), (j, kept) => {
				validatedItems[j] = kept;
			}, pieces, abortEarly, validatedItems);
			if (isOk(result)) validatedItems[i] = result.value;
			else {
				pieces.push(settled(result.error));
				if (abortEarly) break;
			}
		}
		if (pieces.length > 0) return err(gathered(pieces));
		return ok(validatedItems);
	};
	return mark(own(outer(inner), inner, noArray), {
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
* The validator `oneOf()` builds, made apart so that `stringEnum()` calls it at its own path, a link, and registered as
* `oneOf()` marks it. The function is returned where it is written, so it takes no name.
*/
const oneOfCheck = (allowedValues, message) => {
	const messageOf = rememberedMessage(oneOfMessage);
	return (value, at = []) => {
		if (!allowedValues.includes(value)) return err([{
			path: pathOf(at),
			message: message ?? messageOf(allowedValues)
		}]);
		return ok(value);
	};
};
/**
* Create a validator that ensures a value is a string and one of the allowed enum values.
*
* The list is read each time the validator runs, and the default message is made when a value fails, from the list as
* it is then, as `oneOf()` makes it: each value once, or `No value is allowed` for an empty list. Asked what it is made
* of (`partsOf`), it reads the list again and says it takes strings and those values,
* `{ kind: 'value', takes: 'string', values }`.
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
	const isAllowed = oneOfCheck(allowedValues, message);
	return markValuesAsked((value, at = []) => typeof value === "string" ? isAllowed(value, at) : err([{
		path: pathOf(at),
		message: message ?? "Value must be a string"
	}]), allowedValues, "string");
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
	return markKind((value, at = []) => {
		if (typeof value !== "number" || Number.isNaN(value)) return err([{
			path: pathOf(at),
			message
		}]);
		return ok(value);
	}, TAKES_NUMBER);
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
	return own((input, at = []) => {
		if (input < value) return err([{
			path: pathOf(at),
			message
		}]);
		return ok(input);
	});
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
	return own((input, at = []) => {
		if (input > value) return err([{
			path: pathOf(at),
			message
		}]);
		return ok(input);
	});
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
	return markKind((value, at = []) => {
		if (typeof value !== "string") return err([{
			path: pathOf(at),
			message
		}]);
		return ok(value);
	}, TAKES_STRING);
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
	return own((value, at = []) => {
		if (value.length < min) return err([{
			path: pathOf(at),
			message
		}]);
		return ok(value);
	});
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
	return own((value, at = []) => {
		if (value.length > max) return err([{
			path: pathOf(at),
			message
		}]);
		return ok(value);
	});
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
	return own((value, at = []) => {
		try {
			new URL(value);
			return ok(value);
		} catch {
			return err([{
				path: pathOf(at),
				message
			}]);
		}
	});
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
	return markValue((value, at = []) => {
		if (!isDate(value)) return err([{
			path: pathOf(at),
			message: message ?? "Must be a Date object"
		}]);
		if (Number.isNaN(timeOf(value))) return err([{
			path: pathOf(at),
			message: message ?? "Invalid Date"
		}]);
		return ok(value);
	}, TAKES_DATE);
}
/**
* What a union says at its places: its own `message` and `errorPrefix`.
*
* @param message - Its `message`, or undefined
* @param prefix - Its `errorPrefix`, or undefined for none, an empty one included
* @returns Its voice
*/
const voiceOf = (message, prefix) => ({
	message,
	prefix,
	seen: void 0
});
/** Whether a union says something of its own at its places: a `message` or an `errorPrefix`. */
const isHeard = (voice) => voice !== void 0 && (voice.message !== void 0 || voice.prefix !== void 0);
/** No union between a check and the union that reports it says anything of its own. */
const NONE = /* @__PURE__ */ Object.freeze([]);
/**
* Whether no member set aside is a union: then each is a check.
*
* @param misfits - Why each member is set aside
* @returns Whether each is a check
*/
const allChecks = (misfits) => {
	for (const misfit of misfits) if (misfit.by === "members") return false;
	return true;
};
/**
* The checks that set members aside, in member order, where a member is a union whose members are all set aside: it
* counts as its members, however deep, read with a stack of its own, and the unions between that say something of their
* own are kept beside each check.
*
* @param misfits - Why each member is set aside: a union among them
* @returns Each check, and the unions between, undefined when none says anything of its own
*/
const checksOf = (misfits) => {
	const checks = [];
	const voices = [];
	let heard = false;
	const stack = [];
	const pushAll = (list, above) => {
		for (let i = list.length - 1; i >= 0; i -= 1) stack.push([list[i], above]);
	};
	pushAll(misfits, NONE);
	for (let next = stack.pop(); next !== void 0; next = stack.pop()) {
		const [misfit, above] = next;
		if (misfit.by !== "members") {
			checks.push(misfit);
			voices.push(above);
			continue;
		}
		const { voice } = misfit;
		if (!isHeard(voice)) {
			pushAll(misfit.misfits, above);
			continue;
		}
		heard = true;
		pushAll(misfit.misfits, [...above, voice]);
	}
	return [checks, heard ? voices : void 0];
};
/**
* What a union that no member fits reports: one error for each place. The places are the fields members were set aside
* at, in member order, when the value is a record some member was set aside at a field of, and of those the fields of
* the members after which the most fields of fixed values matched, all of them on a tie; members set aside by kind or
* by value add nothing then. Else the union's own path. Each place says the union's own `message`, when it has one, or
* what the checks that set members aside there expected ({@link saidAt}).
*
* @param misfits - Why each member is set aside, in member order
* @param value - The value the union was given, which a check's message is made for ({@link CheckMisfit})
* @param at - The union's path
* @param voice - What the union says at its places
* @returns The errors, one for each place
*/
const placesOf = (misfits, value, at, voice) => {
	let checks;
	let voices;
	if (allChecks(misfits)) checks = misfits;
	else [checks, voices] = checksOf(misfits);
	let most = -1;
	for (const check of checks) if (check.key !== void 0 && check.matched > most) most = check.matched;
	if (most === -1) return [{
		path: pathOf(at),
		message: voice.message ?? saidAt(checks, voices, void 0, voice, value)
	}];
	let first;
	const atFirst = [];
	let others;
	for (let i = 0; i < checks.length; i += 1) {
		const { key, matched } = checks[i];
		if (key === void 0 || matched !== most) continue;
		if (first === void 0 || key === first) {
			first = key;
			atFirst.push(i);
			continue;
		}
		const there = (others ??= /* @__PURE__ */ new Map()).get(key);
		if (there === void 0) others.set(key, [i]);
		else there.push(i);
	}
	const places = [{
		path: pathOf(below(at, first)),
		message: voice.message ?? saidAt(checks, voices, atFirst, voice, value)
	}];
	if (others === void 0) return places;
	for (const [key, there] of others) places.push({
		path: pathOf(below(at, key)),
		message: voice.message ?? saidAt(checks, voices, there, voice, value)
	});
	return places;
};
/**
* What one place says, as a check's own message is said: where the checks there expected one thing, what the first
* says, its own message or its default; where they expected different things, what each expected
* ({@link expectedMessage}), but where they all count as one union set aside, which says what it says there. A union
* between that says something of its own is one of them: its `message`, when it has one, is what it says, and its
* `errorPrefix` goes before what it says, so the outermost's prefix comes first. Members' own messages are never joined.
*
* @param checks - The checks that set members aside, in member order
* @param voices - The unions between each and the union that reports, which say something of their own
* @param there - The indexes of the checks at the place, in member order, one at least; undefined for every check
* @param voice - What the union that reports says
* @param value - The value the union was given
* @returns The message
*/
const saidAt = (checks, voices, there, voice, value) => {
	const seen = (there === void 0 ? checks.length : there.length) > 1 ? expectedAt(checks, there, voice) : void 0;
	return voices === void 0 ? saidByChecks(checks, there, seen, value) : saidThrough(checks, voices, there, seen, value);
};
/**
* What one place says where no union between says anything of its own ({@link saidAt}): what the first check says
* where the checks there expected one thing, else what each expected.
*
* @param checks - The checks that set members aside, in member order
* @param there - The indexes of the checks at the place, in member order, one at least; undefined for every check
* @param seen - What the checks there expected, or undefined for one check
* @param value - The value the union was given
* @returns The message
*/
const saidByChecks = (checks, there, seen, value) => seen !== void 0 && seen.several ? expectedMessage(seen) : checks[there === void 0 ? 0 : there[0]].message(value);
/**
* What one place says where a union between says something of its own ({@link saidAt}).
*
* @param checks - The checks that set members aside, in member order
* @param voices - The unions between each and the union that reports, which say something of their own
* @param there - The indexes of the checks at the place, in member order, one at least; undefined for every check
* @param seen - What the checks there expected, or undefined for one check
* @param value - The value the union was given
* @returns The message
*/
const saidThrough = (checks, voices, there, seen, value) => {
	const different = seen !== void 0 && seen.several ? seen : void 0;
	let prefix = "";
	let at = there ?? checks.map((_, i) => i);
	for (let depth = 0;; depth += 1) {
		const first = at[0];
		const next = voices[first][depth];
		if (different !== void 0 && (next === void 0 || !allBelow(voices, at, depth, next))) return `${prefix}${expectedMessage(different)}`;
		if (next === void 0) return `${prefix}${checks[first].message(value)}`;
		if (different === void 0) at = at.filter((i) => voices[i][depth] === next);
		if (next.prefix !== void 0) prefix = `${prefix}${next.prefix}: `;
		if (next.message !== void 0) return `${prefix}${next.message}`;
	}
};
/**
* Whether every check at a place is below the same union, at the same depth.
*
* @param voices - The unions between each check and the union that reports
* @param at - The checks at the place
* @param depth - How many unions down
* @param union - The union
* @returns Whether each is below it
*/
const allBelow = (voices, at, depth, union) => {
	for (const i of at) if (voices[i][depth] !== union) return false;
	return true;
};
/**
* A bit for each kind a check can expect, so a place's kinds are told apart with nothing made. A switch, which compares
* the kind with each: a lookup in a record by the kind took 10 to 15 ns more for each failing union under Node.
*
* @param kind - A kind
* @returns Its bit
*/
const kindBit = (kind) => {
	switch (kind) {
		case "string": return 1;
		case "number": return 2;
		case "boolean": return 4;
		case "bigint": return 8;
		case "null": return 16;
		case "date": return 32;
		case "object": return 64;
		case "array": return 128;
	}
};
/**
* What the checks at a place expected, in member order, and whether that is more than one thing: whether any check
* expected other than the first did, a kind told by itself and a list of values by its values, as `oneOf()` compares
* the values it named, in one pass, so a place where many members are set aside costs time in proportion to their
* number. Each is named once only as the message is made ({@link expectedNow}). Where the checks expect what checks at
* a place the union made before expected, and still keeps, the same kinds and the same lists in the same order, what
* it found then is given again, with nothing made or compared but each with what it was. Kept by what the first check
* expected, for the first {@link FIRSTS_KEPT} of those, and the first {@link SETS_KEPT} sets of checks for each: past
* them, a place is made as it was before anything was kept, and nothing kept is dropped. So a union whose kept firsts
* or sets are no longer in use makes new places anew.
*
* @param checks - The checks that set members aside
* @param there - The indexes of the checks at the place, in member order, two at least; undefined for every check
* @param voice - What the union that reports says, which keeps what its places' checks expected
* @returns What they expected, and whether that is more than one thing, kept for the next place whose checks expect the
* same
*/
const expectedAt = (checks, there, voice) => {
	const count = there === void 0 ? checks.length : there.length;
	const first = checks[there === void 0 ? 0 : there[0]].expected;
	const kept = voice.seen?.get(first);
	if (kept !== void 0) {
		for (const before of kept) if (expectsAgain(checks, there, count, before.given)) return before;
	}
	const given = givenAt(checks, there, count);
	const head = given[0];
	let several = false;
	for (let k = 1; !several && k < count; k += 1) {
		const one = given[k];
		several = one !== head && (typeof one === "string" || typeof head === "string" || !holdsSame(one, head));
	}
	const seen = {
		given,
		several,
		message: void 0
	};
	if (kept === void 0) {
		const firsts = voice.seen ??= /* @__PURE__ */ new Map();
		if (firsts.size < 32) firsts.set(first, [seen]);
	} else if (kept.length < 4) kept.push(seen);
	return seen;
};
/**
* Whether the checks at a place expect what a set kept of them expected: the same kinds and the same lists, in order.
*
* @param checks - The checks that set members aside
* @param there - The indexes of the checks at the place, in member order; undefined for every check
* @param count - How many checks are at the place
* @param given - What the set kept expected, as given
* @returns Whether they expect it again
*/
const expectsAgain = (checks, there, count, given) => {
	if (given.length !== count) return false;
	for (let k = 0; k < count; k += 1) if (checks[there === void 0 ? k : there[k]].expected !== given[k]) return false;
	return true;
};
/**
* What the checks at a place expected, each as it said it, in member order.
*
* @param checks - The checks that set members aside
* @param there - The indexes of the checks at the place, in member order; undefined for every check
* @param count - How many checks are at the place
* @returns What each expected
*/
const givenAt = (checks, there, count) => {
	const given = [];
	for (let k = 0; k < count; k += 1) given.push(checks[there === void 0 ? k : there[k]].expected);
	return given;
};
/** How a message names a kind a check expected. */
const NOUNS = {
	string: "a string",
	number: "a number",
	boolean: "a boolean",
	bigint: "a bigint",
	null: "null",
	date: "a Date",
	object: "an object",
	array: "an array"
};
/**
* The message of a place where checks expected different things: where they all expected fixed values, the message
* `oneOf()` gives for those values (`Value must be one of: circle, square`); else `Expected ` and what each takes, in
* order, each once, a kind by its noun and a value as `literal()` names it, joined by commas and a last `or`
* (`Expected 'auto' or a number`). Made once for what the checks at a place expected, and given again while they
* expect the same kinds and the same lists of values ({@link expectedAt}).
*
* @param seen - What the checks at the place expected: two things at least
* @returns The message
*/
const expectedMessage = (seen) => seen.message ??= expectedNow(seen.given);
/**
* The message of a place where checks expected different things, made now ({@link expectedMessage}): each kind named
* once, told by its bit, and each value once.
*
* @param expected - What the checks expected, in member order: two different things at least
* @returns The message
*/
const expectedNow = (expected) => {
	if (expected.every((one) => typeof one !== "string")) return oneOfMessage(expected.flat());
	const names = [];
	const named = /* @__PURE__ */ new Set();
	let kinds = 0;
	for (const one of expected) {
		if (typeof one === "string") {
			const bit = kindBit(one);
			if ((kinds & bit) !== 0) continue;
			kinds |= bit;
			names.push(NOUNS[one]);
			continue;
		}
		for (const value of one) {
			if (named.has(value)) continue;
			named.add(value);
			names.push(nameInMessage(value, "'"));
		}
	}
	const last = names.pop();
	return `Expected ${names.length === 0 ? last : `${names.join(", ")} or ${last}`}`;
};
/**
* Why a union is set aside when the value fits none of its members, as the union above reads it: its members' reasons,
* and what it says at its places.
*
* @param misfits - Why each member is set aside, in member order
* @param voice - What the union says at its places
* @returns Why it is set aside
*/
const membersMisfit = (misfits, voice) => ({
	by: "members",
	misfits,
	voice
});
function union(validators, options) {
	const { collectAllErrors = true, errorPrefix, message } = options || {};
	const prefix = errorPrefix || void 0;
	const failed = (pieces) => err(failedUnion({
		kind: "union",
		pieces: (collectAllErrors ? pieces : pieces.slice(0, 1)).map((piece) => settled(piece)),
		prefix
	}));
	const voice = voiceOf(message, prefix);
	const readAt = [];
	const knownAt = [];
	const entryAt = (i, member) => {
		if (readAt[i] === member) return knownAt[i];
		const known = knownOf(member);
		readAt[i] = member;
		knownAt[i] = known;
		return known;
	};
	const fitsNone = (misfits, value, at, why) => {
		const places = placesOf(misfits, value, at, voice);
		return why || prefix !== void 0 ? err(failedUnion({
			kind: "union",
			pieces: [places],
			prefix,
			misfit: membersMisfit(misfits, voice)
		})) : err(places);
	};
	const ended = (pieces, misfits, value, at, why) => {
		if (pieces !== void 0) return failed(pieces);
		return misfits === void 0 ? failed([]) : fitsNone(asList(misfits), value, at, why);
	};
	const ending = (trial, why) => ended(trial.pieces, trial.misfits, trial.value, trial.at, why);
	const pick = (trial, i) => {
		if (trial.found) {
			trial.member = trial.ahead;
			trial.entry = trial.aheadEntry;
			trial.trying = false;
			return true;
		}
		const member = validators[i];
		const entry = entryAt(i, member);
		trial.member = member;
		const misfit = decided(entry, trial.value, trial, true, trial.pieces === void 0);
		trial.trying = misfit === TRYING;
		if (misfit === void 0 || misfit === TRYING) {
			trial.entry = entry;
			return true;
		}
		if (trial.pieces === void 0) trial.misfits = add(trial.misfits, misfit);
		return false;
	};
	const lookAhead = (trial, from) => {
		const reporting = trial.trying && trial.pieces === void 0;
		let passed;
		let j = from;
		for (; j < validators.length; j += 1) {
			const member = validators[j];
			const entry = entryAt(j, member);
			const misfit = decided(entry, trial.value, trial, false, reporting);
			if (misfit === void 0) {
				trial.found = true;
				trial.next = j;
				trial.ahead = member;
				trial.aheadEntry = entry;
				return;
			}
			if (reporting) passed = add(passed, misfit);
		}
		trial.next = j;
		trial.passed = passed;
	};
	const runFor = (trial, i, member) => {
		const { run } = trial;
		trial.found = false;
		trial.next = i + 1;
		trial.passed = void 0;
		if (!trial.looking || trial.entry?.inner === member) return run;
		return {
			abortEarly: run.abortEarly,
			answers: trial.answers ?? run.answers,
			keeping: false,
			ask: trial,
			from: i + 1
		};
	};
	const settle = (trial, piece) => {
		if (trial.trying && fitsNoMember(piece)) {
			if (trial.pieces === void 0) trial.misfits = addAll(add(trial.misfits, piece.misfit), trial.passed);
			return;
		}
		(trial.pieces ??= []).push(piece);
	};
	const finishLater = async (trial, answer) => {
		const first = await answer;
		if (isOk(first)) return first;
		settle(trial, first.error);
		for (let i = trial.next; i < validators.length; i += 1) {
			if (!pick(trial, i)) continue;
			const { entry } = trial;
			const member = trial.member;
			const before = enter(runFor(trial, i, member));
			const asked = askWhy(trial.trying);
			let answer;
			try {
				answer = entry === void 0 ? asAnswer(member(trial.value, pathOf(trial.at))) : entry.inner(trial.value, trial.at);
			} finally {
				askWhy(asked);
				leave(before);
			}
			const result = await answer;
			if (isOk(result)) return result;
			settle(trial, result.error);
			i = trial.next - 1;
		}
		return ending(trial, true);
	};
	const tryEach = (value, at, run) => {
		let misfits;
		let pieces;
		for (let i = 0; i < validators.length; i += 1) {
			const member = validators[i];
			const entry = entryAt(i, member);
			const misfit = decided(entry, value, NO_RECORD_HERE, true, pieces === void 0);
			const trying = misfit === TRYING;
			if (!trying && misfit !== void 0) {
				if (pieces === void 0) misfits = add(misfits, misfit);
				continue;
			}
			const asked = askWhy(trying);
			let result;
			try {
				result = entry === void 0 ? asAnswer(member(value, pathOf(at))) : entry.inner(value, at);
			} finally {
				askWhy(asked);
			}
			if (isPromiseLike(result)) {
				const trial = trialOf(value, at, run, false);
				trial.trying = trying;
				trial.misfits = misfits;
				trial.pieces = pieces;
				trial.next = i + 1;
				return finishLater(trial, result);
			}
			if (isOk(result)) return result;
			if (trying && fitsNoMember(result.error)) {
				if (pieces === void 0) misfits = add(misfits, result.error.misfit);
			} else (pieces ??= []).push(result.error);
		}
		return ended(pieces, misfits, value, at, askingWhy());
	};
	const kept = /* @__PURE__ */ new WeakMap();
	const trialOf = (value, at, run, looking) => new Trial(lookAhead, value, at, run, looking, askingWhy());
	const fieldUnion = (rules) => ({
		check: void 0,
		tell: (given, key, why, matched) => {
			let misfits;
			for (let i = 0; i < rules.length; i += 1) {
				const found = tellBy(rules[i], given, key, why, matched);
				if (typeof found === "boolean") return found;
				misfits = why ? add(misfits, found) : found;
			}
			return why ? membersMisfit(asList(misfits), voice) : SET_ASIDE;
		},
		values: () => {
			const all = [];
			for (let i = 0; i < rules.length; i += 1) {
				const values = valuesOf(rules[i]);
				if (values === void 0) return;
				all.push(...values);
			}
			return Object.freeze(all);
		},
		now: void 0
	});
	let lastRules = [];
	let lastRule;
	let noneAt = 0;
	let noneMember;
	let reading = false;
	const membersNow = () => {
		if (reading) return;
		reading = true;
		try {
			let rules;
			let i = 0;
			for (; i < validators.length; i += 1) {
				const member = validators[i];
				const entry = entryAt(i, member);
				const rule = entry === void 0 ? void 0 : ruleOf(entry);
				if (rule === void 0) {
					noneAt = i;
					noneMember = member;
					return;
				}
				const now = ruleNow(rule);
				if (now === void 0) return;
				if (rules === void 0 && now !== lastRules[i]) rules = lastRules.slice(0, i);
				rules?.push(now);
			}
			if (i === 0) return;
			if (rules === void 0 && i === lastRules.length) return lastRule;
			lastRules = rules ?? lastRules.slice(0, i);
			return lastRule = fieldUnion(lastRules);
		} finally {
			reading = false;
		}
	};
	const atField = {
		check: void 0,
		tell: void 0,
		now: () => noneAt < validators.length && validators[noneAt] === noneMember ? void 0 : membersNow()
	};
	const inner = (value, at) => {
		const run = currentRun();
		const objectLike = isObjectLike(value);
		const keeping = objectLike && keepingNow(run);
		if (objectLike && run.answers.count > 0) {
			const answer = keptOf(kept.get(run.answers), value, at);
			if (answer !== void 0) return answer;
		}
		let answer;
		if (validators.length === 0) answer = failed([[{
			path: pathOf(at),
			message: "No validators provided to union"
		}]]);
		else if (objectLike) {
			const trial = trialOf(value, at, run, !keeping);
			for (let i = 0; i < validators.length; i += 1) {
				if (!pick(trial, i)) continue;
				const { entry } = trial;
				const member = trial.member;
				const before = enter(runFor(trial, i, member));
				askWhy(trial.trying);
				let result;
				try {
					result = entry === void 0 ? asAnswer(member(value, pathOf(at))) : entry.inner(value, at);
				} finally {
					askWhy(trial.asked);
					leave(before);
				}
				if (isPromiseLike(result)) {
					answer = finishLater(trial, result);
					break;
				}
				if (isOk(result)) {
					answer = result;
					break;
				}
				settle(trial, result.error);
				i = trial.next - 1;
			}
			answer ??= ending(trial, keeping || trial.asked);
		} else answer = tryEach(value, at, run);
		if (keeping) {
			let answers = kept.get(run.answers);
			if (answers === void 0) kept.set(run.answers, answers = /* @__PURE__ */ new Map());
			if (isPromiseLike(answer)) keepOnceSettled(answers, run.answers, value, at, answer);
			else keep(answers, run.answers, value, at, answer);
		}
		return answer;
	};
	const given = /* @__PURE__ */ new WeakMap();
	return markAsked(own((value, path = []) => {
		const answer = inner(value, path);
		if (!isPromiseLike(answer) && answer.ok) return answer;
		const run = currentRun();
		if (!isObjectLike(value) || !run.keeping && run.answers.count === 0) return listedNowOrLater(answer);
		let result = given.get(answer);
		if (result === void 0) given.set(answer, result = listedNowOrLater(answer));
		return result;
	}, inner, (value, facts, trying, why) => {
		if (trying) return TRYING;
		let misfits;
		for (let i = 0; i < validators.length; i += 1) {
			const misfit = decided(entryAt(i, validators[i]), value, facts, false, why);
			if (misfit === void 0) return;
			misfits = why ? add(misfits, misfit) : misfit;
		}
		if (misfits === void 0) return;
		return why ? membersMisfit(asList(misfits), voice) : SET_ASIDE;
	}, atField), {
		kind: "union",
		members: validators
	});
}
/**
* What a union knows of the value it tries as it runs: whether it is a record ({@link Facts}), read once for all its
* members; the value, its path, the run; whether a member that can reach a part of it looks ahead ({@link runFor}): an
* object, in a run no union above keeps answers in; whether a union above asked it why the value fits none of its
* members, as it started ({@link askingWhy}). Of the member it tries: the member, whether it is a union tried to tell,
* and what the registry holds of it. Why each member was set aside, while it fits none; the pieces of the members it
* fits, which failed, none while it fits none yet. Where it looked ahead: the index it goes on from, whether it
* found a member the value fits there, that member and what the registry holds of it, and why the members it passed
* over were set aside, when it kept them. The table the unions below its members keep their answers in, once one keeps.
*
* The runs its members run in ask the trial itself ({@link answersFrom}). A class: its method is one for every trial,
* where a function was made for each call of the union, which the trial held; 2 to 4 ns a call of a union of 3 tagged
* objects whose first passes, under Node and Bun.
*/
var Trial = class {
	record = void 0;
	member = void 0;
	trying = false;
	entry = void 0;
	misfits = void 0;
	pieces = void 0;
	next = 0;
	found = false;
	ahead = void 0;
	aheadEntry = void 0;
	passed = void 0;
	answers = void 0;
	value;
	at;
	run;
	looking;
	asked;
	lookAhead;
	constructor(lookAhead, value, at, run, looking, asked) {
		this.lookAhead = lookAhead;
		this.value = value;
		this.at = at;
		this.run = run;
		this.looking = looking;
		this.asked = asked;
	}
	/**
	* What the run a member runs in asks, once, the first time a union below it would keep its answer: whether a member
	* from `from` on fits the value too. Then the unions below keep their answers in the table of the union's members.
	*
	* @param from - The member after the one the run is for
	* @returns The table, or undefined when no member after it fits
	*/
	answersFrom(from) {
		this.lookAhead(this, from);
		return this.found ? this.answers ??= tableIn(this.run) : void 0;
	}
};
/** What a union knows of a value that is no object: no record, which the members that ask read nothing of. */
const NO_RECORD_HERE = /* @__PURE__ */ Object.freeze({ record: false });
/**
* Why members were set aside, with one more.
*
* @param misfits - Why members were set aside
* @param misfit - Why the next was
* @returns Why each was
*/
const add = (misfits, misfit) => {
	if (misfits === void 0) return misfit;
	if (!Array.isArray(misfits)) return [misfits, misfit];
	misfits.push(misfit);
	return misfits;
};
/**
* Why members were set aside, with those of more after them.
*
* @param misfits - Why members were set aside
* @param more - Why the next were
* @returns Why each was
*/
const addAll = (misfits, more) => {
	if (more === void 0) return misfits;
	if (!Array.isArray(more)) return add(misfits, more);
	let all = misfits;
	for (const misfit of more) all = add(all, misfit);
	return all;
};
/**
* Why members were set aside, as a list.
*
* @param misfits - Why members were set aside
* @returns The list
*/
const asList = (misfits) => {
	if (misfits === void 0) return [];
	return Array.isArray(misfits) ? misfits : [misfits];
};
/**
* Whether a member's failing answer is a union's that the value fits none of its members of: what a union tried to tell
* answers then, through `lazy()`, `required()` and `optional()`, which hand its answer on.
*
* @param piece - What the member's failing answer holds
* @returns Whether it is
*/
const fitsNoMember = (piece) => Object.hasOwn(piece, "misfit");
/**
* The answer a union kept in the run for `value` at `at`, when it kept one.
*
* @param answers - What it kept in the run, by value
* @param value - The value
* @param at - Its path
* @returns The answer it kept, or undefined
*/
const keptOf = (answers, value, at) => {
	const entry = answers?.get(value);
	if (entry === void 0) return void 0;
	return samePlace(entry.at, at) ? entry.answer : entry.others?.get(keyOf(at));
};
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
* Whether two paths name the same place: the same link, or links with the same key whose paths above name the same
* place, walked up in a loop; once either is a root, the same segments, as the path a validator of your own passed on
* names the place a link does.
*
* @param a - A path
* @param b - Another
* @returns Whether they are the same
*/
const samePlace = (a, b) => {
	if (depthOf(a) !== depthOf(b)) return false;
	let left = a;
	let right = b;
	while (left !== right && left instanceof Link && right instanceof Link) {
		if (left.key !== right.key) return false;
		left = left.above;
		right = right.above;
	}
	return left === right || samePath(pathOf(left), pathOf(right));
};
/** A path's key among a value's other paths: its segments. */
const keyOf = (at) => JSON.stringify(pathOf(at));
/**
* Keeps `answer` for `value` at `at`, against what `answers` holds for `value` now: a union reached again for this
* value from inside its answer, at another path, may have kept one meanwhile. Each answer kept is counted in the run's
* answers, so a union looks one up only once there is one.
*
* @param answers - What the union kept in the run, by value
* @param run - The run's answers
* @param value - The value
* @param at - Its path
* @param answer - What the union answered
*/
const keep = (answers, run, value, at, answer) => {
	const entry = answers.get(value);
	if (entry === void 0) answers.set(value, {
		at,
		answer,
		others: void 0
	});
	else if (samePlace(entry.at, at)) entry.answer = answer;
	else (entry.others ??= /* @__PURE__ */ new Map()).set(keyOf(at), answer);
	run.count += 1;
};
/**
* Keeps an answer that settles later once it settles ({@link keep}), so that the union reached again for this value at
* this path from inside that answer tries again meanwhile, rather than waiting for itself.
*
* @param answers - What the union kept in the run, by value
* @param run - The run's answers
* @param value - The value
* @param at - Its path
* @param answer - What the union answered, later
*/
const keepOnceSettled = (answers, run, value, at, answer) => {
	const settled = () => keep(answers, run, value, at, answer);
	answer.then(settled, settled);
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
