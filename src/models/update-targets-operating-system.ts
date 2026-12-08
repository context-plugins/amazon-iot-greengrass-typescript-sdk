import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UpdateTargetsOperatingSystem = {
  Ubuntu: "ubuntu",
  Raspbian: "raspbian",
  AmazonLinux: "amazon_linux",
  Openwrt: "openwrt",
} as const;
export type UpdateTargetsOperatingSystem =
  | (typeof UpdateTargetsOperatingSystem)[keyof typeof UpdateTargetsOperatingSystem]
  | (string & {});

export const updateTargetsOperatingSystemSchema: EnumSchema<UpdateTargetsOperatingSystem> =
  s.enumOf<UpdateTargetsOperatingSystem>(UpdateTargetsOperatingSystem);
