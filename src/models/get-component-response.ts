import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipeOutputFormatSchema, type RecipeOutputFormat } from "./recipe-output-format.js";

export type GetComponentResponse = {
  /** The format of the recipe. */
  recipeOutputFormat: RecipeOutputFormat;
  /** The recipe of the component version. */
  recipe: string;
  /**
   * A list of key-value pairs that contain metadata for the resource. For more information, see Tag
   * your resources in the IoT Greengrass V2 Developer Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComponentResponseSchema: Schema<GetComponentResponse> = s.object<GetComponentResponse>(
  {
    recipeOutputFormat: recipeOutputFormatSchema,
    recipe: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
