import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { versionInformationSchema, type VersionInformation } from "./version-information.js";

export type ListConnectorDefinitionVersionsResponse = {
  /** The token for the next set of results, or ''null'' if there are no additional results. */
  nextToken?: string;
  /** Information about a version. */
  versions?: VersionInformation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorDefinitionVersionsResponseSchema: Schema<ListConnectorDefinitionVersionsResponse> =
  s.object<ListConnectorDefinitionVersionsResponse>(
    {
      nextToken: s.optional(s.string()),
      versions: s.optional(s.array(s.lazy(() => versionInformationSchema))),
      _keysMap: {
        nextToken: "NextToken",
        versions: "Versions",
      },
    },
    { additionalProperties: s.json() },
  );
