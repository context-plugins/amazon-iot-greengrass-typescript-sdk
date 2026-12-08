import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSubscriptionDefinitionResponse = {
  /** The ARN of the definition. */
  arn?: string;
  /** The time, in milliseconds since the epoch, when the definition was created. */
  creationTimestamp?: string;
  /** The ID of the definition. */
  id?: string;
  /** The time, in milliseconds since the epoch, when the definition was last updated. */
  lastUpdatedTimestamp?: string;
  /** The ID of the latest version associated with the definition. */
  latestVersion?: string;
  /** The ARN of the latest version associated with the definition. */
  latestVersionArn?: string;
  /** The name of the definition. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSubscriptionDefinitionResponseSchema: Schema<CreateSubscriptionDefinitionResponse> =
  s.object<CreateSubscriptionDefinitionResponse>(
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
