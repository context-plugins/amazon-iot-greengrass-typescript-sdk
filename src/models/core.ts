import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Core = {
  /** The ARN of the certificate associated with the core. */
  certificateArn: string;
  /**
   * A descriptive or arbitrary ID for the core. This value must be unique within the core
   * definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.
   */
  id: string;
  /** If true, the core's local shadow is automatically synced with the cloud. */
  syncShadow?: boolean;
  /** The ARN of the thing which is the core. */
  thingArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreSchema: Schema<Core> = s.object<Core>(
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
