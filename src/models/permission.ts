import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The permissions that the Lambda function has to the resource. Can be one of ''rw'' (read/write)
 * or ''ro'' (read-only).
 */
export const Permission = {
  Ro: "ro",
  Rw: "rw",
} as const;
export type Permission = (typeof Permission)[keyof typeof Permission] | (string & {});

export const permissionSchema: EnumSchema<Permission> = s.enumOf<Permission>(Permission);
