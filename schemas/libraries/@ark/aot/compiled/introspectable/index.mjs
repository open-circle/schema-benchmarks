import { C as failsKeyRead, D as runtimeConfig, E as fixConfig, S as failsKeyIn, T as throwOnDefault, _ as unreadErrors, a as fallbackThrower, d as own, h as throwJsonSchemaError, i as deepFreeze, k as isValidDate, l as interned, m as standardValidated, o as freeze, p as replayedJsonSchema, r as bakedStandardJsonSchema, s as holdHoles, v as Issues, x as failsAtIn } from "./chunk-6PTB7GHJ-04643e22.mjs";
// ../node_modules/.pnpm/arktype@3.0.8/node_modules/arktype/out/chunk-U7QTT2PT.js
var plainUrl = /^https?:\/\/[a-z]+(?:\.[a-z]+){0,2}(?:[#/?]|$)/;
var isParsableUrlFallback = (s) => s.includes(":") && URL.canParse(s);
var isParsableUrl = ((s) => plainUrl.test(s) || isParsableUrlFallback(s));
// \0~arktype/intersection1oroxfz07mld6e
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
// \0~arktype/intersection5jwuws0xjxxjq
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
// \0~arktype/intersectioniyqz4r1hg6yiv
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
// \0~arktype/pfk1bi1l221hy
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
		return interned("129kbf70u3y10h", () => create1flkcgf0md7i98(intersection1oroxfz07mld6e, {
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
		}, "152krr00"));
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
		return interned("7ba5ed0dn5m87", () => create1flkcgf0md7i98(intersection5jwuws0xjxxjq, {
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
		}, "1511jvs1"));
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
		return interned("xz3m1r0jd25cm", () => create1flkcgf0md7i98(intersectioniyqz4r1hg6yiv, {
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
		}, "aqxpf0y0"));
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