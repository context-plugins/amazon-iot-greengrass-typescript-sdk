import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComponentPlatform = {
  /**
   * The friendly name of the platform. This name helps you identify the platform. If you omit this
   * parameter, IoT Greengrass creates a friendly name from the os and architecture of the platform.
   */
  name?: string;
  /**
   * A dictionary of attributes for the platform. The IoT Greengrass Core software defines the os
   * and architecture by default. You can specify additional platform attributes for a core device
   * when you deploy the Greengrass nucleus component. For more information, see the Greengrass
   * nucleus component in the IoT Greengrass V2 Developer Guide.
   */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentPlatformSchema: Schema<ComponentPlatform> = s.object<ComponentPlatform>(
  {
    name: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
