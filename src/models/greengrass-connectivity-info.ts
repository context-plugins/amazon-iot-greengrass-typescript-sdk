import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreengrassConnectivityInfo = {
  /** The endpoint for the Greengrass core. Can be an IP address or DNS. */
  hostAddress?: string;
  /** The ID of the connectivity information. */
  id?: string;
  /** Metadata for this endpoint. */
  metadata?: string;
  /** The port of the Greengrass core. Usually 8883. */
  portNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassConnectivityInfoSchema: Schema<GreengrassConnectivityInfo> =
  s.object<GreengrassConnectivityInfo>(
    {
      hostAddress: s.optional(s.string()),
      id: s.optional(s.string()),
      metadata: s.optional(s.string()),
      portNumber: s.optional(s.int()),
      _keysMap: {
        hostAddress: "HostAddress",
        id: "Id",
        metadata: "Metadata",
        portNumber: "PortNumber",
      },
    },
    { additionalProperties: s.json() },
  );
