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
import {
  associateServiceRoleToAccountResponseSchema,
  type AssociateServiceRoleToAccountResponse,
} from "../models/associate-service-role-to-account-response.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  batchAssociateClientDeviceWithCoreDeviceResponseSchema,
  type BatchAssociateClientDeviceWithCoreDeviceResponse,
} from "../models/batch-associate-client-device-with-core-device-response.js";
import {
  batchDisassociateClientDeviceFromCoreDeviceResponseSchema,
  type BatchDisassociateClientDeviceFromCoreDeviceResponse,
} from "../models/batch-disassociate-client-device-from-core-device-response.js";
import {
  cancelDeploymentResponseSchema,
  type CancelDeploymentResponse,
} from "../models/cancel-deployment-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createComponentVersionResponseSchema,
  type CreateComponentVersionResponse,
} from "../models/create-component-version-response.js";
import {
  createConnectorDefinitionResponseSchema,
  type CreateConnectorDefinitionResponse,
} from "../models/create-connector-definition-response.js";
import {
  createCoreDefinitionResponseSchema,
  type CreateCoreDefinitionResponse,
} from "../models/create-core-definition-response.js";
import {
  createDeploymentResponseSchema,
  type CreateDeploymentResponse,
} from "../models/create-deployment-response.js";
import {
  createDeviceDefinitionResponseSchema,
  type CreateDeviceDefinitionResponse,
} from "../models/create-device-definition-response.js";
import {
  createFunctionDefinitionResponseSchema,
  type CreateFunctionDefinitionResponse,
} from "../models/create-function-definition-response.js";
import { createGroupResponseSchema, type CreateGroupResponse } from "../models/create-group-response.js";
import {
  createLoggerDefinitionResponseSchema,
  type CreateLoggerDefinitionResponse,
} from "../models/create-logger-definition-response.js";
import {
  createResourceDefinitionResponseSchema,
  type CreateResourceDefinitionResponse,
} from "../models/create-resource-definition-response.js";
import {
  createSoftwareUpdateJobResponseSchema,
  type CreateSoftwareUpdateJobResponse,
} from "../models/create-software-update-job-response.js";
import {
  createSubscriptionDefinitionResponseSchema,
  type CreateSubscriptionDefinitionResponse,
} from "../models/create-subscription-definition-response.js";
import {
  describeComponentResponseSchema,
  type DescribeComponentResponse,
} from "../models/describe-component-response.js";
import {
  disassociateServiceRoleFromAccountResponseSchema,
  type DisassociateServiceRoleFromAccountResponse,
} from "../models/disassociate-service-role-from-account-response.js";
import { getComponentResponseSchema, type GetComponentResponse } from "../models/get-component-response.js";
import {
  getComponentVersionArtifactResponseSchema,
  type GetComponentVersionArtifactResponse,
} from "../models/get-component-version-artifact-response.js";
import {
  getConnectivityInfoResponseSchema,
  type GetConnectivityInfoResponse,
} from "../models/get-connectivity-info-response.js";
import {
  getConnectorDefinitionResponseSchema,
  type GetConnectorDefinitionResponse,
} from "../models/get-connector-definition-response.js";
import {
  getCoreDefinitionResponseSchema,
  type GetCoreDefinitionResponse,
} from "../models/get-core-definition-response.js";
import {
  getCoreDeviceResponseSchema,
  type GetCoreDeviceResponse,
} from "../models/get-core-device-response.js";
import {
  getDeploymentResponseSchema,
  type GetDeploymentResponse,
} from "../models/get-deployment-response.js";
import {
  getDeviceDefinitionResponseSchema,
  type GetDeviceDefinitionResponse,
} from "../models/get-device-definition-response.js";
import {
  getFunctionDefinitionResponseSchema,
  type GetFunctionDefinitionResponse,
} from "../models/get-function-definition-response.js";
import { getGroupResponseSchema, type GetGroupResponse } from "../models/get-group-response.js";
import {
  getLoggerDefinitionResponseSchema,
  type GetLoggerDefinitionResponse,
} from "../models/get-logger-definition-response.js";
import {
  getResourceDefinitionResponseSchema,
  type GetResourceDefinitionResponse,
} from "../models/get-resource-definition-response.js";
import {
  getServiceRoleForAccountResponseSchema,
  type GetServiceRoleForAccountResponse,
} from "../models/get-service-role-for-account-response.js";
import {
  getSubscriptionDefinitionResponseSchema,
  type GetSubscriptionDefinitionResponse,
} from "../models/get-subscription-definition-response.js";
import {
  greengrassBulkDeploymentsRequestSchema,
  type GreengrassBulkDeploymentsRequest,
} from "../models/greengrass-bulk-deployments-request.js";
import {
  greengrassDefinitionConnectorsRequestUpdateConnectorDefinitionSchema,
  type GreengrassDefinitionConnectorsRequestUpdateConnectorDefinition,
} from "../models/greengrass-definition-connectors-request-update-connector-definition.js";
import {
  greengrassDefinitionConnectorsRequestSchema,
  type GreengrassDefinitionConnectorsRequest,
} from "../models/greengrass-definition-connectors-request.js";
import {
  greengrassDefinitionCoresRequestUpdateCoreDefinitionSchema,
  type GreengrassDefinitionCoresRequestUpdateCoreDefinition,
} from "../models/greengrass-definition-cores-request-update-core-definition.js";
import {
  greengrassDefinitionCoresRequestSchema,
  type GreengrassDefinitionCoresRequest,
} from "../models/greengrass-definition-cores-request.js";
import {
  greengrassDefinitionDevicesRequestUpdateDeviceDefinitionSchema,
  type GreengrassDefinitionDevicesRequestUpdateDeviceDefinition,
} from "../models/greengrass-definition-devices-request-update-device-definition.js";
import {
  greengrassDefinitionDevicesRequestSchema,
  type GreengrassDefinitionDevicesRequest,
} from "../models/greengrass-definition-devices-request.js";
import {
  greengrassDefinitionFunctionsRequestUpdateFunctionDefinitionSchema,
  type GreengrassDefinitionFunctionsRequestUpdateFunctionDefinition,
} from "../models/greengrass-definition-functions-request-update-function-definition.js";
import {
  greengrassDefinitionFunctionsRequestSchema,
  type GreengrassDefinitionFunctionsRequest,
} from "../models/greengrass-definition-functions-request.js";
import {
  greengrassDefinitionLoggersRequestUpdateLoggerDefinitionSchema,
  type GreengrassDefinitionLoggersRequestUpdateLoggerDefinition,
} from "../models/greengrass-definition-loggers-request-update-logger-definition.js";
import {
  greengrassDefinitionLoggersRequestSchema,
  type GreengrassDefinitionLoggersRequest,
} from "../models/greengrass-definition-loggers-request.js";
import {
  greengrassDefinitionResourcesRequestUpdateResourceDefinitionSchema,
  type GreengrassDefinitionResourcesRequestUpdateResourceDefinition,
} from "../models/greengrass-definition-resources-request-update-resource-definition.js";
import {
  greengrassDefinitionResourcesRequestSchema,
  type GreengrassDefinitionResourcesRequest,
} from "../models/greengrass-definition-resources-request.js";
import {
  greengrassDefinitionSubscriptionsRequestUpdateSubscriptionDefinitionSchema,
  type GreengrassDefinitionSubscriptionsRequestUpdateSubscriptionDefinition,
} from "../models/greengrass-definition-subscriptions-request-update-subscription-definition.js";
import {
  greengrassDefinitionSubscriptionsRequestSchema,
  type GreengrassDefinitionSubscriptionsRequest,
} from "../models/greengrass-definition-subscriptions-request.js";
import {
  greengrassGetConnectivityInfoResponseSchema,
  type GreengrassGetConnectivityInfoResponse,
} from "../models/greengrass-get-connectivity-info-response.js";
import {
  greengrassGroupsRequestUpdateGroupSchema,
  type GreengrassGroupsRequestUpdateGroup,
} from "../models/greengrass-groups-request-update-group.js";
import {
  greengrassGroupsRequestSchema,
  type GreengrassGroupsRequest,
} from "../models/greengrass-groups-request.js";
import {
  greengrassServiceroleRequestSchema,
  type GreengrassServiceroleRequest,
} from "../models/greengrass-servicerole-request.js";
import {
  greengrassThingsConnectivityInfoRequestUpdateConnectivityInfoSchema,
  type GreengrassThingsConnectivityInfoRequestUpdateConnectivityInfo,
} from "../models/greengrass-things-connectivity-info-request-update-connectivity-info.js";
import {
  greengrassThingsConnectivityInfoRequestSchema,
  type GreengrassThingsConnectivityInfoRequest,
} from "../models/greengrass-things-connectivity-info-request.js";
import {
  greengrassUpdateConnectivityInfoResponseSchema,
  type GreengrassUpdateConnectivityInfoResponse,
} from "../models/greengrass-update-connectivity-info-response.js";
import {
  greengrassUpdatesRequestSchema,
  type GreengrassUpdatesRequest,
} from "../models/greengrass-updates-request.js";
import {
  greengrassV2CoreDevicesAssociateClientDevicesRequestSchema,
  type GreengrassV2CoreDevicesAssociateClientDevicesRequest,
} from "../models/greengrass-v2-core-devices-associate-client-devices-request.js";
import {
  greengrassV2CoreDevicesDisassociateClientDevicesRequestSchema,
  type GreengrassV2CoreDevicesDisassociateClientDevicesRequest,
} from "../models/greengrass-v2-core-devices-disassociate-client-devices-request.js";
import {
  greengrassV2CreateComponentVersionRequestSchema,
  type GreengrassV2CreateComponentVersionRequest,
} from "../models/greengrass-v2-create-component-version-request.js";
import {
  greengrassV2DeploymentsRequestSchema,
  type GreengrassV2DeploymentsRequest,
} from "../models/greengrass-v2-deployments-request.js";
import {
  greengrassV2ResolveComponentCandidatesRequestSchema,
  type GreengrassV2ResolveComponentCandidatesRequest,
} from "../models/greengrass-v2-resolve-component-candidates-request.js";
import { historyFilterSchema, type HistoryFilter } from "../models/history-filter.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listBulkDeploymentsResponseSchema,
  type ListBulkDeploymentsResponse,
} from "../models/list-bulk-deployments-response.js";
import {
  listClientDevicesAssociatedWithCoreDeviceResponseSchema,
  type ListClientDevicesAssociatedWithCoreDeviceResponse,
} from "../models/list-client-devices-associated-with-core-device-response.js";
import {
  listComponentVersionsResponseSchema,
  type ListComponentVersionsResponse,
} from "../models/list-component-versions-response.js";
import {
  listComponentsResponseSchema,
  type ListComponentsResponse,
} from "../models/list-components-response.js";
import {
  listConnectorDefinitionsResponseSchema,
  type ListConnectorDefinitionsResponse,
} from "../models/list-connector-definitions-response.js";
import {
  listCoreDefinitionsResponseSchema,
  type ListCoreDefinitionsResponse,
} from "../models/list-core-definitions-response.js";
import {
  listCoreDevicesResponseSchema,
  type ListCoreDevicesResponse,
} from "../models/list-core-devices-response.js";
import {
  listDeploymentsResponseSchema,
  type ListDeploymentsResponse,
} from "../models/list-deployments-response.js";
import {
  listDeviceDefinitionsResponseSchema,
  type ListDeviceDefinitionsResponse,
} from "../models/list-device-definitions-response.js";
import {
  listEffectiveDeploymentsResponseSchema,
  type ListEffectiveDeploymentsResponse,
} from "../models/list-effective-deployments-response.js";
import {
  listFunctionDefinitionsResponseSchema,
  type ListFunctionDefinitionsResponse,
} from "../models/list-function-definitions-response.js";
import { listGroupsResponseSchema, type ListGroupsResponse } from "../models/list-groups-response.js";
import {
  listInstalledComponentsResponseSchema,
  type ListInstalledComponentsResponse,
} from "../models/list-installed-components-response.js";
import {
  listLoggerDefinitionsResponseSchema,
  type ListLoggerDefinitionsResponse,
} from "../models/list-logger-definitions-response.js";
import {
  listResourceDefinitionsResponseSchema,
  type ListResourceDefinitionsResponse,
} from "../models/list-resource-definitions-response.js";
import {
  listSubscriptionDefinitionsResponseSchema,
  type ListSubscriptionDefinitionsResponse,
} from "../models/list-subscription-definitions-response.js";
import {
  recipeOutputFormatGetComponentSchema,
  type RecipeOutputFormatGetComponent,
} from "../models/recipe-output-format-get-component.js";
import {
  requestAlreadyInProgressExceptionSchema,
  type RequestAlreadyInProgressException,
} from "../models/request-already-in-progress-exception.js";
import {
  resolveComponentCandidatesResponseSchema,
  type ResolveComponentCandidatesResponse,
} from "../models/resolve-component-candidates-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { s3EndpointTypeSchema, type S3EndpointType } from "../models/s3-endpoint-type.js";
import { scopeSchema, type Scope } from "../models/scope.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startBulkDeploymentResponseSchema,
  type StartBulkDeploymentResponse,
} from "../models/start-bulk-deployment-response.js";
import {
  statusListCoreDevicesSchema,
  type StatusListCoreDevices,
} from "../models/status-list-core-devices.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { topologyFilterSchema, type TopologyFilter } from "../models/topology-filter.js";
import {
  updateConnectivityInfoResponseSchema,
  type UpdateConnectivityInfoResponse,
} from "../models/update-connectivity-info-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import { xAmzIotEndpointTypeSchema, type XAmzIotEndpointType } from "../models/xamz-iot-endpoint-type.js";
import type { Servers } from "../servers.js";

