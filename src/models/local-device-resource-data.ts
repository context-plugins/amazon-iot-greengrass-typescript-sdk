import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupOwnerSettingSchema, type GroupOwnerSetting } from "./group-owner-setting.js";

export type LocalDeviceResourceData = {
  groupOwnerSetting?: GroupOwnerSetting;
  /**
   * The local absolute path of the device resource. The source path for a device resource can refer
   * only to a character device or block device under ''/dev''.
   */
  sourcePath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localDeviceResourceDataSchema: Schema<LocalDeviceResourceData> =
  s.object<LocalDeviceResourceData>(
    {
      groupOwnerSetting: s.optional(s.lazy(() => groupOwnerSettingSchema)),
      sourcePath: s.optional(s.string()),
      _keysMap: {
        groupOwnerSetting: "GroupOwnerSetting",
        sourcePath: "SourcePath",
      },
    },
    { additionalProperties: s.json() },
  );
