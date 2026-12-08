import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  componentDeploymentSpecificationSchema,
  type ComponentDeploymentSpecification,
} from "./component-deployment-specification.js";
import {
  deploymentIoTJobConfigurationSchema,
  type DeploymentIoTJobConfiguration,
} from "./deployment-io-tjob-configuration.js";
import { deploymentPoliciesSchema, type DeploymentPolicies } from "./deployment-policies.js";

export type GreengrassV2DeploymentsRequest = {
  /**
   * The ARN of the target IoT thing or thing group. When creating a subdeployment, the targetARN
   * can only be a thing group.
   */
  targetArn: string;
  /** The name of the deployment. */
  deploymentName?: string;
  /**
   * The components to deploy. This is a dictionary, where each key is the name of a component, and
   * each key's value is the version and configuration to deploy for that component.
   */
  components?: Record<string, ComponentDeploymentSpecification>;
  iotJobConfiguration?: DeploymentIoTJobConfiguration;
  deploymentPolicies?: DeploymentPolicies;
  /** The parent deployment's target ARN within a subdeployment. */
  parentTargetArn?: string;
  /**
   * A list of key-value pairs that contain metadata for the resource. For more information, see Tag
   * your resources in the IoT Greengrass V2 Developer Guide.
   */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you can provide to ensure that the request is
   * idempotent. Idempotency means that the request is successfully processed only once, even if you
   * send the request multiple times. When a request succeeds, and you specify the same client token
   * for subsequent successful requests, the IoT Greengrass V2 service returns the successful
   * response that it caches from the previous request. IoT Greengrass V2 caches successful
   * responses for idempotent requests for up to 8 hours.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassV2DeploymentsRequestSchema: Schema<GreengrassV2DeploymentsRequest> =
  s.object<GreengrassV2DeploymentsRequest>(
    {
      targetArn: s.string(),
      deploymentName: s.optional(s.string()),
      components: s.optional(
        s.record(
          s.string(),
          s.lazy(() => componentDeploymentSpecificationSchema),
        ),
      ),
      iotJobConfiguration: s.optional(s.lazy(() => deploymentIoTJobConfigurationSchema)),
      deploymentPolicies: s.optional(s.lazy(() => deploymentPoliciesSchema)),
      parentTargetArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
