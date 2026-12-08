import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceSchema, type Device } from "./device.js";

export type DeviceDefinitionVersion = {
  /** A list of devices in the definition version. */
  devices?: Device[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceDefinitionVersionSchema: Schema<DeviceDefinitionVersion> =
  s.object<DeviceDefinitionVersion>(
    {
      devices: s.optional(s.array(s.lazy(() => deviceSchema))),
      _keysMap: {
        devices: "Devices",
      },
    },
    { additionalProperties: s.json() },
  );
