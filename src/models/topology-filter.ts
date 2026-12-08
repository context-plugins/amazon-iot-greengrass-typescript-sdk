import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TopologyFilter = {
  All: "ALL",
  Root: "ROOT",
} as const;
export type TopologyFilter = (typeof TopologyFilter)[keyof typeof TopologyFilter] | (string & {});

export const topologyFilterSchema: EnumSchema<TopologyFilter> = s.enumOf<TopologyFilter>(TopologyFilter);
