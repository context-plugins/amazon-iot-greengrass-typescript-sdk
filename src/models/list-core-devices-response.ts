import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreDeviceSchema, type CoreDevice } from "./core-device.js";

export type ListCoreDevicesResponse = {
  /** A list that summarizes each core device. */
  coreDevices?: CoreDevice[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCoreDevicesResponseSchema: Schema<ListCoreDevicesResponse> =
  s.object<ListCoreDevicesResponse>(
    {
      coreDevices: s.optional(s.array(s.lazy(() => coreDeviceSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
