import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupInformation = {
  /** The ARN of the group. */
  arn?: string;
  /** The time, in milliseconds since the epoch, when the group was created. */
  creationTimestamp?: string;
  /** The ID of the group. */
  id?: string;
  /** The time, in milliseconds since the epoch, when the group was last updated. */
  lastUpdatedTimestamp?: string;
  /** The ID of the latest version associated with the group. */
  latestVersion?: string;
  /** The ARN of the latest version associated with the group. */
  latestVersionArn?: string;
  /** The name of the group. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupInformationSchema: Schema<GroupInformation> = s.object<GroupInformation>(
  {
    arn: s.optional(s.string()),
    creationTimestamp: s.optional(s.string()),
    id: s.optional(s.string()),
    lastUpdatedTimestamp: s.optional(s.string()),
    latestVersion: s.optional(s.string()),
    latestVersionArn: s.optional(s.string()),
    name: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      creationTimestamp: "CreationTimestamp",
      id: "Id",
      lastUpdatedTimestamp: "LastUpdatedTimestamp",
      latestVersion: "LatestVersion",
      latestVersionArn: "LatestVersionArn",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
