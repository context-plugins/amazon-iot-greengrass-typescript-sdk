import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceDownloadOwnerSettingSchema,
  type ResourceDownloadOwnerSetting,
} from "./resource-download-owner-setting.js";

export type SageMakerMachineLearningModelResourceData = {
  /** The absolute local path of the resource inside the Lambda environment. */
  destinationPath?: string;
  ownerSetting?: ResourceDownloadOwnerSetting;
  /** The ARN of the Amazon SageMaker training job that represents the source model. */
  sageMakerJobArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sageMakerMachineLearningModelResourceDataSchema: Schema<SageMakerMachineLearningModelResourceData> =
  s.object<SageMakerMachineLearningModelResourceData>(
    {
      destinationPath: s.optional(s.string()),
      ownerSetting: s.optional(s.lazy(() => resourceDownloadOwnerSettingSchema)),
      sageMakerJobArn: s.optional(s.string()),
      _keysMap: {
        destinationPath: "DestinationPath",
        ownerSetting: "OwnerSetting",
        sageMakerJobArn: "SageMakerJobArn",
      },
    },
    { additionalProperties: s.json() },
  );
