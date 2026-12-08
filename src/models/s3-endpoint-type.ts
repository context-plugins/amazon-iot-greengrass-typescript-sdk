import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const S3EndpointType = {
  Regional: "REGIONAL",
  Global: "GLOBAL",
} as const;
export type S3EndpointType = (typeof S3EndpointType)[keyof typeof S3EndpointType] | (string & {});

export const s3EndpointTypeSchema: EnumSchema<S3EndpointType> = s.enumOf<S3EndpointType>(S3EndpointType);
