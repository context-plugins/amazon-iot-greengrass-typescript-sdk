import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateServiceRoleFromAccountResponse = {
  /**
   * The time when the service role was disassociated from IoT Greengrass for your Amazon Web
   * Services account in this Amazon Web Services Region.
   */
  disassociatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateServiceRoleFromAccountResponseSchema: Schema<DisassociateServiceRoleFromAccountResponse> =
  s.object<DisassociateServiceRoleFromAccountResponse>(
    {
      disassociatedAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
