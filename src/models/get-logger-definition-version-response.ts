import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggerDefinitionVersionSchema, type LoggerDefinitionVersion } from "./logger-definition-version.js";

export type GetLoggerDefinitionVersionResponse = {
  /** The ARN of the logger definition version. */
  arn?: string;
  /** The time, in milliseconds since the epoch, when the logger definition version was created. */
  creationTimestamp?: string;
  definition?: LoggerDefinitionVersion;
  /** The ID of the logger definition version. */
  id?: string;
  /** The version of the logger definition version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoggerDefinitionVersionResponseSchema: Schema<GetLoggerDefinitionVersionResponse> =
  s.object<GetLoggerDefinitionVersionResponse>(
    {
      arn: s.optional(s.string()),
      creationTimestamp: s.optional(s.string()),
      definition: s.optional(s.lazy(() => loggerDefinitionVersionSchema)),
      id: s.optional(s.string()),
      version: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        creationTimestamp: "CreationTimestamp",
        definition: "Definition",
        id: "Id",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
