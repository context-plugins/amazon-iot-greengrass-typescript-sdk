import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the component version. */
export const ComponentState = {
  Requested: "REQUESTED",
  Initiated: "INITIATED",
  Deployable: "DEPLOYABLE",
  Failed: "FAILED",
  Deprecated: "DEPRECATED",
} as const;
export type ComponentState = (typeof ComponentState)[keyof typeof ComponentState] | (string & {});

export const componentStateSchema: EnumSchema<ComponentState> = s.enumOf<ComponentState>(ComponentState);
