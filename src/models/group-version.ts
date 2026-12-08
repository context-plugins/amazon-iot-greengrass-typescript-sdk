import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupVersion = {
  /** The ARN of the connector definition version for this group. */
  connectorDefinitionVersionArn?: string;
  /** The ARN of the core definition version for this group. */
  coreDefinitionVersionArn?: string;
  /** The ARN of the device definition version for this group. */
  deviceDefinitionVersionArn?: string;
  /** The ARN of the function definition version for this group. */
  functionDefinitionVersionArn?: string;
  /** The ARN of the logger definition version for this group. */
  loggerDefinitionVersionArn?: string;
  /** The ARN of the resource definition version for this group. */
  resourceDefinitionVersionArn?: string;
  /** The ARN of the subscription definition version for this group. */
  subscriptionDefinitionVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupVersionSchema: Schema<GroupVersion> = s.object<GroupVersion>(
  {
    connectorDefinitionVersionArn: s.optional(s.string()),
    coreDefinitionVersionArn: s.optional(s.string()),
    deviceDefinitionVersionArn: s.optional(s.string()),
    functionDefinitionVersionArn: s.optional(s.string()),
    loggerDefinitionVersionArn: s.optional(s.string()),
    resourceDefinitionVersionArn: s.optional(s.string()),
    subscriptionDefinitionVersionArn: s.optional(s.string()),
    _keysMap: {
      connectorDefinitionVersionArn: "ConnectorDefinitionVersionArn",
      coreDefinitionVersionArn: "CoreDefinitionVersionArn",
      deviceDefinitionVersionArn: "DeviceDefinitionVersionArn",
      functionDefinitionVersionArn: "FunctionDefinitionVersionArn",
      loggerDefinitionVersionArn: "LoggerDefinitionVersionArn",
      resourceDefinitionVersionArn: "ResourceDefinitionVersionArn",
      subscriptionDefinitionVersionArn: "SubscriptionDefinitionVersionArn",
    },
  },
  { additionalProperties: s.json() },
);
