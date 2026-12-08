import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The expected encoding type of the input payload for the function. The default is ''json''. */
export const EncodingType = {
  Binary: "binary",
  Json: "json",
} as const;
export type EncodingType = (typeof EncodingType)[keyof typeof EncodingType] | (string & {});

export const encodingTypeSchema: EnumSchema<EncodingType> = s.enumOf<EncodingType>(EncodingType);
