import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSubscriptionDefinitionVersionResponse = {
  /** The ARN of the version. */
  arn?: string;
  /** The time, in milliseconds since the epoch, when the version was created. */
  creationTimestamp?: string;
  /** The ID of the parent definition that the version is associated with. */
  id?: string;
  /** The ID of the version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSubscriptionDefinitionVersionResponseSchema: Schema<CreateSubscriptionDefinitionVersionResponse> =
  s.object<CreateSubscriptionDefinitionVersionResponse>(
    {
      arn: s.optional(s.string()),
      creationTimestamp: s.optional(s.string()),
      id: s.optional(s.string()),
      version: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        creationTimestamp: "CreationTimestamp",
        id: "Id",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
