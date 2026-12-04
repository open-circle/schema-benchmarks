import { codec } from "arktype/codecs";

export const bigintStringCodec = codec("string", "bigint", {
  decode: (value) => BigInt(value),
  encode: (value) => value.toString(),
});
export const bigintStringCodecEncoder = bigintStringCodec.encode;
