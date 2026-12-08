import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  disassociateClientDeviceFromCoreDeviceEntrySchema,
  type DisassociateClientDeviceFromCoreDeviceEntry,
} from "./disassociate-client-device-from-core-device-entry.js";

export type GreengrassV2CoreDevicesDisassociateClientDevicesRequest = {
  /** The list of client devices to disassociate. */
  entries?: DisassociateClientDeviceFromCoreDeviceEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassV2CoreDevicesDisassociateClientDevicesRequestSchema: Schema<GreengrassV2CoreDevicesDisassociateClientDevicesRequest> =
  s.object<GreengrassV2CoreDevicesDisassociateClientDevicesRequest>(
    {
      entries: s.optional(s.array(s.lazy(() => disassociateClientDeviceFromCoreDeviceEntrySchema))),
    },
    { additionalProperties: s.json() },
  );
