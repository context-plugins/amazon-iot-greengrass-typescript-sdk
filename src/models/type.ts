import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of event source. Choose from the following options: PUB_SUB – Subscribe to local
 * publish/subscribe messages. This event source type doesn't support MQTT wildcards (+ and #) in
 * the event source topic. IOT_CORE – Subscribe to Amazon Web Services IoT Core MQTT messages. This
 * event source type supports MQTT wildcards (+ and #) in the event source topic.
 */
export const Type = {
  PubSub: "PUB_SUB",
  IotCore: "IOT_CORE",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
