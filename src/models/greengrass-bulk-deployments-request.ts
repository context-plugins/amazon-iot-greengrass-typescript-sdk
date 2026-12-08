import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreengrassBulkDeploymentsRequest = {
  /**
   * The ARN of the execution role to associate with the bulk deployment operation. This IAM role
   * must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in
   * the input file. This IAM role must have access to the S3 bucket containing the input file.
   */
  executionRoleArn: string;
  /**
   * The URI of the input file contained in the S3 bucket. The execution role must have
   * ''getObject'' permissions on this bucket to access the input file. The input file is a
   * JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and
   * version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT
   * Greengrass supports only ''NewDeployment'' deployment types.
   */
  inputFileUri: string;
  /** Tag(s) to add to the new resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassBulkDeploymentsRequestSchema: Schema<GreengrassBulkDeploymentsRequest> =
  s.object<GreengrassBulkDeploymentsRequest>(
    {
      executionRoleArn: s.string(),
      inputFileUri: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        executionRoleArn: "ExecutionRoleArn",
        inputFileUri: "InputFileUri",
      },
    },
    { additionalProperties: s.json() },
  );
