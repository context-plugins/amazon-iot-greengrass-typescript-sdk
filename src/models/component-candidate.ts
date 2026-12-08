import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComponentCandidate = {
  /** The name of the component. */
  componentName?: string;
  /** The version of the component. */
  componentVersion?: string;
  /**
   * The version requirements for the component's dependencies. Greengrass core devices get the
   * version requirements from component recipes. IoT Greengrass V2 uses semantic version
   * constraints. For more information, see Semantic Versioning.
   */
  versionRequirements?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentCandidateSchema: Schema<ComponentCandidate> = s.object<ComponentCandidate>(
  {
    componentName: s.optional(s.string()),
    componentVersion: s.optional(s.string()),
    versionRequirements: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
