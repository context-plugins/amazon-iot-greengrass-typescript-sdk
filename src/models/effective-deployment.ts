import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coreDeviceExecutionStatusSchema,
  type CoreDeviceExecutionStatus,
} from "./core-device-execution-status.js";
import {
  effectiveDeploymentStatusDetailsSchema,
  type EffectiveDeploymentStatusDetails,
} from "./effective-deployment-status-details.js";

export type EffectiveDeployment = {
  /** The ID of the deployment. */
  deploymentId: string;
  /** The name of the deployment. */
  deploymentName: string;
  /** The ID of the IoT job that applies the deployment to target devices. */
  iotJobId?: string;
  /** The ARN of the IoT job that applies the deployment to target devices. */
  iotJobArn?: string;
  /** The description of the deployment job. */
  description?: string;
  /** The ARN of the target IoT thing or thing group. */
  targetArn: string;
  /**
   * The status of the deployment job on the Greengrass core device. IN_PROGRESS – The deployment
   * job is running. QUEUED – The deployment job is in the job queue and waiting to run. FAILED –
   * The deployment failed. For more information, see the statusDetails field. COMPLETED – The
   * deployment to an IoT thing was completed successfully. TIMED_OUT – The deployment didn't
   * complete in the allotted time. CANCELED – The deployment was canceled by the user. REJECTED –
   * The deployment was rejected. For more information, see the statusDetails field. SUCCEEDED – The
   * deployment to an IoT thing group was complete
   */
  coreDeviceExecutionStatus: CoreDeviceExecutionStatus;
  /** The reason code for the update, if the job was updated. */
  reason?: string;
  /** The time at which the deployment was created, expressed in ISO 8601 format. */
  creationTimestamp: Date;
  /** The time at which the deployment job was last modified, expressed in ISO 8601 format. */
  modifiedTimestamp: Date;
  statusDetails?: EffectiveDeploymentStatusDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const effectiveDeploymentSchema: Schema<EffectiveDeployment> = s.object<EffectiveDeployment>(
  {
    deploymentId: s.string(),
    deploymentName: s.string(),
    iotJobId: s.optional(s.string()),
    iotJobArn: s.optional(s.string()),
    description: s.optional(s.string()),
    targetArn: s.string(),
    coreDeviceExecutionStatus: coreDeviceExecutionStatusSchema,
    reason: s.optional(s.string()),
    creationTimestamp: s.dateTime(),
    modifiedTimestamp: s.dateTime(),
    statusDetails: s.optional(s.lazy(() => effectiveDeploymentStatusDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
