import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { softwareToUpdateSchema, type SoftwareToUpdate } from "./software-to-update.js";
import { updateAgentLogLevelSchema, type UpdateAgentLogLevel } from "./update-agent-log-level.js";
import {
  updateTargetsArchitectureSchema,
  type UpdateTargetsArchitecture,
} from "./update-targets-architecture.js";
import {
  updateTargetsOperatingSystemSchema,
  type UpdateTargetsOperatingSystem,
} from "./update-targets-operating-system.js";

export type GreengrassUpdatesRequest = {
  s3UrlSignerRole: string;
  softwareToUpdate: SoftwareToUpdate;
  updateAgentLogLevel?: UpdateAgentLogLevel;
  updateTargets: string[];
  updateTargetsArchitecture: UpdateTargetsArchitecture;
  updateTargetsOperatingSystem: UpdateTargetsOperatingSystem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassUpdatesRequestSchema: Schema<GreengrassUpdatesRequest> =
  s.object<GreengrassUpdatesRequest>(
    {
      s3UrlSignerRole: s.string(),
      softwareToUpdate: softwareToUpdateSchema,
      updateAgentLogLevel: s.optional(s.lazy(() => updateAgentLogLevelSchema)),
      updateTargets: s.array(s.string()),
      updateTargetsArchitecture: updateTargetsArchitectureSchema,
      updateTargetsOperatingSystem: updateTargetsOperatingSystemSchema,
      _keysMap: {
        s3UrlSignerRole: "S3UrlSignerRole",
        softwareToUpdate: "SoftwareToUpdate",
        updateAgentLogLevel: "UpdateAgentLogLevel",
        updateTargets: "UpdateTargets",
        updateTargetsArchitecture: "UpdateTargetsArchitecture",
        updateTargetsOperatingSystem: "UpdateTargetsOperatingSystem",
      },
    },
    { additionalProperties: s.json() },
  );
