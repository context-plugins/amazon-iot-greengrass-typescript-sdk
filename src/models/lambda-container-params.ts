import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lambdaDeviceMountSchema, type LambdaDeviceMount } from "./lambda-device-mount.js";
import { lambdaVolumeMountSchema, type LambdaVolumeMount } from "./lambda-volume-mount.js";

export type LambdaContainerParams = {
  /** The memory size of the container, expressed in kilobytes. Default: 16384 (16 MB) */
  memorySizeInKb?: number;
  /**
   * Whether or not the container can read information from the device's /sys folder. Default: false
   */
  mountRoSysfs?: boolean;
  /** The list of volumes that the container can access. */
  volumes?: LambdaVolumeMount[];
  /** The list of system devices that the container can access. */
  devices?: LambdaDeviceMount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaContainerParamsSchema: Schema<LambdaContainerParams> = s.object<LambdaContainerParams>(
  {
    memorySizeInKb: s.optional(s.int()),
    mountRoSysfs: s.optional(s.boolean()),
    volumes: s.optional(s.array(s.lazy(() => lambdaVolumeMountSchema))),
    devices: s.optional(s.array(s.lazy(() => lambdaDeviceMountSchema))),
    _keysMap: {
      memorySizeInKb: "memorySizeInKB",
      mountRoSysfs: "mountROSysfs",
    },
  },
  { additionalProperties: s.json() },
);
