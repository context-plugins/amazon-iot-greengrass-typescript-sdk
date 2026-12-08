import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  isolationModeLambdaLinuxProcessParamsSchema,
  type IsolationModeLambdaLinuxProcessParams,
} from "./isolation-mode-lambda-linux-process-params.js";
import { lambdaContainerParamsSchema, type LambdaContainerParams } from "./lambda-container-params.js";

export type LambdaLinuxProcessParams = {
  /**
   * The isolation mode for the process that contains the Lambda function. The process can run in an
   * isolated runtime environment inside the IoT Greengrass container, or as a regular process
   * outside any container. Default: GreengrassContainer
   */
  isolationMode?: IsolationModeLambdaLinuxProcessParams;
  containerParams?: LambdaContainerParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaLinuxProcessParamsSchema: Schema<LambdaLinuxProcessParams> =
  s.object<LambdaLinuxProcessParams>(
    {
      isolationMode: s.optional(s.lazy(() => isolationModeLambdaLinuxProcessParamsSchema)),
      containerParams: s.optional(s.lazy(() => lambdaContainerParamsSchema)),
    },
    { additionalProperties: s.json() },
  );
