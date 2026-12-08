import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceDefinitionVersionSchema,
  type ResourceDefinitionVersion,
} from "./resource-definition-version.js";

export type GreengrassDefinitionResourcesRequest = {
  initialVersion?: ResourceDefinitionVersion;
  /** The name of the resource definition. */
  name?: string;
  /** Tag(s) to add to the new resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassDefinitionResourcesRequestSchema: Schema<GreengrassDefinitionResourcesRequest> =
  s.object<GreengrassDefinitionResourcesRequest>(
    {
      initialVersion: s.optional(s.lazy(() => resourceDefinitionVersionSchema)),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        initialVersion: "InitialVersion",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
