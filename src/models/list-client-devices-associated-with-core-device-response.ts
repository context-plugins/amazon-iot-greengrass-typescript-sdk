import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associatedClientDeviceSchema, type AssociatedClientDevice } from "./associated-client-device.js";

export type ListClientDevicesAssociatedWithCoreDeviceResponse = {
  /** A list that describes the client devices that are associated with the core device. */
  associatedClientDevices?: AssociatedClientDevice[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClientDevicesAssociatedWithCoreDeviceResponseSchema: Schema<ListClientDevicesAssociatedWithCoreDeviceResponse> =
  s.object<ListClientDevicesAssociatedWithCoreDeviceResponse>(
    {
      associatedClientDevices: s.optional(s.array(s.lazy(() => associatedClientDeviceSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
