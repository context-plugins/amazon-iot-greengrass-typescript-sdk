import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupCertificateAuthorityProperties = {
  /** The ARN of the certificate authority for the group. */
  groupCertificateAuthorityArn?: string;
  /** The ID of the certificate authority for the group. */
  groupCertificateAuthorityId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupCertificateAuthorityPropertiesSchema: Schema<GroupCertificateAuthorityProperties> =
  s.object<GroupCertificateAuthorityProperties>(
    {
      groupCertificateAuthorityArn: s.optional(s.string()),
      groupCertificateAuthorityId: s.optional(s.string()),
      _keysMap: {
        groupCertificateAuthorityArn: "GroupCertificateAuthorityArn",
        groupCertificateAuthorityId: "GroupCertificateAuthorityId",
      },
    },
    { additionalProperties: s.json() },
  );
