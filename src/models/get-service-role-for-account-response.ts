import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetServiceRoleForAccountResponse = {
  /**
   * The time when the service role was associated with IoT Greengrass for your Amazon Web Services
   * account in this Amazon Web Services Region.
   */
  associatedAt?: string;
  /**
   * The ARN of the service role that is associated with IoT Greengrass for your Amazon Web Services
   * account in this Amazon Web Services Region.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceRoleForAccountResponseSchema: Schema<GetServiceRoleForAccountResponse> =
  s.object<GetServiceRoleForAccountResponse>(
    {
      associatedAt: s.optional(s.string()),
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
