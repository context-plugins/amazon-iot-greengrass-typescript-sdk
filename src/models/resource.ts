import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceDataContainerSchema, type ResourceDataContainer } from "./resource-data-container.js";

export type Resource = {
  /**
   * The resource ID, used to refer to a resource in the Lambda function configuration. Max length
   * is 128 characters with pattern ''[a-zA-Z0-9:_-]+''. This must be unique within a Greengrass
   * group.
   */
  id: string;
  /**
   * The descriptive resource name, which is displayed on the AWS IoT Greengrass console. Max length
   * 128 characters with pattern ''[a-zA-Z0-9:_-]+''. This must be unique within a Greengrass group.
   */
  name: string;
  resourceDataContainer: ResourceDataContainer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    id: s.string(),
    name: s.string(),
    resourceDataContainer: resourceDataContainerSchema,
    _keysMap: {
      id: "Id",
      name: "Name",
      resourceDataContainer: "ResourceDataContainer",
    },
  },
  { additionalProperties: s.json() },
);
