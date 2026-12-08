import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ioTJobAbortCriteriaSchema, type IoTJobAbortCriteria } from "./io-tjob-abort-criteria.js";

export type IoTJobAbortConfig = {
  /** The list of criteria that define when and how to cancel the configuration deployment. */
  criteriaList: IoTJobAbortCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ioTJobAbortConfigSchema: Schema<IoTJobAbortConfig> = s.object<IoTJobAbortConfig>(
  {
    criteriaList: s.array(s.lazy(() => ioTJobAbortCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
