import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupOwnerSetting = {
  /**
   * If true, AWS IoT Greengrass automatically adds the specified Linux OS group owner of the
   * resource to the Lambda process privileges. Thus the Lambda process will have the file access
   * permissions of the added Linux group.
   */
  autoAddGroupOwner?: boolean;
  /**
   * The name of the Linux OS group whose privileges will be added to the Lambda process. This field
   * is optional.
   */
  groupOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupOwnerSettingSchema: Schema<GroupOwnerSetting> = s.object<GroupOwnerSetting>(
  {
    autoAddGroupOwner: s.optional(s.boolean()),
    groupOwner: s.optional(s.string()),
    _keysMap: {
      autoAddGroupOwner: "AutoAddGroupOwner",
      groupOwner: "GroupOwner",
    },
  },
  { additionalProperties: s.json() },
);
