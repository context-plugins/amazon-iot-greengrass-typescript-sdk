import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ioTJobExponentialRolloutRateSchema,
  type IoTJobExponentialRolloutRate,
} from "./io-tjob-exponential-rollout-rate.js";

export type IoTJobExecutionsRolloutConfig = {
  exponentialRate?: IoTJobExponentialRolloutRate;
  /** The maximum number of devices that receive a pending job notification, per minute. */
  maximumPerMinute?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ioTJobExecutionsRolloutConfigSchema: Schema<IoTJobExecutionsRolloutConfig> =
  s.object<IoTJobExecutionsRolloutConfig>(
    {
      exponentialRate: s.optional(s.lazy(() => ioTJobExponentialRolloutRateSchema)),
      maximumPerMinute: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
