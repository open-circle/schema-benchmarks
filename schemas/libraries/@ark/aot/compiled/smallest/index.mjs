import { S as isValidDate, a as failsWith, b as runtimeConfig, f as standardValidated, h as Issues, i as failsKeyWith, l as interned, m as unreadErrors, o as freeze, r as failsIn, s as holdHoles, v as fixConfig, x as throwOnDefault } from "./chunk-27ISFCQQ-e25d7c58.mjs";
// ../node_modules/.pnpm/arktype@3.0.10/node_modules/arktype/out/chunk-U7QTT2PT.js
var plainUrl = /^https?:\/\/[a-z]+(?:\.[a-z]+){0,2}(?:[#/?]|$)/;
var isParsableUrlFallback = (s) => s.includes(":") && URL.canParse(s);
var isParsableUrl = ((s) => plainUrl.test(s) || isParsableUrlFallback(s));
// \0~arktype/intersectionh9ugcf1xe49ck
const intersectionh9ugcf1xe49ckAllows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (data.length > 100 && failsWith(ctx, data, "maxLength", "at most 100 characters")) return false;
	if (data.length < 1 && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
// \0~arktype/intersection12itr3j1y72oh9
const intersection12itr3j1y72oh9Allows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	return !!isParsableUrl(data) || !failsWith(ctx, data, "predicate", "a URL string");
};
// \0~arktype/intersectionbjpydp1oi3uaf
const intersectionbjpydp1oi3uafAllows = (data, ctx) => {
	if (!(data instanceof Object || Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && isValidDate(data.created) || !failsKeyWith(ctx, data, "created", "proto", "a Date")) && !failsIn(ctx, intersectionh9ugcf1xe49ckAllows, data, "title", "a string") && (data.type === "jpg" || data.type === "png" || !failsKeyWith(ctx, data, "type", "discriminant", "\"jpg\" or \"png\"")) && (Number.isFinite(data.size) || !failsKeyWith(ctx, data, "size", "domain", "a number")) && !failsIn(ctx, intersection12itr3j1y72oh9Allows, data, "url", "a string");
};
// \0~arktype/create8pj881mr0b14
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
// \0~arktype/intersectionsmy7tv0q8bmup
const intersectionsmy7tv0q8bmupAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 5) && failsWith(ctx, data, "max", "at most 5")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
// \0~arktype/intersection22ryq80d6bcj3
const intersection22ryq80d6bcj3Allows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (data.length > 1e3 && failsWith(ctx, data, "maxLength", "at most 1000 characters")) return false;
	if (data.length < 1 && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
// \0~arktype/intersectionnssqt500seseq
const intersectionnssqt500seseqAllows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (failsIn(ctx, intersectionbjpydp1oi3uafAllows, data, i)) return false;
	return true;
};
// \0~arktype/intersectionjrippk1cxcn9f
const intersectionjrippk1cxcn9fAllows = (data, ctx) => {
	if (!(data instanceof Object || Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && !failsIn(ctx, intersectionsmy7tv0q8bmupAllows, data, "stars", "a number") && !failsIn(ctx, intersectionh9ugcf1xe49ckAllows, data, "title", "a string") && !failsIn(ctx, intersection22ryq80d6bcj3Allows, data, "text", "a string") && !failsIn(ctx, intersectionnssqt500seseqAllows, data, "images", "an array");
};
// \0~arktype/intersection8texgi0d2pr8p
const intersection8texgi0d2pr8pAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 1e4) && failsWith(ctx, data, "max", "at most 10000")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
// \0~arktype/intersection1lu60mq1get87w
const intersection1lu60mq1get87wAllows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 100) && failsWith(ctx, data, "max", "at most 100")) return false;
	if (!(data >= 1) && failsWith(ctx, data, "min", "at least 1")) return false;
	return true;
};
// \0~arktype/unionfh7aom1uzn05t
const unionfh7aom1uzn05tAllows = (data, ctx) => {
	return data === null || (typeof data === "number" ? intersection1lu60mq1get87wAllows(data, ctx) : !failsWith(ctx, data, "discriminant", "a number or null"));
};
// \0~arktype/intersection1dxoawi1ez5zr9
const intersection1dxoawi1ez5zr9Allows = (data, ctx) => {
	if (!Number.isFinite(data)) return !failsWith(ctx, data, "domain", "a number");
	if (!(data <= 10) && failsWith(ctx, data, "max", "at most 10")) return false;
	if (!(data >= 0) && failsWith(ctx, data, "min", "non-negative")) return false;
	return true;
};
// \0~arktype/intersection1w9cra51rbras4
const intersection1w9cra51rbras4Allows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (data.length > 30 && failsWith(ctx, data, "maxLength", "at most 30 characters")) return false;
	if (data.length < 1 && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
// \0~arktype/intersectionwtu19s1uq1lkf
const intersectionwtu19s1uq1lkfAllows = (data, ctx) => {
	if (!(typeof data === "string")) return !failsWith(ctx, data, "domain", "a string");
	if (data.length > 500 && failsWith(ctx, data, "maxLength", "at most 500 characters")) return false;
	if (data.length < 1 && failsWith(ctx, data, "minLength", "non-empty")) return false;
	return true;
};
// \0~arktype/intersection1lrtvi0gy9dt1
const intersection1lrtvi0gy9dt1Allows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (failsIn(ctx, intersection1w9cra51rbras4Allows, data, i)) return false;
	return true;
};
// \0~arktype/intersection7vmz2f16ghxbu
const intersection7vmz2f16ghxbuAllows = (data, ctx) => {
	if (!Array.isArray(data)) return !failsWith(ctx, data, "proto", "an array");
	for (let i = 0; i < data.length; i++) if (failsIn(ctx, intersectionjrippk1cxcn9fAllows, data, i)) return false;
	return true;
};
// \0~arktype/intersectiongui5od0uns180
const intersectiongui5od0uns180Allows = (data, ctx) => {
	if (!(data instanceof Object || Object(data) === data)) return !failsWith(ctx, data, "domain", "an object");
	return (Number.isFinite(data.id) || !failsKeyWith(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && isValidDate(data.created) || !failsKeyWith(ctx, data, "created", "proto", "a Date")) && !failsIn(ctx, intersectionh9ugcf1xe49ckAllows, data, "title", "a string") && !failsIn(ctx, intersection1w9cra51rbras4Allows, data, "brand", "a string") && !failsIn(ctx, intersectionwtu19s1uq1lkfAllows, data, "description", "a string") && !failsIn(ctx, intersection8texgi0d2pr8pAllows, data, "price", "a number") && !failsIn(ctx, unionfh7aom1uzn05tAllows, data, "discount", "a number or null") && !failsIn(ctx, intersection1dxoawi1ez5zr9Allows, data, "quantity", "a number") && !failsIn(ctx, intersection1lrtvi0gy9dt1Allows, data, "tags", "an array") && !failsIn(ctx, intersectionnssqt500seseqAllows, data, "images", "an array") && !failsIn(ctx, intersection7vmz2f16ghxbuAllows, data, "ratings", "an array");
};
// \0~arktype/1syes4x0yhe8kd
const created2 = /* @__PURE__ */ (() => {
	fixConfig();
	return interned("65h0zk0pj5w4g", () => create8pj881mr0b14(intersectiongui5od0uns180Allows, "1uk8jje0"));
})();
// libraries/arktype/index.ts
function getArkTypeSchema() {
	return created2;
}
// libraries/@ark/aot/index.ts
const schema = getArkTypeSchema();
export { Issues as ArkErrors, schema };

//# sourceMappingURL=index.mjs.map