import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreengrassUpdateConnectivityInfoResponse = {
  /** A message about the connectivity info update request. */
  message?: string;
  /** The new version of the connectivity info. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassUpdateConnectivityInfoResponseSchema: Schema<GreengrassUpdateConnectivityInfoResponse> =
  s.object<GreengrassUpdateConnectivityInfoResponse>(
    {
      message: s.optional(s.string()),
      version: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
