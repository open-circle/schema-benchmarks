import { C as fixConfig, E as isValidDate, _ as unreadCallErrors, a as createValidatorWith, c as fallbackThrower, d as interned, h as throwJsonSchemaError, l as freeze, m as replayedJsonSchema, o as deepFreeze, r as bakedStandardJsonSchema, s as emptyMeta, v as Issues, x as failsKey } from "./chunk-YDF7EYRN-DhtQdMPC.mjs";
// ../node_modules/.pnpm/arktype@3.0.1/node_modules/arktype/out/chunk-HHY5LDF7.js
var plainUrl = /^[Hh][Tt]{2}[Pp][Ss]?:\/\/(?:[\dA-Za-z]+(?:-[\dA-Za-z]+)*\.)*[A-Za-z]+(?::\d{1,4})?(?:[#/?]|$)/;
var isParsableUrl = ((s) => plainUrl.test(s) || s.includes(":") && URL.canParse(s));
// \0~arktype/intersection1j56g0c1nt7rlc
const intersection1j56g0c1nt7rlc = [function(data, ctx) {
	return typeof data === "string" && data.length <= 100 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 100) && ctx._e(data, "maxLength", "at most 100 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
// \0~arktype/intersectiont9aj8a1jh80fl
const intersectiont9aj8a1jh80fl = /* @__PURE__ */ (({ 0: intersection1j56g0c1nt7rlcAllows, 1: intersection1j56g0c1nt7rlcApply }, { 0: intersection1rkch9808xkkqnAllows, 1: intersection1rkch9808xkkqnApply }, intersectiont9aj8a1jh80flR0) => {
	const intersectiont9aj8a1jh80flAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && Number.isFinite(data.size) && intersection1j56g0c1nt7rlcAllows(data.title) && (data.type === "jpg" || data.type === "png") && intersection1rkch9808xkkqnAllows(data.url) && data.created instanceof Date && intersectiont9aj8a1jh80flR0(data.created)) return true;
		}
		return false;
	};
	const intersectiont9aj8a1jh80flApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && intersectiont9aj8a1jh80flR0(data.created) || !failsKey(ctx, data, "created", "proto", "a Date")) && !ctx._k(intersection1j56g0c1nt7rlcApply, data, "title", "a string") && (data.type === "jpg" || data.type === "png" || !failsKey(ctx, data, "type", "discriminant", "\"jpg\" or \"png\"")) && (Number.isFinite(data.size) || !failsKey(ctx, data, "size", "domain", "a number")) && !ctx._k(intersection1rkch9808xkkqnApply, data, "url", "a string");
	};
	return [intersectiont9aj8a1jh80flAllows, intersectiont9aj8a1jh80flApply];
})(intersection1j56g0c1nt7rlc, /* @__PURE__ */ ((intersection1rkch9808xkkqnR1) => {
	const intersection1rkch9808xkkqnAllows = function(data, ctx) {
		for (;;) {
			if (!(typeof data === "string")) break;
			if (!predicateodokjt184f7scAllows(data)) break;
			return true;
		}
		return false;
	};
	const intersection1rkch9808xkkqnApply = function(data, ctx) {
		if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
		return predicateodokjt184f7scApply(data, ctx);
	};
	const predicateodokjt184f7scAllows = function(data, ctx) {
		return intersection1rkch9808xkkqnR1(data, ctx);
	};
	const predicateodokjt184f7scApply = function(data, ctx) {
		return !!intersection1rkch9808xkkqnR1(data, ctx) || !ctx._e(data, "predicate", "a URL string");
	};
	return [intersection1rkch9808xkkqnAllows, intersection1rkch9808xkkqnApply];
})(isParsableUrl), isValidDate);
// \0~arktype/apply1jdwk3d07u1v4j
const apply1jdwk3d07u1v4j = (({ 0: allows, 1: apply }, onFail) => {
	return (data, ...args) => allows(data) ? data : unreadCallErrors(apply, data, args, onFail);
});
// \0~arktype/intersectionx3frvc0joxv09
const intersectionx3frvc0joxv09 = [function(data, ctx) {
	return Number.isFinite(data) && data <= 5 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 5) && ctx._e(data, "max", "at most 5")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}];
