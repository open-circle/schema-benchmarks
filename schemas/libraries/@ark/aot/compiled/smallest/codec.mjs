import { _ as fixConfig, a as failsWith, b as runtimeConfig, c as intern, d as receiverOf, f as standardValidated, g as addErrors, h as Traversal, n as assign, o as freeze, p as type, s as holdHoles, t as applyNodeErrors, u as internedTable, x as throwOnDefault, y as pipeApplied } from "./chunk-52ZDHHN2-d1b375e9.mjs";
// \0~arktype/domain5z2eoj13anz1m
const domain5z2eoj13anz1mAllows = (data, ctx) => {
	return typeof data === "bigint" || !failsWith(ctx, data, "domain", "a bigint");
};
const domain5z2eoj13anz1m = [domain5z2eoj13anz1mAllows];
const domain5z2eoj13anz1mNode = /* @__PURE__ */ (() => freeze({
	tApply: domain5z2eoj13anz1m[0],
	allows: domain5z2eoj13anz1m[0]
}))();
// \0~arktype/domainahiy0c0rn7cmr
const domainahiy0c0rn7cmrAllows = (data, ctx) => {
	return typeof data === "string" || !failsWith(ctx, data, "domain", "a string");
};
const domainahiy0c0rn7cmr = [domainahiy0c0rn7cmrAllows];
const domainahiy0c0rn7cmrNode = /* @__PURE__ */ (() => freeze({
	tApply: domainahiy0c0rn7cmr[0],
	allows: domainahiy0c0rn7cmr[0]
}))();
// \0~arktype/local77e6e01nwbm3a
const local77e6e01nwbm3a = ([domainahiy0c0rn7cmrAllows], ...refs) => {
	const morphexdq5s1xmoe94R0 = refs[0];
	const morphexdq5s1xmoe94R1 = refs[1];
	const morphexdq5s1xmoe94R2 = refs[2];
	const morphexdq5s1xmoe94R3 = refs[3];
	const morphexdq5s1xmoe94R4 = refs[4];
	const morphexdq5s1xmoe94Allows = (data) => {
		return domainahiy0c0rn7cmrAllows(data);
	};
	const morphexdq5s1xmoe94Apply = (data, ctx) => {
		return domainahiy0c0rn7cmrAllows(data, ctx);
	};
	const morphexdq5s1xmoe94Transform = (data, ctx) => {
		"use strict";
		const morphed1 = morphexdq5s1xmoe94R0(data);
		if (morphed1 instanceof morphexdq5s1xmoe94R1) {
			morphexdq5s1xmoe94R2(ctx, morphed1);
			return data;
		}
		const morphed2 = morphexdq5s1xmoe94R3(ctx, morphexdq5s1xmoe94R4, morphed1);
		if (ctx._errors !== void 0 && morphed2 === ctx._errors) return data;
		return morphed2;
	};
	return [
		morphexdq5s1xmoe94Allows,
		morphexdq5s1xmoe94Apply,
		morphexdq5s1xmoe94Transform
	];
};
// \0~arktype/apply106evgj07p5a3x
const apply106evgj07p5a3x = (node, allows = node.allows, tTransform = node.tTransform) => {
	return function RootApply(data, onFail) {
		if (!allows(data)) return applyNodeErrors(node, data, runtimeConfig, onFail, Traversal);
		const ctx = new Traversal(data, runtimeConfig);
		const result = tTransform(data, ctx);
		return ctx.hasError() ? ctx.fin(onFail) : result;
	};
};
// \0~arktype/create1tpje961xmuq44
const create1tpje961xmuq44 = (make, parts, id, holes = [], configuredOnFail = runtimeConfig.onFail) => {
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
};
// \0~arktype/receiverfrt4f1pz6jaw
const receiverfrt4f1pz6jaw = /* @__PURE__ */ receiverOf("1bv1vc81");
// \0~arktype/local1korunp1yzwheo
const local1korunp1yzwheo = ([domain5z2eoj13anz1mAllows], ...refs) => {
	const morph12kl7000b0xzwyR0 = refs[0];
	const morph12kl7000b0xzwyR1 = refs[1];
	const morph12kl7000b0xzwyR2 = refs[2];
	const morph12kl7000b0xzwyR3 = refs[3];
	const morph12kl7000b0xzwyR4 = refs[4];
	const morph12kl7000b0xzwyAllows = (data) => {
		return domain5z2eoj13anz1mAllows(data);
	};
	const morph12kl7000b0xzwyApply = (data, ctx) => {
		return domain5z2eoj13anz1mAllows(data, ctx);
	};
	const morph12kl7000b0xzwyTransform = (data, ctx) => {
		"use strict";
		const morphed1 = morph12kl7000b0xzwyR0(data);
		if (morphed1 instanceof morph12kl7000b0xzwyR1) {
			morph12kl7000b0xzwyR2(ctx, morphed1);
			return data;
		}
		const morphed2 = morph12kl7000b0xzwyR3(ctx, morph12kl7000b0xzwyR4, morphed1);
		if (ctx._errors !== void 0 && morphed2 === ctx._errors) return data;
		return morphed2;
	};
	return [
		morph12kl7000b0xzwyAllows,
		morph12kl7000b0xzwyApply,
		morph12kl7000b0xzwyTransform
	];
};
// \0~arktype/1p5z8wg15959xd
const factory0 = (p0, p1) => {
	fixConfig();
	return intern(internedTable("1928vg11tc5zql"), [p0, p1], () => {
		const shape0 = {};
		const traversals0 = local77e6e01nwbm3a(domainahiy0c0rn7cmr, p0, type.errors, addErrors, pipeApplied, domain5z2eoj13anz1mNode);
		freeze(assign(shape0, {
			tfs: true,
			tApply: traversals0[1],
			tTransform: traversals0[2],
			allows: traversals0[0]
		}));
		return create1tpje961xmuq44(apply106evgj07p5a3x, shape0, "1bv1vc81", [p0, p1]);
	});
};
const factory1 = (p0) => {
	fixConfig();
	const holes0 = receiverfrt4f1pz6jaw(p0);
	return intern(internedTable("rbqtgm17bl7nd"), [holes0[1], holes0[0]], () => {
		const shape0 = {};
		const traversals0 = local1korunp1yzwheo(domain5z2eoj13anz1m, holes0[1], type.errors, addErrors, pipeApplied, domainahiy0c0rn7cmrNode);
		freeze(assign(shape0, {
			tfs: true,
			tApply: traversals0[1],
			tTransform: traversals0[2],
			allows: traversals0[0]
		}));
		return create1tpje961xmuq44(apply106evgj07p5a3x, shape0, "1av722b1", [holes0[1], holes0[0]]);
	});
};
// libraries/@ark/aot/codec.ts
fixConfig();
const bigintStringCodec = /* @__PURE__ */ factory0((value) => BigInt(value), (value) => value.toString());
const bigintStringCodecEncoder = factory1(bigintStringCodec);
export { bigintStringCodec, bigintStringCodecEncoder };

//# sourceMappingURL=codec.mjs.map