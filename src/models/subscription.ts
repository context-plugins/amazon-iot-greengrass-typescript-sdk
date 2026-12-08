import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Subscription = {
  /**
   * A descriptive or arbitrary ID for the subscription. This value must be unique within the
   * subscription definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.
   */
  id: string;
  /**
   * The source of the subscription. Can be a thing ARN, a Lambda function ARN, a connector ARN,
   * 'cloud' (which represents the AWS IoT cloud), or 'GGShadowService'.
   */
  source: string;
  /** The MQTT topic used to route the message. */
  subject: string;
  /**
   * Where the message is sent to. Can be a thing ARN, a Lambda function ARN, a connector ARN,
   * 'cloud' (which represents the AWS IoT cloud), or 'GGShadowService'.
   */
  target: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionSchema: Schema<Subscription> = s.object<Subscription>(
  {
    id: s.string(),
    source: s.string(),
    subject: s.string(),
    target: s.string(),
    _keysMap: {
      id: "Id",
      source: "Source",
      subject: "Subject",
      target: "Target",
    },
  },
  { additionalProperties: s.json() },
);
