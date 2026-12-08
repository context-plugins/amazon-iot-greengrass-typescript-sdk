import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type DeploymentComponentUpdatePolicy = {
  /**
   * The amount of time in seconds that each component on a device has to report that it's safe to
   * update. If the component waits for longer than this timeout, then the deployment proceeds on
   * the device. Default: 60
   */
  timeoutInSeconds?: number;
  /**
   * Whether or not to notify components and wait for components to become safe to update. Choose
   * from the following options: NOTIFY_COMPONENTS – The deployment notifies each component before
   * it stops and updates that component. Components can use the SubscribeToComponentUpdates IPC
   * operation to receive these notifications. Then, components can respond with the
   * DeferComponentUpdate IPC operation. For more information, see Create deployments in the IoT
   * Greengrass V2 Developer Guide. SKIP_NOTIFY_COMPONENTS – The deployment doesn't notify
   * components or wait for them to be safe to update. Default: NOTI
   */
  action?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentComponentUpdatePolicySchema: Schema<DeploymentComponentUpdatePolicy> =
  s.object<DeploymentComponentUpdatePolicy>(
    {
      timeoutInSeconds: s.optional(s.int()),
      action: s.optional(s.lazy(() => actionSchema)),
    },
    { additionalProperties: s.json() },
  );
