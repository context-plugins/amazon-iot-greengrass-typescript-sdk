import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resolvedComponentVersionSchema,
  type ResolvedComponentVersion,
} from "./resolved-component-version.js";

export type ResolveComponentCandidatesResponse = {
  /**
   * A list of components that meet the requirements that you specify in the request. This list
   * includes each component's recipe that you can use to install the component.
   */
  resolvedComponentVersions?: ResolvedComponentVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolveComponentCandidatesResponseSchema: Schema<ResolveComponentCandidatesResponse> =
  s.object<ResolveComponentCandidatesResponse>(
    {
      resolvedComponentVersions: s.optional(s.array(s.lazy(() => resolvedComponentVersionSchema))),
    },
    { additionalProperties: s.json() },
  );
