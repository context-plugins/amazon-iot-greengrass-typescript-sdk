import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  permissionLambdaDeviceMountSchema,
  type PermissionLambdaDeviceMount,
} from "./permission-lambda-device-mount.js";

export type LambdaDeviceMount = {
  /** The mount path for the device in the file system. */
  path: string;
  /** The permission to access the device: read/only (ro) or read/write (rw). Default: ro */
  permission?: PermissionLambdaDeviceMount;
  /** Whether or not to add the component's system user as an owner of the device. Default: false */
  addGroupOwner?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaDeviceMountSchema: Schema<LambdaDeviceMount> = s.object<LambdaDeviceMount>(
  {
    path: s.string(),
    permission: s.optional(s.lazy(() => permissionLambdaDeviceMountSchema)),
    addGroupOwner: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
