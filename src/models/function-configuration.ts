import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encodingTypeSchema, type EncodingType } from "./encoding-type.js";
import {
  functionConfigurationEnvironmentSchema,
  type FunctionConfigurationEnvironment,
} from "./function-configuration-environment.js";

export type FunctionConfiguration = {
  /** The expected encoding type of the input payload for the function. The default is ''json''. */
  encodingType?: EncodingType;
  environment?: FunctionConfigurationEnvironment;
  /** The execution arguments. */
  execArgs?: string;
  /** The name of the function executable. */
  executable?: string;
  /**
   * The memory size, in KB, which the function requires. This setting is not applicable and should
   * be cleared when you run the Lambda function without containerization.
   */
  memorySize?: number;
  /**
   * True if the function is pinned. Pinned means the function is long-lived and starts when the
   * core starts.
   */
  pinned?: boolean;
  /**
   * The allowed function execution time, after which Lambda should terminate the function. This
   * timeout still applies to pinned Lambda functions for each request.
   */
  timeout?: number;
  /**
   * The Lambda runtime supported by Greengrass which is to be used instead of the one specified in
   * the Lambda function.
   */
  functionRuntimeOverride?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionConfigurationSchema: Schema<FunctionConfiguration> = s.object<FunctionConfiguration>(
  {
    encodingType: s.optional(s.lazy(() => encodingTypeSchema)),
    environment: s.optional(s.lazy(() => functionConfigurationEnvironmentSchema)),
    execArgs: s.optional(s.string()),
    executable: s.optional(s.string()),
    memorySize: s.optional(s.int()),
    pinned: s.optional(s.boolean()),
    timeout: s.optional(s.int()),
    functionRuntimeOverride: s.optional(s.string()),
    _keysMap: {
      encodingType: "EncodingType",
      environment: "Environment",
      execArgs: "ExecArgs",
      executable: "Executable",
      memorySize: "MemorySize",
      pinned: "Pinned",
      timeout: "Timeout",
      functionRuntimeOverride: "FunctionRuntimeOverride",
    },
  },
  { additionalProperties: s.json() },
);
