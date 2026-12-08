import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  functionDefinitionVersionSchema,
  type FunctionDefinitionVersion,
} from "./function-definition-version.js";

export type GetFunctionDefinitionVersionResponse = {
  /** The ARN of the function definition version. */
  arn?: string;
  /**
   * The time, in milliseconds since the epoch, when the function definition version was created.
   */
  creationTimestamp?: string;
  definition?: FunctionDefinitionVersion;
  /** The ID of the function definition version. */
  id?: string;
  /** The token for the next set of results, or ''null'' if there are no additional results. */
  nextToken?: string;
  /** The version of the function definition version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFunctionDefinitionVersionResponseSchema: Schema<GetFunctionDefinitionVersionResponse> =
  s.object<GetFunctionDefinitionVersionResponse>(
    {
      arn: s.optional(s.string()),
      creationTimestamp: s.optional(s.string()),
      definition: s.optional(s.lazy(() => functionDefinitionVersionSchema)),
      id: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      version: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        creationTimestamp: "CreationTimestamp",
        definition: "Definition",
        id: "Id",
        nextToken: "NextToken",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
