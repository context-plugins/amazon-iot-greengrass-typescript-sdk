import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzIotEndpointType = {
  Fips: "fips",
  Standard: "standard",
} as const;
export type XAmzIotEndpointType =
  | (typeof XAmzIotEndpointType)[keyof typeof XAmzIotEndpointType]
  | (string & {});

export const xAmzIotEndpointTypeSchema: EnumSchema<XAmzIotEndpointType> =
  s.enumOf<XAmzIotEndpointType>(XAmzIotEndpointType);
