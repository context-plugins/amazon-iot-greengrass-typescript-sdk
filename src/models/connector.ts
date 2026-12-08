import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Connector = {
  /** The ARN of the connector. */
  connectorArn: string;
  /**
   * A descriptive or arbitrary ID for the connector. This value must be unique within the connector
   * definition version. Max length is 128 characters with pattern [a-zA-Z0-9:_-]+.
   */
  id: string;
  /** The parameters or configuration that the connector uses. */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorSchema: Schema<Connector> = s.object<Connector>(
  {
    connectorArn: s.string(),
    id: s.string(),
    parameters: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      connectorArn: "ConnectorArn",
      id: "Id",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);
