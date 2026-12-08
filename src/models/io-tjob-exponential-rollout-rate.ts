import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ioTJobRateIncreaseCriteriaSchema,
  type IoTJobRateIncreaseCriteria,
} from "./io-tjob-rate-increase-criteria.js";

export type IoTJobExponentialRolloutRate = {
  /**
   * The minimum number of devices that receive a pending job notification, per minute, when the job
   * starts. This parameter defines the initial rollout rate of the job.
   */
  baseRatePerMinute: number;
  /**
   * The exponential factor to increase the rollout rate for the job. This parameter supports up to
   * one digit after the decimal (for example, you can specify 1.5, but not 1.55).
   */
  incrementFactor: number;
  rateIncreaseCriteria: IoTJobRateIncreaseCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ioTJobExponentialRolloutRateSchema: Schema<IoTJobExponentialRolloutRate> =
  s.object<IoTJobExponentialRolloutRate>(
    {
      baseRatePerMinute: s.int(),
      incrementFactor: s.float64(),
      rateIncreaseCriteria: ioTJobRateIncreaseCriteriaSchema,
    },
    { additionalProperties: s.json() },
  );
