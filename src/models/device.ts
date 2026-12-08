import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Device = {
  /** The ARN of the certificate associated with the device. */
  certificateArn: string;
  /**
   * A descriptive or arbitrary ID for the device. This value must be unique within the device
   * definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.
   */
  id: string;
  /** If true, the device's local shadow will be automatically synced with the cloud. */
  syncShadow?: boolean;
  /** The thing ARN of the device. */
  thingArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceSchema: Schema<Device> = s.object<Device>(
  {
    certificateArn: s.string(),
    id: s.string(),
    syncShadow: s.optional(s.boolean()),
    thingArn: s.string(),
    _keysMap: {
      certificateArn: "CertificateArn",
      id: "Id",
      syncShadow: "SyncShadow",
      thingArn: "ThingArn",
    },
  },
  { additionalProperties: s.json() },
);
