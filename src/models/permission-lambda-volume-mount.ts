import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The permission to access the volume: read/only (ro) or read/write (rw). Default: ro */
export const PermissionLambdaVolumeMount = {
  Ro: "ro",
  Rw: "rw",
} as const;
export type PermissionLambdaVolumeMount =
  | (typeof PermissionLambdaVolumeMount)[keyof typeof PermissionLambdaVolumeMount]
  | (string & {});

export const permissionLambdaVolumeMountSchema: EnumSchema<PermissionLambdaVolumeMount> =
  s.enumOf<PermissionLambdaVolumeMount>(PermissionLambdaVolumeMount);
