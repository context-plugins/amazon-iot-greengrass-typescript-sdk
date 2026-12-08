import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The permissions that the group owner has to the resource. Valid values are ''rw'' (read/write) or
 * ''ro'' (read-only).
 */
export const GroupPermission = {
  Ro: "ro",
  Rw: "rw",
} as const;
export type GroupPermission = (typeof GroupPermission)[keyof typeof GroupPermission] | (string & {});

export const groupPermissionSchema: EnumSchema<GroupPermission> = s.enumOf<GroupPermission>(GroupPermission);
