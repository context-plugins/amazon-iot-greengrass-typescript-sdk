import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreengrassGroupsCertificateauthoritiesConfigurationExpiryRequest = {
  /** The amount of time remaining before the certificate expires, in milliseconds. */
  certificateExpiryInMilliseconds?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassGroupsCertificateauthoritiesConfigurationExpiryRequestSchema: Schema<GreengrassGroupsCertificateauthoritiesConfigurationExpiryRequest> =
  s.object<GreengrassGroupsCertificateauthoritiesConfigurationExpiryRequest>(
    {
      certificateExpiryInMilliseconds: s.optional(s.string()),
      _keysMap: {
        certificateExpiryInMilliseconds: "CertificateExpiryInMilliseconds",
      },
    },
    { additionalProperties: s.json() },
  );
