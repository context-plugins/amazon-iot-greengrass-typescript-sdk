import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeploymentConfigurationValidationPolicy = {
  /**
   * The amount of time in seconds that a component can validate its configuration updates. If the
   * validation time exceeds this timeout, then the deployment proceeds for the device. Default: 30
   */
  timeoutInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentConfigurationValidationPolicySchema: Schema<DeploymentConfigurationValidationPolicy> =
  s.object<DeploymentConfigurationValidationPolicy>(
    {
      timeoutInSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
