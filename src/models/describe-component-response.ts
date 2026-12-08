import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudComponentStatusSchema, type CloudComponentStatus } from "./cloud-component-status.js";
import { componentPlatformSchema, type ComponentPlatform } from "./component-platform.js";

export type DescribeComponentResponse = {
  /** The ARN of the component version. */
  arn?: string;
  /** The name of the component. */
  componentName?: string;
  /** The version of the component. */
  componentVersion?: string;
  /** The time at which the component was created, expressed in ISO 8601 format. */
  creationTimestamp?: Date;
  /** The publisher of the component version. */
  publisher?: string;
  /** The description of the component version. */
  description?: string;
  status?: CloudComponentStatus;
  /** The platforms that the component version supports. */
  platforms?: ComponentPlatform[];
  /**
   * A list of key-value pairs that contain metadata for the resource. For more information, see Tag
   * your resources in the IoT Greengrass V2 Developer Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComponentResponseSchema: Schema<DescribeComponentResponse> =
  s.object<DescribeComponentResponse>(
    {
      arn: s.optional(s.string()),
      componentName: s.optional(s.string()),
      componentVersion: s.optional(s.string()),
      creationTimestamp: s.optional(s.dateTime()),
      publisher: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => cloudComponentStatusSchema)),
      platforms: s.optional(s.array(s.lazy(() => componentPlatformSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
