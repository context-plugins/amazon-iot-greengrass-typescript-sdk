import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListCoreDevices = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type StatusListCoreDevices =
  | (typeof StatusListCoreDevices)[keyof typeof StatusListCoreDevices]
  | (string & {});

export const statusListCoreDevicesSchema: EnumSchema<StatusListCoreDevices> =
  s.enumOf<StatusListCoreDevices>(StatusListCoreDevices);
