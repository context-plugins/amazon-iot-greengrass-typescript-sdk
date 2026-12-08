import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SystemResourceLimits = {
  /**
   * The maximum amount of RAM, expressed in kilobytes, that a component's processes can use on the
   * core device.
   */
  memory?: number;
  /**
   * The maximum amount of CPU time that a component's processes can use on the core device. A core
   * device's total CPU time is equivalent to the device's number of CPU cores. For example, on a
   * core device with 4 CPU cores, you can set this value to 2 to limit the component's processes to
   * 50 percent usage of each CPU core. On a device with 1 CPU core, you can set this value to 0.25
   * to limit the component's processes to 25 percent usage of the CPU. If you set this value to a
   * number greater than the number of CPU cores, the IoT Greengrass Core software doesn't limit the
   * component's CPU usage.
   */
  cpus?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const systemResourceLimitsSchema: Schema<SystemResourceLimits> = s.object<SystemResourceLimits>(
  {
    memory: s.optional(s.int()),
    cpus: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
