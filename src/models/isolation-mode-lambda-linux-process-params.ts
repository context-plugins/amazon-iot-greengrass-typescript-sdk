import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The isolation mode for the process that contains the Lambda function. The process can run in an
 * isolated runtime environment inside the IoT Greengrass container, or as a regular process outside
 * any container. Default: GreengrassContainer
 */
export const IsolationModeLambdaLinuxProcessParams = {
  GreengrassContainer: "GreengrassContainer",
  NoContainer: "NoContainer",
} as const;
export type IsolationModeLambdaLinuxProcessParams =
  | (typeof IsolationModeLambdaLinuxProcessParams)[keyof typeof IsolationModeLambdaLinuxProcessParams]
  | (string & {});

export const isolationModeLambdaLinuxProcessParamsSchema: EnumSchema<IsolationModeLambdaLinuxProcessParams> =
  s.enumOf<IsolationModeLambdaLinuxProcessParams>(IsolationModeLambdaLinuxProcessParams);
