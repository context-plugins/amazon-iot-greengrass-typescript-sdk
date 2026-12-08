import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupPermissionSchema, type GroupPermission } from "./group-permission.js";

export type ResourceDownloadOwnerSetting = {
  /**
   * The group owner of the resource. This is the name of an existing Linux OS group on the system
   * or a GID. The group's permissions are added to the Lambda process.
   */
  groupOwner: string;
  /**
   * The permissions that the group owner has to the resource. Valid values are ''rw'' (read/write)
   * or ''ro'' (read-only).
   */
  groupPermission: GroupPermission;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDownloadOwnerSettingSchema: Schema<ResourceDownloadOwnerSetting> =
  s.object<ResourceDownloadOwnerSetting>(
    {
      groupOwner: s.string(),
      groupPermission: groupPermissionSchema,
      _keysMap: {
        groupOwner: "GroupOwner",
        groupPermission: "GroupPermission",
      },
    },
    { additionalProperties: s.json() },
  );
