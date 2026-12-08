import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The failure handling policy for the configuration deployment. This policy defines what to do if
 * the deployment fails. Default: ROLLBACK
 */
export const FailureHandlingPolicy = {
  Rollback: "ROLLBACK",
  DoNothing: "DO_NOTHING",
} as const;
export type FailureHandlingPolicy =
  | (typeof FailureHandlingPolicy)[keyof typeof FailureHandlingPolicy]
  | (string & {});

export const failureHandlingPolicySchema: EnumSchema<FailureHandlingPolicy> =
  s.enumOf<FailureHandlingPolicy>(FailureHandlingPolicy);
