import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectivityInfo = {
  /** An ID for the connectivity information. */
  id?: string;
  /**
   * The IP address or DNS address where client devices can connect to an MQTT broker on the
   * Greengrass core device.
   */
  hostAddress?: string;
  /**
   * The port where the MQTT broker operates on the core device. This port is typically 8883, which
   * is the default port for the MQTT broker component that runs on core devices.
   */
  portNumber?: number;
  /** Additional metadata to provide to client devices that connect to this core device. */
  metadata?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectivityInfoSchema: Schema<ConnectivityInfo> = s.object<ConnectivityInfo>(
  {
    id: s.optional(s.string()),
    hostAddress: s.optional(s.string()),
    portNumber: s.optional(s.int()),
    metadata: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
