import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorDetail = {
  /** A detailed error code. */
  detailedErrorCode?: string;
  /** A detailed error message. */
  detailedErrorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorDetailSchema: Schema<ErrorDetail> = s.object<ErrorDetail>(
  {
    detailedErrorCode: s.optional(s.string()),
    detailedErrorMessage: s.optional(s.string()),
    _keysMap: {
      detailedErrorCode: "DetailedErrorCode",
      detailedErrorMessage: "DetailedErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
