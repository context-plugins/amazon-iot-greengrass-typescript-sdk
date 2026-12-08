import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UpdateAgentLogLevel = {
  None: "NONE",
  Trace: "TRACE",
  Debug: "DEBUG",
  Verbose: "VERBOSE",
  Info: "INFO",
  Warn: "WARN",
  Error: "ERROR",
  Fatal: "FATAL",
} as const;
export type UpdateAgentLogLevel =
  | (typeof UpdateAgentLogLevel)[keyof typeof UpdateAgentLogLevel]
  | (string & {});

export const updateAgentLogLevelSchema: EnumSchema<UpdateAgentLogLevel> =
  s.enumOf<UpdateAgentLogLevel>(UpdateAgentLogLevel);
