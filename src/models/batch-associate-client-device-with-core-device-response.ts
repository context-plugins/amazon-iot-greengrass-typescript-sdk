import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  associateClientDeviceWithCoreDeviceErrorEntrySchema,
  type AssociateClientDeviceWithCoreDeviceErrorEntry,
} from "./associate-client-device-with-core-device-error-entry.js";

export type BatchAssociateClientDeviceWithCoreDeviceResponse = {
  /**
   * The list of any errors for the entries in the request. Each error entry contains the name of
   * the IoT thing that failed to associate.
   */
  errorEntries?: AssociateClientDeviceWithCoreDeviceErrorEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateClientDeviceWithCoreDeviceResponseSchema: Schema<BatchAssociateClientDeviceWithCoreDeviceResponse> =
  s.object<BatchAssociateClientDeviceWithCoreDeviceResponse>(
    {
      errorEntries: s.optional(s.array(s.lazy(() => associateClientDeviceWithCoreDeviceErrorEntrySchema))),
    },
    { additionalProperties: s.json() },
  );