export class Greengrass {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Service Role To Account
   *
   * @remarks
   * Associates a Greengrass service role with IoT Greengrass for your Amazon Web Services account
   * in this Amazon Web Services Region. IoT Greengrass uses this role to verify the identity of
   * client devices and manage core device connectivity information. The role must include the
   * AWSGreengrassResourceAccessRolePolicy managed policy or a custom policy that defines equivalent
   * permissions for the IoT Greengrass features that you use. For more information, see Greengrass
   * service role in the IoT Greengrass Version 2 Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.AssociateServiceRoleToAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateServiceRoleToAccount(
    request: Greengrass.AssociateServiceRoleToAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AssociateServiceRoleToAccountResponse, Greengrass.AssociateServiceRoleToAccountError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/servicerole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassServiceroleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateServiceRoleToAccountResponseSchema },
        errorFactory: Greengrass.AssociateServiceRoleToAccountError,
      },
      options,
    );
  }

  /**
   * Batch Associate Client Device With Core Device
   *
   * @remarks
   * Associates a list of client devices with a core device. Use this API operation to specify which
   * client devices can discover a core device through cloud discovery. With cloud discovery, client
   * devices connect to IoT Greengrass to retrieve associated core devices' connectivity information
   * and certificates. For more information, see Configure cloud discovery in the IoT Greengrass V2
   * Developer Guide. Client devices are local IoT devices that connect to and communicate with an
   * IoT Greengrass core device over MQTT. You can connect client devices to a core device to sync
   * MQTT messages and data to Amazon Web Services IoT Core and interact with client devices in
   * Greengrass components. For more information, see Interact with local IoT devices in the IoT
   * Greengrass V2 Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.BatchAssociateClientDeviceWithCoreDeviceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchAssociateClientDeviceWithCoreDevice(
    request: Greengrass.BatchAssociateClientDeviceWithCoreDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchAssociateClientDeviceWithCoreDeviceResponse,
    Greengrass.BatchAssociateClientDeviceWithCoreDeviceError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/greengrass/v2/coreDevices/{coreDeviceThingName}/associateClientDevices",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "coreDeviceThingName", value: request.coreDeviceThingName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassV2CoreDevicesAssociateClientDevicesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchAssociateClientDeviceWithCoreDeviceResponseSchema },
        errorFactory: Greengrass.BatchAssociateClientDeviceWithCoreDeviceError,
      },
      options,
    );
  }

  /**
   * Batch Disassociate Client Device From Core Device
   *
   * @remarks
   * Disassociates a list of client devices from a core device. After you disassociate a client
   * device from a core device, the client device won't be able to use cloud discovery to retrieve
   * the core device's connectivity information and certificates.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.BatchDisassociateClientDeviceFromCoreDeviceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDisassociateClientDeviceFromCoreDevice(
    request: Greengrass.BatchDisassociateClientDeviceFromCoreDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchDisassociateClientDeviceFromCoreDeviceResponse,
    Greengrass.BatchDisassociateClientDeviceFromCoreDeviceError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/greengrass/v2/coreDevices/{coreDeviceThingName}/disassociateClientDevices",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "coreDeviceThingName", value: request.coreDeviceThingName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassV2CoreDevicesDisassociateClientDevicesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDisassociateClientDeviceFromCoreDeviceResponseSchema },
        errorFactory: Greengrass.BatchDisassociateClientDeviceFromCoreDeviceError,
      },
      options,
    );
  }

  /**
   * Cancel Deployment
   *
   * @remarks
   * Cancels a deployment. This operation cancels the deployment for devices that haven't yet
   * received it. If a device already received the deployment, this operation doesn't change
   * anything for that device.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CancelDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelDeployment(
    request: Greengrass.CancelDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelDeploymentResponse, Greengrass.CancelDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/v2/deployments/{deploymentId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "deploymentId", value: request.deploymentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cancelDeploymentResponseSchema },
        errorFactory: Greengrass.CancelDeploymentError,
      },
      options,
    );
  }

  /**
   * Create Component Version
   *
   * @remarks
   * Creates a component. Components are software that run on Greengrass core devices. After you
   * develop and test a component on your core device, you can use this operation to upload your
   * component to IoT Greengrass. Then, you can deploy the component to other core devices. You can
   * use this operation to do the following: Create components from recipes Create a component from
   * a recipe, which is a file that defines the component's metadata, parameters, dependencies,
   * lifecycle, artifacts, and platform capability. For more information, see IoT Greengrass
   * component recipe reference in the IoT Greengrass V2 Developer Guide. To create a component from
   * a recipe, specify inlineRecipe when you call this operation. Create components from Lambda
   * functions Create a component from an Lambda function that runs on IoT Greengrass. This creates
   * a recipe and artifacts from the Lambda function's deployment package. You can use this
   * operation to migrate Lambda functions from IoT Greengrass V1 to IoT Greengrass V2. This
   * function accepts Lambda functions in all supported versions of Python, Node.js, and Java
   * runtimes. IoT Greengrass doesn't apply any additional restrictions on deprecated Lambda runtime
   * versi
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateComponentVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createComponentVersion(
    request: Greengrass.CreateComponentVersionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateComponentVersionResponse, Greengrass.CreateComponentVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/v2/createComponentVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassV2CreateComponentVersionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createComponentVersionResponseSchema },
        errorFactory: Greengrass.CreateComponentVersionError,
      },
      options,
    );
  }

  /**
   * Create Connector Definition
   *
   * @remarks
   * Creates a connector definition. You may provide the initial version of the connector definition
   * now or use ''CreateConnectorDefinitionVersion'' at a later time.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateConnectorDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConnectorDefinition(
    request: Greengrass.CreateConnectorDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateConnectorDefinitionResponse, Greengrass.CreateConnectorDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/definition/connectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassDefinitionConnectorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConnectorDefinitionResponseSchema },
        errorFactory: Greengrass.CreateConnectorDefinitionError,
      },
      options,
    );
  }

  /**
   * Create Core Definition
   *
   * @remarks
   * Creates a core definition. You may provide the initial version of the core definition now or
   * use ''CreateCoreDefinitionVersion'' at a later time. Greengrass groups must each contain
   * exactly one Greengrass core.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateCoreDefinitionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCoreDefinition(
    request: Greengrass.CreateCoreDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCoreDefinitionResponse, Greengrass.CreateCoreDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/definition/cores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassDefinitionCoresRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCoreDefinitionResponseSchema },
        errorFactory: Greengrass.CreateCoreDefinitionError,
      },
      options,
    );
  }

  /**
   * Create Deployment
   *
   * @remarks
   * Creates a continuous deployment for a target, which is a Greengrass core device or group of
   * core devices. When you add a new core device to a group of core devices that has a deployment,
   * IoT Greengrass deploys that group's deployment to the new device. You can define one deployment
   * for each target. When you create a new deployment for a target that has an existing deployment,
   * you replace the previous deployment. IoT Greengrass applies the new deployment to the target
   * devices. Every deployment has a revision number that indicates how many deployment revisions
   * you define for a target. Use this operation to create a new revision of an existing deployment.
   * For more information, see the Create deployments in the IoT Greengrass V2 Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDeployment(
    request: Greengrass.CreateDeploymentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDeploymentResponse, Greengrass.CreateDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/v2/deployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassV2DeploymentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDeploymentResponseSchema },
        errorFactory: Greengrass.CreateDeploymentError,
      },
      options,
    );
  }

  /**
   * Create Device Definition
   *
   * @remarks
   * Creates a device definition. You may provide the initial version of the device definition now
   * or use ''CreateDeviceDefinitionVersion'' at a later time.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateDeviceDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDeviceDefinition(
    request: Greengrass.CreateDeviceDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDeviceDefinitionResponse, Greengrass.CreateDeviceDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/definition/devices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassDefinitionDevicesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDeviceDefinitionResponseSchema },
        errorFactory: Greengrass.CreateDeviceDefinitionError,
      },
      options,
    );
  }

  /**
   * Create Function Definition
   *
   * @remarks
   * Creates a Lambda function definition which contains a list of Lambda functions and their
   * configurations to be used in a group. You can create an initial version of the definition by
   * providing a list of Lambda functions and their configurations now, or use
   * ''CreateFunctionDefinitionVersion'' later.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateFunctionDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFunctionDefinition(
    request: Greengrass.CreateFunctionDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateFunctionDefinitionResponse, Greengrass.CreateFunctionDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/definition/functions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassDefinitionFunctionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFunctionDefinitionResponseSchema },
        errorFactory: Greengrass.CreateFunctionDefinitionError,
      },
      options,
    );
  }

  /**
   * Create Group
   *
   * @remarks
   * Creates a group. You may provide the initial version of the group or use ''CreateGroupVersion''
   * at a later time. Tip: You can use the ''gg_group_setup'' package
   * (https://github.com/awslabs/aws-greengrass-group-setup) as a library or command-line
   * application to create and deploy Greengrass groups.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateGroupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGroup(
    request: Greengrass.CreateGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateGroupResponse, Greengrass.CreateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGroupResponseSchema },
        errorFactory: Greengrass.CreateGroupError,
      },
      options,
    );
  }

  /**
   * Create Logger Definition
   *
   * @remarks
   * Creates a logger definition. You may provide the initial version of the logger definition now
   * or use ''CreateLoggerDefinitionVersion'' at a later time.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateLoggerDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLoggerDefinition(
    request: Greengrass.CreateLoggerDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateLoggerDefinitionResponse, Greengrass.CreateLoggerDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/definition/loggers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassDefinitionLoggersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLoggerDefinitionResponseSchema },
        errorFactory: Greengrass.CreateLoggerDefinitionError,
      },
      options,
    );
  }

  /**
   * Create Resource Definition
   *
   * @remarks
   * Creates a resource definition which contains a list of resources to be used in a group. You can
   * create an initial version of the definition by providing a list of resources now, or use
   * ''CreateResourceDefinitionVersion'' later.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateResourceDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createResourceDefinition(
    request: Greengrass.CreateResourceDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateResourceDefinitionResponse, Greengrass.CreateResourceDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/definition/resources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassDefinitionResourcesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createResourceDefinitionResponseSchema },
        errorFactory: Greengrass.CreateResourceDefinitionError,
      },
      options,
    );
  }

  /**
   * Create Software Update Job
   *
   * @remarks
   * Creates a software update for a core or group of cores (specified as an IoT thing group.) Use
   * this to update the OTA Agent as well as the Greengrass core software. It makes use of the IoT
   * Jobs feature which provides additional commands to manage a Greengrass core software update
   * job.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateSoftwareUpdateJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSoftwareUpdateJob(
    request: Greengrass.CreateSoftwareUpdateJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSoftwareUpdateJobResponse, Greengrass.CreateSoftwareUpdateJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/updates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassUpdatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSoftwareUpdateJobResponseSchema },
        errorFactory: Greengrass.CreateSoftwareUpdateJobError,
      },
      options,
    );
  }

  /**
   * Create Subscription Definition
   *
   * @remarks
   * Creates a subscription definition. You may provide the initial version of the subscription
   * definition now or use ''CreateSubscriptionDefinitionVersion'' at a later time.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.CreateSubscriptionDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSubscriptionDefinition(
    request: Greengrass.CreateSubscriptionDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSubscriptionDefinitionResponse, Greengrass.CreateSubscriptionDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/definition/subscriptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassDefinitionSubscriptionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSubscriptionDefinitionResponseSchema },
        errorFactory: Greengrass.CreateSubscriptionDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Component
   *
   * @remarks
   * Deletes a version of a component from IoT Greengrass. This operation deletes the component's
   * recipe and artifacts. As a result, deployments that refer to this component version will fail.
   * If you have deployments that use this component version, you can remove the component from the
   * deployment or update the deployment to use a valid version.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteComponentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteComponent(
    request: Greengrass.DeleteComponentRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Greengrass.DeleteComponentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/v2/components/{arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Greengrass.DeleteComponentError,
      },
      options,
    );
  }

  /**
   * Delete Connector Definition
   *
   * @remarks
   * Deletes a connector definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteConnectorDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteConnectorDefinition(
    request: Greengrass.DeleteConnectorDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.DeleteConnectorDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/definition/connectors/{ConnectorDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ConnectorDefinitionId", value: request.connectorDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.DeleteConnectorDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Core Definition
   *
   * @remarks
   * Deletes a core definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteCoreDefinitionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCoreDefinition(
    request: Greengrass.DeleteCoreDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.DeleteCoreDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/definition/cores/{CoreDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreDefinitionId", value: request.coreDefinitionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.DeleteCoreDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Core Device
   *
   * @remarks
   * Deletes a Greengrass core device, which is an IoT thing. This operation removes the core device
   * from the list of core devices. This operation doesn't delete the IoT thing. For more
   * information about how to delete the IoT thing, see DeleteThing in the IoT API Reference.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteCoreDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCoreDevice(
    request: Greengrass.DeleteCoreDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Greengrass.DeleteCoreDeviceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/v2/coreDevices/{coreDeviceThingName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "coreDeviceThingName", value: request.coreDeviceThingName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Greengrass.DeleteCoreDeviceError,
      },
      options,
    );
  }

  /**
   * Delete Deployment
   *
   * @remarks
   * Deletes a deployment. To delete an active deployment, you must first cancel it. For more
   * information, see CancelDeployment. Deleting a deployment doesn't affect core devices that run
   * that deployment, because core devices store the deployment's configuration on the device.
   * Additionally, core devices can roll back to a previous deployment that has been deleted.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDeployment(
    request: Greengrass.DeleteDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Greengrass.DeleteDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/v2/deployments/{deploymentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "deploymentId", value: request.deploymentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Greengrass.DeleteDeploymentError,
      },
      options,
    );
  }

  /**
   * Delete Device Definition
   *
   * @remarks
   * Deletes a device definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteDeviceDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDeviceDefinition(
    request: Greengrass.DeleteDeviceDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.DeleteDeviceDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/definition/devices/{DeviceDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DeviceDefinitionId", value: request.deviceDefinitionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.DeleteDeviceDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Function Definition
   *
   * @remarks
   * Deletes a Lambda function definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteFunctionDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFunctionDefinition(
    request: Greengrass.DeleteFunctionDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.DeleteFunctionDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/definition/functions/{FunctionDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FunctionDefinitionId", value: request.functionDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.DeleteFunctionDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Group
   *
   * @remarks
   * Deletes a group.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteGroupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGroup(
    request: Greengrass.DeleteGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.DeleteGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.DeleteGroupError,
      },
      options,
    );
  }

  /**
   * Delete Logger Definition
   *
   * @remarks
   * Deletes a logger definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteLoggerDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLoggerDefinition(
    request: Greengrass.DeleteLoggerDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.DeleteLoggerDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/definition/loggers/{LoggerDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "LoggerDefinitionId", value: request.loggerDefinitionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.DeleteLoggerDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Resource Definition
   *
   * @remarks
   * Deletes a resource definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteResourceDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteResourceDefinition(
    request: Greengrass.DeleteResourceDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.DeleteResourceDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/definition/resources/{ResourceDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ResourceDefinitionId", value: request.resourceDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.DeleteResourceDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Subscription Definition
   *
   * @remarks
   * Deletes a subscription definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DeleteSubscriptionDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSubscriptionDefinition(
    request: Greengrass.DeleteSubscriptionDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.DeleteSubscriptionDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/definition/subscriptions/{SubscriptionDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SubscriptionDefinitionId", value: request.subscriptionDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.DeleteSubscriptionDefinitionError,
      },
      options,
    );
  }

  /**
   * Describe Component
   *
   * @remarks
   * Retrieves metadata for a version of a component.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DescribeComponentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeComponent(
    request: Greengrass.DescribeComponentRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeComponentResponse, Greengrass.DescribeComponentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/v2/components/{arn}/metadata"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeComponentResponseSchema },
        errorFactory: Greengrass.DescribeComponentError,
      },
      options,
    );
  }

  /**
   * Disassociate Service Role From Account
   *
   * @remarks
   * Disassociates the Greengrass service role from IoT Greengrass for your Amazon Web Services
   * account in this Amazon Web Services Region. Without a service role, IoT Greengrass can't verify
   * the identity of client devices or manage core device connectivity information. For more
   * information, see Greengrass service role in the IoT Greengrass Version 2 Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.DisassociateServiceRoleFromAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateServiceRoleFromAccount(
    options?: RequestOptions,
  ): ApiPromise<
    DisassociateServiceRoleFromAccountResponse,
    Greengrass.DisassociateServiceRoleFromAccountError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/servicerole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: disassociateServiceRoleFromAccountResponseSchema },
        errorFactory: Greengrass.DisassociateServiceRoleFromAccountError,
      },
      options,
    );
  }

  /**
   * Get Component
   *
   * @remarks
   * Gets the recipe for a version of a component.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetComponentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getComponent(
    request: Greengrass.GetComponentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetComponentResponse, Greengrass.GetComponentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/v2/components/{arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "arn", value: request.arn, schema: s.string() }],
        query: [
          {
            name: "recipeOutputFormat",
            value: request.recipeOutputFormat,
            schema: s.optional(s.lazy(() => recipeOutputFormatGetComponentSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getComponentResponseSchema },
        errorFactory: Greengrass.GetComponentError,
      },
      options,
    );
  }

  /**
   * Get Component Version Artifact
   *
   * @remarks
   * Gets the pre-signed URL to download a public or a Lambda component artifact. Core devices call
   * this operation to identify the URL that they can use to download an artifact to install.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetComponentVersionArtifactError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getComponentVersionArtifact(
    request: Greengrass.GetComponentVersionArtifactRequest,
    options?: RequestOptions,
  ): ApiPromise<GetComponentVersionArtifactResponse, Greengrass.GetComponentVersionArtifactError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/v2/components/{arn}/artifacts/{artifactName+}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "arn", value: request.arn, schema: s.string() },
          { name: "artifactName", value: request.artifactName, schema: s.string() },
        ],
        query: [
          {
            name: "s3EndpointType",
            value: request.s3EndpointType,
            schema: s.optional(s.lazy(() => s3EndpointTypeSchema)),
          },
        ],
        headers: [
          {
            name: "x-amz-iot-endpoint-type",
            value: request.xAmzIotEndpointType,
            schema: s.optional(s.lazy(() => xAmzIotEndpointTypeSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getComponentVersionArtifactResponseSchema },
        errorFactory: Greengrass.GetComponentVersionArtifactError,
      },
      options,
    );
  }

  /**
   * Get Connectivity Info
   *
   * @remarks
   * Retrieves connectivity information for a Greengrass core device. Connectivity information
   * includes endpoints and ports where client devices can connect to an MQTT broker on the core
   * device. When a client device calls the IoT Greengrass discovery API, IoT Greengrass returns
   * connectivity information for all of the core devices where the client device can connect. For
   * more information, see Connect client devices to core devices in the IoT Greengrass Version 2
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetConnectivityInfoError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConnectivityInfo(
    request: Greengrass.GetConnectivityInfoRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectivityInfoResponse, Greengrass.GetConnectivityInfoError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/things/{thingName}/connectivityInfo"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectivityInfoResponseSchema },
        errorFactory: Greengrass.GetConnectivityInfoError,
      },
      options,
    );
  }

  /**
   * Get Connectivity Info
   *
   * @remarks
   * Retrieves the connectivity information for a core.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetConnectivityInfo1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConnectivityInfo1(
    request: Greengrass.GetConnectivityInfo1Request,
    options?: RequestOptions,
  ): ApiPromise<GreengrassGetConnectivityInfoResponse, Greengrass.GetConnectivityInfo1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/things/{ThingName}/connectivityInfo"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ThingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: greengrassGetConnectivityInfoResponseSchema },
        errorFactory: Greengrass.GetConnectivityInfo1Error,
      },
      options,
    );
  }

  /**
   * Get Connector Definition
   *
   * @remarks
   * Retrieves information about a connector definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetConnectorDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConnectorDefinition(
    request: Greengrass.GetConnectorDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectorDefinitionResponse, Greengrass.GetConnectorDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/connectors/{ConnectorDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ConnectorDefinitionId", value: request.connectorDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectorDefinitionResponseSchema },
        errorFactory: Greengrass.GetConnectorDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Core Definition
   *
   * @remarks
   * Retrieves information about a core definition version.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetCoreDefinitionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCoreDefinition(
    request: Greengrass.GetCoreDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCoreDefinitionResponse, Greengrass.GetCoreDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/cores/{CoreDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreDefinitionId", value: request.coreDefinitionId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCoreDefinitionResponseSchema },
        errorFactory: Greengrass.GetCoreDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Core Device
   *
   * @remarks
   * Retrieves metadata for a Greengrass core device. IoT Greengrass relies on individual devices to
   * send status updates to the Amazon Web Services Cloud. If the IoT Greengrass Core software isn't
   * running on the device, or if device isn't connected to the Amazon Web Services Cloud, then the
   * reported status of that device might not reflect its current status. The status timestamp
   * indicates when the device status was last updated. Core devices send status updates at the
   * following times: When the IoT Greengrass Core software starts When the core device receives a
   * deployment from the Amazon Web Services Cloud When the status of any component on the core
   * device becomes BROKEN At a regular interval that you can configure, which defaults to 24 hours
   * For IoT Greengrass Core v2.7.0, the core device sends status updates upon local deployment and
   * cloud deployment
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetCoreDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCoreDevice(
    request: Greengrass.GetCoreDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCoreDeviceResponse, Greengrass.GetCoreDeviceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/v2/coreDevices/{coreDeviceThingName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "coreDeviceThingName", value: request.coreDeviceThingName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCoreDeviceResponseSchema },
        errorFactory: Greengrass.GetCoreDeviceError,
      },
      options,
    );
  }

  /**
   * Get Deployment
   *
   * @remarks
   * Gets a deployment. Deployments define the components that run on Greengrass core devices.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDeployment(
    request: Greengrass.GetDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDeploymentResponse, Greengrass.GetDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/v2/deployments/{deploymentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "deploymentId", value: request.deploymentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDeploymentResponseSchema },
        errorFactory: Greengrass.GetDeploymentError,
      },
      options,
    );
  }

  /**
   * Get Device Definition
   *
   * @remarks
   * Retrieves information about a device definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetDeviceDefinitionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDeviceDefinition(
    request: Greengrass.GetDeviceDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDeviceDefinitionResponse, Greengrass.GetDeviceDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/devices/{DeviceDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DeviceDefinitionId", value: request.deviceDefinitionId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDeviceDefinitionResponseSchema },
        errorFactory: Greengrass.GetDeviceDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Function Definition
   *
   * @remarks
   * Retrieves information about a Lambda function definition, including its creation time and
   * latest version.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetFunctionDefinitionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFunctionDefinition(
    request: Greengrass.GetFunctionDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFunctionDefinitionResponse, Greengrass.GetFunctionDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/functions/{FunctionDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FunctionDefinitionId", value: request.functionDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFunctionDefinitionResponseSchema },
        errorFactory: Greengrass.GetFunctionDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Group
   *
   * @remarks
   * Retrieves information about a group.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getGroup(
    request: Greengrass.GetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGroupResponse, Greengrass.GetGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGroupResponseSchema },
        errorFactory: Greengrass.GetGroupError,
      },
      options,
    );
  }

  /**
   * Get Logger Definition
   *
   * @remarks
   * Retrieves information about a logger definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetLoggerDefinitionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLoggerDefinition(
    request: Greengrass.GetLoggerDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLoggerDefinitionResponse, Greengrass.GetLoggerDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/loggers/{LoggerDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "LoggerDefinitionId", value: request.loggerDefinitionId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLoggerDefinitionResponseSchema },
        errorFactory: Greengrass.GetLoggerDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Resource Definition
   *
   * @remarks
   * Retrieves information about a resource definition, including its creation time and latest
   * version.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetResourceDefinitionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getResourceDefinition(
    request: Greengrass.GetResourceDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetResourceDefinitionResponse, Greengrass.GetResourceDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/resources/{ResourceDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ResourceDefinitionId", value: request.resourceDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourceDefinitionResponseSchema },
        errorFactory: Greengrass.GetResourceDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Service Role For Account
   *
   * @remarks
   * Gets the service role associated with IoT Greengrass for your Amazon Web Services account in
   * this Amazon Web Services Region. IoT Greengrass uses this role to verify the identity of client
   * devices and manage core device connectivity information. For more information, see Greengrass
   * service role in the IoT Greengrass Version 2 Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetServiceRoleForAccountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getServiceRoleForAccount(
    options?: RequestOptions,
  ): ApiPromise<GetServiceRoleForAccountResponse, Greengrass.GetServiceRoleForAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/servicerole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getServiceRoleForAccountResponseSchema },
        errorFactory: Greengrass.GetServiceRoleForAccountError,
      },
      options,
    );
  }

  /**
   * Get Subscription Definition
   *
   * @remarks
   * Retrieves information about a subscription definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.GetSubscriptionDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSubscriptionDefinition(
    request: Greengrass.GetSubscriptionDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSubscriptionDefinitionResponse, Greengrass.GetSubscriptionDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/subscriptions/{SubscriptionDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SubscriptionDefinitionId", value: request.subscriptionDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSubscriptionDefinitionResponseSchema },
        errorFactory: Greengrass.GetSubscriptionDefinitionError,
      },
      options,
    );
  }

  /**
   * List Bulk Deployments
   *
   * @remarks
   * Returns a list of bulk deployments.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.ListBulkDeploymentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listBulkDeployments(
    request: Greengrass.ListBulkDeploymentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListBulkDeploymentsResponse, Greengrass.ListBulkDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/bulk/deployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBulkDeploymentsResponseSchema },
        errorFactory: Greengrass.ListBulkDeploymentsError,
      },
      options,
    );
  }

  /**
   * List Client Devices Associated With Core Device
   *
   * @remarks
   * Retrieves a paginated list of client devices that are associated with a core device.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.ListClientDevicesAssociatedWithCoreDeviceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listClientDevicesAssociatedWithCoreDevice(
    request: Greengrass.ListClientDevicesAssociatedWithCoreDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListClientDevicesAssociatedWithCoreDeviceResponse,
    Greengrass.ListClientDevicesAssociatedWithCoreDeviceError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/v2/coreDevices/{coreDeviceThingName}/associatedClientDevices",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "coreDeviceThingName", value: request.coreDeviceThingName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listClientDevicesAssociatedWithCoreDeviceResponseSchema },
        errorFactory: Greengrass.ListClientDevicesAssociatedWithCoreDeviceError,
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
   * @throws {@link Greengrass.ListComponentVersionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listComponentVersions(
    request: Greengrass.ListComponentVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListComponentVersionsResponse, Greengrass.ListComponentVersionsError> {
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
        errorFactory: Greengrass.ListComponentVersionsError,
      },
      options,
    );
  }

  /**
   * List Components
   *
   * @remarks
   * Retrieves a paginated list of component summaries. This list includes components that you have
   * permission to view.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.ListComponentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listComponents(
    request: Greengrass.ListComponentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListComponentsResponse, Greengrass.ListComponentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/v2/components"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "scope", value: request.scope, schema: s.optional(s.lazy(() => scopeSchema)) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listComponentsResponseSchema },
        errorFactory: Greengrass.ListComponentsError,
      },
      options,
    );
  }

  /**
   * List Connector Definitions
   *
   * @remarks
   * Retrieves a list of connector definitions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listConnectorDefinitions(
    request: Greengrass.ListConnectorDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListConnectorDefinitionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/connectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listConnectorDefinitionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Core Definitions
   *
   * @remarks
   * Retrieves a list of core definitions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCoreDefinitions(
    request: Greengrass.ListCoreDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCoreDefinitionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/cores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCoreDefinitionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Core Devices
   *
   * @remarks
   * Retrieves a paginated list of Greengrass core devices. IoT Greengrass relies on individual
   * devices to send status updates to the Amazon Web Services Cloud. If the IoT Greengrass Core
   * software isn't running on the device, or if device isn't connected to the Amazon Web Services
   * Cloud, then the reported status of that device might not reflect its current status. The status
   * timestamp indicates when the device status was last updated. Core devices send status updates
   * at the following times: When the IoT Greengrass Core software starts When the core device
   * receives a deployment from the Amazon Web Services Cloud For Greengrass nucleus 2.12.2 and
   * earlier, the core device sends status updates when the status of any component on the core
   * device becomes ERRORED or BROKEN. For Greengrass nucleus 2.12.3 and later, the core device
   * sends status updates when the status of any component on the core device becomes ERRORED,
   * BROKEN, RUNNING, or FINISHED. At a regular interval that you can configure, which defaults to
   * 24 hours For IoT Greengrass Core v2.7.0, the core device sends status updates upon local
   * deployment and cloud deployment
   *
   * @returns Success
   *
   * @throws {@link Greengrass.ListCoreDevicesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCoreDevices(
    request: Greengrass.ListCoreDevicesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCoreDevicesResponse, Greengrass.ListCoreDevicesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/v2/coreDevices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "thingGroupArn", value: request.thingGroupArn, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListCoreDevicesSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "runtime", value: request.runtime, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCoreDevicesResponseSchema },
        errorFactory: Greengrass.ListCoreDevicesError,
      },
      options,
    );
  }

  /**
   * List Deployments
   *
   * @remarks
   * Retrieves a paginated list of deployments.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.ListDeploymentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDeployments(
    request: Greengrass.ListDeploymentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDeploymentsResponse, Greengrass.ListDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/v2/deployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "targetArn", value: request.targetArn, schema: s.optional(s.string()) },
          {
            name: "historyFilter",
            value: request.historyFilter,
            schema: s.optional(s.lazy(() => historyFilterSchema)),
          },
          { name: "parentTargetArn", value: request.parentTargetArn, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDeploymentsResponseSchema },
        errorFactory: Greengrass.ListDeploymentsError,
      },
      options,
    );
  }

  /**
   * List Device Definitions
   *
   * @remarks
   * Retrieves a list of device definitions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDeviceDefinitions(
    request: Greengrass.ListDeviceDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDeviceDefinitionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/devices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDeviceDefinitionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Effective Deployments
   *
   * @remarks
   * Retrieves a paginated list of deployment jobs that IoT Greengrass sends to Greengrass core
   * devices.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.ListEffectiveDeploymentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEffectiveDeployments(
    request: Greengrass.ListEffectiveDeploymentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEffectiveDeploymentsResponse, Greengrass.ListEffectiveDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/v2/coreDevices/{coreDeviceThingName}/effectiveDeployments",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "coreDeviceThingName", value: request.coreDeviceThingName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEffectiveDeploymentsResponseSchema },
        errorFactory: Greengrass.ListEffectiveDeploymentsError,
      },
      options,
    );
  }

  /**
   * List Function Definitions
   *
   * @remarks
   * Retrieves a list of Lambda function definitions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFunctionDefinitions(
    request: Greengrass.ListFunctionDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListFunctionDefinitionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/functions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFunctionDefinitionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Groups
   *
   * @remarks
   * Retrieves a list of groups.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroups(
    request: Greengrass.ListGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListGroupsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGroupsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Installed Components
   *
   * @remarks
   * Retrieves a paginated list of the components that a Greengrass core device runs. By default,
   * this list doesn't include components that are deployed as dependencies of other components. To
   * include dependencies in the response, set the topologyFilter parameter to ALL. IoT Greengrass
   * relies on individual devices to send status updates to the Amazon Web Services Cloud. If the
   * IoT Greengrass Core software isn't running on the device, or if device isn't connected to the
   * Amazon Web Services Cloud, then the reported status of that device might not reflect its
   * current status. The status timestamp indicates when the device status was last updated. Core
   * devices send status updates at the following times: When the IoT Greengrass Core software
   * starts When the core device receives a deployment from the Amazon Web Services Cloud When the
   * status of any component on the core device becomes BROKEN At a regular interval that you can
   * configure, which defaults to 24 hours For IoT Greengrass Core v2.7.0, the core device sends
   * status updates upon local deployment and cloud deployment
   *
   * @returns Success
   *
   * @throws {@link Greengrass.ListInstalledComponentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInstalledComponents(
    request: Greengrass.ListInstalledComponentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInstalledComponentsResponse, Greengrass.ListInstalledComponentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/v2/coreDevices/{coreDeviceThingName}/installedComponents",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "coreDeviceThingName", value: request.coreDeviceThingName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "topologyFilter",
            value: request.topologyFilter,
            schema: s.optional(s.lazy(() => topologyFilterSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInstalledComponentsResponseSchema },
        errorFactory: Greengrass.ListInstalledComponentsError,
      },
      options,
    );
  }

  /**
   * List Logger Definitions
   *
   * @remarks
   * Retrieves a list of logger definitions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLoggerDefinitions(
    request: Greengrass.ListLoggerDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListLoggerDefinitionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/loggers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listLoggerDefinitionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Resource Definitions
   *
   * @remarks
   * Retrieves a list of resource definitions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listResourceDefinitions(
    request: Greengrass.ListResourceDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListResourceDefinitionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/resources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listResourceDefinitionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Subscription Definitions
   *
   * @remarks
   * Retrieves a list of subscription definitions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSubscriptionDefinitions(
    request: Greengrass.ListSubscriptionDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSubscriptionDefinitionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/definition/subscriptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSubscriptionDefinitionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Resolve Component Candidates
   *
   * @remarks
   * Retrieves a list of components that meet the component, version, and platform requirements of a
   * deployment. Greengrass core devices call this operation when they receive a deployment to
   * identify the components to install. This operation identifies components that meet all
   * dependency requirements for a deployment. If the requirements conflict, then this operation
   * returns an error and the deployment fails. For example, this occurs if component A requires
   * version >2.0.0 and component B requires version of a component dependency. When you specify the
   * component candidates to resolve, IoT Greengrass compares each component's digest from the core
   * device with the component's digest in the Amazon Web Services Cloud. If the digests don't
   * match, then IoT Greengrass specifies to use the version from the Amazon Web Services Cloud. To
   * use this operation, you must use the data plane API endpoint and authenticate with an IoT
   * device certificate. For more information, see IoT Greengrass endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.ResolveComponentCandidatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  resolveComponentCandidates(
    request: Greengrass.ResolveComponentCandidatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ResolveComponentCandidatesResponse, Greengrass.ResolveComponentCandidatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/v2/resolveComponentCandidates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassV2ResolveComponentCandidatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: resolveComponentCandidatesResponseSchema },
        errorFactory: Greengrass.ResolveComponentCandidatesError,
      },
      options,
    );
  }

  /**
   * Start Bulk Deployment
   *
   * @remarks
   * Deploys multiple groups in one operation. This action starts the bulk deployment of a specified
   * set of group versions. Each group version deployment will be triggered with an adaptive rate
   * that has a fixed upper limit. We recommend that you include an ''X-Amzn-Client-Token'' token in
   * every ''StartBulkDeployment'' request. These requests are idempotent with respect to the token
   * and the request parameters.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.StartBulkDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startBulkDeployment(
    request: Greengrass.StartBulkDeploymentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartBulkDeploymentResponse, Greengrass.StartBulkDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/bulk/deployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassBulkDeploymentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startBulkDeploymentResponseSchema },
        errorFactory: Greengrass.StartBulkDeploymentError,
      },
      options,
    );
  }

  /**
   * Update Connectivity Info
   *
   * @remarks
   * Updates connectivity information for a Greengrass core device. Connectivity information
   * includes endpoints and ports where client devices can connect to an MQTT broker on the core
   * device. When a client device calls the IoT Greengrass discovery API, IoT Greengrass returns
   * connectivity information for all of the core devices where the client device can connect. For
   * more information, see Connect client devices to core devices in the IoT Greengrass Version 2
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.UpdateConnectivityInfoError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConnectivityInfo(
    request: Greengrass.UpdateConnectivityInfoRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateConnectivityInfoResponse, Greengrass.UpdateConnectivityInfoError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/things/{thingName}/connectivityInfo"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassThingsConnectivityInfoRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateConnectivityInfoResponseSchema },
        errorFactory: Greengrass.UpdateConnectivityInfoError,
      },
      options,
    );
  }

  /**
   * Update Connectivity Info
   *
   * @remarks
   * Updates the connectivity information for the core. Any devices that belong to the group which
   * has this core will receive this information in order to find the location of the core and
   * connect to it.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.UpdateConnectivityInfo1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConnectivityInfo1(
    request: Greengrass.UpdateConnectivityInfo1Request,
    options?: RequestOptions,
  ): ApiPromise<GreengrassUpdateConnectivityInfoResponse, Greengrass.UpdateConnectivityInfo1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/things/{ThingName}/connectivityInfo"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ThingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => greengrassThingsConnectivityInfoRequestUpdateConnectivityInfoSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: greengrassUpdateConnectivityInfoResponseSchema },
        errorFactory: Greengrass.UpdateConnectivityInfo1Error,
      },
      options,
    );
  }

  /**
   * Update Connector Definition
   *
   * @remarks
   * Updates a connector definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.UpdateConnectorDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConnectorDefinition(
    request: Greengrass.UpdateConnectorDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.UpdateConnectorDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/definition/connectors/{ConnectorDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ConnectorDefinitionId", value: request.connectorDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => greengrassDefinitionConnectorsRequestUpdateConnectorDefinitionSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.UpdateConnectorDefinitionError,
      },
      options,
    );
  }

  /**
   * Update Core Definition
   *
   * @remarks
   * Updates a core definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.UpdateCoreDefinitionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCoreDefinition(
    request: Greengrass.UpdateCoreDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.UpdateCoreDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/definition/cores/{CoreDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreDefinitionId", value: request.coreDefinitionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassDefinitionCoresRequestUpdateCoreDefinitionSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.UpdateCoreDefinitionError,
      },
      options,
    );
  }

  /**
   * Update Device Definition
   *
   * @remarks
   * Updates a device definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.UpdateDeviceDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDeviceDefinition(
    request: Greengrass.UpdateDeviceDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.UpdateDeviceDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/definition/devices/{DeviceDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DeviceDefinitionId", value: request.deviceDefinitionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassDefinitionDevicesRequestUpdateDeviceDefinitionSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.UpdateDeviceDefinitionError,
      },
      options,
    );
  }

  /**
   * Update Function Definition
   *
   * @remarks
   * Updates a Lambda function definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.UpdateFunctionDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFunctionDefinition(
    request: Greengrass.UpdateFunctionDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.UpdateFunctionDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/definition/functions/{FunctionDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FunctionDefinitionId", value: request.functionDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => greengrassDefinitionFunctionsRequestUpdateFunctionDefinitionSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.UpdateFunctionDefinitionError,
      },
      options,
    );
  }

  /**
   * Update Group
   *
   * @remarks
   * Updates a group.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.UpdateGroupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateGroup(
    request: Greengrass.UpdateGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.UpdateGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassGroupsRequestUpdateGroupSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.UpdateGroupError,
      },
      options,
    );
  }

  /**
   * Update Logger Definition
   *
   * @remarks
   * Updates a logger definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.UpdateLoggerDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLoggerDefinition(
    request: Greengrass.UpdateLoggerDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.UpdateLoggerDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/definition/loggers/{LoggerDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "LoggerDefinitionId", value: request.loggerDefinitionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassDefinitionLoggersRequestUpdateLoggerDefinitionSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.UpdateLoggerDefinitionError,
      },
      options,
    );
  }

  /**
   * Update Resource Definition
   *
   * @remarks
   * Updates a resource definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.UpdateResourceDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateResourceDefinition(
    request: Greengrass.UpdateResourceDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.UpdateResourceDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/definition/resources/{ResourceDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ResourceDefinitionId", value: request.resourceDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => greengrassDefinitionResourcesRequestUpdateResourceDefinitionSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.UpdateResourceDefinitionError,
      },
      options,
    );
  }

  /**
   * Update Subscription Definition
   *
   * @remarks
   * Updates a subscription definition.
   *
   * @returns Success
   *
   * @throws {@link Greengrass.UpdateSubscriptionDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSubscriptionDefinition(
    request: Greengrass.UpdateSubscriptionDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Greengrass.UpdateSubscriptionDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/definition/subscriptions/{SubscriptionDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SubscriptionDefinitionId", value: request.subscriptionDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => greengrassDefinitionSubscriptionsRequestUpdateSubscriptionDefinitionSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Greengrass.UpdateSubscriptionDefinitionError,
      },
      options,
    );
  }
}

export namespace Greengrass {
  export type AssociateServiceRoleToAccountRequest = {
    body?: GreengrassServiceroleRequest;
  };

  export class AssociateServiceRoleToAccountError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateServiceRoleToAccountError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type BatchAssociateClientDeviceWithCoreDeviceRequest = {
    /** The name of the core device. This is also the name of the IoT thing. */
    coreDeviceThingName: string;
    body?: GreengrassV2CoreDevicesAssociateClientDevicesRequest;
  };

  export class BatchAssociateClientDeviceWithCoreDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchAssociateClientDeviceWithCoreDeviceError> = [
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

  export type BatchDisassociateClientDeviceFromCoreDeviceRequest = {
    /** The name of the core device. This is also the name of the IoT thing. */
    coreDeviceThingName: string;
    body?: GreengrassV2CoreDevicesDisassociateClientDevicesRequest;
  };

  export class BatchDisassociateClientDeviceFromCoreDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDisassociateClientDeviceFromCoreDeviceError> = [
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

  export type CancelDeploymentRequest = {
    /** The ID of the deployment. */
    deploymentId: string;
  };

  export class CancelDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelDeploymentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type CreateComponentVersionRequest = {
    body?: GreengrassV2CreateComponentVersionRequest;
  };

  export class CreateComponentVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestAlreadyInProgressException", RequestAlreadyInProgressException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateComponentVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "requestAlreadyInProgressException",
        decode: { kind: "json", schema: requestAlreadyInProgressExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateConnectorDefinitionRequest = {
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassDefinitionConnectorsRequest;
  };

  export class CreateConnectorDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateConnectorDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateCoreDefinitionRequest = {
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassDefinitionCoresRequest;
  };

  export class CreateCoreDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCoreDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateDeploymentRequest = {
    body?: GreengrassV2DeploymentsRequest;
  };

  export class CreateDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestAlreadyInProgressException", RequestAlreadyInProgressException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDeploymentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "requestAlreadyInProgressException",
        decode: { kind: "json", schema: requestAlreadyInProgressExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateDeviceDefinitionRequest = {
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassDefinitionDevicesRequest;
  };

  export class CreateDeviceDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDeviceDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateFunctionDefinitionRequest = {
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassDefinitionFunctionsRequest;
  };

  export class CreateFunctionDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateFunctionDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateGroupRequest = {
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassGroupsRequest;
  };

  export class CreateGroupError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateGroupError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateLoggerDefinitionRequest = {
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassDefinitionLoggersRequest;
  };

  export class CreateLoggerDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLoggerDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateResourceDefinitionRequest = {
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassDefinitionResourcesRequest;
  };

  export class CreateResourceDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateResourceDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type CreateSoftwareUpdateJobRequest = {
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassUpdatesRequest;
  };

  export class CreateSoftwareUpdateJobError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSoftwareUpdateJobError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type CreateSubscriptionDefinitionRequest = {
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassDefinitionSubscriptionsRequest;
  };

  export class CreateSubscriptionDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<CreateSubscriptionDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type DeleteComponentRequest = {
    /** The ARN of the component version. */
    arn: string;
  };

  export class DeleteComponentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteComponentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type DeleteConnectorDefinitionRequest = {
    /** The ID of the connector definition. */
    connectorDefinitionId: string;
  };

  export class DeleteConnectorDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectorDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type DeleteCoreDefinitionRequest = {
    /** The ID of the core definition. */
    coreDefinitionId: string;
  };

  export class DeleteCoreDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCoreDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type DeleteCoreDeviceRequest = {
    /** The name of the core device. This is also the name of the IoT thing. */
    coreDeviceThingName: string;
  };

  export class DeleteCoreDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCoreDeviceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type DeleteDeploymentRequest = {
    /** The ID of the deployment. */
    deploymentId: string;
  };

  export class DeleteDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeploymentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type DeleteDeviceDefinitionRequest = {
    /** The ID of the device definition. */
    deviceDefinitionId: string;
  };

  export class DeleteDeviceDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeviceDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type DeleteFunctionDefinitionRequest = {
    /** The ID of the Lambda function definition. */
    functionDefinitionId: string;
  };

  export class DeleteFunctionDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFunctionDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type DeleteGroupRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
  };

  export class DeleteGroupError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGroupError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type DeleteLoggerDefinitionRequest = {
    /** The ID of the logger definition. */
    loggerDefinitionId: string;
  };

  export class DeleteLoggerDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLoggerDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type DeleteResourceDefinitionRequest = {
    /** The ID of the resource definition. */
    resourceDefinitionId: string;
  };

  export class DeleteResourceDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourceDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type DeleteSubscriptionDefinitionRequest = {
    /** The ID of the subscription definition. */
    subscriptionDefinitionId: string;
  };

  export class DeleteSubscriptionDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSubscriptionDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type DescribeComponentRequest = {
    /** The ARN of the component version. */
    arn: string;
  };

  export class DescribeComponentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeComponentError> = [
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

  export class DisassociateServiceRoleFromAccountError extends ApiError {
    declare readonly payload: Declared<"internalServerException", InternalServerException> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateServiceRoleFromAccountError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
    ];
  }

  export type GetComponentRequest = {
    /** The ARN of the component version. */
    arn: string;
    /** The format of the recipe. */
    recipeOutputFormat?: RecipeOutputFormatGetComponent;
  };

  export class GetComponentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetComponentError> = [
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

  export type GetComponentVersionArtifactRequest = {
    /**
     * The ARN of the component version. Specify the ARN of a public or a Lambda component version.
     */
    arn: string;
    /**
     * The name of the artifact. You can use the GetComponent operation to download the component
     * recipe, which includes the URI of the artifact. The artifact name is the section of the URI
     * after the scheme. For example, in the artifact URI greengrass:SomeArtifact.zip, the artifact
     * name is SomeArtifact.zip.
     */
    artifactName: string;
    /**
     * Specifies the endpoint to use when getting Amazon S3 pre-signed URLs. All Amazon Web Services
     * Regions except US East (N. Virginia) use REGIONAL in all cases. In the US East (N. Virginia)
     * Region the default is GLOBAL, but you can change it to REGIONAL with this parameter.
     */
    s3EndpointType?: S3EndpointType;
    /**
     * Determines if the Amazon S3 URL returned is a FIPS pre-signed URL endpoint. Specify fips if
     * you want the returned Amazon S3 pre-signed URL to point to an Amazon S3 FIPS endpoint. If you
     * don't specify a value, the default is standard.
     */
    xAmzIotEndpointType?: XAmzIotEndpointType;
  };

  export class GetComponentVersionArtifactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetComponentVersionArtifactError> = [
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

  export type GetConnectivityInfoRequest = {
    /** The name of the core device. This is also the name of the IoT thing. */
    thingName: string;
  };

  export class GetConnectivityInfoError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectivityInfoError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetConnectivityInfo1Request = {
    /** The thing name. */
    thingName: string;
  };

  export class GetConnectivityInfo1Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectivityInfo1Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetConnectorDefinitionRequest = {
    /** The ID of the connector definition. */
    connectorDefinitionId: string;
  };

  export class GetConnectorDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectorDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetCoreDefinitionRequest = {
    /** The ID of the core definition. */
    coreDefinitionId: string;
  };

  export class GetCoreDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetCoreDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetCoreDeviceRequest = {
    /** The name of the core device. This is also the name of the IoT thing. */
    coreDeviceThingName: string;
  };

  export class GetCoreDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCoreDeviceError> = [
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

  export type GetDeploymentRequest = {
    /** The ID of the deployment. */
    deploymentId: string;
  };

  export class GetDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeploymentError> = [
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

  export type GetDeviceDefinitionRequest = {
    /** The ID of the device definition. */
    deviceDefinitionId: string;
  };

  export class GetDeviceDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetDeviceDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetFunctionDefinitionRequest = {
    /** The ID of the Lambda function definition. */
    functionDefinitionId: string;
  };

  export class GetFunctionDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetFunctionDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetGroupRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
  };

  export class GetGroupError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetLoggerDefinitionRequest = {
    /** The ID of the logger definition. */
    loggerDefinitionId: string;
  };

  export class GetLoggerDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetLoggerDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetResourceDefinitionRequest = {
    /** The ID of the resource definition. */
    resourceDefinitionId: string;
  };

  export class GetResourceDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export class GetServiceRoleForAccountError extends ApiError {
    declare readonly payload: Declared<"internalServerException", InternalServerException> | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceRoleForAccountError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
    ];
  }

  export type GetSubscriptionDefinitionRequest = {
    /** The ID of the subscription definition. */
    subscriptionDefinitionId: string;
  };

  export class GetSubscriptionDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetSubscriptionDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ListBulkDeploymentsRequest = {
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class ListBulkDeploymentsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ListBulkDeploymentsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ListClientDevicesAssociatedWithCoreDeviceRequest = {
    /** The name of the core device. This is also the name of the IoT thing. */
    coreDeviceThingName: string;
    /** The maximum number of results to be returned per paginated request. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class ListClientDevicesAssociatedWithCoreDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListClientDevicesAssociatedWithCoreDeviceError> = [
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

  export type ListComponentVersionsRequest = {
    /** The ARN of the component. */
    arn: string;
    /** The maximum number of results to be returned per paginated request. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class ListComponentVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListComponentVersionsError> = [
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

  export type ListComponentsRequest = {
    /** The scope of the components to list. Default: PRIVATE */
    scope?: Scope;
    /** The maximum number of results to be returned per paginated request. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class ListComponentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListComponentsError> = [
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

  export type ListConnectorDefinitionsRequest = {
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export type ListCoreDefinitionsRequest = {
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export type ListCoreDevicesRequest = {
    /**
     * The ARN of the IoT thing group by which to filter. If you specify this parameter, the list
     * includes only core devices that have successfully deployed a deployment that targets the
     * thing group. When you remove a core device from a thing group, the list continues to include
     * that core device.
     */
    thingGroupArn?: string;
    /**
     * The core device status by which to filter. If you specify this parameter, the list includes
     * only core devices that have this status. Choose one of the following options: HEALTHY – The
     * IoT Greengrass Core software and all components run on the core device without issue.
     * UNHEALTHY – The IoT Greengrass Core software or a component is in a failed state on the core
     * device.
     */
    status?: StatusListCoreDevices;
    /** The maximum number of results to be returned per paginated request. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The runtime to be used by the core device. The runtime can be: aws_nucleus_classic
     * aws_nucleus_lite
     */
    runtime?: string;
  };

  export class ListCoreDevicesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCoreDevicesError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListDeploymentsRequest = {
    /** The ARN of the target IoT thing or thing group. */
    targetArn?: string;
    /**
     * The filter for the list of deployments. Choose one of the following options: ALL – The list
     * includes all deployments. LATEST_ONLY – The list includes only the latest revision of each
     * deployment. Default: LATEST_ONLY
     */
    historyFilter?: HistoryFilter;
    /** The parent deployment's target ARN within a subdeployment. */
    parentTargetArn?: string;
    /** The maximum number of results to be returned per paginated request. Default: 50 */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class ListDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDeploymentsError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListDeviceDefinitionsRequest = {
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export type ListEffectiveDeploymentsRequest = {
    /** The name of the core device. This is also the name of the IoT thing. */
    coreDeviceThingName: string;
    /** The maximum number of results to be returned per paginated request. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class ListEffectiveDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEffectiveDeploymentsError> = [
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

  export type ListFunctionDefinitionsRequest = {
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export type ListGroupsRequest = {
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export type ListInstalledComponentsRequest = {
    /** The name of the core device. This is also the name of the IoT thing. */
    coreDeviceThingName: string;
    /** The maximum number of results to be returned per paginated request. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The filter for the list of components. Choose from the following options: ALL – The list
     * includes all components installed on the core device. ROOT – The list includes only root
     * components, which are components that you specify in a deployment. When you choose this
     * option, the list doesn't include components that the core device installs as dependencies of
     * other components. Default: ROOT
     */
    topologyFilter?: TopologyFilter;
  };

  export class ListInstalledComponentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInstalledComponentsError> = [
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

  export type ListLoggerDefinitionsRequest = {
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export type ListResourceDefinitionsRequest = {
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export type ListSubscriptionDefinitionsRequest = {
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export type ResolveComponentCandidatesRequest = {
    body?: GreengrassV2ResolveComponentCandidatesRequest;
  };

  export class ResolveComponentCandidatesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResolveComponentCandidatesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type StartBulkDeploymentRequest = {
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassBulkDeploymentsRequest;
  };

  export class StartBulkDeploymentError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<StartBulkDeploymentError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type UpdateConnectivityInfoRequest = {
    /** The name of the core device. This is also the name of the IoT thing. */
    thingName: string;
    body?: GreengrassThingsConnectivityInfoRequest;
  };

  export class UpdateConnectivityInfoError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConnectivityInfoError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateConnectivityInfo1Request = {
    /** The thing name. */
    thingName: string;
    body?: GreengrassThingsConnectivityInfoRequestUpdateConnectivityInfo;
  };

  export class UpdateConnectivityInfo1Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConnectivityInfo1Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateConnectorDefinitionRequest = {
    /** The ID of the connector definition. */
    connectorDefinitionId: string;
    body?: GreengrassDefinitionConnectorsRequestUpdateConnectorDefinition;
  };

  export class UpdateConnectorDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConnectorDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type UpdateCoreDefinitionRequest = {
    /** The ID of the core definition. */
    coreDefinitionId: string;
    body?: GreengrassDefinitionCoresRequestUpdateCoreDefinition;
  };

  export class UpdateCoreDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCoreDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type UpdateDeviceDefinitionRequest = {
    /** The ID of the device definition. */
    deviceDefinitionId: string;
    body?: GreengrassDefinitionDevicesRequestUpdateDeviceDefinition;
  };

  export class UpdateDeviceDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDeviceDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type UpdateFunctionDefinitionRequest = {
    /** The ID of the Lambda function definition. */
    functionDefinitionId: string;
    body?: GreengrassDefinitionFunctionsRequestUpdateFunctionDefinition;
  };

  export class UpdateFunctionDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFunctionDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type UpdateGroupRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
    body?: GreengrassGroupsRequestUpdateGroup;
  };

  export class UpdateGroupError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGroupError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type UpdateLoggerDefinitionRequest = {
    /** The ID of the logger definition. */
    loggerDefinitionId: string;
    body?: GreengrassDefinitionLoggersRequestUpdateLoggerDefinition;
  };

  export class UpdateLoggerDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLoggerDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type UpdateResourceDefinitionRequest = {
    /** The ID of the resource definition. */
    resourceDefinitionId: string;
    body?: GreengrassDefinitionResourcesRequestUpdateResourceDefinition;
  };

  export class UpdateResourceDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateResourceDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type UpdateSubscriptionDefinitionRequest = {
    /** The ID of the subscription definition. */
    subscriptionDefinitionId: string;
    body?: GreengrassDefinitionSubscriptionsRequestUpdateSubscriptionDefinition;
  };

  export class UpdateSubscriptionDefinitionError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubscriptionDefinitionError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }
}
