import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { functionConfigurationSchema, type FunctionConfiguration } from "./function-configuration.js";

export type Function = {
  /** The ARN of the Lambda function. */
  functionArn?: string;
  functionConfiguration?: FunctionConfiguration;
  /**
   * A descriptive or arbitrary ID for the function. This value must be unique within the function
   * definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.
   */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionSchema: Schema<Function> = s.object<Function>(
  {
    functionArn: s.optional(s.string()),
    functionConfiguration: s.optional(s.lazy(() => functionConfigurationSchema)),
    id: s.string(),
    _keysMap: {
      functionArn: "FunctionArn",
      functionConfiguration: "FunctionConfiguration",
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
