import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The component that will be subject to logging. */
export const ComponentLogger = {
  GreengrassSystem: "GreengrassSystem",
  Lambda: "Lambda",
} as const;
export type ComponentLogger = (typeof ComponentLogger)[keyof typeof ComponentLogger] | (string & {});

export const componentLoggerSchema: EnumSchema<ComponentLogger> = s.enumOf<ComponentLogger>(ComponentLogger);
