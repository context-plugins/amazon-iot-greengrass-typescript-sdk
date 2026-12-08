import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupVersionSchema, type GroupVersion } from "./group-version.js";

export type GreengrassGroupsRequest = {
  initialVersion?: GroupVersion;
  /** The name of the group. */
  name: string;
  /** Tag(s) to add to the new resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassGroupsRequestSchema: Schema<GreengrassGroupsRequest> =
  s.object<GreengrassGroupsRequest>(
    {
      initialVersion: s.optional(s.lazy(() => groupVersionSchema)),
      name: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        initialVersion: "InitialVersion",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
