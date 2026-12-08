import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Synchronization status of the device reported configuration with the desired configuration. */
export const ConfigurationSyncStatus = {
  InSync: "InSync",
  OutOfSync: "OutOfSync",
} as const;
export type ConfigurationSyncStatus =
  | (typeof ConfigurationSyncStatus)[keyof typeof ConfigurationSyncStatus]
  | (string & {});

export const configurationSyncStatusSchema: EnumSchema<ConfigurationSyncStatus> =
  s.enumOf<ConfigurationSyncStatus>(ConfigurationSyncStatus);
