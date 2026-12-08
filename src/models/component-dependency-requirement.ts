import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dependencyTypeSchema, type DependencyType } from "./dependency-type.js";

export type ComponentDependencyRequirement = {
  /**
   * The component version requirement for the component dependency. IoT Greengrass V2 uses semantic
   * version constraints. For more information, see Semantic Versioning.
   */
  versionRequirement?: string;
  /**
   * The type of this dependency. Choose from the following options: SOFT – The component doesn't
   * restart if the dependency changes state. HARD – The component restarts if the dependency
   * changes state. Default: HARD
   */
  dependencyType?: DependencyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentDependencyRequirementSchema: Schema<ComponentDependencyRequirement> =
  s.object<ComponentDependencyRequirement>(
    {
      versionRequirement: s.optional(s.string()),
      dependencyType: s.optional(s.lazy(() => dependencyTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
