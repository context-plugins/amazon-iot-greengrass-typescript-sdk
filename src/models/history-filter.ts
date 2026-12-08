import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const HistoryFilter = {
  All: "ALL",
  LatestOnly: "LATEST_ONLY",
} as const;
export type HistoryFilter = (typeof HistoryFilter)[keyof typeof HistoryFilter] | (string & {});

export const historyFilterSchema: EnumSchema<HistoryFilter> = s.enumOf<HistoryFilter>(HistoryFilter);
