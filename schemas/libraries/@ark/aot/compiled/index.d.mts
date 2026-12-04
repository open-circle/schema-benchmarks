import type {
  bigintStringCodec as sourceBigintStringCodec,
  bigintStringCodecEncoder as sourceBigintStringCodecEncoder,
  schema as sourceSchema,
} from "../index.ts";
import type { ArkErrors as sourceArkErrors } from "arktype/runtime";

export declare const ArkErrors: typeof sourceArkErrors;
export declare const schema: typeof sourceSchema;
export declare const bigintStringCodec: typeof sourceBigintStringCodec;
export declare const bigintStringCodecEncoder: typeof sourceBigintStringCodecEncoder;