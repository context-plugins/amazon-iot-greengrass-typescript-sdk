import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the deployment. */
export const DeploymentStatus = {
  Active: "ACTIVE",
  Completed: "COMPLETED",
  Canceled: "CANCELED",
  Failed: "FAILED",
  Inactive: "INACTIVE",
} as const;
export type DeploymentStatus = (typeof DeploymentStatus)[keyof typeof DeploymentStatus] | (string & {});

export const deploymentStatusSchema: EnumSchema<DeploymentStatus> =
  s.enumOf<DeploymentStatus>(DeploymentStatus);
