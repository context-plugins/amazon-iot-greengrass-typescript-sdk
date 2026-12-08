import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  functionDefaultExecutionConfigSchema,
  type FunctionDefaultExecutionConfig,
} from "./function-default-execution-config.js";

export type FunctionDefaultConfig = {
  execution?: FunctionDefaultExecutionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionDefaultConfigSchema: Schema<FunctionDefaultConfig> = s.object<FunctionDefaultConfig>(
  {
    execution: s.optional(s.lazy(() => functionDefaultExecutionConfigSchema)),
    _keysMap: {
      execution: "Execution",
    },
  },
  { additionalProperties: s.json() },
);
