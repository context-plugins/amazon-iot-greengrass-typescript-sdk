import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  subscriptionDefinitionVersionSchema,
  type SubscriptionDefinitionVersion,
} from "./subscription-definition-version.js";

export type GreengrassDefinitionSubscriptionsRequest = {
  initialVersion?: SubscriptionDefinitionVersion;
  /** The name of the subscription definition. */
  name?: string;
  /** Tag(s) to add to the new resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassDefinitionSubscriptionsRequestSchema: Schema<GreengrassDefinitionSubscriptionsRequest> =
  s.object<GreengrassDefinitionSubscriptionsRequest>(
    {
      initialVersion: s.optional(s.lazy(() => subscriptionDefinitionVersionSchema)),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        initialVersion: "InitialVersion",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
