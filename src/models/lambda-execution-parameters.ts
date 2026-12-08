import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputPayloadEncodingTypeSchema,
  type InputPayloadEncodingType,
} from "./input-payload-encoding-type.js";
import { lambdaEventSourceSchema, type LambdaEventSource } from "./lambda-event-source.js";
import {
  lambdaLinuxProcessParamsSchema,
  type LambdaLinuxProcessParams,
} from "./lambda-linux-process-params.js";

export type LambdaExecutionParameters = {
  /**
   * The list of event sources to which to subscribe to receive work messages. The Lambda function
   * runs when it receives a message from an event source. You can subscribe this function to local
   * publish/subscribe messages and Amazon Web Services IoT Core MQTT messages.
   */
  eventSources?: LambdaEventSource[];
  /**
   * The maximum size of the message queue for the Lambda function component. The IoT Greengrass
   * core stores messages in a FIFO (first-in-first-out) queue until it can run the Lambda function
   * to consume each message.
   */
  maxQueueSize?: number;
  /** The maximum number of instances that a non-pinned Lambda function can run at the same time. */
  maxInstancesCount?: number;
  /**
   * The maximum amount of time in seconds that a non-pinned Lambda function can idle before the IoT
   * Greengrass Core software stops its process.
   */
  maxIdleTimeInSeconds?: number;
  /** The maximum amount of time in seconds that the Lambda function can process a work item. */
  timeoutInSeconds?: number;
  /**
   * The interval in seconds at which a pinned (also known as long-lived) Lambda function component
   * sends status updates to the Lambda manager component.
   */
  statusTimeoutInSeconds?: number;
  /**
   * Whether or not the Lambda function is pinned, or long-lived. A pinned Lambda function starts
   * when IoT Greengrass starts and keeps running in its own container. A non-pinned Lambda function
   * starts only when it receives a work item and exists after it idles for maxIdleTimeInSeconds. If
   * the function has multiple work items, the IoT Greengrass Core software creates multiple
   * instances of the function. Default: true
   */
  pinned?: boolean;
  /** The encoding type that the Lambda function supports. Default: json */
  inputPayloadEncodingType?: InputPayloadEncodingType;
  /** The list of arguments to pass to the Lambda function when it runs. */
  execArgs?: string[];
  /** The map of environment variables that are available to the Lambda function when it runs. */
  environmentVariables?: Record<string, string>;
  linuxProcessParams?: LambdaLinuxProcessParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaExecutionParametersSchema: Schema<LambdaExecutionParameters> =
  s.object<LambdaExecutionParameters>(
    {
      eventSources: s.optional(s.array(s.lazy(() => lambdaEventSourceSchema))),
      maxQueueSize: s.optional(s.int()),
      maxInstancesCount: s.optional(s.int()),
      maxIdleTimeInSeconds: s.optional(s.int()),
      timeoutInSeconds: s.optional(s.int()),
      statusTimeoutInSeconds: s.optional(s.int()),
      pinned: s.optional(s.boolean()),
      inputPayloadEncodingType: s.optional(s.lazy(() => inputPayloadEncodingTypeSchema)),
      execArgs: s.optional(s.array(s.string())),
      environmentVariables: s.optional(s.record(s.string(), s.string())),
      linuxProcessParams: s.optional(s.lazy(() => lambdaLinuxProcessParamsSchema)),
    },
    { additionalProperties: s.json() },
  );
