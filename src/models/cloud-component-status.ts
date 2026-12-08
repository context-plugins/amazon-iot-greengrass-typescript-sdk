import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentStateSchema, type ComponentState } from "./component-state.js";
import { vendorGuidanceSchema, type VendorGuidance } from "./vendor-guidance.js";

export type CloudComponentStatus = {
  /** The state of the component version. */
  componentState?: ComponentState;
  /**
   * A message that communicates details, such as errors, about the status of the component version.
   */
  message?: string;
  /**
   * A dictionary of errors that communicate why the component version is in an error state. For
   * example, if IoT Greengrass can't access an artifact for the component version, then errors
   * contains the artifact's URI as a key, and the error message as the value for that key.
   */
  errors?: Record<string, string>;
  /**
   * The vendor guidance state for the component version. This state indicates whether the component
   * version has any issues that you should consider before you deploy it. The vendor guidance state
   * can be: ACTIVE – This component version is available and recommended for use. DISCONTINUED –
   * This component version has been discontinued by its publisher. You can deploy this component
   * version, but we recommend that you use a different version of this component. DELETED – This
   * component version has been deleted by its publisher, so you can't deploy it. If you have any
   * existing deployments that specify th
   */
  vendorGuidance?: VendorGuidance;
  /**
   * A message that communicates details about the vendor guidance state of the component version.
   * This message communicates why a component version is discontinued or deleted.
   */
  vendorGuidanceMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudComponentStatusSchema: Schema<CloudComponentStatus> = s.object<CloudComponentStatus>(
  {
    componentState: s.optional(s.lazy(() => componentStateSchema)),
    message: s.optional(s.string()),
    errors: s.optional(s.record(s.string(), s.string())),
    vendorGuidance: s.optional(s.lazy(() => vendorGuidanceSchema)),
    vendorGuidanceMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
