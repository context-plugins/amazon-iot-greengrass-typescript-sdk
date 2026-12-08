import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetGroupCertificateAuthorityResponse = {
  /** The ARN of the certificate authority for the group. */
  groupCertificateAuthorityArn?: string;
  /** The ID of the certificate authority for the group. */
  groupCertificateAuthorityId?: string;
  /** The PEM encoded certificate for the group. */
  pemEncodedCertificate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGroupCertificateAuthorityResponseSchema: Schema<GetGroupCertificateAuthorityResponse> =
  s.object<GetGroupCertificateAuthorityResponse>(
    {
      groupCertificateAuthorityArn: s.optional(s.string()),
      groupCertificateAuthorityId: s.optional(s.string()),
      pemEncodedCertificate: s.optional(s.string()),
      _keysMap: {
        groupCertificateAuthorityArn: "GroupCertificateAuthorityArn",
        groupCertificateAuthorityId: "GroupCertificateAuthorityId",
        pemEncodedCertificate: "PemEncodedCertificate",
      },
    },
    { additionalProperties: s.json() },
  );
