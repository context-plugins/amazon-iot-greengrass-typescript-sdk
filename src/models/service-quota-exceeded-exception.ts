import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededException = {
  message: string;
  /** The ID of the resource that exceeds the service quota. */
  resourceId?: string;
  /** The type of the resource that exceeds the service quota. */
  resourceType?: string;
  /** The code for the quota in Service Quotas. */
  quotaCode: string;
  /** The code for the service in Service Quotas. */
  serviceCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionSchema: Schema<ServiceQuotaExceededException> =
  s.object<ServiceQuotaExceededException>(
    {
      message: s.string(),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      quotaCode: s.string(),
      serviceCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
