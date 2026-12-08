import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoftwareToUpdate = {
  Core: "core",
  OtaAgent: "ota_agent",
} as const;
export type SoftwareToUpdate = (typeof SoftwareToUpdate)[keyof typeof SoftwareToUpdate] | (string & {});

export const softwareToUpdateSchema: EnumSchema<SoftwareToUpdate> =
  s.enumOf<SoftwareToUpdate>(SoftwareToUpdate);
