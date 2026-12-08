import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailSchema, type ErrorDetail } from "./error-detail.js";

export type InternalServerErrorExceptionError = {
  /** Details about the error. */
  errorDetails?: ErrorDetail[];
  /** A message containing information about the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalServerErrorExceptionErrorSchema: Schema<InternalServerErrorExceptionError> =
  s.object<InternalServerErrorExceptionError>(
    {
      errorDetails: s.optional(s.array(s.lazy(() => errorDetailSchema))),
      message: s.optional(s.string()),
      _keysMap: {
        errorDetails: "ErrorDetails",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
