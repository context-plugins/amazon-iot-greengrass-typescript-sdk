import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FunctionRunAsConfig = {
  /** The group ID whose permissions are used to run a Lambda function. */
  gid?: number;
  /** The user ID whose permissions are used to run a Lambda function. */
  uid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionRunAsConfigSchema: Schema<FunctionRunAsConfig> = s.object<FunctionRunAsConfig>(
  {
    gid: s.optional(s.int()),
    uid: s.optional(s.int()),
    _keysMap: {
      gid: "Gid",
      uid: "Uid",
    },
  },
  { additionalProperties: s.json() },
);
