import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupVersionSchema, type GroupVersion } from "./group-version.js";

export type GetGroupVersionResponse = {
  /** The ARN of the group version. */
  arn?: string;
  /** The time, in milliseconds since the epoch, when the group version was created. */
  creationTimestamp?: string;
  definition?: GroupVersion;
  /** The ID of the group that the version is associated with. */
  id?: string;
  /** The ID of the group version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGroupVersionResponseSchema: Schema<GetGroupVersionResponse> =
  s.object<GetGroupVersionResponse>(
    {
      arn: s.optional(s.string()),
      creationTimestamp: s.optional(s.string()),
      definition: s.optional(s.lazy(() => groupVersionSchema)),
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
