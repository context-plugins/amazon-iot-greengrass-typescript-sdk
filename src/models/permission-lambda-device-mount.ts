import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The permission to access the device: read/only (ro) or read/write (rw). Default: ro */
export const PermissionLambdaDeviceMount = {
  Ro: "ro",
  Rw: "rw",
} as const;
export type PermissionLambdaDeviceMount =
  | (typeof PermissionLambdaDeviceMount)[keyof typeof PermissionLambdaDeviceMount]
  | (string & {});

export const permissionLambdaDeviceMountSchema: EnumSchema<PermissionLambdaDeviceMount> =
  s.enumOf<PermissionLambdaDeviceMount>(PermissionLambdaDeviceMount);
