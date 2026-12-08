import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentSchema, type Component } from "./component.js";

export type ListComponentsResponse = {
  /** A list that summarizes each component. */
  components?: Component[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComponentsResponseSchema: Schema<ListComponentsResponse> = s.object<ListComponentsResponse>(
  {
    components: s.optional(s.array(s.lazy(() => componentSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
