import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggerDefinitionVersionSchema, type LoggerDefinitionVersion } from "./logger-definition-version.js";

export type GreengrassDefinitionLoggersRequest = {
  initialVersion?: LoggerDefinitionVersion;
  /** The name of the logger definition. */
  name?: string;
  /** Tag(s) to add to the new resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassDefinitionLoggersRequestSchema: Schema<GreengrassDefinitionLoggersRequest> =
  s.object<GreengrassDefinitionLoggersRequest>(
    {
      initialVersion: s.optional(s.lazy(() => loggerDefinitionVersionSchema)),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        initialVersion: "InitialVersion",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
