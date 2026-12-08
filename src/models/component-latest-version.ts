import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentPlatformSchema, type ComponentPlatform } from "./component-platform.js";

export type ComponentLatestVersion = {
  /** The ARN of the component version. */
  arn?: string;
  /** The version of the component. */
  componentVersion?: string;
  /** The time at which the component was created, expressed in ISO 8601 format. */
  creationTimestamp?: Date;
  /** The description of the component version. */
  description?: string;
  /** The publisher of the component version. */
  publisher?: string;
  /** The platforms that the component version supports. */
  platforms?: ComponentPlatform[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentLatestVersionSchema: Schema<ComponentLatestVersion> = s.object<ComponentLatestVersion>(
  {
    arn: s.optional(s.string()),
    componentVersion: s.optional(s.string()),
    creationTimestamp: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    publisher: s.optional(s.string()),
    platforms: s.optional(s.array(s.lazy(() => componentPlatformSchema))),
  },
  { additionalProperties: s.json() },
);
