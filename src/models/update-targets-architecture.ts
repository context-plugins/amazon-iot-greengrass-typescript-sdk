import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UpdateTargetsArchitecture = {
  Armv6L: "armv6l",
  Armv7L: "armv7l",
  X8664: "x86_64",
  Aarch64: "aarch64",
} as const;
export type UpdateTargetsArchitecture =
  | (typeof UpdateTargetsArchitecture)[keyof typeof UpdateTargetsArchitecture]
  | (string & {});

export const updateTargetsArchitectureSchema: EnumSchema<UpdateTargetsArchitecture> =
  s.enumOf<UpdateTargetsArchitecture>(UpdateTargetsArchitecture);
