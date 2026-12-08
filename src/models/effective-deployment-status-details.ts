import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EffectiveDeploymentStatusDetails = {
  /**
   * Contains an ordered list of short error codes that range from the most generic error to the
   * most specific one. The error codes describe the reason for failure whenever the
   * coreDeviceExecutionStatus is in a failed state. The response will be an empty list if there is
   * no error.
   */
  errorStack?: string[];
  /**
   * Contains tags which describe the error. You can use the error types to classify errors to
   * assist with remediating the failure. The response will be an empty list if there is no error.
   */
  errorTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const effectiveDeploymentStatusDetailsSchema: Schema<EffectiveDeploymentStatusDetails> =
  s.object<EffectiveDeploymentStatusDetails>(
    {
      errorStack: s.optional(s.array(s.string())),
      errorTypes: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
