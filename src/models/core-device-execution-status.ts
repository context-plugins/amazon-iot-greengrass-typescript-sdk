import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the deployment job on the Greengrass core device. IN_PROGRESS – The deployment job
 * is running. QUEUED – The deployment job is in the job queue and waiting to run. FAILED – The
 * deployment failed. For more information, see the statusDetails field. COMPLETED – The deployment
 * to an IoT thing was completed successfully. TIMED_OUT – The deployment didn't complete in the
 * allotted time. CANCELED – The deployment was canceled by the user. REJECTED – The deployment was
 * rejected. For more information, see the statusDetails field. SUCCEEDED – The deployment to an IoT
 * thing group was complete
 */
export const CoreDeviceExecutionStatus = {
  InProgress: "IN_PROGRESS",
  Queued: "QUEUED",
  Failed: "FAILED",
  Completed: "COMPLETED",
  TimedOut: "TIMED_OUT",
  Canceled: "CANCELED",
  Rejected: "REJECTED",
  Succeeded: "SUCCEEDED",
} as const;
export type CoreDeviceExecutionStatus =
  | (typeof CoreDeviceExecutionStatus)[keyof typeof CoreDeviceExecutionStatus]
  | (string & {});

export const coreDeviceExecutionStatusSchema: EnumSchema<CoreDeviceExecutionStatus> =
  s.enumOf<CoreDeviceExecutionStatus>(CoreDeviceExecutionStatus);
