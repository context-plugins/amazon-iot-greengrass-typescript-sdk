import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentTypeSchema, type DeploymentType } from "./deployment-type.js";
import { errorDetailSchema, type ErrorDetail } from "./error-detail.js";

export type BulkDeploymentResult = {
  /** The time, in ISO format, when the deployment was created. */
  createdAt?: string;
  /** The ARN of the group deployment. */
  deploymentArn?: string;
  /** The ID of the group deployment. */
  deploymentId?: string;
  /**
   * The current status of the group deployment: ''InProgress'', ''Building'', ''Success'', or
   * ''Failure''.
   */
  deploymentStatus?: string;
  /** The type of the deployment. */
  deploymentType?: DeploymentType;
  /** Details about the error. */
  errorDetails?: ErrorDetail[];
  /** The error message for a failed deployment */
  errorMessage?: string;
  /** The ARN of the Greengrass group. */
  groupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkDeploymentResultSchema: Schema<BulkDeploymentResult> = s.object<BulkDeploymentResult>(
  {
    createdAt: s.optional(s.string()),
    deploymentArn: s.optional(s.string()),
    deploymentId: s.optional(s.string()),
    deploymentStatus: s.optional(s.string()),
    deploymentType: s.optional(s.lazy(() => deploymentTypeSchema)),
    errorDetails: s.optional(s.array(s.lazy(() => errorDetailSchema))),
    errorMessage: s.optional(s.string()),
    groupArn: s.optional(s.string()),
    _keysMap: {
      createdAt: "CreatedAt",
      deploymentArn: "DeploymentArn",
      deploymentId: "DeploymentId",
      deploymentStatus: "DeploymentStatus",
      deploymentType: "DeploymentType",
      errorDetails: "ErrorDetails",
      errorMessage: "ErrorMessage",
      groupArn: "GroupArn",
    },
  },
  { additionalProperties: s.json() },
);
