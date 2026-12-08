import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  associateClientDeviceWithCoreDeviceEntrySchema,
  type AssociateClientDeviceWithCoreDeviceEntry,
} from "./associate-client-device-with-core-device-entry.js";

export type GreengrassV2CoreDevicesAssociateClientDevicesRequest = {
  /** The list of client devices to associate. */
  entries?: AssociateClientDeviceWithCoreDeviceEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassV2CoreDevicesAssociateClientDevicesRequestSchema: Schema<GreengrassV2CoreDevicesAssociateClientDevicesRequest> =
  s.object<GreengrassV2CoreDevicesAssociateClientDevicesRequest>(
    {
      entries: s.optional(s.array(s.lazy(() => associateClientDeviceWithCoreDeviceEntrySchema))),
    },
    { additionalProperties: s.json() },
  );
