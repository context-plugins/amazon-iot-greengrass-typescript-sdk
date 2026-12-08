import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSchema, type Resource } from "./resource.js";

export type ResourceDefinitionVersion = {
  /** A list of resources. */
  resources?: Resource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDefinitionVersionSchema: Schema<ResourceDefinitionVersion> =
  s.object<ResourceDefinitionVersion>(
    {
      resources: s.optional(s.array(s.lazy(() => resourceSchema))),
      _keysMap: {
        resources: "Resources",
      },
    },
    { additionalProperties: s.json() },
  );
