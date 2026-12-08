import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSchema, type Permission } from "./permission.js";

export type ResourceAccessPolicy = {
  /**
   * The permissions that the Lambda function has to the resource. Can be one of ''rw'' (read/write)
   * or ''ro'' (read-only).
   */
  permission?: Permission;
  /**
   * The ID of the resource. (This ID is assigned to the resource when you create the resource
   * definiton.)
   */
  resourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceAccessPolicySchema: Schema<ResourceAccessPolicy> = s.object<ResourceAccessPolicy>(
  {
    permission: s.optional(s.lazy(() => permissionSchema)),
    resourceId: s.string(),
    _keysMap: {
      permission: "Permission",
      resourceId: "ResourceId",
    },
  },
  { additionalProperties: s.json() },
);
