import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RecipeOutputFormatGetComponent = {
  Json: "JSON",
  Yaml: "YAML",
} as const;
export type RecipeOutputFormatGetComponent =
  | (typeof RecipeOutputFormatGetComponent)[keyof typeof RecipeOutputFormatGetComponent]
  | (string & {});

export const recipeOutputFormatGetComponentSchema: EnumSchema<RecipeOutputFormatGetComponent> =
  s.enumOf<RecipeOutputFormatGetComponent>(RecipeOutputFormatGetComponent);
