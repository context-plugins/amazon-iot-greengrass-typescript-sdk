import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreengrassServiceroleRequest = {
  /**
   * The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your
   * Amazon Web Services account in this Amazon Web Services Region.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassServiceroleRequestSchema: Schema<GreengrassServiceroleRequest> =
  s.object<GreengrassServiceroleRequest>(
    {
      roleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
