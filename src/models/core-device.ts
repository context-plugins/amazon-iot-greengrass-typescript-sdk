import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type CoreDevice = {
  /** The name of the core device. This is also the name of the IoT thing. */
  coreDeviceThingName?: string;
  /**
   * The status of the core device. Core devices can have the following statuses: HEALTHY – The IoT
   * Greengrass Core software and all components run on the core device without issue. UNHEALTHY –
   * The IoT Greengrass Core software or a component is in a failed state on the core device.
   */
  status?: Status;
  /** The time at which the core device's status last updated, expressed in ISO 8601 format. */
  lastStatusUpdateTimestamp?: Date;
  /** The operating system platform that the core device runs. */
  platform?: string;
  /** The computer architecture of the core device. */
  architecture?: string;
  /** The runtime for the core device. The runtime can be: aws_nucleus_classic aws_nucleus_lite */
  runtime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreDeviceSchema: Schema<CoreDevice> = s.object<CoreDevice>(
  {
    coreDeviceThingName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    lastStatusUpdateTimestamp: s.optional(s.dateTime()),
    platform: s.optional(s.string()),
    architecture: s.optional(s.string()),
    runtime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
