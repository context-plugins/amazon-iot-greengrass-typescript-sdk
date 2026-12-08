import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorDefinitionVersionSchema,
  type ConnectorDefinitionVersion,
} from "./connector-definition-version.js";

export type GreengrassDefinitionConnectorsRequest = {
  initialVersion?: ConnectorDefinitionVersion;
  /** The name of the connector definition. */
  name?: string;
  /** Tag(s) to add to the new resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassDefinitionConnectorsRequestSchema: Schema<GreengrassDefinitionConnectorsRequest> =
  s.object<GreengrassDefinitionConnectorsRequest>(
    {
      initialVersion: s.optional(s.lazy(() => connectorDefinitionVersionSchema)),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        initialVersion: "InitialVersion",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
