import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateGroupCertificateConfigurationResponse = {
  /** The amount of time remaining before the certificate authority expires, in milliseconds. */
  certificateAuthorityExpiryInMilliseconds?: string;
  /** The amount of time remaining before the certificate expires, in milliseconds. */
  certificateExpiryInMilliseconds?: string;
  /** The ID of the group certificate configuration. */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGroupCertificateConfigurationResponseSchema: Schema<UpdateGroupCertificateConfigurationResponse> =
  s.object<UpdateGroupCertificateConfigurationResponse>(
    {
      certificateAuthorityExpiryInMilliseconds: s.optional(s.string()),
      certificateExpiryInMilliseconds: s.optional(s.string()),
      groupId: s.optional(s.string()),
      _keysMap: {
        certificateAuthorityExpiryInMilliseconds: "CertificateAuthorityExpiryInMilliseconds",
        certificateExpiryInMilliseconds: "CertificateExpiryInMilliseconds",
        groupId: "GroupId",
      },
    },
    { additionalProperties: s.json() },
  );
