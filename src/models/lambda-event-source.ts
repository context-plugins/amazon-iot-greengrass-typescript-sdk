import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type LambdaEventSource = {
  /** The topic to which to subscribe to receive event messages. */
  topic: string;
  /**
   * The type of event source. Choose from the following options: PUB_SUB – Subscribe to local
   * publish/subscribe messages. This event source type doesn't support MQTT wildcards (+ and #) in
   * the event source topic. IOT_CORE – Subscribe to Amazon Web Services IoT Core MQTT messages.
   * This event source type supports MQTT wildcards (+ and #) in the event source topic.
   */
  type: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaEventSourceSchema: Schema<LambdaEventSource> = s.object<LambdaEventSource>(
  {
    topic: s.string(),
    type: typeSchema,
  },
  { additionalProperties: s.json() },
);
