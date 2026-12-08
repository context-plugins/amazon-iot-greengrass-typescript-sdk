import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  componentVersionListItemSchema,
  type ComponentVersionListItem,
} from "./component-version-list-item.js";

export type ListComponentVersionsResponse = {
  /** A list of versions that exist for the component. */
  componentVersions?: ComponentVersionListItem[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComponentVersionsResponseSchema: Schema<ListComponentVersionsResponse> =
  s.object<ListComponentVersionsResponse>(
    {
      componentVersions: s.optional(s.array(s.lazy(() => componentVersionListItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
