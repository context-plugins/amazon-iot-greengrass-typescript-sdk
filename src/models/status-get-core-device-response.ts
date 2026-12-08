import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the core device. The core device status can be: HEALTHY – The IoT Greengrass Core
 * software and all components run on the core device without issue. UNHEALTHY – The IoT Greengrass
 * Core software or a component is in a failed state on the core device.
 */
export const StatusGetCoreDeviceResponse = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type StatusGetCoreDeviceResponse =
  | (typeof StatusGetCoreDeviceResponse)[keyof typeof StatusGetCoreDeviceResponse]
  | (string & {});

export const statusGetCoreDeviceResponseSchema: EnumSchema<StatusGetCoreDeviceResponse> =
  s.enumOf<StatusGetCoreDeviceResponse>(StatusGetCoreDeviceResponse);
