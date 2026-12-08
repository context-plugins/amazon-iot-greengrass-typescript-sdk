import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceDownloadOwnerSettingSchema,
  type ResourceDownloadOwnerSetting,
} from "./resource-download-owner-setting.js";

export type S3MachineLearningModelResourceData = {
  /** The absolute local path of the resource inside the Lambda environment. */
  destinationPath?: string;
  ownerSetting?: ResourceDownloadOwnerSetting;
  /**
   * The URI of the source model in an S3 bucket. The model package must be in tar.gz or .zip
   * format.
   */
  s3Uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3MachineLearningModelResourceDataSchema: Schema<S3MachineLearningModelResourceData> =
  s.object<S3MachineLearningModelResourceData>(
    {
      destinationPath: s.optional(s.string()),
      ownerSetting: s.optional(s.lazy(() => resourceDownloadOwnerSettingSchema)),
      s3Uri: s.optional(s.string()),
      _keysMap: {
        destinationPath: "DestinationPath",
        ownerSetting: "OwnerSetting",
        s3Uri: "S3Uri",
      },
    },
    { additionalProperties: s.json() },
  );
