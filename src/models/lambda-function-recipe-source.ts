import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  componentDependencyRequirementSchema,
  type ComponentDependencyRequirement,
} from "./component-dependency-requirement.js";
import { componentPlatformSchema, type ComponentPlatform } from "./component-platform.js";
import {
  lambdaExecutionParametersSchema,
  type LambdaExecutionParameters,
} from "./lambda-execution-parameters.js";

export type LambdaFunctionRecipeSource = {
  /**
   * The ARN of the Lambda function. The ARN must include the version of the function to import. You
   * can't use version aliases like $LATEST.
   */
  lambdaArn: string;
  /** The name of the component. Defaults to the name of the Lambda function. */
  componentName?: string;
  /**
   * The version of the component. Defaults to the version of the Lambda function as a semantic
   * version. For example, if your function version is 3, the component version becomes 3.0.0.
   */
  componentVersion?: string;
  /** The platforms that the component version supports. */
  componentPlatforms?: ComponentPlatform[];
  /** The component versions on which this Lambda function component depends. */
  componentDependencies?: Record<string, ComponentDependencyRequirement>;
  componentLambdaParameters?: LambdaExecutionParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionRecipeSourceSchema: Schema<LambdaFunctionRecipeSource> =
  s.object<LambdaFunctionRecipeSource>(
    {
      lambdaArn: s.string(),
      componentName: s.optional(s.string()),
      componentVersion: s.optional(s.string()),
      componentPlatforms: s.optional(s.array(s.lazy(() => componentPlatformSchema))),
      componentDependencies: s.optional(
        s.record(
          s.string(),
          s.lazy(() => componentDependencyRequirementSchema),
        ),
      ),
      componentLambdaParameters: s.optional(s.lazy(() => lambdaExecutionParametersSchema)),
    },
    { additionalProperties: s.json() },
  );
