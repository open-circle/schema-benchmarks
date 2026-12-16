import { S as isValidDate, _ as failsKeyRead, b as fixConfig, d as unreadErrors, f as Issues, g as failsKeyIn, h as failsAtIn, i as holdHoles, l as standardValidated, o as interned, r as freeze, x as runtimeConfig, y as throwOnDefault } from "./chunk-6PTB7GHJ-b62f9f71.mjs";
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
// \0~arktype/1pllcv50a3hb9l
var created0;
var created1;
var created2;
const get0 = (() => {
	return created0 === void 0 ? created0 = (() => {
		fixConfig();
		return interned("k3imbj1ybzgh4", () => create5lkklb13t0n74(intersection1oroxfz07mld6e, "152krr00"));
	})() : created0;
});
const get1 = (() => {
	return created1 === void 0 ? created1 = (() => {
		fixConfig();
		return interned("n0renv088lnnv", () => create5lkklb13t0n74(intersection5jwuws0xjxxjq, "1511jvs1"));
	})() : created1;
});
const get2 = (() => {
	return created2 === void 0 ? created2 = (() => {
		fixConfig();
		return interned("15jezue1cpectr", () => create5lkklb13t0n74(intersectioniyqz4r1hg6yiv, "aqxpf0y0"));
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