import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { telemetrySchema, type Telemetry } from "./telemetry.js";

export type TelemetryConfigurationUpdate = {
  /** Configure telemetry to be on or off. */
  telemetry: Telemetry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const telemetryConfigurationUpdateSchema: Schema<TelemetryConfigurationUpdate> =
  s.object<TelemetryConfigurationUpdate>(
    {
      telemetry: telemetrySchema,
      _keysMap: {
        telemetry: "Telemetry",
      },
    },
    { additionalProperties: s.json() },
  );
