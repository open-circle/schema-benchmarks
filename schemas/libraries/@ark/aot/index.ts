import { codec } from "arktype/codecs";
import { ArkErrors } from "arktype/runtime";

import { getArkTypeSchema } from "../../arktype/index.ts";

export { ArkErrors };
export const schema = getArkTypeSchema();
export const bigintStringCodec = codec("string", "bigint", {
  decode: (value) => BigInt(value),
  encode: (value) => value.toString(),
});
export const bigintStringCodecEncoder = bigintStringCodec.encode;
