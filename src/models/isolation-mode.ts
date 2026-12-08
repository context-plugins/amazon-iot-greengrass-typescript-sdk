import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IsolationMode = {
  GreengrassContainer: "GreengrassContainer",
  NoContainer: "NoContainer",
} as const;
export type IsolationMode = (typeof IsolationMode)[keyof typeof IsolationMode] | (string & {});

export const isolationModeSchema: EnumSchema<IsolationMode> = s.enumOf<IsolationMode>(IsolationMode);
