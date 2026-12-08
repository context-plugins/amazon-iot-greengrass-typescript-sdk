import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  connectorDefinitionVersionSchema,
  type ConnectorDefinitionVersion,
} from "../models/connector-definition-version.js";
import {
  coreDefinitionVersionSchema,
  type CoreDefinitionVersion,
} from "../models/core-definition-version.js";
import {
  createConnectorDefinitionVersionResponseSchema,
  type CreateConnectorDefinitionVersionResponse,
} from "../models/create-connector-definition-version-response.js";
import {
  createCoreDefinitionVersionResponseSchema,
  type CreateCoreDefinitionVersionResponse,
} from "../models/create-core-definition-version-response.js";
import {
  createDeviceDefinitionVersionResponseSchema,
  type CreateDeviceDefinitionVersionResponse,
} from "../models/create-device-definition-version-response.js";
import {
  createFunctionDefinitionVersionResponseSchema,
  type CreateFunctionDefinitionVersionResponse,
} from "../models/create-function-definition-version-response.js";
import {
  createGroupVersionResponseSchema,
  type CreateGroupVersionResponse,
} from "../models/create-group-version-response.js";
import {
  createLoggerDefinitionVersionResponseSchema,
  type CreateLoggerDefinitionVersionResponse,
} from "../models/create-logger-definition-version-response.js";
import {
  createResourceDefinitionVersionResponseSchema,
  type CreateResourceDefinitionVersionResponse,
} from "../models/create-resource-definition-version-response.js";
import {
  createSubscriptionDefinitionVersionResponseSchema,
  type CreateSubscriptionDefinitionVersionResponse,
} from "../models/create-subscription-definition-version-response.js";
import {
  deviceDefinitionVersionSchema,
  type DeviceDefinitionVersion,
} from "../models/device-definition-version.js";
import {
  functionDefinitionVersionSchema,
  type FunctionDefinitionVersion,
} from "../models/function-definition-version.js";
import {
  getConnectorDefinitionVersionResponseSchema,
  type GetConnectorDefinitionVersionResponse,
} from "../models/get-connector-definition-version-response.js";
import {
  getCoreDefinitionVersionResponseSchema,
  type GetCoreDefinitionVersionResponse,
} from "../models/get-core-definition-version-response.js";
import {
  getDeviceDefinitionVersionResponseSchema,
  type GetDeviceDefinitionVersionResponse,
} from "../models/get-device-definition-version-response.js";
import {
  getFunctionDefinitionVersionResponseSchema,
  type GetFunctionDefinitionVersionResponse,
} from "../models/get-function-definition-version-response.js";
import {
  getGroupVersionResponseSchema,
  type GetGroupVersionResponse,
} from "../models/get-group-version-response.js";
import {
  getLoggerDefinitionVersionResponseSchema,
  type GetLoggerDefinitionVersionResponse,
} from "../models/get-logger-definition-version-response.js";
import {
  getResourceDefinitionVersionResponseSchema,
  type GetResourceDefinitionVersionResponse,
} from "../models/get-resource-definition-version-response.js";
import {
  getSubscriptionDefinitionVersionResponseSchema,
  type GetSubscriptionDefinitionVersionResponse,
} from "../models/get-subscription-definition-version-response.js";
import { groupVersionSchema, type GroupVersion } from "../models/group-version.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listComponentVersionsResponseSchema,
  type ListComponentVersionsResponse,
} from "../models/list-component-versions-response.js";
import {
  listConnectorDefinitionVersionsResponseSchema,
  type ListConnectorDefinitionVersionsResponse,
} from "../models/list-connector-definition-versions-response.js";
import {
  listCoreDefinitionVersionsResponseSchema,
  type ListCoreDefinitionVersionsResponse,
} from "../models/list-core-definition-versions-response.js";
import {
  listDeviceDefinitionVersionsResponseSchema,
  type ListDeviceDefinitionVersionsResponse,
} from "../models/list-device-definition-versions-response.js";
import {
  listFunctionDefinitionVersionsResponseSchema,
  type ListFunctionDefinitionVersionsResponse,
} from "../models/list-function-definition-versions-response.js";
import {
  listGroupVersionsResponseSchema,
  type ListGroupVersionsResponse,
} from "../models/list-group-versions-response.js";
import {
  listLoggerDefinitionVersionsResponseSchema,
  type ListLoggerDefinitionVersionsResponse,
} from "../models/list-logger-definition-versions-response.js";
import {
  listResourceDefinitionVersionsResponseSchema,
  type ListResourceDefinitionVersionsResponse,
} from "../models/list-resource-definition-versions-response.js";
import {
  listSubscriptionDefinitionVersionsResponseSchema,
  type ListSubscriptionDefinitionVersionsResponse,
} from "../models/list-subscription-definition-versions-response.js";
import {
  loggerDefinitionVersionSchema,
  type LoggerDefinitionVersion,
} from "../models/logger-definition-version.js";
import {
  resourceDefinitionVersionSchema,
  type ResourceDefinitionVersion,
} from "../models/resource-definition-version.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  subscriptionDefinitionVersionSchema,
  type SubscriptionDefinitionVersion,
} from "../models/subscription-definition-version.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Versions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Connector Definition Version
   *
   * @remarks
   * Creates a version of a connector definition which has already been defined.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateConnectorDefinitionVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConnectorDefinitionVersion(
    request: Versions.CreateConnectorDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateConnectorDefinitionVersionResponse, Versions.CreateConnectorDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/connectors/{ConnectorDefinitionId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ConnectorDefinitionId", value: request.connectorDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => connectorDefinitionVersionSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConnectorDefinitionVersionResponseSchema },
        errorFactory: Versions.CreateConnectorDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Create Core Definition Version
   *
   * @remarks
   * Creates a version of a core definition that has already been defined. Greengrass groups must
   * each contain exactly one Greengrass core.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateCoreDefinitionVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCoreDefinitionVersion(
    request: Versions.CreateCoreDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateCoreDefinitionVersionResponse, Versions.CreateCoreDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/definition/cores/{CoreDefinitionId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreDefinitionId", value: request.coreDefinitionId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => coreDefinitionVersionSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCoreDefinitionVersionResponseSchema },
        errorFactory: Versions.CreateCoreDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Create Device Definition Version
   *
   * @remarks
   * Creates a version of a device definition that has already been defined.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateDeviceDefinitionVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDeviceDefinitionVersion(
    request: Versions.CreateDeviceDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDeviceDefinitionVersionResponse, Versions.CreateDeviceDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/definition/devices/{DeviceDefinitionId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DeviceDefinitionId", value: request.deviceDefinitionId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deviceDefinitionVersionSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDeviceDefinitionVersionResponseSchema },
        errorFactory: Versions.CreateDeviceDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Create Function Definition Version
   *
   * @remarks
   * Creates a version of a Lambda function definition that has already been defined.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateFunctionDefinitionVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFunctionDefinitionVersion(
    request: Versions.CreateFunctionDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateFunctionDefinitionVersionResponse, Versions.CreateFunctionDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/functions/{FunctionDefinitionId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FunctionDefinitionId", value: request.functionDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => functionDefinitionVersionSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFunctionDefinitionVersionResponseSchema },
        errorFactory: Versions.CreateFunctionDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Create Group Version
   *
   * @remarks
   * Creates a version of a group which has already been defined.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateGroupVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGroupVersion(
    request: Versions.CreateGroupVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateGroupVersionResponse, Versions.CreateGroupVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => groupVersionSchema)) },
      },
      {
        success: { kind: "json", schema: createGroupVersionResponseSchema },
        errorFactory: Versions.CreateGroupVersionError,
      },
      options,
    );
  }

  /**
   * Create Logger Definition Version
   *
   * @remarks
   * Creates a version of a logger definition that has already been defined.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateLoggerDefinitionVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLoggerDefinitionVersion(
    request: Versions.CreateLoggerDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateLoggerDefinitionVersionResponse, Versions.CreateLoggerDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/definition/loggers/{LoggerDefinitionId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "LoggerDefinitionId", value: request.loggerDefinitionId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => loggerDefinitionVersionSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLoggerDefinitionVersionResponseSchema },
        errorFactory: Versions.CreateLoggerDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Create Resource Definition Version
   *
   * @remarks
   * Creates a version of a resource definition that has already been defined.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateResourceDefinitionVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createResourceDefinitionVersion(
    request: Versions.CreateResourceDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateResourceDefinitionVersionResponse, Versions.CreateResourceDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/resources/{ResourceDefinitionId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ResourceDefinitionId", value: request.resourceDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourceDefinitionVersionSchema)),
        },
      },
      {
        success: { kind: "json", schema: createResourceDefinitionVersionResponseSchema },
        errorFactory: Versions.CreateResourceDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Create Subscription Definition Version
   *
   * @remarks
   * Creates a version of a subscription definition which has already been defined.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateSubscriptionDefinitionVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSubscriptionDefinitionVersion(
    request: Versions.CreateSubscriptionDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateSubscriptionDefinitionVersionResponse,
    Versions.CreateSubscriptionDefinitionVersionError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SubscriptionDefinitionId", value: request.subscriptionDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => subscriptionDefinitionVersionSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSubscriptionDefinitionVersionResponseSchema },
        errorFactory: Versions.CreateSubscriptionDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Get Connector Definition Version
   *
   * @remarks
   * Retrieves information about a connector definition version, including the connectors that the
   * version contains. Connectors are prebuilt modules that interact with local infrastructure,
   * device protocols, AWS, and other cloud services.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetConnectorDefinitionVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConnectorDefinitionVersion(
    request: Versions.GetConnectorDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectorDefinitionVersionResponse, Versions.GetConnectorDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/connectors/{ConnectorDefinitionId}/versions/{ConnectorDefinitionVersionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ConnectorDefinitionId", value: request.connectorDefinitionId, schema: s.string() },
          {
            name: "ConnectorDefinitionVersionId",
            value: request.connectorDefinitionVersionId,
            schema: s.string(),
          },
        ],
        query: [{ name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectorDefinitionVersionResponseSchema },
        errorFactory: Versions.GetConnectorDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Get Core Definition Version
   *
   * @remarks
   * Retrieves information about a core definition version.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetCoreDefinitionVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCoreDefinitionVersion(
    request: Versions.GetCoreDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCoreDefinitionVersionResponse, Versions.GetCoreDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/cores/{CoreDefinitionId}/versions/{CoreDefinitionVersionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CoreDefinitionId", value: request.coreDefinitionId, schema: s.string() },
          { name: "CoreDefinitionVersionId", value: request.coreDefinitionVersionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCoreDefinitionVersionResponseSchema },
        errorFactory: Versions.GetCoreDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Get Device Definition Version
   *
   * @remarks
   * Retrieves information about a device definition version.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetDeviceDefinitionVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDeviceDefinitionVersion(
    request: Versions.GetDeviceDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDeviceDefinitionVersionResponse, Versions.GetDeviceDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/devices/{DeviceDefinitionId}/versions/{DeviceDefinitionVersionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DeviceDefinitionId", value: request.deviceDefinitionId, schema: s.string() },
          { name: "DeviceDefinitionVersionId", value: request.deviceDefinitionVersionId, schema: s.string() },
        ],
        query: [{ name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDeviceDefinitionVersionResponseSchema },
        errorFactory: Versions.GetDeviceDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Get Function Definition Version
   *
   * @remarks
   * Retrieves information about a Lambda function definition version, including which Lambda
   * functions are included in the version and their configurations.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetFunctionDefinitionVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFunctionDefinitionVersion(
    request: Versions.GetFunctionDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFunctionDefinitionVersionResponse, Versions.GetFunctionDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/functions/{FunctionDefinitionId}/versions/{FunctionDefinitionVersionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FunctionDefinitionId", value: request.functionDefinitionId, schema: s.string() },
          {
            name: "FunctionDefinitionVersionId",
            value: request.functionDefinitionVersionId,
            schema: s.string(),
          },
        ],
        query: [{ name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFunctionDefinitionVersionResponseSchema },
        errorFactory: Versions.GetFunctionDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Get Group Version
   *
   * @remarks
   * Retrieves information about a group version.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetGroupVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getGroupVersion(
    request: Versions.GetGroupVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGroupVersionResponse, Versions.GetGroupVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}/versions/{GroupVersionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GroupId", value: request.groupId, schema: s.string() },
          { name: "GroupVersionId", value: request.groupVersionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGroupVersionResponseSchema },
        errorFactory: Versions.GetGroupVersionError,
      },
      options,
    );
  }

  /**
   * Get Logger Definition Version
   *
   * @remarks
   * Retrieves information about a logger definition version.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetLoggerDefinitionVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLoggerDefinitionVersion(
    request: Versions.GetLoggerDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLoggerDefinitionVersionResponse, Versions.GetLoggerDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/loggers/{LoggerDefinitionId}/versions/{LoggerDefinitionVersionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "LoggerDefinitionId", value: request.loggerDefinitionId, schema: s.string() },
          { name: "LoggerDefinitionVersionId", value: request.loggerDefinitionVersionId, schema: s.string() },
        ],
        query: [{ name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLoggerDefinitionVersionResponseSchema },
        errorFactory: Versions.GetLoggerDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Get Resource Definition Version
   *
   * @remarks
   * Retrieves information about a resource definition version, including which resources are
   * included in the version.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetResourceDefinitionVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getResourceDefinitionVersion(
    request: Versions.GetResourceDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetResourceDefinitionVersionResponse, Versions.GetResourceDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/resources/{ResourceDefinitionId}/versions/{ResourceDefinitionVersionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ResourceDefinitionId", value: request.resourceDefinitionId, schema: s.string() },
          {
            name: "ResourceDefinitionVersionId",
            value: request.resourceDefinitionVersionId,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourceDefinitionVersionResponseSchema },
        errorFactory: Versions.GetResourceDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * Get Subscription Definition Version
   *
   * @remarks
   * Retrieves information about a subscription definition version.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetSubscriptionDefinitionVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSubscriptionDefinitionVersion(
    request: Versions.GetSubscriptionDefinitionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSubscriptionDefinitionVersionResponse, Versions.GetSubscriptionDefinitionVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions/{SubscriptionDefinitionVersionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SubscriptionDefinitionId", value: request.subscriptionDefinitionId, schema: s.string() },
          {
            name: "SubscriptionDefinitionVersionId",
            value: request.subscriptionDefinitionVersionId,
            schema: s.string(),
          },
        ],
        query: [{ name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSubscriptionDefinitionVersionResponseSchema },
        errorFactory: Versions.GetSubscriptionDefinitionVersionError,
      },
      options,
    );
  }

  /**
   * List Component Versions
   *
   * @remarks
   * Retrieves a paginated list of all versions for a component. Greater versions are listed first.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListComponentVersions2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listComponentVersions2(
    request: Versions.ListComponentVersions2Request,
    options?: RequestOptions,
  ): ApiPromise<ListComponentVersionsResponse, Versions.ListComponentVersions2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/v2/components/{arn}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "arn", value: request.arn, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listComponentVersionsResponseSchema },
        errorFactory: Versions.ListComponentVersions2Error,
      },
      options,
    );
  }

  /**
   * List Connector Definition Versions
   *
   * @remarks
   * Lists the versions of a connector definition, which are containers for connectors. Connectors
   * run on the Greengrass core and contain built-in integration with local infrastructure, device
   * protocols, AWS, and other cloud services.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListConnectorDefinitionVersionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listConnectorDefinitionVersions(
    request: Versions.ListConnectorDefinitionVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListConnectorDefinitionVersionsResponse, Versions.ListConnectorDefinitionVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/connectors/{ConnectorDefinitionId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ConnectorDefinitionId", value: request.connectorDefinitionId, schema: s.string() },
        ],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listConnectorDefinitionVersionsResponseSchema },
        errorFactory: Versions.ListConnectorDefinitionVersionsError,
      },
      options,
    );
  }

  /**
   * List Core Definition Versions
   *
   * @remarks
   * Lists the versions of a core definition.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListCoreDefinitionVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCoreDefinitionVersions(
    request: Versions.ListCoreDefinitionVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListCoreDefinitionVersionsResponse, Versions.ListCoreDefinitionVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/cores/{CoreDefinitionId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreDefinitionId", value: request.coreDefinitionId, schema: s.string() }],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCoreDefinitionVersionsResponseSchema },
        errorFactory: Versions.ListCoreDefinitionVersionsError,
      },
      options,
    );
  }

  /**
   * List Device Definition Versions
   *
   * @remarks
   * Lists the versions of a device definition.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListDeviceDefinitionVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDeviceDefinitionVersions(
    request: Versions.ListDeviceDefinitionVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDeviceDefinitionVersionsResponse, Versions.ListDeviceDefinitionVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/devices/{DeviceDefinitionId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DeviceDefinitionId", value: request.deviceDefinitionId, schema: s.string() }],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDeviceDefinitionVersionsResponseSchema },
        errorFactory: Versions.ListDeviceDefinitionVersionsError,
      },
      options,
    );
  }

  /**
   * List Function Definition Versions
   *
   * @remarks
   * Lists the versions of a Lambda function definition.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListFunctionDefinitionVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFunctionDefinitionVersions(
    request: Versions.ListFunctionDefinitionVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFunctionDefinitionVersionsResponse, Versions.ListFunctionDefinitionVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/functions/{FunctionDefinitionId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FunctionDefinitionId", value: request.functionDefinitionId, schema: s.string() },
        ],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFunctionDefinitionVersionsResponseSchema },
        errorFactory: Versions.ListFunctionDefinitionVersionsError,
      },
      options,
    );
  }

  /**
   * List Group Versions
   *
   * @remarks
   * Lists the versions of a group.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListGroupVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroupVersions(
    request: Versions.ListGroupVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListGroupVersionsResponse, Versions.ListGroupVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGroupVersionsResponseSchema },
        errorFactory: Versions.ListGroupVersionsError,
      },
      options,
    );
  }

  /**
   * List Logger Definition Versions
   *
   * @remarks
   * Lists the versions of a logger definition.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListLoggerDefinitionVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLoggerDefinitionVersions(
    request: Versions.ListLoggerDefinitionVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListLoggerDefinitionVersionsResponse, Versions.ListLoggerDefinitionVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/loggers/{LoggerDefinitionId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "LoggerDefinitionId", value: request.loggerDefinitionId, schema: s.string() }],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listLoggerDefinitionVersionsResponseSchema },
        errorFactory: Versions.ListLoggerDefinitionVersionsError,
      },
      options,
    );
  }

  /**
   * List Resource Definition Versions
   *
   * @remarks
   * Lists the versions of a resource definition.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListResourceDefinitionVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listResourceDefinitionVersions(
    request: Versions.ListResourceDefinitionVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListResourceDefinitionVersionsResponse, Versions.ListResourceDefinitionVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/resources/{ResourceDefinitionId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ResourceDefinitionId", value: request.resourceDefinitionId, schema: s.string() },
        ],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listResourceDefinitionVersionsResponseSchema },
        errorFactory: Versions.ListResourceDefinitionVersionsError,
      },
      options,
    );
  }

  /**
   * List Subscription Definition Versions
   *
   * @remarks
   * Lists the versions of a subscription definition.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListSubscriptionDefinitionVersionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSubscriptionDefinitionVersions(
    request: Versions.ListSubscriptionDefinitionVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListSubscriptionDefinitionVersionsResponse,
    Versions.ListSubscriptionDefinitionVersionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SubscriptionDefinitionId", value: request.subscriptionDefinitionId, schema: s.string() },
        ],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSubscriptionDefinitionVersionsResponseSchema },
        errorFactory: Versions.ListSubscriptionDefinitionVersionsError,
      },
      options,
    );
  }
}

export namespace Versions {
  export type CreateConnectorDefinitionVersionRequest = {
    /** The ID of the connector definition. */
    connectorDefinitionId: string;
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: ConnectorDefinitionVersion;
  };

  export class CreateConnectorDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateConnectorDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateCoreDefinitionVersionRequest = {
    /** The ID of the core definition. */
    coreDefinitionId: string;
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: CoreDefinitionVersion;
  };

  export class CreateCoreDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCoreDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateDeviceDefinitionVersionRequest = {
    /** The ID of the device definition. */
    deviceDefinitionId: string;
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: DeviceDefinitionVersion;
  };

  export class CreateDeviceDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDeviceDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateFunctionDefinitionVersionRequest = {
    /** The ID of the Lambda function definition. */
    functionDefinitionId: string;
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: FunctionDefinitionVersion;
  };

  export class CreateFunctionDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateFunctionDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateGroupVersionRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GroupVersion;
  };

  export class CreateGroupVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateGroupVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateLoggerDefinitionVersionRequest = {
    /** The ID of the logger definition. */
    loggerDefinitionId: string;
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: LoggerDefinitionVersion;
  };

  export class CreateLoggerDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLoggerDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateResourceDefinitionVersionRequest = {
    /** The ID of the resource definition. */
    resourceDefinitionId: string;
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: ResourceDefinitionVersion;
  };

  export class CreateResourceDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateResourceDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateSubscriptionDefinitionVersionRequest = {
    /** The ID of the subscription definition. */
    subscriptionDefinitionId: string;
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: SubscriptionDefinitionVersion;
  };

  export class CreateSubscriptionDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateSubscriptionDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetConnectorDefinitionVersionRequest = {
    /** The ID of the connector definition. */
    connectorDefinitionId: string;
    /**
     * The ID of the connector definition version. This value maps to the ''Version'' property of
     * the corresponding ''VersionInformation'' object, which is returned by
     * ''ListConnectorDefinitionVersions'' requests. If the version is the last one that was
     * associated with a connector definition, the value also maps to the ''LatestVersion'' property
     * of the corresponding ''DefinitionInformation'' object.
     */
    connectorDefinitionVersionId: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class GetConnectorDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectorDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetCoreDefinitionVersionRequest = {
    /** The ID of the core definition. */
    coreDefinitionId: string;
    /**
     * The ID of the core definition version. This value maps to the ''Version'' property of the
     * corresponding ''VersionInformation'' object, which is returned by
     * ''ListCoreDefinitionVersions'' requests. If the version is the last one that was associated
     * with a core definition, the value also maps to the ''LatestVersion'' property of the
     * corresponding ''DefinitionInformation'' object.
     */
    coreDefinitionVersionId: string;
  };

  export class GetCoreDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetCoreDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetDeviceDefinitionVersionRequest = {
    /** The ID of the device definition. */
    deviceDefinitionId: string;
    /**
     * The ID of the device definition version. This value maps to the ''Version'' property of the
     * corresponding ''VersionInformation'' object, which is returned by
     * ''ListDeviceDefinitionVersions'' requests. If the version is the last one that was associated
     * with a device definition, the value also maps to the ''LatestVersion'' property of the
     * corresponding ''DefinitionInformation'' object.
     */
    deviceDefinitionVersionId: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class GetDeviceDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetDeviceDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetFunctionDefinitionVersionRequest = {
    /** The ID of the Lambda function definition. */
    functionDefinitionId: string;
    /**
     * The ID of the function definition version. This value maps to the ''Version'' property of the
     * corresponding ''VersionInformation'' object, which is returned by
     * ''ListFunctionDefinitionVersions'' requests. If the version is the last one that was
     * associated with a function definition, the value also maps to the ''LatestVersion'' property
     * of the corresponding ''DefinitionInformation'' object.
     */
    functionDefinitionVersionId: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class GetFunctionDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetFunctionDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetGroupVersionRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
    /**
     * The ID of the group version. This value maps to the ''Version'' property of the corresponding
     * ''VersionInformation'' object, which is returned by ''ListGroupVersions'' requests. If the
     * version is the last one that was associated with a group, the value also maps to the
     * ''LatestVersion'' property of the corresponding ''GroupInformation'' object.
     */
    groupVersionId: string;
  };

  export class GetGroupVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetLoggerDefinitionVersionRequest = {
    /** The ID of the logger definition. */
    loggerDefinitionId: string;
    /**
     * The ID of the logger definition version. This value maps to the ''Version'' property of the
     * corresponding ''VersionInformation'' object, which is returned by
     * ''ListLoggerDefinitionVersions'' requests. If the version is the last one that was associated
     * with a logger definition, the value also maps to the ''LatestVersion'' property of the
     * corresponding ''DefinitionInformation'' object.
     */
    loggerDefinitionVersionId: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class GetLoggerDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetLoggerDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetResourceDefinitionVersionRequest = {
    /** The ID of the resource definition. */
    resourceDefinitionId: string;
    /**
     * The ID of the resource definition version. This value maps to the ''Version'' property of the
     * corresponding ''VersionInformation'' object, which is returned by
     * ''ListResourceDefinitionVersions'' requests. If the version is the last one that was
     * associated with a resource definition, the value also maps to the ''LatestVersion'' property
     * of the corresponding ''DefinitionInformation'' object.
     */
    resourceDefinitionVersionId: string;
  };

  export class GetResourceDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetSubscriptionDefinitionVersionRequest = {
    /** The ID of the subscription definition. */
    subscriptionDefinitionId: string;
    /**
     * The ID of the subscription definition version. This value maps to the ''Version'' property of
     * the corresponding ''VersionInformation'' object, which is returned by
     * ''ListSubscriptionDefinitionVersions'' requests. If the version is the last one that was
     * associated with a subscription definition, the value also maps to the ''LatestVersion''
     * property of the corresponding ''DefinitionInformation'' object.
     */
    subscriptionDefinitionVersionId: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class GetSubscriptionDefinitionVersionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetSubscriptionDefinitionVersionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ListComponentVersions2Request = {
    /** The ARN of the component. */
    arn: string;
    /** The maximum number of results to be returned per paginated request. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class ListComponentVersions2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListComponentVersions2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListConnectorDefinitionVersionsRequest = {
    /** The ID of the connector definition. */
    connectorDefinitionId: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class ListConnectorDefinitionVersionsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectorDefinitionVersionsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ListCoreDefinitionVersionsRequest = {
    /** The ID of the core definition. */
    coreDefinitionId: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class ListCoreDefinitionVersionsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ListCoreDefinitionVersionsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ListDeviceDefinitionVersionsRequest = {
    /** The ID of the device definition. */
    deviceDefinitionId: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class ListDeviceDefinitionVersionsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ListDeviceDefinitionVersionsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ListFunctionDefinitionVersionsRequest = {
    /** The ID of the Lambda function definition. */
    functionDefinitionId: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class ListFunctionDefinitionVersionsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ListFunctionDefinitionVersionsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ListGroupVersionsRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class ListGroupVersionsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupVersionsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ListLoggerDefinitionVersionsRequest = {
    /** The ID of the logger definition. */
    loggerDefinitionId: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class ListLoggerDefinitionVersionsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ListLoggerDefinitionVersionsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ListResourceDefinitionVersionsRequest = {
    /** The ID of the resource definition. */
    resourceDefinitionId: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class ListResourceDefinitionVersionsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceDefinitionVersionsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ListSubscriptionDefinitionVersionsRequest = {
    /** The ID of the subscription definition. */
    subscriptionDefinitionId: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class ListSubscriptionDefinitionVersionsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ListSubscriptionDefinitionVersionsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }
}
