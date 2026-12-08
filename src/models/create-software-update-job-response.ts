import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSoftwareUpdateJobResponse = {
  /** The IoT Job ARN corresponding to this update. */
  iotJobArn?: string;
  /** The IoT Job Id corresponding to this update. */
  iotJobId?: string;
  /** The software version installed on the device or devices after the update. */
  platformSoftwareVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSoftwareUpdateJobResponseSchema: Schema<CreateSoftwareUpdateJobResponse> =
  s.object<CreateSoftwareUpdateJobResponse>(
    {
      iotJobArn: s.optional(s.string()),
      iotJobId: s.optional(s.string()),
      platformSoftwareVersion: s.optional(s.string()),
      _keysMap: {
        iotJobArn: "IotJobArn",
        iotJobId: "IotJobId",
        platformSoftwareVersion: "PlatformSoftwareVersion",
      },
    },
    { additionalProperties: s.json() },
  );
