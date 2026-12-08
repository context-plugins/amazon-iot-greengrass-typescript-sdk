import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  functionDefinitionVersionSchema,
  type FunctionDefinitionVersion,
} from "./function-definition-version.js";

export type GreengrassDefinitionFunctionsRequest = {
  initialVersion?: FunctionDefinitionVersion;
  /** The name of the function definition. */
  name?: string;
  /** Tag(s) to add to the new resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassDefinitionFunctionsRequestSchema: Schema<GreengrassDefinitionFunctionsRequest> =
  s.object<GreengrassDefinitionFunctionsRequest>(
    {
      initialVersion: s.optional(s.lazy(() => functionDefinitionVersionSchema)),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        initialVersion: "InitialVersion",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
