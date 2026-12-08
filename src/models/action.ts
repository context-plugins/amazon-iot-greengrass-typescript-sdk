import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether or not to notify components and wait for components to become safe to update. Choose from
 * the following options: NOTIFY_COMPONENTS – The deployment notifies each component before it stops
 * and updates that component. Components can use the SubscribeToComponentUpdates IPC operation to
 * receive these notifications. Then, components can respond with the DeferComponentUpdate IPC
 * operation. For more information, see Create deployments in the IoT Greengrass V2 Developer Guide.
 * SKIP_NOTIFY_COMPONENTS – The deployment doesn't notify components or wait for them to be safe to
 * update. Default: NOTI
 */
export const Action = {
  NotifyComponents: "NOTIFY_COMPONENTS",
  SkipNotifyComponents: "SKIP_NOTIFY_COMPONENTS",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