// \0~arktype/intersection1r2qc71gmo1b8
const intersection1r2qc71gmo1b8 = [function(data, ctx) {
	return typeof data === "string" && data.length <= 1e3 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 1e3) && ctx._e(data, "maxLength", "at most 1000 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
// \0~arktype/intersectionahhcr218r3k6f
const intersectionahhcr218r3k6f = /* @__PURE__ */ (({ 0: intersectiont9aj8a1jh80flAllows, 1: intersectiont9aj8a1jh80flApply }) => {
	const intersectionahhcr218r3k6fAllows = function(data, ctx) {
		for (;;) {
			if (!Array.isArray(data)) break;
			for (let i = 0; i < data.length; i++) if (!intersectiont9aj8a1jh80flAllows(data[i])) return false;
			return true;
		}
		return false;
	};
	const intersectionahhcr218r3k6fApply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (ctx._k(intersectiont9aj8a1jh80flApply, data, i)) return false;
		return true;
	};
	return [intersectionahhcr218r3k6fAllows, intersectionahhcr218r3k6fApply];
})(intersectiont9aj8a1jh80fl);
// \0~arktype/intersection1omst330oq0by3
const intersection1omst330oq0by3 = /* @__PURE__ */ (({ 0: intersectionx3frvc0joxv09Allows, 1: intersectionx3frvc0joxv09Apply }, { 0: intersection1j56g0c1nt7rlcAllows, 1: intersection1j56g0c1nt7rlcApply }, { 0: intersection1r2qc71gmo1b8Allows, 1: intersection1r2qc71gmo1b8Apply }, { 0: intersectionahhcr218r3k6fAllows, 1: intersectionahhcr218r3k6fApply }) => {
	const intersection1omst330oq0by3Allows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && intersectionx3frvc0joxv09Allows(data.stars) && intersection1j56g0c1nt7rlcAllows(data.title) && intersection1r2qc71gmo1b8Allows(data.text) && intersectionahhcr218r3k6fAllows(data.images)) return true;
		}
		return false;
	};
	const intersection1omst330oq0by3Apply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && !ctx._k(intersectionx3frvc0joxv09Apply, data, "stars", "a number") && !ctx._k(intersection1j56g0c1nt7rlcApply, data, "title", "a string") && !ctx._k(intersection1r2qc71gmo1b8Apply, data, "text", "a string") && !ctx._k(intersectionahhcr218r3k6fApply, data, "images", "an array");
	};
	return [intersection1omst330oq0by3Allows, intersection1omst330oq0by3Apply];
})(intersectionx3frvc0joxv09, intersection1j56g0c1nt7rlc, intersection1r2qc71gmo1b8, intersectionahhcr218r3k6f);
// \0~arktype/apply1lytzb81sbihub
const apply1lytzb81sbihub = (({ 0: allows, 1: apply }, onFail) => {
	return (data, ...args) => allows(data) ? data : unreadCallErrors(apply, data, args, onFail);
});
// \0~arktype/intersection16ndv6r04vcw8a
const intersection16ndv6r04vcw8a = [function(data, ctx) {
	return Number.isFinite(data) && data <= 1e4 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 1e4) && ctx._e(data, "max", "at most 10000")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}];
