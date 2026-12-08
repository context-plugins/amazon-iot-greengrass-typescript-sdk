import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  greengrassConnectivityInfoSchema,
  type GreengrassConnectivityInfo,
} from "./greengrass-connectivity-info.js";

export type GreengrassThingsConnectivityInfoRequestUpdateConnectivityInfo = {
  /** A list of connectivity info. */
  connectivityInfo?: GreengrassConnectivityInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassThingsConnectivityInfoRequestUpdateConnectivityInfoSchema: Schema<GreengrassThingsConnectivityInfoRequestUpdateConnectivityInfo> =
  s.object<GreengrassThingsConnectivityInfoRequestUpdateConnectivityInfo>(
    {
      connectivityInfo: s.optional(s.array(s.lazy(() => greengrassConnectivityInfoSchema))),
      _keysMap: {
        connectivityInfo: "ConnectivityInfo",
      },
    },
    { additionalProperties: s.json() },
  );
