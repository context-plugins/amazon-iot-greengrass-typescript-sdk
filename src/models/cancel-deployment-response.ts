import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelDeploymentResponse = {
  /** A message that communicates if the cancel was successful. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelDeploymentResponseSchema: Schema<CancelDeploymentResponse> =
  s.object<CancelDeploymentResponse>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
