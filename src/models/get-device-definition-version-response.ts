import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceDefinitionVersionSchema, type DeviceDefinitionVersion } from "./device-definition-version.js";

export type GetDeviceDefinitionVersionResponse = {
  /** The ARN of the device definition version. */
  arn?: string;
  /** The time, in milliseconds since the epoch, when the device definition version was created. */
  creationTimestamp?: string;
  definition?: DeviceDefinitionVersion;
  /** The ID of the device definition version. */
  id?: string;
  /** The token for the next set of results, or ''null'' if there are no additional results. */
  nextToken?: string;
  /** The version of the device definition version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeviceDefinitionVersionResponseSchema: Schema<GetDeviceDefinitionVersionResponse> =
  s.object<GetDeviceDefinitionVersionResponse>(
    {
      arn: s.optional(s.string()),
      creationTimestamp: s.optional(s.string()),
      definition: s.optional(s.lazy(() => deviceDefinitionVersionSchema)),
      id: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      version: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        creationTimestamp: "CreationTimestamp",
        definition: "Definition",
        id: "Id",
        nextToken: "NextToken",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
