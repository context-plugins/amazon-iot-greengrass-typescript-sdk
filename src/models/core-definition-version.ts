import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreSchema, type Core } from "./core.js";

export type CoreDefinitionVersion = {
  /** A list of cores in the core definition version. */
  cores?: Core[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreDefinitionVersionSchema: Schema<CoreDefinitionVersion> = s.object<CoreDefinitionVersion>(
  {
    cores: s.optional(s.array(s.lazy(() => coreSchema))),
    _keysMap: {
      cores: "Cores",
    },
  },
  { additionalProperties: s.json() },
);
