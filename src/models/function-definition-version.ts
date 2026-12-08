import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { functionDefaultConfigSchema, type FunctionDefaultConfig } from "./function-default-config.js";
import { functionSchema, type Function } from "./function.js";

export type FunctionDefinitionVersion = {
  defaultConfig?: FunctionDefaultConfig;
  /** A list of Lambda functions in this function definition version. */
  functions?: Function[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionDefinitionVersionSchema: Schema<FunctionDefinitionVersion> =
  s.object<FunctionDefinitionVersion>(
    {
      defaultConfig: s.optional(s.lazy(() => functionDefaultConfigSchema)),
      functions: s.optional(s.array(s.lazy(() => functionSchema))),
      _keysMap: {
        defaultConfig: "DefaultConfig",
        functions: "Functions",
      },
    },
    { additionalProperties: s.json() },
  );
