import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectivityInfoSchema, type ConnectivityInfo } from "./connectivity-info.js";

export type GreengrassThingsConnectivityInfoRequest = {
  /** The connectivity information for the core device. */
  connectivityInfo: ConnectivityInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassThingsConnectivityInfoRequestSchema: Schema<GreengrassThingsConnectivityInfoRequest> =
  s.object<GreengrassThingsConnectivityInfoRequest>(
    {
      connectivityInfo: s.array(s.lazy(() => connectivityInfoSchema)),
    },
    { additionalProperties: s.json() },
  );
