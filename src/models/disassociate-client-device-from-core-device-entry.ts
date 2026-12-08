import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateClientDeviceFromCoreDeviceEntry = {
  /** The name of the IoT thing that represents the client device to disassociate. */
  thingName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateClientDeviceFromCoreDeviceEntrySchema: Schema<DisassociateClientDeviceFromCoreDeviceEntry> =
  s.object<DisassociateClientDeviceFromCoreDeviceEntry>(
    {
      thingName: s.string(),
    },
    { additionalProperties: s.json() },
  );
