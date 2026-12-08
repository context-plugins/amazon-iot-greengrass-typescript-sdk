import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecycleStateSchema, type LifecycleState } from "./lifecycle-state.js";

export type InstalledComponent = {
  /** The name of the component. */
  componentName?: string;
  /** The version of the component. */
  componentVersion?: string;
  /** The lifecycle state of the component. */
  lifecycleState?: LifecycleState;
  /**
   * A detailed response about the lifecycle state of the component that explains the reason why a
   * component has an error or is broken.
   */
  lifecycleStateDetails?: string;
  /** Whether or not the component is a root component. */
  isRoot?: boolean;
  /**
   * The status of how current the data is. This response is based off of component state changes.
   * The status reflects component disruptions and deployments. If a component only sees a
   * configuration update during a deployment, it might not undergo a state change and this status
   * would not be updated.
   */
  lastStatusChangeTimestamp?: Date;
  /**
   * The last time the Greengrass core device sent a message containing a component's state to the
   * Amazon Web Services Cloud. A component does not need to see a state change for this field to
   * update.
   */
  lastReportedTimestamp?: Date;
  /**
   * The most recent deployment source that brought the component to the Greengrass core device. For
   * a thing group deployment or thing deployment, the source will be the ID of the last deployment
   * that contained the component. For local deployments it will be LOCAL. Any deployment will
   * attempt to reinstall currently broken components on the device, which will update the last
   * installation source.
   */
  lastInstallationSource?: string;
  /**
   * The status codes that indicate the reason for failure whenever the lifecycleState has an error
   * or is in a broken state. Greengrass nucleus v2.8.0 or later is required to get an accurate
   * lifecycleStatusCodes response. This response can be inaccurate in earlier Greengrass nucleus
   * versions.
   */
  lifecycleStatusCodes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const installedComponentSchema: Schema<InstalledComponent> = s.object<InstalledComponent>(
  {
    componentName: s.optional(s.string()),
    componentVersion: s.optional(s.string()),
    lifecycleState: s.optional(s.lazy(() => lifecycleStateSchema)),
    lifecycleStateDetails: s.optional(s.string()),
    isRoot: s.optional(s.boolean()),
    lastStatusChangeTimestamp: s.optional(s.dateTime()),
    lastReportedTimestamp: s.optional(s.dateTime()),
    lastInstallationSource: s.optional(s.string()),
    lifecycleStatusCodes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
