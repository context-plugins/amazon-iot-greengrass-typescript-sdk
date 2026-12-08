import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vendorGuidanceSchema, type VendorGuidance } from "./vendor-guidance.js";

export type ResolvedComponentVersion = {
  /** The ARN of the component version. */
  arn?: string;
  /** The name of the component. */
  componentName?: string;
  /** The version of the component. */
  componentVersion?: string;
  /** The recipe of the component version. */
  recipe?: string;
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
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolvedComponentVersionSchema: Schema<ResolvedComponentVersion> =
  s.object<ResolvedComponentVersion>(
    {
      arn: s.optional(s.string()),
      componentName: s.optional(s.string()),
      componentVersion: s.optional(s.string()),
      recipe: s.optional(s.string()),
      vendorGuidance: s.optional(s.lazy(() => vendorGuidanceSchema)),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
