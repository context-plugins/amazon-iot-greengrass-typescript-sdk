import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentStatusSchema, type DeploymentStatus } from "./deployment-status.js";

export type Deployment = {
  /**
   * The ARN of the target IoT thing or thing group. When creating a subdeployment, the targetARN
   * can only be a thing group.
   */
  targetArn?: string;
  /** The revision number of the deployment. */
  revisionId?: string;
  /** The ID of the deployment. */
  deploymentId?: string;
  /** The name of the deployment. */
  deploymentName?: string;
  /** The time at which the deployment was created, expressed in ISO 8601 format. */
  creationTimestamp?: Date;
  /** The status of the deployment. */
  deploymentStatus?: DeploymentStatus;
  /** Whether or not the deployment is the latest revision for its target. */
  isLatestForTarget?: boolean;
  /** The parent deployment's target ARN within a subdeployment. */
  parentTargetArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentSchema: Schema<Deployment> = s.object<Deployment>(
  {
    targetArn: s.optional(s.string()),
    revisionId: s.optional(s.string()),
    deploymentId: s.optional(s.string()),
    deploymentName: s.optional(s.string()),
    creationTimestamp: s.optional(s.dateTime()),
    deploymentStatus: s.optional(s.lazy(() => deploymentStatusSchema)),
    isLatestForTarget: s.optional(s.boolean()),
    parentTargetArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
