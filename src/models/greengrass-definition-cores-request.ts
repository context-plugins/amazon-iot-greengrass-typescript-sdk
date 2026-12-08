import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreDefinitionVersionSchema, type CoreDefinitionVersion } from "./core-definition-version.js";

export type GreengrassDefinitionCoresRequest = {
  initialVersion?: CoreDefinitionVersion;
  /** The name of the core definition. */
  name?: string;
  /** Tag(s) to add to the new resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassDefinitionCoresRequestSchema: Schema<GreengrassDefinitionCoresRequest> =
  s.object<GreengrassDefinitionCoresRequest>(
    {
      initialVersion: s.optional(s.lazy(() => coreDefinitionVersionSchema)),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        initialVersion: "InitialVersion",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
