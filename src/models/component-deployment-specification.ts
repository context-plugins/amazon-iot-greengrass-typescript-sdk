import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  componentConfigurationUpdateSchema,
  type ComponentConfigurationUpdate,
} from "./component-configuration-update.js";
import { componentRunWithSchema, type ComponentRunWith } from "./component-run-with.js";

export type ComponentDeploymentSpecification = {
  /** The version of the component. */
  componentVersion: string;
  configurationUpdate?: ComponentConfigurationUpdate;
  runWith?: ComponentRunWith;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentDeploymentSpecificationSchema: Schema<ComponentDeploymentSpecification> =
  s.object<ComponentDeploymentSpecification>(
    {
      componentVersion: s.string(),
      configurationUpdate: s.optional(s.lazy(() => componentConfigurationUpdateSchema)),
      runWith: s.optional(s.lazy(() => componentRunWithSchema)),
    },
    { additionalProperties: s.json() },
  );
