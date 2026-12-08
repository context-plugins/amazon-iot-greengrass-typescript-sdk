import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceDefinitionVersionSchema, type DeviceDefinitionVersion } from "./device-definition-version.js";

export type GreengrassDefinitionDevicesRequest = {
  initialVersion?: DeviceDefinitionVersion;
  /** The name of the device definition. */
  name?: string;
  /** Tag(s) to add to the new resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassDefinitionDevicesRequestSchema: Schema<GreengrassDefinitionDevicesRequest> =
  s.object<GreengrassDefinitionDevicesRequest>(
    {
      initialVersion: s.optional(s.lazy(() => deviceDefinitionVersionSchema)),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        initialVersion: "InitialVersion",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
