import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComponentVersionListItem = {
  /** The name of the component. */
  componentName?: string;
  /** The version of the component. */
  componentVersion?: string;
  /** The ARN of the component version. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentVersionListItemSchema: Schema<ComponentVersionListItem> =
  s.object<ComponentVersionListItem>(
    {
      componentName: s.optional(s.string()),
      componentVersion: s.optional(s.string()),
      arn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
