import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupOwnerSettingSchema, type GroupOwnerSetting } from "./group-owner-setting.js";

export type LocalVolumeResourceData = {
  /** The absolute local path of the resource inside the Lambda environment. */
  destinationPath?: string;
  groupOwnerSetting?: GroupOwnerSetting;
  /**
   * The local absolute path of the volume resource on the host. The source path for a volume
   * resource type cannot start with ''/sys''.
   */
  sourcePath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localVolumeResourceDataSchema: Schema<LocalVolumeResourceData> =
  s.object<LocalVolumeResourceData>(
    {
      destinationPath: s.optional(s.string()),
      groupOwnerSetting: s.optional(s.lazy(() => groupOwnerSettingSchema)),
      sourcePath: s.optional(s.string()),
      _keysMap: {
        destinationPath: "DestinationPath",
        groupOwnerSetting: "GroupOwnerSetting",
        sourcePath: "SourcePath",
      },
    },
    { additionalProperties: s.json() },
  );
