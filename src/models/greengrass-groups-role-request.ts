import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreengrassGroupsRoleRequest = {
  /**
   * The ARN of the role you wish to associate with this group. The existence of the role is not
   * validated.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassGroupsRoleRequestSchema: Schema<GreengrassGroupsRoleRequest> =
  s.object<GreengrassGroupsRoleRequest>(
    {
      roleArn: s.string(),
      _keysMap: {
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
