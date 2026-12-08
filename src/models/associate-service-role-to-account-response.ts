import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateServiceRoleToAccountResponse = {
  /**
   * The time when the service role was associated with IoT Greengrass for your Amazon Web Services
   * account in this Amazon Web Services Region.
   */
  associatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateServiceRoleToAccountResponseSchema: Schema<AssociateServiceRoleToAccountResponse> =
  s.object<AssociateServiceRoleToAccountResponse>(
    {
      associatedAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
