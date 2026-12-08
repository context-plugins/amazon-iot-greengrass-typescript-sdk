import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreengrassDefinitionFunctionsRequestUpdateFunctionDefinition = {
  /** The name of the definition. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassDefinitionFunctionsRequestUpdateFunctionDefinitionSchema: Schema<GreengrassDefinitionFunctionsRequestUpdateFunctionDefinition> =
  s.object<GreengrassDefinitionFunctionsRequestUpdateFunctionDefinition>(
    {
      name: s.optional(s.string()),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
