import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResetDeploymentsResponse = {
  /** The ARN of the deployment. */
  deploymentArn?: string;
  /** The ID of the deployment. */
  deploymentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetDeploymentsResponseSchema: Schema<ResetDeploymentsResponse> =
  s.object<ResetDeploymentsResponse>(
    {
      deploymentArn: s.optional(s.string()),
      deploymentId: s.optional(s.string()),
      _keysMap: {
        deploymentArn: "DeploymentArn",
        deploymentId: "DeploymentId",
      },
    },
    { additionalProperties: s.json() },
  );
