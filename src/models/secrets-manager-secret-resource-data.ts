import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecretsManagerSecretResourceData = {
  /**
   * The ARN of the Secrets Manager secret to make available on the core. The value of the secret's
   * latest version (represented by the ''AWSCURRENT'' staging label) is included by default.
   */
  arn?: string;
  /**
   * Optional. The staging labels whose values you want to make available on the core, in addition
   * to ''AWSCURRENT''.
   */
  additionalStagingLabelsToDownload?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretsManagerSecretResourceDataSchema: Schema<SecretsManagerSecretResourceData> =
  s.object<SecretsManagerSecretResourceData>(
    {
      arn: s.optional(s.string()),
      additionalStagingLabelsToDownload: s.optional(s.array(s.string())),
      _keysMap: {
        arn: "ARN",
        additionalStagingLabelsToDownload: "AdditionalStagingLabelsToDownload",
      },
    },
    { additionalProperties: s.json() },
  );
