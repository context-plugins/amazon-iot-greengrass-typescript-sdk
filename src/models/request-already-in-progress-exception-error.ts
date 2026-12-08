import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestAlreadyInProgressExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestAlreadyInProgressExceptionErrorSchema: Schema<RequestAlreadyInProgressExceptionError> =
  s.object<RequestAlreadyInProgressExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
