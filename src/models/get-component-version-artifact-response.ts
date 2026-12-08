import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetComponentVersionArtifactResponse = {
  /** The URL of the artifact. */
  preSignedUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComponentVersionArtifactResponseSchema: Schema<GetComponentVersionArtifactResponse> =
  s.object<GetComponentVersionArtifactResponse>(
    {
      preSignedUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
