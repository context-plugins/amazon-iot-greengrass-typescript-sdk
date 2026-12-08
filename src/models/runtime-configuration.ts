import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { telemetryConfigurationSchema, type TelemetryConfiguration } from "./telemetry-configuration.js";

export type RuntimeConfiguration = {
  telemetryConfiguration?: TelemetryConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeConfigurationSchema: Schema<RuntimeConfiguration> = s.object<RuntimeConfiguration>(
  {
    telemetryConfiguration: s.optional(s.lazy(() => telemetryConfigurationSchema)),
    _keysMap: {
      telemetryConfiguration: "TelemetryConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
