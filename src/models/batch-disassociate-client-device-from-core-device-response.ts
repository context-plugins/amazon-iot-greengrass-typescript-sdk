import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  disassociateClientDeviceFromCoreDeviceErrorEntrySchema,
  type DisassociateClientDeviceFromCoreDeviceErrorEntry,
} from "./disassociate-client-device-from-core-device-error-entry.js";

export type BatchDisassociateClientDeviceFromCoreDeviceResponse = {
  /**
   * The list of any errors for the entries in the request. Each error entry contains the name of
   * the IoT thing that failed to disassociate.
   */
  errorEntries?: DisassociateClientDeviceFromCoreDeviceErrorEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateClientDeviceFromCoreDeviceResponseSchema: Schema<BatchDisassociateClientDeviceFromCoreDeviceResponse> =
  s.object<BatchDisassociateClientDeviceFromCoreDeviceResponse>(
    {
      errorEntries: s.optional(s.array(s.lazy(() => disassociateClientDeviceFromCoreDeviceErrorEntrySchema))),
    },
    { additionalProperties: s.json() },
  );
