import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The lifecycle state of the component. */
export const LifecycleState = {
  New: "NEW",
  Installed: "INSTALLED",
  Starting: "STARTING",
  Running: "RUNNING",
  Stopping: "STOPPING",
  Errored: "ERRORED",
  Broken: "BROKEN",
  Finished: "FINISHED",
} as const;
export type LifecycleState = (typeof LifecycleState)[keyof typeof LifecycleState] | (string & {});

export const lifecycleStateSchema: EnumSchema<LifecycleState> = s.enumOf<LifecycleState>(LifecycleState);
