import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentLatestVersionSchema, type ComponentLatestVersion } from "./component-latest-version.js";

export type Component = {
  /** The ARN of the component version. */
  arn?: string;
  /** The name of the component. */
  componentName?: string;
  latestVersion?: ComponentLatestVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentSchema: Schema<Component> = s.object<Component>(
  {
    arn: s.optional(s.string()),
    componentName: s.optional(s.string()),
    latestVersion: s.optional(s.lazy(() => componentLatestVersionSchema)),
  },
  { additionalProperties: s.json() },
);
