import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAssociatedRoleResponse = {
  /** The time when the role was associated with the group. */
  associatedAt?: string;
  /** The ARN of the role that is associated with the group. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssociatedRoleResponseSchema: Schema<GetAssociatedRoleResponse> =
  s.object<GetAssociatedRoleResponse>(
    {
      associatedAt: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      _keysMap: {
        associatedAt: "AssociatedAt",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
