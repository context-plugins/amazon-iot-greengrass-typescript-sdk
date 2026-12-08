import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorDefinitionVersionSchema,
  type ConnectorDefinitionVersion,
} from "./connector-definition-version.js";

export type GetConnectorDefinitionVersionResponse = {
  /** The ARN of the connector definition version. */
  arn?: string;
  /**
   * The time, in milliseconds since the epoch, when the connector definition version was created.
   */
  creationTimestamp?: string;
  definition?: ConnectorDefinitionVersion;
  /** The ID of the connector definition version. */
  id?: string;
  /** The token for the next set of results, or ''null'' if there are no additional results. */
  nextToken?: string;
  /** The version of the connector definition version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectorDefinitionVersionResponseSchema: Schema<GetConnectorDefinitionVersionResponse> =
  s.object<GetConnectorDefinitionVersionResponse>(
    {
      arn: s.optional(s.string()),
      creationTimestamp: s.optional(s.string()),
      definition: s.optional(s.lazy(() => connectorDefinitionVersionSchema)),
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
