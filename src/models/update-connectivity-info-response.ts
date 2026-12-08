import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateConnectivityInfoResponse = {
  /** The new version of the connectivity information for the core device. */
  version?: string;
  /** A message about the connectivity information update request. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectivityInfoResponseSchema: Schema<UpdateConnectivityInfoResponse> =
  s.object<UpdateConnectivityInfoResponse>(
    {
      version: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
