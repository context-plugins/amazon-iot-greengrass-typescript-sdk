import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the recipe. */
export const RecipeOutputFormat = {
  Json: "JSON",
  Yaml: "YAML",
} as const;
export type RecipeOutputFormat = (typeof RecipeOutputFormat)[keyof typeof RecipeOutputFormat] | (string & {});

export const recipeOutputFormatSchema: EnumSchema<RecipeOutputFormat> =
  s.enumOf<RecipeOutputFormat>(RecipeOutputFormat);
