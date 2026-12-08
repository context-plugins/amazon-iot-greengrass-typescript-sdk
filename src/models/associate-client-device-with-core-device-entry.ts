import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateClientDeviceWithCoreDeviceEntry = {
  /** The name of the IoT thing that represents the client device to associate. */
  thingName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateClientDeviceWithCoreDeviceEntrySchema: Schema<AssociateClientDeviceWithCoreDeviceEntry> =
  s.object<AssociateClientDeviceWithCoreDeviceEntry>(
    {
      thingName: s.string(),
    },
    { additionalProperties: s.json() },
  );
