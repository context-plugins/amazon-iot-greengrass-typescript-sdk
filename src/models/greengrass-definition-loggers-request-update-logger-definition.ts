import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreengrassDefinitionLoggersRequestUpdateLoggerDefinition = {
  /** The name of the definition. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassDefinitionLoggersRequestUpdateLoggerDefinitionSchema: Schema<GreengrassDefinitionLoggersRequestUpdateLoggerDefinition> =
  s.object<GreengrassDefinitionLoggersRequestUpdateLoggerDefinition>(
    {
      name: s.optional(s.string()),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
