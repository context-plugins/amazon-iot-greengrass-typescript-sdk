import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentCandidateSchema, type ComponentCandidate } from "./component-candidate.js";
import { componentPlatformSchema, type ComponentPlatform } from "./component-platform.js";

export type GreengrassV2ResolveComponentCandidatesRequest = {
  platform?: ComponentPlatform;
  /** The list of components to resolve. */
  componentCandidates?: ComponentCandidate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassV2ResolveComponentCandidatesRequestSchema: Schema<GreengrassV2ResolveComponentCandidatesRequest> =
  s.object<GreengrassV2ResolveComponentCandidatesRequest>(
    {
      platform: s.optional(s.lazy(() => componentPlatformSchema)),
      componentCandidates: s.optional(s.array(s.lazy(() => componentCandidateSchema))),
    },
    { additionalProperties: s.json() },
  );
