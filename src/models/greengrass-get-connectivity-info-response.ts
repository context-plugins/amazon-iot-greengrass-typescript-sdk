import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  greengrassConnectivityInfoSchema,
  type GreengrassConnectivityInfo,
} from "./greengrass-connectivity-info.js";

export type GreengrassGetConnectivityInfoResponse = {
  /** Connectivity info list. */
  connectivityInfo?: GreengrassConnectivityInfo[];
  /** A message about the connectivity info request. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassGetConnectivityInfoResponseSchema: Schema<GreengrassGetConnectivityInfoResponse> =
  s.object<GreengrassGetConnectivityInfoResponse>(
    {
      connectivityInfo: s.optional(s.array(s.lazy(() => greengrassConnectivityInfoSchema))),
      message: s.optional(s.string()),
      _keysMap: {
        connectivityInfo: "ConnectivityInfo",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
