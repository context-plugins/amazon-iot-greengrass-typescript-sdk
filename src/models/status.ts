import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the core device. Core devices can have the following statuses: HEALTHY – The IoT
 * Greengrass Core software and all components run on the core device without issue. UNHEALTHY – The
 * IoT Greengrass Core software or a component is in a failed state on the core device.
 */
export const Status = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
