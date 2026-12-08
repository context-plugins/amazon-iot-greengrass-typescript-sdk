import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Configure telemetry to be on or off. */
export const Telemetry = {
  On: "On",
  Off: "Off",
} as const;
export type Telemetry = (typeof Telemetry)[keyof typeof Telemetry] | (string & {});

export const telemetrySchema: EnumSchema<Telemetry> = s.enumOf<Telemetry>(Telemetry);
