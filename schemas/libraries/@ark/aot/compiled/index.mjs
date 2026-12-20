import { _ as throwOnDefault, b as isValidDate, d as unreadErrors, f as Issues, h as failsKey, i as holdHoles, l as standardValidated, o as interned, r as freeze, v as fixConfig, y as runtimeConfig } from "./chunk-GFLJ6N4N-dc86f883.mjs";
// ../node_modules/.pnpm/arktype@3.0.11/node_modules/arktype/out/chunk-U7QTT2PT.js
var plainUrl = /^https?:\/\/[a-z]+(?:\.[a-z]+){0,2}(?:[#/?]|$)/;
var isParsableUrlFallback = (s) => s.includes(":") && URL.canParse(s);
var isParsableUrl = ((s) => plainUrl.test(s) || isParsableUrlFallback(s));
// \0~arktype/intersectionpdo79o1c1cxg7
const intersectionpdo79o1c1cxg7 = [function(data, ctx) {
	return typeof data === "string" && data.length <= 100 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (data.length > 100 && ctx._e(data, "maxLength", "at most 100 characters")) return false;
	if (data.length < 1 && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
// \0~arktype/intersection2oysn30hvi2vm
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
// \0~arktype/create5lkklb13t0n74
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
// \0~arktype/intersection19karkk1nxapny
const intersection19karkk1nxapny = [function(data, ctx) {
	return typeof data === "number" && data <= 5 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 5) && ctx._e(data, "max", "at most 5")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}];
// \0~arktype/intersection15ysd080tqlekv
const intersection15ysd080tqlekv = [function(data, ctx) {
	return typeof data === "string" && data.length <= 1e3 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (data.length > 1e3 && ctx._e(data, "maxLength", "at most 1000 characters")) return false;
	if (data.length < 1 && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
// \0~arktype/intersection163shpf15bygyg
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
// \0~arktype/intersectionb2pm4y0asstat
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
// \0~arktype/intersection48225z0yog44s
const intersection48225z0yog44s = [function(data, ctx) {
	return typeof data === "string" && data.length <= 30 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (data.length > 30 && ctx._e(data, "maxLength", "at most 30 characters")) return false;
	if (data.length < 1 && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
// \0~arktype/intersectionhyjrv20733b0i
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
// \0~arktype/2o8vod1xqnvzq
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
// libraries/arktype/index.ts
function getArkTypeSchema() {
	get0();
	get1();
	return get2();
}
// libraries/@ark/aot/index.ts
const schema = getArkTypeSchema();
export { Issues as ArkErrors, schema };

//# sourceMappingURL=index.mjs.map