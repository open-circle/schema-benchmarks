import { _ as throwOnDefault, a as intern, c as receiverOf, g as pipeApplied, i as holdHoles, l as standardValidated, m as addErrors, n as assign, p as Traversal, r as freeze, s as internedTable, t as applyNodeErrors, u as type, v as fixConfig, y as runtimeConfig } from "./chunk-52ZDHHN2-Btvf9qoJ.mjs";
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
// \0~arktype/apply106evgj07p5a3x
const apply106evgj07p5a3x = ((node, allows = node.allows, tTransform = node.tTransform) => {
	return function RootApply(data, onFail) {
		if (!allows(data)) return applyNodeErrors(node, data, runtimeConfig, onFail, Traversal);
		const ctx = new Traversal(data, runtimeConfig);
		const result = tTransform(data, ctx);
		return ctx.hasError() ? ctx.fin(onFail) : result;
	};
});
// \0~arktype/create1tpje961xmuq44
const create1tpje961xmuq44 = ((make, parts, id, holes = [], configuredOnFail = runtimeConfig.onFail) => {
	const rootApply = make(parts);
	const validator = (data, pipedFromCtx, onFail = configuredOnFail) => rootApply(data, pipedFromCtx ? (errors) => pipedFromCtx.piped(errors) : onFail);
	validator.assert = freeze((data, pipedFromCtx) => validator(data, pipedFromCtx, throwOnDefault));
	validator.allows = freeze(parts.allows);
	validator["~standard"] = freeze({
		vendor: "arktype",
		version: 1,
		validate: freeze((input, options) => standardValidated(validator, input, options))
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
// \0~arktype/1wvbhn313f9zvc
const factory0 = ((p0, p1) => {
	fixConfig();
	return intern(internedTable("13jcf3j127zjuc"), [p0, p1], () => {
		const shape0 = {};
		const traversals0 = localzl1nvi0e7d86j(domainwf1rf311hsq3l, p0, type.errors, addErrors, pipeApplied, domain1mu881r0ab445zNode);
		freeze(assign(shape0, {
			tfs: true,
			tApply: traversals0[1],
			tTransform: traversals0[2],
			allows: traversals0[0]
		}));
		return create1tpje961xmuq44(apply106evgj07p5a3x, shape0, "1bv1vc81", [p0, p1]);
	});
});
const factory1 = ((p0) => {
	fixConfig();
	const holes0 = receive109kunr1eh46md(p0);
	return intern(internedTable("sknvk400qadx3"), [holes0[1], holes0[0]], () => {
		const shape0 = {};
		const traversals0 = local1dxw9dp1nkqkb0(domain1mu881r0ab445z, holes0[1], type.errors, addErrors, pipeApplied, domainwf1rf311hsq3lNode);
		freeze(assign(shape0, {
			tfs: true,
			tApply: traversals0[1],
			tTransform: traversals0[2],
			allows: traversals0[0]
		}));
		return create1tpje961xmuq44(apply106evgj07p5a3x, shape0, "1av722b1", [holes0[1], holes0[0]]);
	});
});
// libraries/@ark/aot/codec.ts
fixConfig();
const bigintStringCodec = /* @__PURE__ */ factory0((value) => BigInt(value), (value) => value.toString());
const bigintStringCodecEncoder = factory1(bigintStringCodec);
export { bigintStringCodec, bigintStringCodecEncoder };

//# sourceMappingURL=codec.mjs.map