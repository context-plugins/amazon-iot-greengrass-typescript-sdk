import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BulkDeployment = {
  /** The ARN of the bulk deployment. */
  bulkDeploymentArn?: string;
  /** The ID of the bulk deployment. */
  bulkDeploymentId?: string;
  /** The time, in ISO format, when the deployment was created. */
  createdAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkDeploymentSchema: Schema<BulkDeployment> = s.object<BulkDeployment>(
  {
    bulkDeploymentArn: s.optional(s.string()),
    bulkDeploymentId: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    _keysMap: {
      bulkDeploymentArn: "BulkDeploymentArn",
      bulkDeploymentId: "BulkDeploymentId",
      createdAt: "CreatedAt",
    },
  },
  { additionalProperties: s.json() },
);
