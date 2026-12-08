import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the bulk deployment. */
export const BulkDeploymentStatus = {
  Initializing: "Initializing",
  Running: "Running",
  Completed: "Completed",
  Stopping: "Stopping",
  Stopped: "Stopped",
  Failed: "Failed",
} as const;
export type BulkDeploymentStatus =
  | (typeof BulkDeploymentStatus)[keyof typeof BulkDeploymentStatus]
  | (string & {});

export const bulkDeploymentStatusSchema: EnumSchema<BulkDeploymentStatus> =
  s.enumOf<BulkDeploymentStatus>(BulkDeploymentStatus);
