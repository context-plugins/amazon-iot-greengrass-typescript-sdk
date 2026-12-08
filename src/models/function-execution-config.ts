import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { functionRunAsConfigSchema, type FunctionRunAsConfig } from "./function-run-as-config.js";
import { isolationModeSchema, type IsolationMode } from "./isolation-mode.js";

export type FunctionExecutionConfig = {
  isolationMode?: IsolationMode;
  runAs?: FunctionRunAsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionExecutionConfigSchema: Schema<FunctionExecutionConfig> =
  s.object<FunctionExecutionConfig>(
    {
      isolationMode: s.optional(s.lazy(() => isolationModeSchema)),
      runAs: s.optional(s.lazy(() => functionRunAsConfigSchema)),
      _keysMap: {
        isolationMode: "IsolationMode",
        runAs: "RunAs",
      },
    },
    { additionalProperties: s.json() },
  );
