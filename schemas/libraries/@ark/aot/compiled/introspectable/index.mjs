import { C as throwOnDefault, D as isValidDate, T as runtimeConfig, _ as unreadErrors, a as fallbackThrower, d as own, h as throwJsonSchemaError, i as deepFreeze, l as interned, m as standardValidated, o as freeze, p as replayedJsonSchema, r as bakedStandardJsonSchema, s as holdHoles, v as Issues, w as fixConfig, x as failsKey } from "./chunk-27ISFCQQ-04f6f5cd.mjs";
// ../node_modules/.pnpm/arktype@3.0.10/node_modules/arktype/out/chunk-U7QTT2PT.js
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
// \0~arktype/expressionvyg7tg07xv9os
const expressionvyg7tg07xv9os = (() => {
	return "{ created: Date, id: number, size: number, title: 1 <= string <= 100, type: \"jpg\" | \"png\", url: string.url }";
});
// \0~arktype/json3a8vhi0wc19dl
const json3a8vhi0wc19dl = /* @__PURE__ */ (() => deepFreeze({
	"required": [
		{
			"key": "created",
			"value": "Date"
		},
		{
			"key": "id",
			"value": "number"
		},
		{
			"key": "size",
			"value": "number"
		},
		{
			"key": "title",
			"value": {
				"domain": "string",
				"maxLength": 100,
				"minLength": 1
			}
		},
		{
			"key": "type",
			"value": [{ "unit": "jpg" }, { "unit": "png" }]
		},
		{
			"key": "url",
			"value": {
				"domain": "string",
				"predicate": [{
					"predicate": "$ark.isParsableUrl",
					"meta": {
						"description": "a URL string",
						"keyword": "string.url",
						"jsonSchema": "$ark.object"
					}
				}]
			}
		}
	],
	"domain": "object"
}))();
// \0~arktype/schemac2r7880770t1z
const schemac2r7880770t1z = () => {
	return {
		"type": "string",
		"maxLength": 100,
		"minLength": 1
	};
};
// \0~arktype/schema1epgbgc1rue64q
const schema1epgbgc1rue64q = () => {
	return {
		"type": "string",
		"enum": ["jpg", "png"]
	};
};
// \0~arktype/schemacdzo9o1gpos1b
const schemacdzo9o1gpos1b = () => {
	return {
		"type": "string",
		"format": "uri"
	};
};
// \0~arktype/schemag4sjwu0fb29vt
const schemag4sjwu0fb29vt = () => {
	return {
		"created": {},
		"id": { "type": "number" },
		"size": { "type": "number" },
		"title": schemac2r7880770t1z(),
		"type": schema1epgbgc1rue64q(),
		"url": schemacdzo9o1gpos1b()
	};
};
// \0~arktype/schema166y0jr1bdcbyy
const schema166y0jr1bdcbyy = () => {
	return [
		"created",
		"id",
		"size",
		"title",
		"type",
		"url"
	];
};
// \0~arktype/schemanoshdt0nk46zz
const schemanoshdt0nk46zz = () => {
	return {
		"code": "date",
		"base": {}
	};
};
// \0~arktype/create1flkcgf0md7i98
const create1flkcgf0md7i98 = (({ 0: allows, 1: apply }, attributes, id, holes = [], configuredOnFail = runtimeConfig.onFail) => {
	const validator = (data, pipedFromCtx, onFail = configuredOnFail) => allows(data) ? data : unreadErrors(apply, data, pipedFromCtx ? (errors) => pipedFromCtx.piped(errors) : onFail);
	validator.assert = freeze((data, pipedFromCtx) => validator(data, pipedFromCtx, throwOnDefault));
	own(validator, attributes);
	validator.allows = freeze(allows);
	validator["~standard"] = freeze({
		vendor: "arktype",
		version: 1,
		validate: freeze((input, options) => standardValidated(validator, input, options)),
		...attributes["~standard"]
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
// \0~arktype/expressionkrn4h51r4697a
const expressionkrn4h51r4697a = (() => {
	return expressionvyg7tg07xv9os() + "[]";
});
// \0~arktype/expression1fohvm00wog0w0
const expression1fohvm00wog0w0 = (() => {
	return "{ id: number, images: " + expressionkrn4h51r4697a() + ", stars: 1 <= number <= 5, text: 1 <= string <= 1000, title: 1 <= string <= 100 }";
});
// \0~arktype/description5263vv01mnctg
const description5263vv01mnctg = (() => {
	return "{ created: Date, id: number, size: number, title: 1 <= string <= 100, type: \"jpg\" | \"png\", url: string.url }[]";
});
// \0~arktype/descriptiononq1a80bje5dt
const descriptiononq1a80bje5dt = (() => {
	return "{ id: a number, images: " + description5263vv01mnctg() + ", stars: at least 1 and at most 5, text: a string and at most 1000 characters and non-empty, title: a string and at most 100 characters and non-empty }";
});
// \0~arktype/json1ozkqxq05xm6mb
const json1ozkqxq05xm6mb = /* @__PURE__ */ (() => deepFreeze({
	"key": "id",
	"value": "number"
}))();
// \0~arktype/jsonprpt4q122keps
const jsonprpt4q122keps = /* @__PURE__ */ (() => deepFreeze({
	"key": "title",
	"value": {
		"domain": "string",
		"maxLength": 100,
		"minLength": 1
	}
}))();
// \0~arktype/jsonuoh9tu1ubbu4p
const jsonuoh9tu1ubbu4p = /* @__PURE__ */ (() => deepFreeze({
	"required": [
		json1ozkqxq05xm6mb,
		{
			"key": "images",
			"value": {
				"sequence": {
					"required": [
						{
							"key": "created",
							"value": "Date"
						},
						json1ozkqxq05xm6mb,
						{
							"key": "size",
							"value": "number"
						},
						jsonprpt4q122keps,
						{
							"key": "type",
							"value": [{ "unit": "jpg" }, { "unit": "png" }]
						},
						{
							"key": "url",
							"value": {
								"domain": "string",
								"predicate": [{
									"predicate": "$ark.isParsableUrl",
									"meta": {
										"description": "a URL string",
										"keyword": "string.url",
										"jsonSchema": "$ark.object"
									}
								}]
							}
						}
					],
					"domain": "object"
				},
				"proto": "Array"
			}
		},
		{
			"key": "stars",
			"value": {
				"domain": "number",
				"max": 5,
				"min": 1
			}
		},
		{
			"key": "text",
			"value": {
				"domain": "string",
				"maxLength": 1e3,
				"minLength": 1
			}
		},
		jsonprpt4q122keps
	],
	"domain": "object"
}))();
// \0~arktype/schema14f79qp13rwnw9
const schema14f79qp13rwnw9 = () => {
	return {
		"type": "number",
		"maximum": 5,
		"minimum": 1
	};
};
// \0~arktype/schema2wpccl09fg6ik
const schema2wpccl09fg6ik = () => {
	return {
		"type": "string",
		"maxLength": 1e3,
		"minLength": 1
	};
};
// \0~arktype/schema1aom24c0puaxqb
const schema1aom24c0puaxqb = () => {
	return {
		"id": { "type": "number" },
		"images": {
			"type": "array",
			"items": {
				"type": "object",
				"properties": {
					"created": {},
					"id": { "type": "number" },
					"size": { "type": "number" },
					"title": schemac2r7880770t1z(),
					"type": schema1epgbgc1rue64q(),
					"url": schemacdzo9o1gpos1b()
				},
				"required": schema166y0jr1bdcbyy()
			}
		},
		"stars": schema14f79qp13rwnw9(),
		"text": schema2wpccl09fg6ik(),
		"title": schemac2r7880770t1z()
	};
};
// \0~arktype/schema13e76ji1rz88jp
const schema13e76ji1rz88jp = () => {
	return [
		"id",
		"images",
		"stars",
		"text",
		"title"
	];
};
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
// \0~arktype/expression1wq9sg50ieoc80
const expression1wq9sg50ieoc80 = (() => {
	return expression1fohvm00wog0w0() + "[]";
});
// \0~arktype/expressionxh1qi613kmxag
const expressionxh1qi613kmxag = (() => {
	return "{ brand: 1 <= string <= 30, created: Date, description: 1 <= string <= 500, discount: 1 <= number <= 100 | null, id: number, images: " + expressionkrn4h51r4697a() + ", price: 1 <= number <= 10000, quantity: 0 <= number <= 10, ratings: " + expression1wq9sg50ieoc80() + ", tags: (1 <= string <= 30)[], title: 1 <= string <= 100 }";
});
// \0~arktype/description10xcrjv1uk3cgt
const description10xcrjv1uk3cgt = (() => {
	return "{ id: number, images: " + description5263vv01mnctg() + ", stars: 1 <= number <= 5, text: 1 <= string <= 1000, title: 1 <= string <= 100 }[]";
});
// \0~arktype/description11yosge1fpjwt6
const description11yosge1fpjwt6 = (() => {
	return "{ brand: a string and at most 30 characters and non-empty, created: a Date, description: a string and at most 500 characters and non-empty, discount: at least 1 and at most 100 or null, id: a number, images: " + description5263vv01mnctg() + ", price: at least 1 and at most 10000, quantity: non-negative and at most 10, ratings: " + description10xcrjv1uk3cgt() + ", tags: (1 <= string <= 30)[], title: a string and at most 100 characters and non-empty }";
});
// \0~arktype/json10pmd9e0jiaylg
const json10pmd9e0jiaylg = /* @__PURE__ */ (() => deepFreeze({
	"domain": "string",
	"maxLength": 30,
	"minLength": 1
}))();
// \0~arktype/json1ry2maf1crv9mu
const json1ry2maf1crv9mu = /* @__PURE__ */ (() => deepFreeze({
	"key": "created",
	"value": "Date"
}))();
// \0~arktype/json23lvey0nn2v0c
const json23lvey0nn2v0c = /* @__PURE__ */ (() => deepFreeze({
	"key": "images",
	"value": {
		"sequence": {
			"required": [
				json1ry2maf1crv9mu,
				json1ozkqxq05xm6mb,
				{
					"key": "size",
					"value": "number"
				},
				jsonprpt4q122keps,
				{
					"key": "type",
					"value": [{ "unit": "jpg" }, { "unit": "png" }]
				},
				{
					"key": "url",
					"value": {
						"domain": "string",
						"predicate": [{
							"predicate": "$ark.isParsableUrl",
							"meta": {
								"description": "a URL string",
								"keyword": "string.url",
								"jsonSchema": "$ark.object"
							}
						}]
					}
				}
			],
			"domain": "object"
		},
		"proto": "Array"
	}
}))();
// \0~arktype/json1omqj3h1fdm93r
const json1omqj3h1fdm93r = /* @__PURE__ */ (() => deepFreeze({
	"required": [
		{
			"key": "brand",
			"value": json10pmd9e0jiaylg
		},
		json1ry2maf1crv9mu,
		{
			"key": "description",
			"value": {
				"domain": "string",
				"maxLength": 500,
				"minLength": 1
			}
		},
		{
			"key": "discount",
			"value": [{
				"domain": "number",
				"max": 100,
				"min": 1
			}, { "unit": null }]
		},
		json1ozkqxq05xm6mb,
		json23lvey0nn2v0c,
		{
			"key": "price",
			"value": {
				"domain": "number",
				"max": 1e4,
				"min": 1
			}
		},
		{
			"key": "quantity",
			"value": {
				"domain": "number",
				"max": 10,
				"min": 0
			}
		},
		{
			"key": "ratings",
			"value": {
				"sequence": {
					"required": [
						json1ozkqxq05xm6mb,
						json23lvey0nn2v0c,
						{
							"key": "stars",
							"value": {
								"domain": "number",
								"max": 5,
								"min": 1
							}
						},
						{
							"key": "text",
							"value": {
								"domain": "string",
								"maxLength": 1e3,
								"minLength": 1
							}
						},
						jsonprpt4q122keps
					],
					"domain": "object"
				},
				"proto": "Array"
			}
		},
		{
			"key": "tags",
			"value": {
				"sequence": json10pmd9e0jiaylg,
				"proto": "Array"
			}
		},
		jsonprpt4q122keps
	],
	"domain": "object"
}))();
// \0~arktype/schema1mjaaoo1var5fr
const schema1mjaaoo1var5fr = () => {
	return {
		"type": "string",
		"maxLength": 30,
		"minLength": 1
	};
};
// \0~arktype/schema16c6utg1413f3z
const schema16c6utg1413f3z = () => {
	return {
		"type": "string",
		"maxLength": 500,
		"minLength": 1
	};
};
// \0~arktype/schema2zq3ko17zycyo
const schema2zq3ko17zycyo = () => {
	return { "anyOf": [{
		"type": "number",
		"maximum": 100,
		"minimum": 1
	}, { "type": "null" }] };
};
// \0~arktype/schemaoiu0201lt5kyx
const schemaoiu0201lt5kyx = () => {
	return {
		"type": "array",
		"items": {
			"type": "object",
			"properties": {
				"created": {},
				"id": { "type": "number" },
				"size": { "type": "number" },
				"title": schemac2r7880770t1z(),
				"type": schema1epgbgc1rue64q(),
				"url": schemacdzo9o1gpos1b()
			},
			"required": schema166y0jr1bdcbyy()
		}
	};
};
// \0~arktype/schema1g3wzt9036z8s3
const schema1g3wzt9036z8s3 = () => {
	return {
		"type": "number",
		"maximum": 1e4,
		"minimum": 1
	};
};
// \0~arktype/schema1tt6o5f1gkygyf
const schema1tt6o5f1gkygyf = () => {
	return {
		"type": "number",
		"maximum": 10,
		"minimum": 0
	};
};
// \0~arktype/schemarygxa105vx4ow
const schemarygxa105vx4ow = () => {
	return {
		"type": "array",
		"items": {
			"type": "object",
			"properties": {
				"id": { "type": "number" },
				"images": schemaoiu0201lt5kyx(),
				"stars": schema14f79qp13rwnw9(),
				"text": schema2wpccl09fg6ik(),
				"title": schemac2r7880770t1z()
			},
			"required": schema13e76ji1rz88jp()
		}
	};
};
// \0~arktype/schema1jg14oc0kc9v36
const schema1jg14oc0kc9v36 = () => {
	return {
		"brand": schema1mjaaoo1var5fr(),
		"created": {},
		"description": schema16c6utg1413f3z(),
		"discount": schema2zq3ko17zycyo(),
		"id": { "type": "number" },
		"images": schemaoiu0201lt5kyx(),
		"price": schema1g3wzt9036z8s3(),
		"quantity": schema1tt6o5f1gkygyf(),
		"ratings": schemarygxa105vx4ow(),
		"tags": {
			"type": "array",
			"items": schema1mjaaoo1var5fr()
		},
		"title": schemac2r7880770t1z()
	};
};
// \0~arktype/schema54ixc908w0qu2
const schema54ixc908w0qu2 = () => {
	return [
		"brand",
		"created",
		"description",
		"discount",
		"id",
		"images",
		"price",
		"quantity",
		"ratings",
		"tags",
		"title"
	];
};
// \0~arktype/schemaiug4gn1f93ty6
const schemaiug4gn1f93ty6 = () => {
	return {
		"type": "number",
		"maximum": 100,
		"minimum": 1,
		"nullable": true
	};
};
// \0~arktype/1xrrc250h185gw
var created0;
var created1;
var created2;
const get0 = (() => {
	return created0 === void 0 ? created0 = (() => {
		fixConfig();
		const jsonSchema0 = fallbackThrower("date", "Can't convert \"date\" at created to JSON Schema. Configure fallback.date to write it:\n");
		const jsonSchema1 = () => ({
			"$schema": "https://json-schema.org/draft/2020-12/schema",
			"type": "object",
			"properties": schemag4sjwu0fb29vt(),
			"required": schema166y0jr1bdcbyy()
		});
		const jsonSchema2 = () => ({
			"$schema": "http://json-schema.org/draft-07/schema#",
			"type": "object",
			"properties": schemag4sjwu0fb29vt(),
			"required": schema166y0jr1bdcbyy()
		});
		const jsonSchema3 = () => ({
			"type": "object",
			"properties": schemag4sjwu0fb29vt(),
			"required": schema166y0jr1bdcbyy()
		});
		const jsonSchema4 = () => throwJsonSchemaError("date", "Can't convert \"date\" at created to JSON Schema. Configure fallback.date to write it:\n{\n    code: \"date\",\n    base: {}\n}", {
			"code": "date",
			"base": {}
		});
		const jsonSchema5 = (f) => {
			"use strict";
			return {
				"$schema": "https://json-schema.org/draft/2020-12/schema",
				"type": "object",
				"properties": {
					"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
						code: "proto",
						base: {},
						proto: globalThis["Date"]
					}),
					"id": { "type": "number" },
					"size": { "type": "number" },
					"title": schemac2r7880770t1z(),
					"type": schema1epgbgc1rue64q(),
					"url": schemacdzo9o1gpos1b()
				},
				"required": schema166y0jr1bdcbyy()
			};
		};
		const jsonSchema6 = (f) => {
			"use strict";
			return {
				"$schema": "http://json-schema.org/draft-07/schema#",
				"type": "object",
				"properties": {
					"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
						code: "proto",
						base: {},
						proto: globalThis["Date"]
					}),
					"id": { "type": "number" },
					"size": { "type": "number" },
					"title": schemac2r7880770t1z(),
					"type": schema1epgbgc1rue64q(),
					"url": schemacdzo9o1gpos1b()
				},
				"required": schema166y0jr1bdcbyy()
			};
		};
		const jsonSchema7 = (f) => {
			"use strict";
			return {
				"type": "object",
				"properties": {
					"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
						code: "proto",
						base: {},
						proto: globalThis["Date"]
					}),
					"id": { "type": "number" },
					"size": { "type": "number" },
					"title": schemac2r7880770t1z(),
					"type": schema1epgbgc1rue64q(),
					"url": schemacdzo9o1gpos1b()
				},
				"required": schema166y0jr1bdcbyy()
			};
		};
		return interned("mtt73j1jen5ym", () => create1flkcgf0md7i98(intersection2oysn30hvi2vm, {
			expression: expressionvyg7tg07xv9os(),
			description: "{ created: a Date, id: a number, size: a number, title: a string and at most 100 characters and non-empty, type: \"jpg\" or \"png\", url: a URL string }",
			json: json3a8vhi0wc19dl,
			toJSON: freeze(() => json3a8vhi0wc19dl),
			toJsonSchema: replayedJsonSchema(jsonSchema4, [
				jsonSchema4,
				jsonSchema4,
				jsonSchema4
			], [
				jsonSchema5,
				jsonSchema6,
				jsonSchema7,
				jsonSchema5
			]),
			"~standard": { jsonSchema: bakedStandardJsonSchema([
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			], [
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			]) }
		}, "eq2aii08"));
	})() : created0;
});
const get1 = (() => {
	return created1 === void 0 ? created1 = (() => {
		fixConfig();
		const jsonSchema0 = fallbackThrower("date", "Can't convert \"date\" at images[number].created to JSON Schema. Configure fallback.date to write it:\n");
		const jsonSchema1 = () => ({
			"$schema": "https://json-schema.org/draft/2020-12/schema",
			"type": "object",
			"properties": schema1aom24c0puaxqb(),
			"required": schema13e76ji1rz88jp()
		});
		const jsonSchema2 = () => ({
			"$schema": "http://json-schema.org/draft-07/schema#",
			"type": "object",
			"properties": schema1aom24c0puaxqb(),
			"required": schema13e76ji1rz88jp()
		});
		const jsonSchema3 = () => ({
			"type": "object",
			"properties": schema1aom24c0puaxqb(),
			"required": schema13e76ji1rz88jp()
		});
		const jsonSchema4 = () => throwJsonSchemaError("date", "Can't convert \"date\" at images[number].created to JSON Schema. Configure fallback.date to write it:\n{\n    code: \"date\",\n    base: {}\n}", {
			"code": "date",
			"base": {}
		});
		const jsonSchema5 = (f) => {
			"use strict";
			return {
				"$schema": "https://json-schema.org/draft/2020-12/schema",
				"type": "object",
				"properties": {
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
									code: "proto",
									base: {},
									proto: globalThis["Date"]
								}),
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"stars": schema14f79qp13rwnw9(),
					"text": schema2wpccl09fg6ik(),
					"title": schemac2r7880770t1z()
				},
				"required": schema13e76ji1rz88jp()
			};
		};
		const jsonSchema6 = (f) => {
			"use strict";
			return {
				"$schema": "http://json-schema.org/draft-07/schema#",
				"type": "object",
				"properties": {
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
									code: "proto",
									base: {},
									proto: globalThis["Date"]
								}),
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"stars": schema14f79qp13rwnw9(),
					"text": schema2wpccl09fg6ik(),
					"title": schemac2r7880770t1z()
				},
				"required": schema13e76ji1rz88jp()
			};
		};
		const jsonSchema7 = (f) => {
			"use strict";
			return {
				"type": "object",
				"properties": {
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
									code: "proto",
									base: {},
									proto: globalThis["Date"]
								}),
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"stars": schema14f79qp13rwnw9(),
					"text": schema2wpccl09fg6ik(),
					"title": schemac2r7880770t1z()
				},
				"required": schema13e76ji1rz88jp()
			};
		};
		return interned("12peymj1kb3hfq", () => create1flkcgf0md7i98(intersectionb2pm4y0asstat, {
			expression: expression1fohvm00wog0w0(),
			description: descriptiononq1a80bje5dt(),
			json: jsonuoh9tu1ubbu4p,
			toJSON: freeze(() => jsonuoh9tu1ubbu4p),
			toJsonSchema: replayedJsonSchema(jsonSchema4, [
				jsonSchema4,
				jsonSchema4,
				jsonSchema4
			], [
				jsonSchema5,
				jsonSchema6,
				jsonSchema7,
				jsonSchema5
			]),
			"~standard": { jsonSchema: bakedStandardJsonSchema([
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			], [
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			]) }
		}, "1mspwet0"));
	})() : created1;
});
const get2 = (() => {
	return created2 === void 0 ? created2 = (() => {
		fixConfig();
		const jsonSchema0 = fallbackThrower("date", "Can't convert \"date\" at created to JSON Schema. Configure fallback.date to write it:\n");
		const jsonSchema1 = () => ({
			"$schema": "https://json-schema.org/draft/2020-12/schema",
			"type": "object",
			"properties": schema1jg14oc0kc9v36(),
			"required": schema54ixc908w0qu2()
		});
		const jsonSchema2 = () => ({
			"$schema": "http://json-schema.org/draft-07/schema#",
			"type": "object",
			"properties": schema1jg14oc0kc9v36(),
			"required": schema54ixc908w0qu2()
		});
		const jsonSchema3 = () => ({
			"type": "object",
			"properties": {
				"brand": schema1mjaaoo1var5fr(),
				"created": {},
				"description": schema16c6utg1413f3z(),
				"discount": schemaiug4gn1f93ty6(),
				"id": { "type": "number" },
				"images": schemaoiu0201lt5kyx(),
				"price": schema1g3wzt9036z8s3(),
				"quantity": schema1tt6o5f1gkygyf(),
				"ratings": schemarygxa105vx4ow(),
				"tags": {
					"type": "array",
					"items": schema1mjaaoo1var5fr()
				},
				"title": schemac2r7880770t1z()
			},
			"required": schema54ixc908w0qu2()
		});
		const jsonSchema4 = () => throwJsonSchemaError("date", "Can't convert \"date\" at created to JSON Schema. Configure fallback.date to write it:\n{\n    code: \"date\",\n    base: {}\n}", {
			"code": "date",
			"base": {}
		});
		const jsonSchema5 = (f) => {
			"use strict";
			const h0 = f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h1 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h2 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			return {
				"$schema": "https://json-schema.org/draft/2020-12/schema",
				"type": "object",
				"properties": {
					"brand": schema1mjaaoo1var5fr(),
					"created": h0,
					"description": schema16c6utg1413f3z(),
					"discount": schema2zq3ko17zycyo(),
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": h1,
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"price": schema1g3wzt9036z8s3(),
					"quantity": schema1tt6o5f1gkygyf(),
					"ratings": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"id": { "type": "number" },
								"images": {
									"type": "array",
									"items": {
										"type": "object",
										"properties": {
											"created": h2,
											"id": { "type": "number" },
											"size": { "type": "number" },
											"title": schemac2r7880770t1z(),
											"type": schema1epgbgc1rue64q(),
											"url": schemacdzo9o1gpos1b()
										},
										"required": schema166y0jr1bdcbyy()
									}
								},
								"stars": schema14f79qp13rwnw9(),
								"text": schema2wpccl09fg6ik(),
								"title": schemac2r7880770t1z()
							},
							"required": schema13e76ji1rz88jp()
						}
					},
					"tags": {
						"type": "array",
						"items": schema1mjaaoo1var5fr()
					},
					"title": schemac2r7880770t1z()
				},
				"required": schema54ixc908w0qu2()
			};
		};
		const jsonSchema6 = (f) => {
			"use strict";
			const h0 = f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h1 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h2 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			return {
				"$schema": "http://json-schema.org/draft-07/schema#",
				"type": "object",
				"properties": {
					"brand": schema1mjaaoo1var5fr(),
					"created": h0,
					"description": schema16c6utg1413f3z(),
					"discount": schema2zq3ko17zycyo(),
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": h1,
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"price": schema1g3wzt9036z8s3(),
					"quantity": schema1tt6o5f1gkygyf(),
					"ratings": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"id": { "type": "number" },
								"images": {
									"type": "array",
									"items": {
										"type": "object",
										"properties": {
											"created": h2,
											"id": { "type": "number" },
											"size": { "type": "number" },
											"title": schemac2r7880770t1z(),
											"type": schema1epgbgc1rue64q(),
											"url": schemacdzo9o1gpos1b()
										},
										"required": schema166y0jr1bdcbyy()
									}
								},
								"stars": schema14f79qp13rwnw9(),
								"text": schema2wpccl09fg6ik(),
								"title": schemac2r7880770t1z()
							},
							"required": schema13e76ji1rz88jp()
						}
					},
					"tags": {
						"type": "array",
						"items": schema1mjaaoo1var5fr()
					},
					"title": schemac2r7880770t1z()
				},
				"required": schema54ixc908w0qu2()
			};
		};
		const jsonSchema7 = (f) => {
			"use strict";
			const h0 = f("date", schemanoshdt0nk46zz(), jsonSchema0) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h1 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			const h2 = f("date", schemanoshdt0nk46zz()) ?? f("proto", {
				code: "proto",
				base: {},
				proto: globalThis["Date"]
			});
			return {
				"type": "object",
				"properties": {
					"brand": schema1mjaaoo1var5fr(),
					"created": h0,
					"description": schema16c6utg1413f3z(),
					"discount": schemaiug4gn1f93ty6(),
					"id": { "type": "number" },
					"images": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"created": h1,
								"id": { "type": "number" },
								"size": { "type": "number" },
								"title": schemac2r7880770t1z(),
								"type": schema1epgbgc1rue64q(),
								"url": schemacdzo9o1gpos1b()
							},
							"required": schema166y0jr1bdcbyy()
						}
					},
					"price": schema1g3wzt9036z8s3(),
					"quantity": schema1tt6o5f1gkygyf(),
					"ratings": {
						"type": "array",
						"items": {
							"type": "object",
							"properties": {
								"id": { "type": "number" },
								"images": {
									"type": "array",
									"items": {
										"type": "object",
										"properties": {
											"created": h2,
											"id": { "type": "number" },
											"size": { "type": "number" },
											"title": schemac2r7880770t1z(),
											"type": schema1epgbgc1rue64q(),
											"url": schemacdzo9o1gpos1b()
										},
										"required": schema166y0jr1bdcbyy()
									}
								},
								"stars": schema14f79qp13rwnw9(),
								"text": schema2wpccl09fg6ik(),
								"title": schemac2r7880770t1z()
							},
							"required": schema13e76ji1rz88jp()
						}
					},
					"tags": {
						"type": "array",
						"items": schema1mjaaoo1var5fr()
					},
					"title": schemac2r7880770t1z()
				},
				"required": schema54ixc908w0qu2()
			};
		};
		return interned("vwu4fm0i16dl5", () => create1flkcgf0md7i98(intersectionhyjrv20733b0i, {
			expression: expressionxh1qi613kmxag(),
			description: description11yosge1fpjwt6(),
			json: json1omqj3h1fdm93r,
			toJSON: freeze(() => json1omqj3h1fdm93r),
			toJsonSchema: replayedJsonSchema(jsonSchema4, [
				jsonSchema4,
				jsonSchema4,
				jsonSchema4
			], [
				jsonSchema5,
				jsonSchema6,
				jsonSchema7,
				jsonSchema5
			]),
			"~standard": { jsonSchema: bakedStandardJsonSchema([
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			], [
				jsonSchema1,
				jsonSchema2,
				jsonSchema3
			]) }
		}, "1uk8jje0"));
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