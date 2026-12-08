<!-- Generated file — do not edit; regenerated with the SDK. -->

# Greengrass — operations

Accessor: `client.greengrass` · Source: `src/resources/greengrass.ts` · 71 operations · Request and error types: namespace `Greengrass`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-greengrass`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateServiceRoleToAccount

- **Signature**: `associateServiceRoleToAccount(request?: Greengrass.AssociateServiceRoleToAccountRequest, options?: RequestOptions): ApiPromise<AssociateServiceRoleToAccountResponse, Greengrass.AssociateServiceRoleToAccountError>`
- **Wire**: `PUT /greengrass/servicerole`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateServiceRoleToAccountResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.AssociateServiceRoleToAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.AssociateServiceRoleToAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GreengrassServiceroleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassServiceroleRequest` | `greengrassServiceroleRequestSchema` | `src/models/greengrass-servicerole-request.ts` |
| `AssociateServiceRoleToAccountResponse` | `associateServiceRoleToAccountResponseSchema` | `src/models/associate-service-role-to-account-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchAssociateClientDeviceWithCoreDevice

- **Signature**: `batchAssociateClientDeviceWithCoreDevice(request: Greengrass.BatchAssociateClientDeviceWithCoreDeviceRequest, options?: RequestOptions): ApiPromise<BatchAssociateClientDeviceWithCoreDeviceResponse, Greengrass.BatchAssociateClientDeviceWithCoreDeviceError>`
- **Wire**: `POST /greengrass/v2/coreDevices/{coreDeviceThingName}/associateClientDevices`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchAssociateClientDeviceWithCoreDeviceResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.BatchAssociateClientDeviceWithCoreDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.BatchAssociateClientDeviceWithCoreDeviceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `coreDeviceThingName` | `path` | `string` | yes |
| `body` | `body` | `GreengrassV2CoreDevicesAssociateClientDevicesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassV2CoreDevicesAssociateClientDevicesRequest` | `greengrassV2CoreDevicesAssociateClientDevicesRequestSchema` | `src/models/greengrass-v2-core-devices-associate-client-devices-request.ts` |
| `BatchAssociateClientDeviceWithCoreDeviceResponse` | `batchAssociateClientDeviceWithCoreDeviceResponseSchema` | `src/models/batch-associate-client-device-with-core-device-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchDisassociateClientDeviceFromCoreDevice

