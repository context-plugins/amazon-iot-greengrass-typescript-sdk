import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateRoleFromGroupResponse = {
  /** The time, in milliseconds since the epoch, when the role was disassociated from the group. */
  disassociatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateRoleFromGroupResponseSchema: Schema<DisassociateRoleFromGroupResponse> =
  s.object<DisassociateRoleFromGroupResponse>(
    {
      disassociatedAt: s.optional(s.string()),
      _keysMap: {
        disassociatedAt: "DisassociatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
