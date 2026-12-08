import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The vendor guidance state for the component version. This state indicates whether the component
 * version has any issues that you should consider before you deploy it. The vendor guidance state
 * can be: ACTIVE – This component version is available and recommended for use. DISCONTINUED – This
 * component version has been discontinued by its publisher. You can deploy this component version,
 * but we recommend that you use a different version of this component. DELETED – This component
 * version has been deleted by its publisher, so you can't deploy it. If you have any existing
 * deployments that specify th
 */
export const VendorGuidance = {
  Active: "ACTIVE",
  Discontinued: "DISCONTINUED",
  Deleted: "DELETED",
} as const;
export type VendorGuidance = (typeof VendorGuidance)[keyof typeof VendorGuidance] | (string & {});

export const vendorGuidanceSchema: EnumSchema<VendorGuidance> = s.enumOf<VendorGuidance>(VendorGuidance);
