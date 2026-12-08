import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentTypeSchema, type DeploymentType } from "./deployment-type.js";
import { errorDetailSchema, type ErrorDetail } from "./error-detail.js";

export type GetDeploymentStatusResponse = {
  /** The status of the deployment: ''InProgress'', ''Building'', ''Success'', or ''Failure''. */
  deploymentStatus?: string;
  /** The type of the deployment. */
  deploymentType?: DeploymentType;
  /** Error details */
  errorDetails?: ErrorDetail[];
  /** Error message */
  errorMessage?: string;
  /** The time, in milliseconds since the epoch, when the deployment status was updated. */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeploymentStatusResponseSchema: Schema<GetDeploymentStatusResponse> =
  s.object<GetDeploymentStatusResponse>(
    {
      deploymentStatus: s.optional(s.string()),
      deploymentType: s.optional(s.lazy(() => deploymentTypeSchema)),
      errorDetails: s.optional(s.array(s.lazy(() => errorDetailSchema))),
      errorMessage: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      _keysMap: {
        deploymentStatus: "DeploymentStatus",
        deploymentType: "DeploymentType",
        errorDetails: "ErrorDetails",
        errorMessage: "ErrorMessage",
        updatedAt: "UpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
