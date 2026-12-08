import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  telemetryConfigurationUpdateSchema,
  type TelemetryConfigurationUpdate,
} from "./telemetry-configuration-update.js";

export type GreengrassThingsRuntimeconfigRequest = {
  telemetryConfiguration?: TelemetryConfigurationUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassThingsRuntimeconfigRequestSchema: Schema<GreengrassThingsRuntimeconfigRequest> =
  s.object<GreengrassThingsRuntimeconfigRequest>(
    {
      telemetryConfiguration: s.optional(s.lazy(() => telemetryConfigurationUpdateSchema)),
      _keysMap: {
        telemetryConfiguration: "TelemetryConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
