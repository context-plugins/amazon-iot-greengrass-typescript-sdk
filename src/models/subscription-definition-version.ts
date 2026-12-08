import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscriptionSchema, type Subscription } from "./subscription.js";

export type SubscriptionDefinitionVersion = {
  /** A list of subscriptions. */
  subscriptions?: Subscription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionDefinitionVersionSchema: Schema<SubscriptionDefinitionVersion> =
  s.object<SubscriptionDefinitionVersion>(
    {
      subscriptions: s.optional(s.array(s.lazy(() => subscriptionSchema))),
      _keysMap: {
        subscriptions: "Subscriptions",
      },
    },
    { additionalProperties: s.json() },
  );