// \0~arktype/union1p4ax8x0vzpnoq
const union1p4ax8x0vzpnoq = /* @__PURE__ */ (({ 0: intersection1bh3p7p1hwyhdyAllows, 1: intersection1bh3p7p1hwyhdyApply }) => {
	const union1p4ax8x0vzpnoqAllows = function(data, ctx) {
		if (data === null) return true;
		if (intersection1bh3p7p1hwyhdyAllows(data)) return true;
		return false;
	};
	const union1p4ax8x0vzpnoqApply = function(data, ctx) {
		return data === null || (typeof data === "number" ? intersection1bh3p7p1hwyhdyApply(data, ctx) : !ctx._e(data, "discriminant", "a number or null"));
	};
	return [union1p4ax8x0vzpnoqAllows, union1p4ax8x0vzpnoqApply];
})([function(data, ctx) {
	return Number.isFinite(data) && data <= 100 && data >= 1;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 100) && ctx._e(data, "max", "at most 100")) return false;
	if (!(data >= 1) && ctx._e(data, "min", "at least 1")) return false;
	return true;
}]);
// \0~arktype/intersectioniop12g1croezs
const intersectioniop12g1croezs = [function(data, ctx) {
	return Number.isFinite(data) && data <= 10 && data >= 0;
}, function(data, ctx) {
	if (!Number.isFinite(data)) return !ctx._e(data, "domain", "a number");
	if (!(data <= 10) && ctx._e(data, "max", "at most 10")) return false;
	if (!(data >= 0) && ctx._e(data, "min", "non-negative")) return false;
	return true;
}];
// \0~arktype/intersection1ruaa221f5kl1y
const intersection1ruaa221f5kl1y = [function(data, ctx) {
	return typeof data === "string" && data.length <= 30 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 30) && ctx._e(data, "maxLength", "at most 30 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}];
// \0~arktype/intersection1arwjc51sd19gy
const intersection1arwjc51sd19gy = /* @__PURE__ */ (({ 0: intersection16ndv6r04vcw8aAllows, 1: intersection16ndv6r04vcw8aApply }, { 0: union1p4ax8x0vzpnoqAllows, 1: union1p4ax8x0vzpnoqApply }, { 0: intersectioniop12g1croezsAllows, 1: intersectioniop12g1croezsApply }, { 0: intersection1j56g0c1nt7rlcAllows, 1: intersection1j56g0c1nt7rlcApply }, { 0: intersection1ruaa221f5kl1yAllows, 1: intersection1ruaa221f5kl1yApply }, { 0: intersectionrbpxvy1kdiyvzAllows, 1: intersectionrbpxvy1kdiyvzApply }, { 0: intersection14d9y6n0uxxhu8Allows, 1: intersection14d9y6n0uxxhu8Apply }, { 0: intersectionahhcr218r3k6fAllows, 1: intersectionahhcr218r3k6fApply }, { 0: intersection16mvaaw1x24rmhAllows, 1: intersection16mvaaw1x24rmhApply }, intersection1arwjc51sd19gyR0) => {
	const intersection1arwjc51sd19gyAllows = function(data, ctx) {
		switch (data) {
			case null:
			case void 0: break;
			default:
				data.id;
				if ((data instanceof Object || Object(data) === data) && Number.isFinite(data.id) && intersection16ndv6r04vcw8aAllows(data.price) && union1p4ax8x0vzpnoqAllows(data.discount) && intersectioniop12g1croezsAllows(data.quantity) && intersection1j56g0c1nt7rlcAllows(data.title) && intersection1ruaa221f5kl1yAllows(data.brand) && intersectionrbpxvy1kdiyvzAllows(data.description) && data.created instanceof Date && intersection1arwjc51sd19gyR0(data.created) && intersection14d9y6n0uxxhu8Allows(data.tags) && intersectionahhcr218r3k6fAllows(data.images) && intersection16mvaaw1x24rmhAllows(data.ratings)) return true;
		}
		return false;
	};
	const intersection1arwjc51sd19gyApply = function(data, ctx) {
		if (!(data instanceof Object || Object(data) === data)) return !ctx._e(data, "domain", "an object");
		return (Number.isFinite(data.id) || !failsKey(ctx, data, "id", "domain", "a number")) && (data.created instanceof Date && intersection1arwjc51sd19gyR0(data.created) || !failsKey(ctx, data, "created", "proto", "a Date")) && !ctx._k(intersection1j56g0c1nt7rlcApply, data, "title", "a string") && !ctx._k(intersection1ruaa221f5kl1yApply, data, "brand", "a string") && !ctx._k(intersectionrbpxvy1kdiyvzApply, data, "description", "a string") && !ctx._k(intersection16ndv6r04vcw8aApply, data, "price", "a number") && !ctx._k(union1p4ax8x0vzpnoqApply, data, "discount", "a number or null") && !ctx._k(intersectioniop12g1croezsApply, data, "quantity", "a number") && !ctx._k(intersection14d9y6n0uxxhu8Apply, data, "tags", "an array") && !ctx._k(intersectionahhcr218r3k6fApply, data, "images", "an array") && !ctx._k(intersection16mvaaw1x24rmhApply, data, "ratings", "an array");
	};
	return [intersection1arwjc51sd19gyAllows, intersection1arwjc51sd19gyApply];
})(intersection16ndv6r04vcw8a, union1p4ax8x0vzpnoq, intersectioniop12g1croezs, intersection1j56g0c1nt7rlc, intersection1ruaa221f5kl1y, [function(data, ctx) {
	return typeof data === "string" && data.length <= 500 && data.length >= 1;
}, function(data, ctx) {
	if (!(typeof data === "string")) return !ctx._e(data, "domain", "a string");
	if (!(data.length <= 500) && ctx._e(data, "maxLength", "at most 500 characters")) return false;
	if (!(data.length >= 1) && ctx._e(data, "minLength", "non-empty")) return false;
	return true;
}], /* @__PURE__ */ (({ 0: intersection1ruaa221f5kl1yAllows, 1: intersection1ruaa221f5kl1yApply }) => {
	const intersection14d9y6n0uxxhu8Allows = function(data, ctx) {
		for (;;) {
			if (!Array.isArray(data)) break;
			for (let i = 0; i < data.length; i++) if (!intersection1ruaa221f5kl1yAllows(data[i])) return false;
			return true;
		}
		return false;
	};
	const intersection14d9y6n0uxxhu8Apply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (!intersection1ruaa221f5kl1yAllows(data[i], ctx) && ctx._k(intersection1ruaa221f5kl1yApply, data, i)) return false;
		return true;
	};
	return [intersection14d9y6n0uxxhu8Allows, intersection14d9y6n0uxxhu8Apply];
})(intersection1ruaa221f5kl1y), intersectionahhcr218r3k6f, /* @__PURE__ */ (({ 0: intersection1omst330oq0by3Allows, 1: intersection1omst330oq0by3Apply }) => {
	const intersection16mvaaw1x24rmhAllows = function(data, ctx) {
		for (;;) {
			if (!Array.isArray(data)) break;
			for (let i = 0; i < data.length; i++) if (!intersection1omst330oq0by3Allows(data[i])) return false;
			return true;
		}
		return false;
	};
	const intersection16mvaaw1x24rmhApply = function(data, ctx) {
		if (!Array.isArray(data)) return !ctx._e(data, "proto", "an array");
		for (let i = 0; i < data.length; i++) if (ctx._k(intersection1omst330oq0by3Apply, data, i)) return false;
		return true;
	};
	return [intersection16mvaaw1x24rmhAllows, intersection16mvaaw1x24rmhApply];
})(intersection1omst330oq0by3), isValidDate);
// \0~arktype/applyiyvy171teemcr
const applyiyvy171teemcr = (({ 0: allows, 1: apply }, onFail) => {
	return (data, ...args) => allows(data) ? data : unreadCallErrors(apply, data, args, onFail);
});
// \0~arktype/expressionvyg7tg07xv9os
const expressionvyg7tg07xv9os = (() => {
	return "{ created: Date, id: number, size: number, title: 1 <= string <= 100, type: \"jpg\" | \"png\", url: string.url }";
});
// \0~arktype/expressionkrn4h51r4697a
const expressionkrn4h51r4697a = (() => {
	return expressionvyg7tg07xv9os() + "[]";
});
// \0~arktype/expression1fohvm00wog0w0
const expression1fohvm00wog0w0 = (() => {
	return "{ id: number, images: " + expressionkrn4h51r4697a() + ", stars: 1 <= number <= 5, text: 1 <= string <= 1000, title: 1 <= string <= 100 }";
});
// \0~arktype/expression1wq9sg50ieoc80
const expression1wq9sg50ieoc80 = (() => {
	return expression1fohvm00wog0w0() + "[]";
});
// \0~arktype/expressionxh1qi613kmxag
const expressionxh1qi613kmxag = (() => {
	return "{ brand: 1 <= string <= 30, created: Date, description: 1 <= string <= 500, discount: 1 <= number <= 100 | null, id: number, images: " + expressionkrn4h51r4697a() + ", price: 1 <= number <= 10000, quantity: 0 <= number <= 10, ratings: " + expression1wq9sg50ieoc80() + ", tags: (1 <= string <= 30)[], title: 1 <= string <= 100 }";
});
// \0~arktype/description5263vv01mnctg
const description5263vv01mnctg = (() => {
	return "{ created: Date, id: number, size: number, title: 1 <= string <= 100, type: \"jpg\" | \"png\", url: string.url }[]";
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
// \0~arktype/schemanoshdt0nk46zz
const schemanoshdt0nk46zz = () => {
	return {
		"code": "date",
		"base": {}
	};
};
// \0~arktype/132fl1c0p07zb0
var created0;
var created1;
var created2;
const get0 = (() => {
	return created0 === void 0 ? created0 = (() => {
		fixConfig();
		return interned("1bdgeq11xeqwfk", () => createValidatorWith(apply1jdwk3d07u1v4j, intersectiont9aj8a1jh80fl, "y1kp830r"));
	})() : created0;
});
const get1 = (() => {
	return created1 === void 0 ? created1 = (() => {
		fixConfig();
		return interned("fluxfj0y62k7y", () => createValidatorWith(apply1lytzb81sbihub, intersection1omst330oq0by3, "1uckp1i0"));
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
		return interned("1rgkww60gztfqk", () => createValidatorWith(applyiyvy171teemcr, intersection1arwjc51sd19gy, "1sapq4k0", {
			meta: emptyMeta,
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
		}));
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