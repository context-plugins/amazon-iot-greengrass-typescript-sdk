import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGetCoreDeviceResponseSchema,
  type StatusGetCoreDeviceResponse,
} from "./status-get-core-device-response.js";

export type GetCoreDeviceResponse = {
  /** The name of the core device. This is also the name of the IoT thing. */
  coreDeviceThingName?: string;
  /**
   * The version of the IoT Greengrass Core software that the core device runs. This version is
   * equivalent to the version of the Greengrass nucleus component that runs on the core device. For
   * more information, see the Greengrass nucleus component in the IoT Greengrass V2 Developer
   * Guide.
   */
  coreVersion?: string;
  /** The operating system platform that the core device runs. */
  platform?: string;
  /** The computer architecture of the core device. */
  architecture?: string;
  /** The runtime for the core device. The runtime can be: aws_nucleus_classic aws_nucleus_lite */
  runtime?: string;
  /**
   * The status of the core device. The core device status can be: HEALTHY – The IoT Greengrass Core
   * software and all components run on the core device without issue. UNHEALTHY – The IoT
   * Greengrass Core software or a component is in a failed state on the core device.
   */
  status?: StatusGetCoreDeviceResponse;
  /** The time at which the core device's status last updated, expressed in ISO 8601 format. */
  lastStatusUpdateTimestamp?: Date;
  /**
   * A list of key-value pairs that contain metadata for the resource. For more information, see Tag
   * your resources in the IoT Greengrass V2 Developer Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCoreDeviceResponseSchema: Schema<GetCoreDeviceResponse> = s.object<GetCoreDeviceResponse>(
  {
    coreDeviceThingName: s.optional(s.string()),
    coreVersion: s.optional(s.string()),
    platform: s.optional(s.string()),
    architecture: s.optional(s.string()),
    runtime: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusGetCoreDeviceResponseSchema)),
    lastStatusUpdateTimestamp: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
