import { S as isValidDate, _ as fixConfig, a as failsWith, b as runtimeConfig, f as standardValidated, i as failsKeyWith, l as interned, m as Issues, o as freeze, r as failsIn, s as holdHoles, v as foundErrors, x as throwOnDefault } from "./chunk-52ZDHHN2-d1b375e9.mjs";
// ../node_modules/.pnpm/arktype@3.0.6/node_modules/arktype/out/chunk-QY4RAVSO.js
var plainUrl = /^https?:\/\/[a-z]+(?:\.[a-z]+)*(?:[#/?]|$)/;
var isParsableUrl = ((s) => plainUrl.test(s) || s.includes(":") && URL.canParse(s));
// \0~arktype/intersection1dh1f9u0hsf1ix
const intersection1dh1f9u0hsf1ixAllows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (!(data.length <= 100) && failsWith(ctx, data, "maxLength", "at most 100 characters")) return false;
	if (!(data.length >= 1) && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
// \0~arktype/intersection1ctjwh41yxr4y6
const intersection1ctjwh41yxr4y6Allows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	return predicatewt96k60pvcrujAllows(data, ctx);
};
const predicatewt96k60pvcrujAllows = (data, ctx) => {
	return !!isParsableUrl(data, ctx) || !failsWith(ctx, data, "predicate", "a URL string");
};
// \0~arktype/unions8k9ib041ec5t
const unions8k9ib041ec5tAllows = (data, ctx) => {
	switch (data) {
		case "jpg":
		case "png": return true;
	}
	return !failsWith(ctx, data, "discriminant", "\"jpg\" or \"png\"");
};
// \0~arktype/intersection177p9ae1iuupfs
const intersection177p9ae1iuupfsAllows = (data, ctx) => {
	if (!(data instanceof Object || Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && isValidDate(data.created) || !failsKeyWith(ctx, data, "created", "proto", "a Date")) && !failsIn(ctx, intersection1dh1f9u0hsf1ixAllows, data, "title", "a string") && (data.type === "jpg" || data.type === "png" || !failsIn(ctx, unions8k9ib041ec5tAllows, data, "type", "\"jpg\" or \"png\"")) && (Number.isFinite(data.size) || !failsKeyWith(ctx, data, "size", "domain", "a number")) && !failsIn(ctx, intersection1ctjwh41yxr4y6Allows, data, "url", "a string");
};
// \0~arktype/create1nb2lgz0p1vb58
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
// \0~arktype/intersection7711831a87o8x
const intersection7711831a87o8xAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 5) && failsWith(ctx, data, "max", "at most 5")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
// \0~arktype/intersection1iks8g81py0iwj
const intersection1iks8g81py0iwjAllows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (!(data.length <= 1e3) && failsWith(ctx, data, "maxLength", "at most 1000 characters")) return false;
	if (!(data.length >= 1) && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
// \0~arktype/intersectionvmu9ut111444z
const intersectionvmu9ut111444zAllows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (failsIn(ctx, intersection177p9ae1iuupfsAllows, data, i)) return false;
	return true;
};
// \0~arktype/intersectionm6ek1i0flynkw
const intersectionm6ek1i0flynkwAllows = (data, ctx) => {
	if (!(data instanceof Object || Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && !failsIn(ctx, intersection7711831a87o8xAllows, data, "stars", "a number") && !failsIn(ctx, intersection1dh1f9u0hsf1ixAllows, data, "title", "a string") && !failsIn(ctx, intersection1iks8g81py0iwjAllows, data, "text", "a string") && !failsIn(ctx, intersectionvmu9ut111444zAllows, data, "images", "an array");
};
// \0~arktype/intersectionpmynkf1f9h92r
const intersectionpmynkf1f9h92rAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 1e4) && failsWith(ctx, data, "max", "at most 10000")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
// \0~arktype/intersection1ghp98x1dn2pan
const intersection1ghp98x1dn2panAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 100) && failsWith(ctx, data, "max", "at most 100")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
// \0~arktype/union13kvbxr0bysapf
const union13kvbxr0bysapfAllows = (data, ctx) => {
	return data === null || (typeof data === "number" ? intersection1ghp98x1dn2panAllows(data, ctx) : !failsWith(ctx, data, "discriminant", "a number or null"));
};
// \0~arktype/intersection1wbbiq0kg9qu6
const intersection1wbbiq0kg9qu6Allows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 10) && failsWith(ctx, data, "max", "at most 10")) return false;
	if (!(data >= 0) && failsWith(ctx, data, "min", "non-negative")) return false;
	return true;
};
// \0~arktype/intersection3qrzkp0pajhw4
const intersection3qrzkp0pajhw4Allows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (!(data.length <= 30) && failsWith(ctx, data, "maxLength", "at most 30 characters")) return false;
	if (!(data.length >= 1) && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
// \0~arktype/intersection1jtu29d0z97q4u
const intersection1jtu29d0z97q4uAllows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (!(data.length <= 500) && failsWith(ctx, data, "maxLength", "at most 500 characters")) return false;
	if (!(data.length >= 1) && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
// \0~arktype/intersection1npla1401wtly0
const intersection1npla1401wtly0Allows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (!intersection3qrzkp0pajhw4Allows(data[i]) && failsIn(ctx, intersection3qrzkp0pajhw4Allows, data, i)) return false;
	return true;
};
// \0~arktype/intersection1n8all301u0b10
const intersection1n8all301u0b10Allows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (failsIn(ctx, intersectionm6ek1i0flynkwAllows, data, i)) return false;
	return true;
};
// \0~arktype/intersection1ca6e611l3p06d
const intersection1ca6e611l3p06dAllows = (data, ctx) => {
	if (!(data instanceof Object || Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && isValidDate(data.created) || !failsKeyWith(ctx, data, "created", "proto", "a Date")) && !failsIn(ctx, intersection1dh1f9u0hsf1ixAllows, data, "title", "a string") && !failsIn(ctx, intersection3qrzkp0pajhw4Allows, data, "brand", "a string") && !failsIn(ctx, intersection1jtu29d0z97q4uAllows, data, "description", "a string") && !failsIn(ctx, intersectionpmynkf1f9h92rAllows, data, "price", "a number") && !failsIn(ctx, union13kvbxr0bysapfAllows, data, "discount", "a number or null") && !failsIn(ctx, intersection1wbbiq0kg9qu6Allows, data, "quantity", "a number") && !failsIn(ctx, intersection1npla1401wtly0Allows, data, "tags", "an array") && !failsIn(ctx, intersectionvmu9ut111444zAllows, data, "images", "an array") && !failsIn(ctx, intersection1n8all301u0b10Allows, data, "ratings", "an array");
};
// \0~arktype/f80zt71ovus1x
const created2 = /* @__PURE__ */ (() => {
	fixConfig();
	return interned("yq03ay0tu7xhl", () => create1nb2lgz0p1vb58(intersection1ca6e611l3p06dAllows, "6qjajc18"));
})();
// libraries/arktype/index.ts
function getArkTypeSchema() {
	return created2;
}
// libraries/@ark/aot/index.ts
const schema = getArkTypeSchema();
export { Issues as ArkErrors, schema };

//# sourceMappingURL=index.mjs.map