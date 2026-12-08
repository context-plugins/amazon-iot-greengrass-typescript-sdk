import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IoTJobTimeoutConfig = {
  /**
   * The amount of time, in minutes, that devices have to complete the job. The timer starts when
   * the job status is set to IN_PROGRESS. If the job status doesn't change to a terminal state
   * before the time expires, then the job status is set to TIMED_OUT. The timeout interval must be
   * between 1 minute and 7 days (10080 minutes).
   */
  inProgressTimeoutInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ioTJobTimeoutConfigSchema: Schema<IoTJobTimeoutConfig> = s.object<IoTJobTimeoutConfig>(
  {
    inProgressTimeoutInMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
