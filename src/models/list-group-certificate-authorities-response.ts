import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupCertificateAuthorityPropertiesSchema,
  type GroupCertificateAuthorityProperties,
} from "./group-certificate-authority-properties.js";

export type ListGroupCertificateAuthoritiesResponse = {
  /** A list of certificate authorities associated with the group. */
  groupCertificateAuthorities?: GroupCertificateAuthorityProperties[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupCertificateAuthoritiesResponseSchema: Schema<ListGroupCertificateAuthoritiesResponse> =
  s.object<ListGroupCertificateAuthoritiesResponse>(
    {
      groupCertificateAuthorities: s.optional(
        s.array(s.lazy(() => groupCertificateAuthorityPropertiesSchema)),
      ),
      _keysMap: {
        groupCertificateAuthorities: "GroupCertificateAuthorities",
      },
    },
    { additionalProperties: s.json() },
  );
