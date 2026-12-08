import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDeploymentResponse = {
  /** The ID of the deployment. */
  deploymentId?: string;
  /** The ID of the IoT job that applies the deployment to target devices. */
  iotJobId?: string;
  /** The ARN of the IoT job that applies the deployment to target devices. */
  iotJobArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDeploymentResponseSchema: Schema<CreateDeploymentResponse> =
  s.object<CreateDeploymentResponse>(
    {
      deploymentId: s.optional(s.string()),
      iotJobId: s.optional(s.string()),
      iotJobArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
