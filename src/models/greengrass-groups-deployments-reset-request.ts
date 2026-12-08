import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreengrassGroupsDeploymentsResetRequest = {
  /** If true, performs a best-effort only core reset. */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassGroupsDeploymentsResetRequestSchema: Schema<GreengrassGroupsDeploymentsResetRequest> =
  s.object<GreengrassGroupsDeploymentsResetRequest>(
    {
      force: s.optional(s.boolean()),
      _keysMap: {
        force: "Force",
      },
    },
    { additionalProperties: s.json() },
  );
