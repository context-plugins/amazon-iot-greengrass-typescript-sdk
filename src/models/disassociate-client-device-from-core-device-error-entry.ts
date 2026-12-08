import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateClientDeviceFromCoreDeviceErrorEntry = {
  /** The name of the IoT thing whose disassociate request failed. */
  thingName?: string;
  /** The error code for the request. */
  code?: string;
  /** A message that provides additional information about the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateClientDeviceFromCoreDeviceErrorEntrySchema: Schema<DisassociateClientDeviceFromCoreDeviceErrorEntry> =
  s.object<DisassociateClientDeviceFromCoreDeviceErrorEntry>(
    {
      thingName: s.optional(s.string()),
      code: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
