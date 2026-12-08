import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the deployment. */
export const DeploymentType = {
  NewDeployment: "NewDeployment",
  Redeployment: "Redeployment",
  ResetDeployment: "ResetDeployment",
  ForceResetDeployment: "ForceResetDeployment",
} as const;
export type DeploymentType = (typeof DeploymentType)[keyof typeof DeploymentType] | (string & {});

export const deploymentTypeSchema: EnumSchema<DeploymentType> = s.enumOf<DeploymentType>(DeploymentType);
