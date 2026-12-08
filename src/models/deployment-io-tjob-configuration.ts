import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ioTJobAbortConfigSchema, type IoTJobAbortConfig } from "./io-tjob-abort-config.js";
import {
  ioTJobExecutionsRolloutConfigSchema,
  type IoTJobExecutionsRolloutConfig,
} from "./io-tjob-executions-rollout-config.js";
import { ioTJobTimeoutConfigSchema, type IoTJobTimeoutConfig } from "./io-tjob-timeout-config.js";

export type DeploymentIoTJobConfiguration = {
  jobExecutionsRolloutConfig?: IoTJobExecutionsRolloutConfig;
  abortConfig?: IoTJobAbortConfig;
  timeoutConfig?: IoTJobTimeoutConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentIoTJobConfigurationSchema: Schema<DeploymentIoTJobConfiguration> =
  s.object<DeploymentIoTJobConfiguration>(
    {
      jobExecutionsRolloutConfig: s.optional(s.lazy(() => ioTJobExecutionsRolloutConfigSchema)),
      abortConfig: s.optional(s.lazy(() => ioTJobAbortConfigSchema)),
      timeoutConfig: s.optional(s.lazy(() => ioTJobTimeoutConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
