import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGroupCertificateAuthorityResponse = {
  /** The ARN of the group certificate authority. */
  groupCertificateAuthorityArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGroupCertificateAuthorityResponseSchema: Schema<CreateGroupCertificateAuthorityResponse> =
  s.object<CreateGroupCertificateAuthorityResponse>(
    {
      groupCertificateAuthorityArn: s.optional(s.string()),
      _keysMap: {
        groupCertificateAuthorityArn: "GroupCertificateAuthorityArn",
      },
    },
    { additionalProperties: s.json() },
  );
