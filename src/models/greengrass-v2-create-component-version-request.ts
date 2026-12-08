import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lambdaFunctionRecipeSourceSchema,
  type LambdaFunctionRecipeSource,
} from "./lambda-function-recipe-source.js";

export type GreengrassV2CreateComponentVersionRequest = {
  /**
   * The recipe to use to create the component. The recipe defines the component's metadata,
   * parameters, dependencies, lifecycle, artifacts, and platform compatibility. You must specify
   * either inlineRecipe or lambdaFunction.
   */
  inlineRecipe?: string;
  lambdaFunction?: LambdaFunctionRecipeSource;
  /**
   * A list of key-value pairs that contain metadata for the resource. For more information, see Tag
   * your resources in the IoT Greengrass V2 Developer Guide.
   */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you can provide to ensure that the request is
   * idempotent. Idempotency means that the request is successfully processed only once, even if you
   * send the request multiple times. When a request succeeds, and you specify the same client token
   * for subsequent successful requests, the IoT Greengrass V2 service returns the successful
   * response that it caches from the previous request. IoT Greengrass V2 caches successful
   * responses for idempotent requests for up to 8 hours.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassV2CreateComponentVersionRequestSchema: Schema<GreengrassV2CreateComponentVersionRequest> =
  s.object<GreengrassV2CreateComponentVersionRequest>(
    {
      inlineRecipe: s.optional(s.string()),
      lambdaFunction: s.optional(s.lazy(() => lambdaFunctionRecipeSourceSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
