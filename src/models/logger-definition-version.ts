import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggerModelSchema, type LoggerModel } from "./logger-model.js";

export type LoggerDefinitionVersion = {
  /** A list of loggers. */
  loggers?: LoggerModel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggerDefinitionVersionSchema: Schema<LoggerDefinitionVersion> =
  s.object<LoggerDefinitionVersion>(
    {
      loggers: s.optional(s.array(s.lazy(() => loggerModelSchema))),
      _keysMap: {
        loggers: "Loggers",
      },
    },
    { additionalProperties: s.json() },
  );
