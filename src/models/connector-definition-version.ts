import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorSchema, type Connector } from "./connector.js";

export type ConnectorDefinitionVersion = {
  /**
   * A list of references to connectors in this version, with their corresponding configuration
   * settings.
   */
  connectors?: Connector[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorDefinitionVersionSchema: Schema<ConnectorDefinitionVersion> =
  s.object<ConnectorDefinitionVersion>(
    {
      connectors: s.optional(s.array(s.lazy(() => connectorSchema))),
      _keysMap: {
        connectors: "Connectors",
      },
    },
    { additionalProperties: s.json() },
  );
