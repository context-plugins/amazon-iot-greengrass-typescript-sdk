import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateRoleToGroupResponse = {
  /** The time, in milliseconds since the epoch, when the role ARN was associated with the group. */
  associatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateRoleToGroupResponseSchema: Schema<AssociateRoleToGroupResponse> =
  s.object<AssociateRoleToGroupResponse>(
    {
      associatedAt: s.optional(s.string()),
      _keysMap: {
        associatedAt: "AssociatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
