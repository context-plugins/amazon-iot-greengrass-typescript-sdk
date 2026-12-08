import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deploymentComponentUpdatePolicySchema,
  type DeploymentComponentUpdatePolicy,
} from "./deployment-component-update-policy.js";
import {
  deploymentConfigurationValidationPolicySchema,
  type DeploymentConfigurationValidationPolicy,
} from "./deployment-configuration-validation-policy.js";
import { failureHandlingPolicySchema, type FailureHandlingPolicy } from "./failure-handling-policy.js";

export type DeploymentPolicies = {
  /**
   * The failure handling policy for the configuration deployment. This policy defines what to do if
   * the deployment fails. Default: ROLLBACK
   */
  failureHandlingPolicy?: FailureHandlingPolicy;
  componentUpdatePolicy?: DeploymentComponentUpdatePolicy;
  configurationValidationPolicy?: DeploymentConfigurationValidationPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentPoliciesSchema: Schema<DeploymentPolicies> = s.object<DeploymentPolicies>(
  {
    failureHandlingPolicy: s.optional(s.lazy(() => failureHandlingPolicySchema)),
    componentUpdatePolicy: s.optional(s.lazy(() => deploymentComponentUpdatePolicySchema)),
    configurationValidationPolicy: s.optional(s.lazy(() => deploymentConfigurationValidationPolicySchema)),
  },
  { additionalProperties: s.json() },
);
