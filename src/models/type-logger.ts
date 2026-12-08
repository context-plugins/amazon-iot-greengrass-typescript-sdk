import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of log output which will be used. */
export const TypeLogger = {
  FileSystem: "FileSystem",
  AwsCloudWatch: "AWSCloudWatch",
} as const;
export type TypeLogger = (typeof TypeLogger)[keyof typeof TypeLogger] | (string & {});

export const typeLoggerSchema: EnumSchema<TypeLogger> = s.enumOf<TypeLogger>(TypeLogger);
