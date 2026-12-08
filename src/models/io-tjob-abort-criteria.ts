import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureTypeSchema, type FailureType } from "./failure-type.js";

export type IoTJobAbortCriteria = {
  /** The type of job deployment failure that can cancel a job. */
  failureType: FailureType;
  /** The action to perform when the criteria are met. @default "CANCEL" */
  action?: "CANCEL";
  /**
   * The minimum percentage of failureType failures that occur before the job can cancel. This
   * parameter supports up to two digits after the decimal (for example, you can specify 10.9 or
   * 10.99, but not 10.999).
   */
  thresholdPercentage: number;
  /** The minimum number of things that receive the configuration before the job can cancel. */
  minNumberOfExecutedThings: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ioTJobAbortCriteriaSchema: Schema<IoTJobAbortCriteria> = s.object<IoTJobAbortCriteria>(
  {
    failureType: failureTypeSchema,
    action: s.defaulted(s.literal("CANCEL"), "CANCEL"),
    thresholdPercentage: s.float64(),
    minNumberOfExecutedThings: s.int(),
  },
  { additionalProperties: s.json() },
);
