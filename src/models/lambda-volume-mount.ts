import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  permissionLambdaVolumeMountSchema,
  type PermissionLambdaVolumeMount,
} from "./permission-lambda-volume-mount.js";

export type LambdaVolumeMount = {
  /** The path to the physical volume in the file system. */
  sourcePath: string;
  /** The path to the logical volume in the file system. */
  destinationPath: string;
  /** The permission to access the volume: read/only (ro) or read/write (rw). Default: ro */
  permission?: PermissionLambdaVolumeMount;
  /**
   * Whether or not to add the IoT Greengrass user group as an owner of the volume. Default: false
   */
  addGroupOwner?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaVolumeMountSchema: Schema<LambdaVolumeMount> = s.object<LambdaVolumeMount>(
  {
    sourcePath: s.string(),
    destinationPath: s.string(),
    permission: s.optional(s.lazy(() => permissionLambdaVolumeMountSchema)),
    addGroupOwner: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
