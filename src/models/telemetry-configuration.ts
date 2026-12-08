import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSyncStatusSchema, type ConfigurationSyncStatus } from "./configuration-sync-status.js";
import { telemetrySchema, type Telemetry } from "./telemetry.js";

export type TelemetryConfiguration = {
  /** Synchronization status of the device reported configuration with the desired configuration. */
  configurationSyncStatus?: ConfigurationSyncStatus;
  /** Configure telemetry to be on or off. */
  telemetry: Telemetry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const telemetryConfigurationSchema: Schema<TelemetryConfiguration> = s.object<TelemetryConfiguration>(
  {
    configurationSyncStatus: s.optional(s.lazy(() => configurationSyncStatusSchema)),
    telemetry: telemetrySchema,
    _keysMap: {
      configurationSyncStatus: "ConfigurationSyncStatus",
      telemetry: "Telemetry",
    },
  },
  { additionalProperties: s.json() },
);
