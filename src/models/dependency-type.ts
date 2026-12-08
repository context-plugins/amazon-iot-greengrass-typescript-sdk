import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of this dependency. Choose from the following options: SOFT – The component doesn't
 * restart if the dependency changes state. HARD – The component restarts if the dependency changes
 * state. Default: HARD
 */
export const DependencyType = {
  Hard: "HARD",
  Soft: "SOFT",
} as const;
export type DependencyType = (typeof DependencyType)[keyof typeof DependencyType] | (string & {});

export const dependencyTypeSchema: EnumSchema<DependencyType> = s.enumOf<DependencyType>(DependencyType);
