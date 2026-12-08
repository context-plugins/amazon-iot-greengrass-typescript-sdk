import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localDeviceResourceDataSchema, type LocalDeviceResourceData } from "./local-device-resource-data.js";
import { localVolumeResourceDataSchema, type LocalVolumeResourceData } from "./local-volume-resource-data.js";
import {
  s3MachineLearningModelResourceDataSchema,
  type S3MachineLearningModelResourceData,
} from "./s3-machine-learning-model-resource-data.js";
import {
  sageMakerMachineLearningModelResourceDataSchema,
  type SageMakerMachineLearningModelResourceData,
} from "./sage-maker-machine-learning-model-resource-data.js";
import {
  secretsManagerSecretResourceDataSchema,
  type SecretsManagerSecretResourceData,
} from "./secrets-manager-secret-resource-data.js";

export type ResourceDataContainer = {
  localDeviceResourceData?: LocalDeviceResourceData;
  localVolumeResourceData?: LocalVolumeResourceData;
  s3MachineLearningModelResourceData?: S3MachineLearningModelResourceData;
  sageMakerMachineLearningModelResourceData?: SageMakerMachineLearningModelResourceData;
  secretsManagerSecretResourceData?: SecretsManagerSecretResourceData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDataContainerSchema: Schema<ResourceDataContainer> = s.object<ResourceDataContainer>(
  {
    localDeviceResourceData: s.optional(s.lazy(() => localDeviceResourceDataSchema)),
    localVolumeResourceData: s.optional(s.lazy(() => localVolumeResourceDataSchema)),
    s3MachineLearningModelResourceData: s.optional(s.lazy(() => s3MachineLearningModelResourceDataSchema)),
    sageMakerMachineLearningModelResourceData: s.optional(
      s.lazy(() => sageMakerMachineLearningModelResourceDataSchema),
    ),
    secretsManagerSecretResourceData: s.optional(s.lazy(() => secretsManagerSecretResourceDataSchema)),
    _keysMap: {
      localDeviceResourceData: "LocalDeviceResourceData",
      localVolumeResourceData: "LocalVolumeResourceData",
      s3MachineLearningModelResourceData: "S3MachineLearningModelResourceData",
      sageMakerMachineLearningModelResourceData: "SageMakerMachineLearningModelResourceData",
      secretsManagerSecretResourceData: "SecretsManagerSecretResourceData",
    },
  },
  { additionalProperties: s.json() },
);
