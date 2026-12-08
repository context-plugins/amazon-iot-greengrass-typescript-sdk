import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociatedClientDevice = {
  /** The name of the IoT thing that represents the associated client device. */
  thingName?: string;
  /** The time that the client device was associated, expressed in ISO 8601 format. */
  associationTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatedClientDeviceSchema: Schema<AssociatedClientDevice> = s.object<AssociatedClientDevice>(
  {
    thingName: s.optional(s.string()),
    associationTimestamp: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
