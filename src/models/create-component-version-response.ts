import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudComponentStatusSchema, type CloudComponentStatus } from "./cloud-component-status.js";

export type CreateComponentVersionResponse = {
  /** The ARN of the component version. */
  arn?: string;
  /** The name of the component. */
  componentName: string;
  /** The version of the component. */
  componentVersion: string;
  /** The time at which the component was created, expressed in ISO 8601 format. */
  creationTimestamp: Date;
  status: CloudComponentStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createComponentVersionResponseSchema: Schema<CreateComponentVersionResponse> =
  s.object<CreateComponentVersionResponse>(
    {
      arn: s.optional(s.string()),
      componentName: s.string(),
      componentVersion: s.string(),
      creationTimestamp: s.dateTime(),
      status: cloudComponentStatusSchema,
    },
    { additionalProperties: s.json() },
  );
