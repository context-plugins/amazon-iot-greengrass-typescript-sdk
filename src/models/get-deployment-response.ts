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
import { deploymentStatusSchema, type DeploymentStatus } from "./deployment-status.js";

export type GetDeploymentResponse = {
  /** The ARN of the target IoT thing or thing group. */
  targetArn?: string;
  /** The revision number of the deployment. */
  revisionId?: string;
  /** The ID of the deployment. */
  deploymentId?: string;
  /** The name of the deployment. */
  deploymentName?: string;
  /** The status of the deployment. */
  deploymentStatus?: DeploymentStatus;
  /** The ID of the IoT job that applies the deployment to target devices. */
  iotJobId?: string;
  /** The ARN of the IoT job that applies the deployment to target devices. */
  iotJobArn?: string;
  /**
   * The components to deploy. This is a dictionary, where each key is the name of a component, and
   * each key's value is the version and configuration to deploy for that component.
   */
  components?: Record<string, ComponentDeploymentSpecification>;
  deploymentPolicies?: DeploymentPolicies;
  iotJobConfiguration?: DeploymentIoTJobConfiguration;
  /** The time at which the deployment was created, expressed in ISO 8601 format. */
  creationTimestamp?: Date;
  /** Whether or not the deployment is the latest revision for its target. */
  isLatestForTarget?: boolean;
  /** The parent deployment's target ARN within a subdeployment. */
  parentTargetArn?: string;
  /**
   * A list of key-value pairs that contain metadata for the resource. For more information, see Tag
   * your resources in the IoT Greengrass V2 Developer Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeploymentResponseSchema: Schema<GetDeploymentResponse> = s.object<GetDeploymentResponse>(
  {
    targetArn: s.optional(s.string()),
    revisionId: s.optional(s.string()),
    deploymentId: s.optional(s.string()),
    deploymentName: s.optional(s.string()),
    deploymentStatus: s.optional(s.lazy(() => deploymentStatusSchema)),
    iotJobId: s.optional(s.string()),
    iotJobArn: s.optional(s.string()),
    components: s.optional(
      s.record(
        s.string(),
        s.lazy(() => componentDeploymentSpecificationSchema),
      ),
    ),
    deploymentPolicies: s.optional(s.lazy(() => deploymentPoliciesSchema)),
    iotJobConfiguration: s.optional(s.lazy(() => deploymentIoTJobConfigurationSchema)),
    creationTimestamp: s.optional(s.dateTime()),
    isLatestForTarget: s.optional(s.boolean()),
    parentTargetArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
