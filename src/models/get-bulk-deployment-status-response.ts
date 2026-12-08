import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bulkDeploymentMetricsSchema, type BulkDeploymentMetrics } from "./bulk-deployment-metrics.js";
import { bulkDeploymentStatusSchema, type BulkDeploymentStatus } from "./bulk-deployment-status.js";
import { errorDetailSchema, type ErrorDetail } from "./error-detail.js";

export type GetBulkDeploymentStatusResponse = {
  bulkDeploymentMetrics?: BulkDeploymentMetrics;
  /** The status of the bulk deployment. */
  bulkDeploymentStatus?: BulkDeploymentStatus;
  /** The time, in ISO format, when the deployment was created. */
  createdAt?: string;
  /** Error details */
  errorDetails?: ErrorDetail[];
  /** Error message */
  errorMessage?: string;
  /** Tag(s) attached to the resource arn. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBulkDeploymentStatusResponseSchema: Schema<GetBulkDeploymentStatusResponse> =
  s.object<GetBulkDeploymentStatusResponse>(
    {
      bulkDeploymentMetrics: s.optional(s.lazy(() => bulkDeploymentMetricsSchema)),
      bulkDeploymentStatus: s.optional(s.lazy(() => bulkDeploymentStatusSchema)),
      createdAt: s.optional(s.string()),
      errorDetails: s.optional(s.array(s.lazy(() => errorDetailSchema))),
      errorMessage: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        bulkDeploymentMetrics: "BulkDeploymentMetrics",
        bulkDeploymentStatus: "BulkDeploymentStatus",
        createdAt: "CreatedAt",
        errorDetails: "ErrorDetails",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
