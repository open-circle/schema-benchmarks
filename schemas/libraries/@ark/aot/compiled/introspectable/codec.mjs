import { C as throwOnDefault, E as baseNameOf, S as pipeApplied, T as runtimeConfig, a as fallbackThrower, b as addErrors, c as intern, d as own, f as receiverOf, g as type, h as throwJsonSchemaError, i as deepFreeze, m as standardValidated, n as assign, o as freeze, p as replayedJsonSchema, r as bakedStandardJsonSchema, s as holdHoles, t as applyNodeErrors, u as internedTable, w as fixConfig, y as Traversal } from "./chunk-52ZDHHN2-d6a0a9e1.mjs";
// \0~arktype/domain1mu881r0ab445z
const domain1mu881r0ab445z = [function(data, ctx) {
	return typeof data === "bigint";
}, function(data, ctx) {
	return typeof data === "bigint" || !ctx._e(data, "domain", "a bigint");
}];
const domain1mu881r0ab445zNode = /* @__PURE__ */ (() => freeze({
	tApply: domain1mu881r0ab445z[1],
	allows: domain1mu881r0ab445z[0]
}))();
// \0~arktype/domainwf1rf311hsq3l
const domainwf1rf311hsq3l = [function(data, ctx) {
	return typeof data === "string";
}, function(data, ctx) {
	return typeof data === "string" || !ctx._e(data, "domain", "a string");
}];
const domainwf1rf311hsq3lNode = /* @__PURE__ */ (() => freeze({
	tApply: domainwf1rf311hsq3l[1],
	allows: domainwf1rf311hsq3l[0]
}))();
// \0~arktype/localzl1nvi0e7d86j
const localzl1nvi0e7d86j = ({ 0: domainwf1rf311hsq3lAllows, 1: domainwf1rf311hsq3lApply }, ...refs) => {
	const morph1undq4r1i1yt4rR0 = refs[0];
	const morph1undq4r1i1yt4rR1 = refs[1];
	const morph1undq4r1i1yt4rR2 = refs[2];
	const morph1undq4r1i1yt4rR3 = refs[3];
	const morph1undq4r1i1yt4rR4 = refs[4];
	const morph1undq4r1i1yt4rAllows = function(data, ctx) {
		return domainwf1rf311hsq3lAllows(data);
	};
	const morph1undq4r1i1yt4rApply = function(data, ctx) {
		return domainwf1rf311hsq3lApply(data, ctx);
	};
	const morph1undq4r1i1yt4rTransform = function(data, ctx) {
		"use strict";
		const morphed1 = morph1undq4r1i1yt4rR0(data);
		if (morphed1 instanceof morph1undq4r1i1yt4rR1) {
			morph1undq4r1i1yt4rR2(ctx, morphed1);
			return data;
		}
		const morphed2 = morph1undq4r1i1yt4rR3(ctx, morph1undq4r1i1yt4rR4, morphed1);
		if (ctx._errors !== void 0 && morphed2 === ctx._errors) return data;
		return morphed2;
	};
	return [
		morph1undq4r1i1yt4rAllows,
		morph1undq4r1i1yt4rApply,
		morph1undq4r1i1yt4rTransform
	];
};
// \0~arktype/expression6s43py1ajk3lh
const expression6s43py1ajk3lh = (() => {
	return "(In: string) => To<bigint>";
});
// \0~arktype/schemad6i26c0xdzgq3
const schemad6i26c0xdzgq3 = () => {
	return {
		"code": "domain",
		"base": {},
		"domain": "bigint"
	};
};
// \0~arktype/apply106evgj07p5a3x
const apply106evgj07p5a3x = ((node, allows = node.allows, tTransform = node.tTransform) => {
	return function RootApply(data, onFail) {
		if (!allows(data)) return applyNodeErrors(node, data, runtimeConfig, onFail, Traversal);
		const ctx = new Traversal(data, runtimeConfig);
		const result = tTransform(data, ctx);
		return ctx.hasError() ? ctx.fin(onFail) : result;
	};
});
// \0~arktype/createl7jkrx1g4uqwh
const createl7jkrx1g4uqwh = ((make, parts, attributes, id, holes = [], configuredOnFail = runtimeConfig.onFail) => {
	const rootApply = make(parts);
	const validator = (data, pipedFromCtx, onFail = configuredOnFail) => rootApply(data, pipedFromCtx ? (errors) => pipedFromCtx.piped(errors) : onFail);
	validator.assert = freeze((data, pipedFromCtx) => validator(data, pipedFromCtx, throwOnDefault));
	own(validator, attributes);
	validator.allows = freeze(parts.allows);
	validator["~standard"] = freeze({
		vendor: "arktype",
		version: 1,
		validate: freeze((input, options) => standardValidated(validator, input, options)),
		...attributes["~standard"]
	});
	return holdHoles(freeze(validator), id, holes);
});
// \0~arktype/receive109kunr1eh46md
const receive109kunr1eh46md = /* @__PURE__ */ receiverOf("1bv1vc81", "`bigintStringCodec`");
// \0~arktype/local1dxw9dp1nkqkb0
const local1dxw9dp1nkqkb0 = ({ 0: domain1mu881r0ab445zAllows, 1: domain1mu881r0ab445zApply }, ...refs) => {
	const morphqiy00c1yso0jjR0 = refs[0];
	const morphqiy00c1yso0jjR1 = refs[1];
	const morphqiy00c1yso0jjR2 = refs[2];
	const morphqiy00c1yso0jjR3 = refs[3];
	const morphqiy00c1yso0jjR4 = refs[4];
	const morphqiy00c1yso0jjAllows = function(data, ctx) {
		return domain1mu881r0ab445zAllows(data);
	};
	const morphqiy00c1yso0jjApply = function(data, ctx) {
		return domain1mu881r0ab445zApply(data, ctx);
	};
	const morphqiy00c1yso0jjTransform = function(data, ctx) {
		"use strict";
		const morphed1 = morphqiy00c1yso0jjR0(data);
		if (morphed1 instanceof morphqiy00c1yso0jjR1) {
			morphqiy00c1yso0jjR2(ctx, morphed1);
			return data;
		}
		const morphed2 = morphqiy00c1yso0jjR3(ctx, morphqiy00c1yso0jjR4, morphed1);
		if (ctx._errors !== void 0 && morphed2 === ctx._errors) return data;
		return morphed2;
	};
	return [
		morphqiy00c1yso0jjAllows,
		morphqiy00c1yso0jjApply,
		morphqiy00c1yso0jjTransform
	];
};
// \0~arktype/expression26rchq0akarlk
const expression26rchq0akarlk = (() => {
	return "(In: bigint) => To<string>";
});
// \0~arktype/1feri081ux7wus
const factory0 = ((p0, p1) => {
	fixConfig();
	return intern(internedTable("1daf12r09zkits"), [p0, p1], () => {
		const shape0 = {};
		const json0 = deepFreeze({
			"inverse": "$ark." + baseNameOf(p1),
			"morphs": [
				"string",
				"$ark." + baseNameOf(p0),
				"bigint"
			]
		});
		const jsonSchema0 = fallbackThrower("domain", "Can't convert \"domain\" to JSON Schema. Configure fallback.domain to write it:\n");
		const jsonSchema1 = fallbackThrower("morph", "Can't convert \"morph\" to JSON Schema. Configure fallback.morph to write it:\n");
		const jsonSchema2 = () => ({
			"$schema": "https://json-schema.org/draft/2020-12/schema",
			"type": "string"
		});
		const jsonSchema3 = () => ({
			"$schema": "http://json-schema.org/draft-07/schema#",
			"type": "string"
		});
		const jsonSchema4 = () => ({ "type": "string" });
		const jsonSchema5 = () => ({ "$schema": "https://json-schema.org/draft/2020-12/schema" });
		const jsonSchema6 = () => ({ "$schema": "http://json-schema.org/draft-07/schema#" });
		const jsonSchema7 = () => ({});
		const jsonSchema8 = () => throwJsonSchemaError("domain", "Can't convert \"domain\" to JSON Schema. Configure fallback.domain to write it:\n{\n    code: \"domain\",\n    base: {},\n    domain: \"bigint\"\n}", {
			"code": "domain",
			"base": {},
			"domain": "bigint"
		});
		const jsonSchema9 = (f) => {
			"use strict";
			return {
				"$schema": "https://json-schema.org/draft/2020-12/schema",
				...f("morph", {
					"code": "morph",
					"base": { "type": "string" },
					"out": f("domain", schemad6i26c0xdzgq3(), jsonSchema0)
				}, jsonSchema1)
			};
		};
		const jsonSchema10 = (f) => {
			"use strict";
			return {
				"$schema": "http://json-schema.org/draft-07/schema#",
				...f("morph", {
					"code": "morph",
					"base": { "type": "string" },
					"out": f("domain", schemad6i26c0xdzgq3(), jsonSchema0)
				}, jsonSchema1)
			};
		};
		const jsonSchema11 = (f) => {
			"use strict";
			return { ...f("morph", {
				"code": "morph",
				"base": { "type": "string" },
				"out": f("domain", schemad6i26c0xdzgq3(), jsonSchema0)
			}, jsonSchema1) };
		};
		const traversals0 = localzl1nvi0e7d86j(domainwf1rf311hsq3l, p0, type.errors, addErrors, pipeApplied, domain1mu881r0ab445zNode);
		freeze(assign(shape0, {
			tfs: true,
			tApply: traversals0[1],
			tTransform: traversals0[2],
			allows: traversals0[0]
		}));
		return createl7jkrx1g4uqwh(apply106evgj07p5a3x, shape0, {
			expression: expression6s43py1ajk3lh(),
			description: "a morph from a string to a bigint",
			json: json0,
			toJSON: freeze(() => json0),
			toJsonSchema: replayedJsonSchema(jsonSchema8, [
				jsonSchema8,
				jsonSchema8,
				jsonSchema8
			], [
				jsonSchema9,
				jsonSchema10,
				jsonSchema11,
				jsonSchema9
			]),
			"~standard": { jsonSchema: bakedStandardJsonSchema([
				jsonSchema2,
				jsonSchema3,
				jsonSchema4
			], [
				jsonSchema5,
				jsonSchema6,
				jsonSchema7
			]) }
		}, "1bv1vc81", [p0, p1]);
	});
});
const factory1 = ((p0) => {
	fixConfig();
	const holes0 = receive109kunr1eh46md(p0);
	return intern(internedTable("1wo5quo0myqp0n"), [holes0[1], holes0[0]], () => {
		const shape0 = {};
		const json0 = deepFreeze({
			"inverse": "$ark." + baseNameOf(holes0[0]),
			"morphs": [
				"bigint",
				"$ark." + baseNameOf(holes0[1]),
				"string"
			]
		});
		const jsonSchema0 = fallbackThrower("domain", "Can't convert \"domain\" to JSON Schema. Configure fallback.domain to write it:\n");
		const jsonSchema1 = fallbackThrower("morph", "Can't convert \"morph\" to JSON Schema. Configure fallback.morph to write it:\n");
		const jsonSchema2 = () => ({ "$schema": "https://json-schema.org/draft/2020-12/schema" });
		const jsonSchema3 = () => ({ "$schema": "http://json-schema.org/draft-07/schema#" });
		const jsonSchema4 = () => ({});
		const jsonSchema5 = () => ({
			"$schema": "https://json-schema.org/draft/2020-12/schema",
			"type": "string"
		});
		const jsonSchema6 = () => ({
			"$schema": "http://json-schema.org/draft-07/schema#",
			"type": "string"
		});
		const jsonSchema7 = () => ({ "type": "string" });
		const jsonSchema8 = () => throwJsonSchemaError("domain", "Can't convert \"domain\" to JSON Schema. Configure fallback.domain to write it:\n{\n    code: \"domain\",\n    base: {},\n    domain: \"bigint\"\n}", {
			"code": "domain",
			"base": {},
			"domain": "bigint"
		});
		const jsonSchema9 = (f) => {
			"use strict";
			return {
				"$schema": "https://json-schema.org/draft/2020-12/schema",
				...f("morph", {
					"code": "morph",
					"base": f("domain", schemad6i26c0xdzgq3(), jsonSchema0),
					"out": { "type": "string" }
				}, jsonSchema1)
			};
		};
		const jsonSchema10 = (f) => {
			"use strict";
			return {
				"$schema": "http://json-schema.org/draft-07/schema#",
				...f("morph", {
					"code": "morph",
					"base": f("domain", schemad6i26c0xdzgq3(), jsonSchema0),
					"out": { "type": "string" }
				}, jsonSchema1)
			};
		};
		const jsonSchema11 = (f) => {
			"use strict";
			return { ...f("morph", {
				"code": "morph",
				"base": f("domain", schemad6i26c0xdzgq3(), jsonSchema0),
				"out": { "type": "string" }
			}, jsonSchema1) };
		};
		const traversals0 = local1dxw9dp1nkqkb0(domain1mu881r0ab445z, holes0[1], type.errors, addErrors, pipeApplied, domainwf1rf311hsq3lNode);
		freeze(assign(shape0, {
			tfs: true,
			tApply: traversals0[1],
			tTransform: traversals0[2],
			allows: traversals0[0]
		}));
		return createl7jkrx1g4uqwh(apply106evgj07p5a3x, shape0, {
			expression: expression26rchq0akarlk(),
			description: "a morph from a bigint to a string",
			json: json0,
			toJSON: freeze(() => json0),
			toJsonSchema: replayedJsonSchema(jsonSchema8, [
				jsonSchema8,
				jsonSchema8,
				jsonSchema8
			], [
				jsonSchema9,
				jsonSchema10,
				jsonSchema11,
				jsonSchema9
			]),
			"~standard": { jsonSchema: bakedStandardJsonSchema([
				jsonSchema2,
				jsonSchema3,
				jsonSchema4
			], [
				jsonSchema5,
				jsonSchema6,
				jsonSchema7
			]) }
		}, "1av722b1", [holes0[1], holes0[0]]);
	});
});
// libraries/@ark/aot/codec.ts
fixConfig();
const bigintStringCodec = /* @__PURE__ */ factory0((value) => BigInt(value), (value) => value.toString());
const bigintStringCodecEncoder = factory1(bigintStringCodec);
export { bigintStringCodec, bigintStringCodecEncoder };

//# sourceMappingURL=codec.mjs.map