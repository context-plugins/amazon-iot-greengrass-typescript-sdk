import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  subscriptionDefinitionVersionSchema,
  type SubscriptionDefinitionVersion,
} from "./subscription-definition-version.js";

export type GetSubscriptionDefinitionVersionResponse = {
  /** The ARN of the subscription definition version. */
  arn?: string;
  /**
   * The time, in milliseconds since the epoch, when the subscription definition version was
   * created.
   */
  creationTimestamp?: string;
  definition?: SubscriptionDefinitionVersion;
  /** The ID of the subscription definition version. */
  id?: string;
  /** The token for the next set of results, or ''null'' if there are no additional results. */
  nextToken?: string;
  /** The version of the subscription definition version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSubscriptionDefinitionVersionResponseSchema: Schema<GetSubscriptionDefinitionVersionResponse> =
  s.object<GetSubscriptionDefinitionVersionResponse>(
    {
      arn: s.optional(s.string()),
      creationTimestamp: s.optional(s.string()),
      definition: s.optional(s.lazy(() => subscriptionDefinitionVersionSchema)),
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
