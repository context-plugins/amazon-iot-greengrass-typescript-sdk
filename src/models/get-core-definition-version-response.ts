import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreDefinitionVersionSchema, type CoreDefinitionVersion } from "./core-definition-version.js";

export type GetCoreDefinitionVersionResponse = {
  /** The ARN of the core definition version. */
  arn?: string;
  /** The time, in milliseconds since the epoch, when the core definition version was created. */
  creationTimestamp?: string;
  definition?: CoreDefinitionVersion;
  /** The ID of the core definition version. */
  id?: string;
  /** The token for the next set of results, or ''null'' if there are no additional results. */
  nextToken?: string;
  /** The version of the core definition version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCoreDefinitionVersionResponseSchema: Schema<GetCoreDefinitionVersionResponse> =
  s.object<GetCoreDefinitionVersionResponse>(
    {
      arn: s.optional(s.string()),
      creationTimestamp: s.optional(s.string()),
      definition: s.optional(s.lazy(() => coreDefinitionVersionSchema)),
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
