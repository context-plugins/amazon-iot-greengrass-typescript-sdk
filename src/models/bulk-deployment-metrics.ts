import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BulkDeploymentMetrics = {
  /**
   * The total number of records that returned a non-retryable error. For example, this can occur if
   * a group record from the input file uses an invalid format or specifies a nonexistent group
   * version, or if the execution role doesn't grant permission to deploy a group or group version.
   */
  invalidInputRecords?: number;
  /**
   * The total number of group records from the input file that have been processed so far, or
   * attempted.
   */
  recordsProcessed?: number;
  /**
   * The total number of deployment attempts that returned a retryable error. For example, a retry
   * is triggered if the attempt to deploy a group returns a throttling error.
   * ''StartBulkDeployment'' retries a group deployment up to five times.
   */
  retryAttempts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkDeploymentMetricsSchema: Schema<BulkDeploymentMetrics> = s.object<BulkDeploymentMetrics>(
  {
    invalidInputRecords: s.optional(s.int()),
    recordsProcessed: s.optional(s.int()),
    retryAttempts: s.optional(s.int()),
    _keysMap: {
      invalidInputRecords: "InvalidInputRecords",
      recordsProcessed: "RecordsProcessed",
      retryAttempts: "RetryAttempts",
    },
  },
  { additionalProperties: s.json() },
);
