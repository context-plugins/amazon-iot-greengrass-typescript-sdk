import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupInformationSchema, type GroupInformation } from "./group-information.js";

export type ListGroupsResponse = {
  /** Information about a group. */
  groups?: GroupInformation[];
  /** The token for the next set of results, or ''null'' if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupsResponseSchema: Schema<ListGroupsResponse> = s.object<ListGroupsResponse>(
  {
    groups: s.optional(s.array(s.lazy(() => groupInformationSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      groups: "Groups",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
