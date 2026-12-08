import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { functionExecutionConfigSchema, type FunctionExecutionConfig } from "./function-execution-config.js";
import { resourceAccessPolicySchema, type ResourceAccessPolicy } from "./resource-access-policy.js";

export type FunctionConfigurationEnvironment = {
  /**
   * If true, the Lambda function is allowed to access the host's /sys folder. Use this when the
   * Lambda function needs to read device information from /sys. This setting applies only when you
   * run the Lambda function in a Greengrass container.
   */
  accessSysfs?: boolean;
  execution?: FunctionExecutionConfig;
  /**
   * A list of the resources, with their permissions, to which the Lambda function will be granted
   * access. A Lambda function can have at most 10 resources. ResourceAccessPolicies apply only when
   * you run the Lambda function in a Greengrass container.
   */
  resourceAccessPolicies?: ResourceAccessPolicy[];
  /** Environment variables for the Lambda function's configuration. */
  variables?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionConfigurationEnvironmentSchema: Schema<FunctionConfigurationEnvironment> =
  s.object<FunctionConfigurationEnvironment>(
    {
      accessSysfs: s.optional(s.boolean()),
      execution: s.optional(s.lazy(() => functionExecutionConfigSchema)),
      resourceAccessPolicies: s.optional(s.array(s.lazy(() => resourceAccessPolicySchema))),
      variables: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        accessSysfs: "AccessSysfs",
        execution: "Execution",
        resourceAccessPolicies: "ResourceAccessPolicies",
        variables: "Variables",
      },
    },
    { additionalProperties: s.json() },
  );
