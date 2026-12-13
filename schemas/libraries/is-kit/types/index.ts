import type { GuardedOf } from "is-kit";

import { getIsKitSchema } from "..";

export const schema = getIsKitSchema();

export type Input = GuardedOf<typeof schema>;

export type Output = GuardedOf<typeof schema>;
