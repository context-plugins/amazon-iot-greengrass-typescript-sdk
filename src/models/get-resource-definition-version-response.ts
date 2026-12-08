import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceDefinitionVersionSchema,
  type ResourceDefinitionVersion,
} from "./resource-definition-version.js";

export type GetResourceDefinitionVersionResponse = {
  /** Arn of the resource definition version. */
  arn?: string;
  /**
   * The time, in milliseconds since the epoch, when the resource definition version was created.
   */
  creationTimestamp?: string;
  definition?: ResourceDefinitionVersion;
  /** The ID of the resource definition version. */
  id?: string;
  /** The version of the resource definition version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceDefinitionVersionResponseSchema: Schema<GetResourceDefinitionVersionResponse> =
  s.object<GetResourceDefinitionVersionResponse>(
    {
      arn: s.optional(s.string()),
      creationTimestamp: s.optional(s.string()),
      definition: s.optional(s.lazy(() => resourceDefinitionVersionSchema)),
      id: s.optional(s.string()),
      version: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        creationTimestamp: "CreationTimestamp",
        definition: "Definition",
        id: "Id",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
