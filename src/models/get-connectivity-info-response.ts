import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectivityInfoSchema, type ConnectivityInfo } from "./connectivity-info.js";

export type GetConnectivityInfoResponse = {
  /** The connectivity information for the core device. */
  connectivityInfo?: ConnectivityInfo[];
  /** A message about the connectivity information request. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectivityInfoResponseSchema: Schema<GetConnectivityInfoResponse> =
  s.object<GetConnectivityInfoResponse>(
    {
      connectivityInfo: s.optional(s.array(s.lazy(() => connectivityInfoSchema))),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
