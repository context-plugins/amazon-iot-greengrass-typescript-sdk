import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IoTJobRateIncreaseCriteria = {
  /** The number of devices to receive the job notification before the rollout rate increases. */
  numberOfNotifiedThings?: number;
  /**
   * The number of devices to successfully run the configuration job before the rollout rate
   * increases.
   */
  numberOfSucceededThings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ioTJobRateIncreaseCriteriaSchema: Schema<IoTJobRateIncreaseCriteria> =
  s.object<IoTJobRateIncreaseCriteria>(
    {
      numberOfNotifiedThings: s.optional(s.int()),
      numberOfSucceededThings: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