- **Signature**: `batchDisassociateClientDeviceFromCoreDevice(request: Greengrass.BatchDisassociateClientDeviceFromCoreDeviceRequest, options?: RequestOptions): ApiPromise<BatchDisassociateClientDeviceFromCoreDeviceResponse, Greengrass.BatchDisassociateClientDeviceFromCoreDeviceError>`
- **Wire**: `POST /greengrass/v2/coreDevices/{coreDeviceThingName}/disassociateClientDevices`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDisassociateClientDeviceFromCoreDeviceResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.BatchDisassociateClientDeviceFromCoreDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.BatchDisassociateClientDeviceFromCoreDeviceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `coreDeviceThingName` | `path` | `string` | yes |
| `body` | `body` | `GreengrassV2CoreDevicesDisassociateClientDevicesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassV2CoreDevicesDisassociateClientDevicesRequest` | `greengrassV2CoreDevicesDisassociateClientDevicesRequestSchema` | `src/models/greengrass-v2-core-devices-disassociate-client-devices-request.ts` |
| `BatchDisassociateClientDeviceFromCoreDeviceResponse` | `batchDisassociateClientDeviceFromCoreDeviceResponseSchema` | `src/models/batch-disassociate-client-device-from-core-device-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### cancelDeployment

- **Signature**: `cancelDeployment(request: Greengrass.CancelDeploymentRequest, options?: RequestOptions): ApiPromise<CancelDeploymentResponse, Greengrass.CancelDeploymentError>`
- **Wire**: `POST /greengrass/v2/deployments/{deploymentId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelDeploymentResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CancelDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CancelDeploymentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `deploymentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelDeploymentResponse` | `cancelDeploymentResponseSchema` | `src/models/cancel-deployment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createComponentVersion

- **Signature**: `createComponentVersion(request?: Greengrass.CreateComponentVersionRequest, options?: RequestOptions): ApiPromise<CreateComponentVersionResponse, Greengrass.CreateComponentVersionError>`
- **Wire**: `POST /greengrass/v2/createComponentVersion`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateComponentVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateComponentVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestAlreadyInProgressException"` [400] `RequestAlreadyInProgressException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateComponentVersionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GreengrassV2CreateComponentVersionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassV2CreateComponentVersionRequest` | `greengrassV2CreateComponentVersionRequestSchema` | `src/models/greengrass-v2-create-component-version-request.ts` |
| `CreateComponentVersionResponse` | `createComponentVersionResponseSchema` | `src/models/create-component-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestAlreadyInProgressException` | `requestAlreadyInProgressExceptionSchema` | `src/models/request-already-in-progress-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createConnectorDefinition

- **Signature**: `createConnectorDefinition(request?: Greengrass.CreateConnectorDefinitionRequest, options?: RequestOptions): ApiPromise<CreateConnectorDefinitionResponse, Greengrass.CreateConnectorDefinitionError>`
- **Wire**: `POST /greengrass/definition/connectors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConnectorDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateConnectorDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateConnectorDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassDefinitionConnectorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionConnectorsRequest` | `greengrassDefinitionConnectorsRequestSchema` | `src/models/greengrass-definition-connectors-request.ts` |
| `CreateConnectorDefinitionResponse` | `createConnectorDefinitionResponseSchema` | `src/models/create-connector-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createCoreDefinition

- **Signature**: `createCoreDefinition(request?: Greengrass.CreateCoreDefinitionRequest, options?: RequestOptions): ApiPromise<CreateCoreDefinitionResponse, Greengrass.CreateCoreDefinitionError>`
- **Wire**: `POST /greengrass/definition/cores`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCoreDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateCoreDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateCoreDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassDefinitionCoresRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionCoresRequest` | `greengrassDefinitionCoresRequestSchema` | `src/models/greengrass-definition-cores-request.ts` |
| `CreateCoreDefinitionResponse` | `createCoreDefinitionResponseSchema` | `src/models/create-core-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createDeployment

- **Signature**: `createDeployment(request?: Greengrass.CreateDeploymentRequest, options?: RequestOptions): ApiPromise<CreateDeploymentResponse, Greengrass.CreateDeploymentError>`
- **Wire**: `POST /greengrass/v2/deployments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDeploymentResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestAlreadyInProgressException"` [400] `RequestAlreadyInProgressException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateDeploymentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GreengrassV2DeploymentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassV2DeploymentsRequest` | `greengrassV2DeploymentsRequestSchema` | `src/models/greengrass-v2-deployments-request.ts` |
| `CreateDeploymentResponse` | `createDeploymentResponseSchema` | `src/models/create-deployment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestAlreadyInProgressException` | `requestAlreadyInProgressExceptionSchema` | `src/models/request-already-in-progress-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createDeviceDefinition

- **Signature**: `createDeviceDefinition(request?: Greengrass.CreateDeviceDefinitionRequest, options?: RequestOptions): ApiPromise<CreateDeviceDefinitionResponse, Greengrass.CreateDeviceDefinitionError>`
- **Wire**: `POST /greengrass/definition/devices`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDeviceDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateDeviceDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateDeviceDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassDefinitionDevicesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionDevicesRequest` | `greengrassDefinitionDevicesRequestSchema` | `src/models/greengrass-definition-devices-request.ts` |
| `CreateDeviceDefinitionResponse` | `createDeviceDefinitionResponseSchema` | `src/models/create-device-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createFunctionDefinition

- **Signature**: `createFunctionDefinition(request?: Greengrass.CreateFunctionDefinitionRequest, options?: RequestOptions): ApiPromise<CreateFunctionDefinitionResponse, Greengrass.CreateFunctionDefinitionError>`
- **Wire**: `POST /greengrass/definition/functions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFunctionDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateFunctionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateFunctionDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassDefinitionFunctionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionFunctionsRequest` | `greengrassDefinitionFunctionsRequestSchema` | `src/models/greengrass-definition-functions-request.ts` |
| `CreateFunctionDefinitionResponse` | `createFunctionDefinitionResponseSchema` | `src/models/create-function-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createGroup

- **Signature**: `createGroup(request?: Greengrass.CreateGroupRequest, options?: RequestOptions): ApiPromise<CreateGroupResponse, Greengrass.CreateGroupError>`
- **Wire**: `POST /greengrass/groups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGroupResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassGroupsRequest` | `greengrassGroupsRequestSchema` | `src/models/greengrass-groups-request.ts` |
| `CreateGroupResponse` | `createGroupResponseSchema` | `src/models/create-group-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createLoggerDefinition

- **Signature**: `createLoggerDefinition(request?: Greengrass.CreateLoggerDefinitionRequest, options?: RequestOptions): ApiPromise<CreateLoggerDefinitionResponse, Greengrass.CreateLoggerDefinitionError>`
- **Wire**: `POST /greengrass/definition/loggers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLoggerDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateLoggerDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateLoggerDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassDefinitionLoggersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionLoggersRequest` | `greengrassDefinitionLoggersRequestSchema` | `src/models/greengrass-definition-loggers-request.ts` |
| `CreateLoggerDefinitionResponse` | `createLoggerDefinitionResponseSchema` | `src/models/create-logger-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createResourceDefinition

- **Signature**: `createResourceDefinition(request?: Greengrass.CreateResourceDefinitionRequest, options?: RequestOptions): ApiPromise<CreateResourceDefinitionResponse, Greengrass.CreateResourceDefinitionError>`
- **Wire**: `POST /greengrass/definition/resources`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateResourceDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateResourceDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateResourceDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassDefinitionResourcesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionResourcesRequest` | `greengrassDefinitionResourcesRequestSchema` | `src/models/greengrass-definition-resources-request.ts` |
| `CreateResourceDefinitionResponse` | `createResourceDefinitionResponseSchema` | `src/models/create-resource-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createSoftwareUpdateJob

- **Signature**: `createSoftwareUpdateJob(request?: Greengrass.CreateSoftwareUpdateJobRequest, options?: RequestOptions): ApiPromise<CreateSoftwareUpdateJobResponse, Greengrass.CreateSoftwareUpdateJobError>`
- **Wire**: `POST /greengrass/updates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSoftwareUpdateJobResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateSoftwareUpdateJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateSoftwareUpdateJobRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassUpdatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassUpdatesRequest` | `greengrassUpdatesRequestSchema` | `src/models/greengrass-updates-request.ts` |
| `CreateSoftwareUpdateJobResponse` | `createSoftwareUpdateJobResponseSchema` | `src/models/create-software-update-job-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### createSubscriptionDefinition

- **Signature**: `createSubscriptionDefinition(request?: Greengrass.CreateSubscriptionDefinitionRequest, options?: RequestOptions): ApiPromise<CreateSubscriptionDefinitionResponse, Greengrass.CreateSubscriptionDefinitionError>`
- **Wire**: `POST /greengrass/definition/subscriptions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSubscriptionDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.CreateSubscriptionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.CreateSubscriptionDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassDefinitionSubscriptionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionSubscriptionsRequest` | `greengrassDefinitionSubscriptionsRequestSchema` | `src/models/greengrass-definition-subscriptions-request.ts` |
| `CreateSubscriptionDefinitionResponse` | `createSubscriptionDefinitionResponseSchema` | `src/models/create-subscription-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### deleteComponent

- **Signature**: `deleteComponent(request: Greengrass.DeleteComponentRequest, options?: RequestOptions): ApiPromise<string, Greengrass.DeleteComponentError>`
- **Wire**: `DELETE /greengrass/v2/components/{arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteComponentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteComponentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteConnectorDefinition

- **Signature**: `deleteConnectorDefinition(request: Greengrass.DeleteConnectorDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.DeleteConnectorDefinitionError>`
- **Wire**: `DELETE /greengrass/definition/connectors/{ConnectorDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteConnectorDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteConnectorDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectorDefinitionId` | `path` | `ConnectorDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### deleteCoreDefinition

- **Signature**: `deleteCoreDefinition(request: Greengrass.DeleteCoreDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.DeleteCoreDefinitionError>`
- **Wire**: `DELETE /greengrass/definition/cores/{CoreDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteCoreDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteCoreDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreDefinitionId` | `path` | `CoreDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### deleteCoreDevice

- **Signature**: `deleteCoreDevice(request: Greengrass.DeleteCoreDeviceRequest, options?: RequestOptions): ApiPromise<string, Greengrass.DeleteCoreDeviceError>`
- **Wire**: `DELETE /greengrass/v2/coreDevices/{coreDeviceThingName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteCoreDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteCoreDeviceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `coreDeviceThingName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteDeployment

- **Signature**: `deleteDeployment(request: Greengrass.DeleteDeploymentRequest, options?: RequestOptions): ApiPromise<string, Greengrass.DeleteDeploymentError>`
- **Wire**: `DELETE /greengrass/v2/deployments/{deploymentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteDeploymentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `deploymentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteDeviceDefinition

- **Signature**: `deleteDeviceDefinition(request: Greengrass.DeleteDeviceDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.DeleteDeviceDefinitionError>`
- **Wire**: `DELETE /greengrass/definition/devices/{DeviceDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteDeviceDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteDeviceDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `deviceDefinitionId` | `path` | `DeviceDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### deleteFunctionDefinition

- **Signature**: `deleteFunctionDefinition(request: Greengrass.DeleteFunctionDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.DeleteFunctionDefinitionError>`
- **Wire**: `DELETE /greengrass/definition/functions/{FunctionDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteFunctionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteFunctionDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `functionDefinitionId` | `path` | `FunctionDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### deleteGroup

- **Signature**: `deleteGroup(request: Greengrass.DeleteGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.DeleteGroupError>`
- **Wire**: `DELETE /greengrass/groups/{GroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### deleteLoggerDefinition

- **Signature**: `deleteLoggerDefinition(request: Greengrass.DeleteLoggerDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.DeleteLoggerDefinitionError>`
- **Wire**: `DELETE /greengrass/definition/loggers/{LoggerDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteLoggerDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteLoggerDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `loggerDefinitionId` | `path` | `LoggerDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### deleteResourceDefinition

- **Signature**: `deleteResourceDefinition(request: Greengrass.DeleteResourceDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.DeleteResourceDefinitionError>`
- **Wire**: `DELETE /greengrass/definition/resources/{ResourceDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteResourceDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteResourceDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceDefinitionId` | `path` | `ResourceDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### deleteSubscriptionDefinition

- **Signature**: `deleteSubscriptionDefinition(request: Greengrass.DeleteSubscriptionDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.DeleteSubscriptionDefinitionError>`
- **Wire**: `DELETE /greengrass/definition/subscriptions/{SubscriptionDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DeleteSubscriptionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DeleteSubscriptionDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionDefinitionId` | `path` | `SubscriptionDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### describeComponent

- **Signature**: `describeComponent(request: Greengrass.DescribeComponentRequest, options?: RequestOptions): ApiPromise<DescribeComponentResponse, Greengrass.DescribeComponentError>`
- **Wire**: `GET /greengrass/v2/components/{arn}/metadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeComponentResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DescribeComponentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.DescribeComponentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeComponentResponse` | `describeComponentResponseSchema` | `src/models/describe-component-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disassociateServiceRoleFromAccount

- **Signature**: `disassociateServiceRoleFromAccount(options?: RequestOptions): ApiPromise<DisassociateServiceRoleFromAccountResponse, Greengrass.DisassociateServiceRoleFromAccountError>`
- **Wire**: `DELETE /greengrass/servicerole`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateServiceRoleFromAccountResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.DisassociateServiceRoleFromAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateServiceRoleFromAccountResponse` | `disassociateServiceRoleFromAccountResponseSchema` | `src/models/disassociate-service-role-from-account-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |

### getComponent

- **Signature**: `getComponent(request: Greengrass.GetComponentRequest, options?: RequestOptions): ApiPromise<GetComponentResponse, Greengrass.GetComponentError>`
- **Wire**: `GET /greengrass/v2/components/{arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetComponentResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetComponentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetComponentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `path` | `string` | yes |
| `recipeOutputFormat` | `query` | `RecipeOutputFormatGetComponent` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecipeOutputFormatGetComponent` | `recipeOutputFormatGetComponentSchema` | `src/models/recipe-output-format-get-component.ts` |
| `GetComponentResponse` | `getComponentResponseSchema` | `src/models/get-component-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getComponentVersionArtifact

- **Signature**: `getComponentVersionArtifact(request: Greengrass.GetComponentVersionArtifactRequest, options?: RequestOptions): ApiPromise<GetComponentVersionArtifactResponse, Greengrass.GetComponentVersionArtifactError>`
- **Wire**: `GET /greengrass/v2/components/{arn}/artifacts/{artifactName+}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetComponentVersionArtifactResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetComponentVersionArtifactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetComponentVersionArtifactRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | — | `string` | yes |
| `artifactName` | `path` | — | `string` | yes |
| `s3EndpointType` | `query` | — | `S3EndpointType` | no |
| `xAmzIotEndpointType` | `header` | `x-amz-iot-endpoint-type` | `XAmzIotEndpointType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `S3EndpointType` | `s3EndpointTypeSchema` | `src/models/s3-endpoint-type.ts` |
| `XAmzIotEndpointType` | `xAmzIotEndpointTypeSchema` | `src/models/xamz-iot-endpoint-type.ts` |
| `GetComponentVersionArtifactResponse` | `getComponentVersionArtifactResponseSchema` | `src/models/get-component-version-artifact-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getConnectivityInfo

- **Signature**: `getConnectivityInfo(request: Greengrass.GetConnectivityInfoRequest, options?: RequestOptions): ApiPromise<GetConnectivityInfoResponse, Greengrass.GetConnectivityInfoError>`
- **Wire**: `GET /greengrass/things/{thingName}/connectivityInfo`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectivityInfoResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetConnectivityInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetConnectivityInfoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectivityInfoResponse` | `getConnectivityInfoResponseSchema` | `src/models/get-connectivity-info-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getConnectivityInfo1

- **Signature**: `getConnectivityInfo1(request: Greengrass.GetConnectivityInfo1Request, options?: RequestOptions): ApiPromise<GreengrassGetConnectivityInfoResponse, Greengrass.GetConnectivityInfo1Error>`
- **Wire**: `GET /greengrass/things/{ThingName}/connectivityInfo`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GreengrassGetConnectivityInfoResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetConnectivityInfo1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetConnectivityInfo1Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | `ThingName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassGetConnectivityInfoResponse` | `greengrassGetConnectivityInfoResponseSchema` | `src/models/greengrass-get-connectivity-info-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getConnectorDefinition

- **Signature**: `getConnectorDefinition(request: Greengrass.GetConnectorDefinitionRequest, options?: RequestOptions): ApiPromise<GetConnectorDefinitionResponse, Greengrass.GetConnectorDefinitionError>`
- **Wire**: `GET /greengrass/definition/connectors/{ConnectorDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectorDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetConnectorDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetConnectorDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectorDefinitionId` | `path` | `ConnectorDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectorDefinitionResponse` | `getConnectorDefinitionResponseSchema` | `src/models/get-connector-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getCoreDefinition

- **Signature**: `getCoreDefinition(request: Greengrass.GetCoreDefinitionRequest, options?: RequestOptions): ApiPromise<GetCoreDefinitionResponse, Greengrass.GetCoreDefinitionError>`
- **Wire**: `GET /greengrass/definition/cores/{CoreDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCoreDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetCoreDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetCoreDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreDefinitionId` | `path` | `CoreDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCoreDefinitionResponse` | `getCoreDefinitionResponseSchema` | `src/models/get-core-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getCoreDevice

- **Signature**: `getCoreDevice(request: Greengrass.GetCoreDeviceRequest, options?: RequestOptions): ApiPromise<GetCoreDeviceResponse, Greengrass.GetCoreDeviceError>`
- **Wire**: `GET /greengrass/v2/coreDevices/{coreDeviceThingName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCoreDeviceResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetCoreDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetCoreDeviceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `coreDeviceThingName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCoreDeviceResponse` | `getCoreDeviceResponseSchema` | `src/models/get-core-device-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDeployment

- **Signature**: `getDeployment(request: Greengrass.GetDeploymentRequest, options?: RequestOptions): ApiPromise<GetDeploymentResponse, Greengrass.GetDeploymentError>`
- **Wire**: `GET /greengrass/v2/deployments/{deploymentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDeploymentResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetDeploymentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `deploymentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDeploymentResponse` | `getDeploymentResponseSchema` | `src/models/get-deployment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDeviceDefinition

- **Signature**: `getDeviceDefinition(request: Greengrass.GetDeviceDefinitionRequest, options?: RequestOptions): ApiPromise<GetDeviceDefinitionResponse, Greengrass.GetDeviceDefinitionError>`
- **Wire**: `GET /greengrass/definition/devices/{DeviceDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDeviceDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetDeviceDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetDeviceDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `deviceDefinitionId` | `path` | `DeviceDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDeviceDefinitionResponse` | `getDeviceDefinitionResponseSchema` | `src/models/get-device-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getFunctionDefinition

- **Signature**: `getFunctionDefinition(request: Greengrass.GetFunctionDefinitionRequest, options?: RequestOptions): ApiPromise<GetFunctionDefinitionResponse, Greengrass.GetFunctionDefinitionError>`
- **Wire**: `GET /greengrass/definition/functions/{FunctionDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFunctionDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetFunctionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetFunctionDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `functionDefinitionId` | `path` | `FunctionDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFunctionDefinitionResponse` | `getFunctionDefinitionResponseSchema` | `src/models/get-function-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getGroup

- **Signature**: `getGroup(request: Greengrass.GetGroupRequest, options?: RequestOptions): ApiPromise<GetGroupResponse, Greengrass.GetGroupError>`
- **Wire**: `GET /greengrass/groups/{GroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGroupResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGroupResponse` | `getGroupResponseSchema` | `src/models/get-group-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getLoggerDefinition

- **Signature**: `getLoggerDefinition(request: Greengrass.GetLoggerDefinitionRequest, options?: RequestOptions): ApiPromise<GetLoggerDefinitionResponse, Greengrass.GetLoggerDefinitionError>`
- **Wire**: `GET /greengrass/definition/loggers/{LoggerDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLoggerDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetLoggerDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetLoggerDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `loggerDefinitionId` | `path` | `LoggerDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLoggerDefinitionResponse` | `getLoggerDefinitionResponseSchema` | `src/models/get-logger-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getResourceDefinition

- **Signature**: `getResourceDefinition(request: Greengrass.GetResourceDefinitionRequest, options?: RequestOptions): ApiPromise<GetResourceDefinitionResponse, Greengrass.GetResourceDefinitionError>`
- **Wire**: `GET /greengrass/definition/resources/{ResourceDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetResourceDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetResourceDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetResourceDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceDefinitionId` | `path` | `ResourceDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetResourceDefinitionResponse` | `getResourceDefinitionResponseSchema` | `src/models/get-resource-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getServiceRoleForAccount

- **Signature**: `getServiceRoleForAccount(options?: RequestOptions): ApiPromise<GetServiceRoleForAccountResponse, Greengrass.GetServiceRoleForAccountError>`
- **Wire**: `GET /greengrass/servicerole`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetServiceRoleForAccountResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetServiceRoleForAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetServiceRoleForAccountResponse` | `getServiceRoleForAccountResponseSchema` | `src/models/get-service-role-for-account-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |

### getSubscriptionDefinition

- **Signature**: `getSubscriptionDefinition(request: Greengrass.GetSubscriptionDefinitionRequest, options?: RequestOptions): ApiPromise<GetSubscriptionDefinitionResponse, Greengrass.GetSubscriptionDefinitionError>`
- **Wire**: `GET /greengrass/definition/subscriptions/{SubscriptionDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSubscriptionDefinitionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.GetSubscriptionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.GetSubscriptionDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionDefinitionId` | `path` | `SubscriptionDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSubscriptionDefinitionResponse` | `getSubscriptionDefinitionResponseSchema` | `src/models/get-subscription-definition-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### listBulkDeployments

- **Signature**: `listBulkDeployments(request?: Greengrass.ListBulkDeploymentsRequest, options?: RequestOptions): ApiPromise<ListBulkDeploymentsResponse, Greengrass.ListBulkDeploymentsError>`
- **Wire**: `GET /greengrass/bulk/deployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBulkDeploymentsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.ListBulkDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.ListBulkDeploymentsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBulkDeploymentsResponse` | `listBulkDeploymentsResponseSchema` | `src/models/list-bulk-deployments-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### listClientDevicesAssociatedWithCoreDevice

- **Signature**: `listClientDevicesAssociatedWithCoreDevice(request: Greengrass.ListClientDevicesAssociatedWithCoreDeviceRequest, options?: RequestOptions): ApiPromise<ListClientDevicesAssociatedWithCoreDeviceResponse, Greengrass.ListClientDevicesAssociatedWithCoreDeviceError>`
- **Wire**: `GET /greengrass/v2/coreDevices/{coreDeviceThingName}/associatedClientDevices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListClientDevicesAssociatedWithCoreDeviceResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.ListClientDevicesAssociatedWithCoreDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.ListClientDevicesAssociatedWithCoreDeviceRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `coreDeviceThingName` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListClientDevicesAssociatedWithCoreDeviceResponse` | `listClientDevicesAssociatedWithCoreDeviceResponseSchema` | `src/models/list-client-devices-associated-with-core-device-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listComponentVersions

- **Signature**: `listComponentVersions(request: Greengrass.ListComponentVersionsRequest, options?: RequestOptions): ApiPromise<ListComponentVersionsResponse, Greengrass.ListComponentVersionsError>`
- **Wire**: `GET /greengrass/v2/components/{arn}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListComponentVersionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.ListComponentVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.ListComponentVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListComponentVersionsResponse` | `listComponentVersionsResponseSchema` | `src/models/list-component-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listComponents

- **Signature**: `listComponents(request?: Greengrass.ListComponentsRequest, options?: RequestOptions): ApiPromise<ListComponentsResponse, Greengrass.ListComponentsError>`
- **Wire**: `GET /greengrass/v2/components`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListComponentsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.ListComponentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.ListComponentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `scope` | `query` | `Scope` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Scope` | `scopeSchema` | `src/models/scope.ts` |
| `ListComponentsResponse` | `listComponentsResponseSchema` | `src/models/list-components-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listConnectorDefinitions

- **Signature**: `listConnectorDefinitions(request?: Greengrass.ListConnectorDefinitionsRequest, options?: RequestOptions): ApiPromise<ListConnectorDefinitionsResponse, ApiError>`
- **Wire**: `GET /greengrass/definition/connectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListConnectorDefinitionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Greengrass.ListConnectorDefinitionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConnectorDefinitionsResponse` | `listConnectorDefinitionsResponseSchema` | `src/models/list-connector-definitions-response.ts` |

### listCoreDefinitions

- **Signature**: `listCoreDefinitions(request?: Greengrass.ListCoreDefinitionsRequest, options?: RequestOptions): ApiPromise<ListCoreDefinitionsResponse, ApiError>`
- **Wire**: `GET /greengrass/definition/cores`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCoreDefinitionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Greengrass.ListCoreDefinitionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCoreDefinitionsResponse` | `listCoreDefinitionsResponseSchema` | `src/models/list-core-definitions-response.ts` |

### listCoreDevices

- **Signature**: `listCoreDevices(request?: Greengrass.ListCoreDevicesRequest, options?: RequestOptions): ApiPromise<ListCoreDevicesResponse, Greengrass.ListCoreDevicesError>`
- **Wire**: `GET /greengrass/v2/coreDevices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCoreDevicesResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.ListCoreDevicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.ListCoreDevicesRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingGroupArn` | `query` | `string` | no |
| `status` | `query` | `StatusListCoreDevices` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `runtime` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListCoreDevices` | `statusListCoreDevicesSchema` | `src/models/status-list-core-devices.ts` |
| `ListCoreDevicesResponse` | `listCoreDevicesResponseSchema` | `src/models/list-core-devices-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDeployments

- **Signature**: `listDeployments(request?: Greengrass.ListDeploymentsRequest, options?: RequestOptions): ApiPromise<ListDeploymentsResponse, Greengrass.ListDeploymentsError>`
- **Wire**: `GET /greengrass/v2/deployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDeploymentsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.ListDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.ListDeploymentsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `targetArn` | `query` | `string` | no |
| `historyFilter` | `query` | `HistoryFilter` | no |
| `parentTargetArn` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HistoryFilter` | `historyFilterSchema` | `src/models/history-filter.ts` |
| `ListDeploymentsResponse` | `listDeploymentsResponseSchema` | `src/models/list-deployments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDeviceDefinitions

- **Signature**: `listDeviceDefinitions(request?: Greengrass.ListDeviceDefinitionsRequest, options?: RequestOptions): ApiPromise<ListDeviceDefinitionsResponse, ApiError>`
- **Wire**: `GET /greengrass/definition/devices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDeviceDefinitionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Greengrass.ListDeviceDefinitionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDeviceDefinitionsResponse` | `listDeviceDefinitionsResponseSchema` | `src/models/list-device-definitions-response.ts` |

### listEffectiveDeployments

- **Signature**: `listEffectiveDeployments(request: Greengrass.ListEffectiveDeploymentsRequest, options?: RequestOptions): ApiPromise<ListEffectiveDeploymentsResponse, Greengrass.ListEffectiveDeploymentsError>`
- **Wire**: `GET /greengrass/v2/coreDevices/{coreDeviceThingName}/effectiveDeployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEffectiveDeploymentsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.ListEffectiveDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.ListEffectiveDeploymentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `coreDeviceThingName` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEffectiveDeploymentsResponse` | `listEffectiveDeploymentsResponseSchema` | `src/models/list-effective-deployments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFunctionDefinitions

- **Signature**: `listFunctionDefinitions(request?: Greengrass.ListFunctionDefinitionsRequest, options?: RequestOptions): ApiPromise<ListFunctionDefinitionsResponse, ApiError>`
- **Wire**: `GET /greengrass/definition/functions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFunctionDefinitionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Greengrass.ListFunctionDefinitionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFunctionDefinitionsResponse` | `listFunctionDefinitionsResponseSchema` | `src/models/list-function-definitions-response.ts` |

### listGroups

- **Signature**: `listGroups(request?: Greengrass.ListGroupsRequest, options?: RequestOptions): ApiPromise<ListGroupsResponse, ApiError>`
- **Wire**: `GET /greengrass/groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGroupsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Greengrass.ListGroupsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGroupsResponse` | `listGroupsResponseSchema` | `src/models/list-groups-response.ts` |

### listInstalledComponents

- **Signature**: `listInstalledComponents(request: Greengrass.ListInstalledComponentsRequest, options?: RequestOptions): ApiPromise<ListInstalledComponentsResponse, Greengrass.ListInstalledComponentsError>`
- **Wire**: `GET /greengrass/v2/coreDevices/{coreDeviceThingName}/installedComponents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInstalledComponentsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.ListInstalledComponentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.ListInstalledComponentsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `coreDeviceThingName` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `topologyFilter` | `query` | `TopologyFilter` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TopologyFilter` | `topologyFilterSchema` | `src/models/topology-filter.ts` |
| `ListInstalledComponentsResponse` | `listInstalledComponentsResponseSchema` | `src/models/list-installed-components-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listLoggerDefinitions

- **Signature**: `listLoggerDefinitions(request?: Greengrass.ListLoggerDefinitionsRequest, options?: RequestOptions): ApiPromise<ListLoggerDefinitionsResponse, ApiError>`
- **Wire**: `GET /greengrass/definition/loggers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListLoggerDefinitionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Greengrass.ListLoggerDefinitionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLoggerDefinitionsResponse` | `listLoggerDefinitionsResponseSchema` | `src/models/list-logger-definitions-response.ts` |

### listResourceDefinitions

- **Signature**: `listResourceDefinitions(request?: Greengrass.ListResourceDefinitionsRequest, options?: RequestOptions): ApiPromise<ListResourceDefinitionsResponse, ApiError>`
- **Wire**: `GET /greengrass/definition/resources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListResourceDefinitionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Greengrass.ListResourceDefinitionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListResourceDefinitionsResponse` | `listResourceDefinitionsResponseSchema` | `src/models/list-resource-definitions-response.ts` |

### listSubscriptionDefinitions

- **Signature**: `listSubscriptionDefinitions(request?: Greengrass.ListSubscriptionDefinitionsRequest, options?: RequestOptions): ApiPromise<ListSubscriptionDefinitionsResponse, ApiError>`
- **Wire**: `GET /greengrass/definition/subscriptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSubscriptionDefinitionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Greengrass.ListSubscriptionDefinitionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSubscriptionDefinitionsResponse` | `listSubscriptionDefinitionsResponseSchema` | `src/models/list-subscription-definitions-response.ts` |

### resolveComponentCandidates

- **Signature**: `resolveComponentCandidates(request?: Greengrass.ResolveComponentCandidatesRequest, options?: RequestOptions): ApiPromise<ResolveComponentCandidatesResponse, Greengrass.ResolveComponentCandidatesError>`
- **Wire**: `POST /greengrass/v2/resolveComponentCandidates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ResolveComponentCandidatesResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.ResolveComponentCandidatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.ResolveComponentCandidatesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GreengrassV2ResolveComponentCandidatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassV2ResolveComponentCandidatesRequest` | `greengrassV2ResolveComponentCandidatesRequestSchema` | `src/models/greengrass-v2-resolve-component-candidates-request.ts` |
| `ResolveComponentCandidatesResponse` | `resolveComponentCandidatesResponseSchema` | `src/models/resolve-component-candidates-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startBulkDeployment

- **Signature**: `startBulkDeployment(request?: Greengrass.StartBulkDeploymentRequest, options?: RequestOptions): ApiPromise<StartBulkDeploymentResponse, Greengrass.StartBulkDeploymentError>`
- **Wire**: `POST /greengrass/bulk/deployments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartBulkDeploymentResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.StartBulkDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.StartBulkDeploymentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassBulkDeploymentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassBulkDeploymentsRequest` | `greengrassBulkDeploymentsRequestSchema` | `src/models/greengrass-bulk-deployments-request.ts` |
| `StartBulkDeploymentResponse` | `startBulkDeploymentResponseSchema` | `src/models/start-bulk-deployment-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### updateConnectivityInfo

- **Signature**: `updateConnectivityInfo(request: Greengrass.UpdateConnectivityInfoRequest, options?: RequestOptions): ApiPromise<UpdateConnectivityInfoResponse, Greengrass.UpdateConnectivityInfoError>`
- **Wire**: `PUT /greengrass/things/{thingName}/connectivityInfo`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConnectivityInfoResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.UpdateConnectivityInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.UpdateConnectivityInfoRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `thingName` | `path` | `string` | yes |
| `body` | `body` | `GreengrassThingsConnectivityInfoRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassThingsConnectivityInfoRequest` | `greengrassThingsConnectivityInfoRequestSchema` | `src/models/greengrass-things-connectivity-info-request.ts` |
| `UpdateConnectivityInfoResponse` | `updateConnectivityInfoResponseSchema` | `src/models/update-connectivity-info-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateConnectivityInfo1

- **Signature**: `updateConnectivityInfo1(request: Greengrass.UpdateConnectivityInfo1Request, options?: RequestOptions): ApiPromise<GreengrassUpdateConnectivityInfoResponse, Greengrass.UpdateConnectivityInfo1Error>`
- **Wire**: `PUT /greengrass/things/{ThingName}/connectivityInfo`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GreengrassUpdateConnectivityInfoResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.UpdateConnectivityInfo1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.UpdateConnectivityInfo1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | `ThingName` | `string` | yes |
| `body` | `body` | — | `GreengrassThingsConnectivityInfoRequestUpdateConnectivityInfo` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassThingsConnectivityInfoRequestUpdateConnectivityInfo` | `greengrassThingsConnectivityInfoRequestUpdateConnectivityInfoSchema` | `src/models/greengrass-things-connectivity-info-request-update-connectivity-info.ts` |
| `GreengrassUpdateConnectivityInfoResponse` | `greengrassUpdateConnectivityInfoResponseSchema` | `src/models/greengrass-update-connectivity-info-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateConnectorDefinition

- **Signature**: `updateConnectorDefinition(request: Greengrass.UpdateConnectorDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.UpdateConnectorDefinitionError>`
- **Wire**: `PUT /greengrass/definition/connectors/{ConnectorDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.UpdateConnectorDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.UpdateConnectorDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectorDefinitionId` | `path` | `ConnectorDefinitionId` | `string` | yes |
| `body` | `body` | — | `GreengrassDefinitionConnectorsRequestUpdateConnectorDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionConnectorsRequestUpdateConnectorDefinition` | `greengrassDefinitionConnectorsRequestUpdateConnectorDefinitionSchema` | `src/models/greengrass-definition-connectors-request-update-connector-definition.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### updateCoreDefinition

- **Signature**: `updateCoreDefinition(request: Greengrass.UpdateCoreDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.UpdateCoreDefinitionError>`
- **Wire**: `PUT /greengrass/definition/cores/{CoreDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.UpdateCoreDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.UpdateCoreDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreDefinitionId` | `path` | `CoreDefinitionId` | `string` | yes |
| `body` | `body` | — | `GreengrassDefinitionCoresRequestUpdateCoreDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionCoresRequestUpdateCoreDefinition` | `greengrassDefinitionCoresRequestUpdateCoreDefinitionSchema` | `src/models/greengrass-definition-cores-request-update-core-definition.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### updateDeviceDefinition

- **Signature**: `updateDeviceDefinition(request: Greengrass.UpdateDeviceDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.UpdateDeviceDefinitionError>`
- **Wire**: `PUT /greengrass/definition/devices/{DeviceDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.UpdateDeviceDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.UpdateDeviceDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `deviceDefinitionId` | `path` | `DeviceDefinitionId` | `string` | yes |
| `body` | `body` | — | `GreengrassDefinitionDevicesRequestUpdateDeviceDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionDevicesRequestUpdateDeviceDefinition` | `greengrassDefinitionDevicesRequestUpdateDeviceDefinitionSchema` | `src/models/greengrass-definition-devices-request-update-device-definition.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### updateFunctionDefinition

- **Signature**: `updateFunctionDefinition(request: Greengrass.UpdateFunctionDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.UpdateFunctionDefinitionError>`
- **Wire**: `PUT /greengrass/definition/functions/{FunctionDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.UpdateFunctionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.UpdateFunctionDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `functionDefinitionId` | `path` | `FunctionDefinitionId` | `string` | yes |
| `body` | `body` | — | `GreengrassDefinitionFunctionsRequestUpdateFunctionDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionFunctionsRequestUpdateFunctionDefinition` | `greengrassDefinitionFunctionsRequestUpdateFunctionDefinitionSchema` | `src/models/greengrass-definition-functions-request-update-function-definition.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### updateGroup

- **Signature**: `updateGroup(request: Greengrass.UpdateGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.UpdateGroupError>`
- **Wire**: `PUT /greengrass/groups/{GroupId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.UpdateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.UpdateGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |
| `body` | `body` | — | `GreengrassGroupsRequestUpdateGroup` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassGroupsRequestUpdateGroup` | `greengrassGroupsRequestUpdateGroupSchema` | `src/models/greengrass-groups-request-update-group.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### updateLoggerDefinition

- **Signature**: `updateLoggerDefinition(request: Greengrass.UpdateLoggerDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.UpdateLoggerDefinitionError>`
- **Wire**: `PUT /greengrass/definition/loggers/{LoggerDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.UpdateLoggerDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.UpdateLoggerDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `loggerDefinitionId` | `path` | `LoggerDefinitionId` | `string` | yes |
| `body` | `body` | — | `GreengrassDefinitionLoggersRequestUpdateLoggerDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionLoggersRequestUpdateLoggerDefinition` | `greengrassDefinitionLoggersRequestUpdateLoggerDefinitionSchema` | `src/models/greengrass-definition-loggers-request-update-logger-definition.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### updateResourceDefinition

- **Signature**: `updateResourceDefinition(request: Greengrass.UpdateResourceDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.UpdateResourceDefinitionError>`
- **Wire**: `PUT /greengrass/definition/resources/{ResourceDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.UpdateResourceDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.UpdateResourceDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceDefinitionId` | `path` | `ResourceDefinitionId` | `string` | yes |
| `body` | `body` | — | `GreengrassDefinitionResourcesRequestUpdateResourceDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionResourcesRequestUpdateResourceDefinition` | `greengrassDefinitionResourcesRequestUpdateResourceDefinitionSchema` | `src/models/greengrass-definition-resources-request-update-resource-definition.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### updateSubscriptionDefinition

- **Signature**: `updateSubscriptionDefinition(request: Greengrass.UpdateSubscriptionDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Greengrass.UpdateSubscriptionDefinitionError>`
- **Wire**: `PUT /greengrass/definition/subscriptions/{SubscriptionDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Greengrass.UpdateSubscriptionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Greengrass.UpdateSubscriptionDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionDefinitionId` | `path` | `SubscriptionDefinitionId` | `string` | yes |
| `body` | `body` | — | `GreengrassDefinitionSubscriptionsRequestUpdateSubscriptionDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassDefinitionSubscriptionsRequestUpdateSubscriptionDefinition` | `greengrassDefinitionSubscriptionsRequestUpdateSubscriptionDefinitionSchema` | `src/models/greengrass-definition-subscriptions-request-update-subscription-definition.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

