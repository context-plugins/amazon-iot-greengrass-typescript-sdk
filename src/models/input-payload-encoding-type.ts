import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The encoding type that the Lambda function supports. Default: json */
export const InputPayloadEncodingType = {
  Json: "json",
  Binary: "binary",
} as const;
export type InputPayloadEncodingType =
  | (typeof InputPayloadEncodingType)[keyof typeof InputPayloadEncodingType]
  | (string & {});

export const inputPayloadEncodingTypeSchema: EnumSchema<InputPayloadEncodingType> =
  s.enumOf<InputPayloadEncodingType>(InputPayloadEncodingType);
