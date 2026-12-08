import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreengrassDefinitionDevicesRequestUpdateDeviceDefinition = {
  /** The name of the definition. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassDefinitionDevicesRequestUpdateDeviceDefinitionSchema: Schema<GreengrassDefinitionDevicesRequestUpdateDeviceDefinition> =
  s.object<GreengrassDefinitionDevicesRequestUpdateDeviceDefinition>(
    {
      name: s.optional(s.string()),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
