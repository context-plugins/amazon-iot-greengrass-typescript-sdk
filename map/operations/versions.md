<!-- Generated file — do not edit; regenerated with the SDK. -->

# Versions — operations

Accessor: `client.versions` · Source: `src/resources/versions.ts` · 25 operations · Request and error types: namespace `Versions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-greengrass`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConnectorDefinitionVersion

- **Signature**: `createConnectorDefinitionVersion(request: Versions.CreateConnectorDefinitionVersionRequest, options?: RequestOptions): ApiPromise<CreateConnectorDefinitionVersionResponse, Versions.CreateConnectorDefinitionVersionError>`
- **Wire**: `POST /greengrass/definition/connectors/{ConnectorDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConnectorDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.CreateConnectorDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateConnectorDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectorDefinitionId` | `path` | `ConnectorDefinitionId` | `string` | yes |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `ConnectorDefinitionVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectorDefinitionVersion` | `connectorDefinitionVersionSchema` | `src/models/connector-definition-version.ts` |
| `CreateConnectorDefinitionVersionResponse` | `createConnectorDefinitionVersionResponseSchema` | `src/models/create-connector-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createCoreDefinitionVersion

- **Signature**: `createCoreDefinitionVersion(request: Versions.CreateCoreDefinitionVersionRequest, options?: RequestOptions): ApiPromise<CreateCoreDefinitionVersionResponse, Versions.CreateCoreDefinitionVersionError>`
- **Wire**: `POST /greengrass/definition/cores/{CoreDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCoreDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.CreateCoreDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateCoreDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreDefinitionId` | `path` | `CoreDefinitionId` | `string` | yes |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `CoreDefinitionVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CoreDefinitionVersion` | `coreDefinitionVersionSchema` | `src/models/core-definition-version.ts` |
| `CreateCoreDefinitionVersionResponse` | `createCoreDefinitionVersionResponseSchema` | `src/models/create-core-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createDeviceDefinitionVersion

- **Signature**: `createDeviceDefinitionVersion(request: Versions.CreateDeviceDefinitionVersionRequest, options?: RequestOptions): ApiPromise<CreateDeviceDefinitionVersionResponse, Versions.CreateDeviceDefinitionVersionError>`
- **Wire**: `POST /greengrass/definition/devices/{DeviceDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDeviceDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.CreateDeviceDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateDeviceDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `deviceDefinitionId` | `path` | `DeviceDefinitionId` | `string` | yes |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `DeviceDefinitionVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeviceDefinitionVersion` | `deviceDefinitionVersionSchema` | `src/models/device-definition-version.ts` |
| `CreateDeviceDefinitionVersionResponse` | `createDeviceDefinitionVersionResponseSchema` | `src/models/create-device-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createFunctionDefinitionVersion

- **Signature**: `createFunctionDefinitionVersion(request: Versions.CreateFunctionDefinitionVersionRequest, options?: RequestOptions): ApiPromise<CreateFunctionDefinitionVersionResponse, Versions.CreateFunctionDefinitionVersionError>`
- **Wire**: `POST /greengrass/definition/functions/{FunctionDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFunctionDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.CreateFunctionDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateFunctionDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `functionDefinitionId` | `path` | `FunctionDefinitionId` | `string` | yes |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `FunctionDefinitionVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FunctionDefinitionVersion` | `functionDefinitionVersionSchema` | `src/models/function-definition-version.ts` |
| `CreateFunctionDefinitionVersionResponse` | `createFunctionDefinitionVersionResponseSchema` | `src/models/create-function-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createGroupVersion

- **Signature**: `createGroupVersion(request: Versions.CreateGroupVersionRequest, options?: RequestOptions): ApiPromise<CreateGroupVersionResponse, Versions.CreateGroupVersionError>`
- **Wire**: `POST /greengrass/groups/{GroupId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGroupVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.CreateGroupVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateGroupVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GroupVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupVersion` | `groupVersionSchema` | `src/models/group-version.ts` |
| `CreateGroupVersionResponse` | `createGroupVersionResponseSchema` | `src/models/create-group-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createLoggerDefinitionVersion

- **Signature**: `createLoggerDefinitionVersion(request: Versions.CreateLoggerDefinitionVersionRequest, options?: RequestOptions): ApiPromise<CreateLoggerDefinitionVersionResponse, Versions.CreateLoggerDefinitionVersionError>`
- **Wire**: `POST /greengrass/definition/loggers/{LoggerDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLoggerDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.CreateLoggerDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateLoggerDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `loggerDefinitionId` | `path` | `LoggerDefinitionId` | `string` | yes |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `LoggerDefinitionVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LoggerDefinitionVersion` | `loggerDefinitionVersionSchema` | `src/models/logger-definition-version.ts` |
| `CreateLoggerDefinitionVersionResponse` | `createLoggerDefinitionVersionResponseSchema` | `src/models/create-logger-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createResourceDefinitionVersion

- **Signature**: `createResourceDefinitionVersion(request: Versions.CreateResourceDefinitionVersionRequest, options?: RequestOptions): ApiPromise<CreateResourceDefinitionVersionResponse, Versions.CreateResourceDefinitionVersionError>`
- **Wire**: `POST /greengrass/definition/resources/{ResourceDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateResourceDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.CreateResourceDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateResourceDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceDefinitionId` | `path` | `ResourceDefinitionId` | `string` | yes |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `ResourceDefinitionVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceDefinitionVersion` | `resourceDefinitionVersionSchema` | `src/models/resource-definition-version.ts` |
| `CreateResourceDefinitionVersionResponse` | `createResourceDefinitionVersionResponseSchema` | `src/models/create-resource-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### createSubscriptionDefinitionVersion

- **Signature**: `createSubscriptionDefinitionVersion(request: Versions.CreateSubscriptionDefinitionVersionRequest, options?: RequestOptions): ApiPromise<CreateSubscriptionDefinitionVersionResponse, Versions.CreateSubscriptionDefinitionVersionError>`
- **Wire**: `POST /greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSubscriptionDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.CreateSubscriptionDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateSubscriptionDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionDefinitionId` | `path` | `SubscriptionDefinitionId` | `string` | yes |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `SubscriptionDefinitionVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionDefinitionVersion` | `subscriptionDefinitionVersionSchema` | `src/models/subscription-definition-version.ts` |
| `CreateSubscriptionDefinitionVersionResponse` | `createSubscriptionDefinitionVersionResponseSchema` | `src/models/create-subscription-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getConnectorDefinitionVersion

- **Signature**: `getConnectorDefinitionVersion(request: Versions.GetConnectorDefinitionVersionRequest, options?: RequestOptions): ApiPromise<GetConnectorDefinitionVersionResponse, Versions.GetConnectorDefinitionVersionError>`
- **Wire**: `GET /greengrass/definition/connectors/{ConnectorDefinitionId}/versions/{ConnectorDefinitionVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectorDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.GetConnectorDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetConnectorDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectorDefinitionId` | `path` | `ConnectorDefinitionId` | `string` | yes |
| `connectorDefinitionVersionId` | `path` | `ConnectorDefinitionVersionId` | `string` | yes |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectorDefinitionVersionResponse` | `getConnectorDefinitionVersionResponseSchema` | `src/models/get-connector-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getCoreDefinitionVersion

- **Signature**: `getCoreDefinitionVersion(request: Versions.GetCoreDefinitionVersionRequest, options?: RequestOptions): ApiPromise<GetCoreDefinitionVersionResponse, Versions.GetCoreDefinitionVersionError>`
- **Wire**: `GET /greengrass/definition/cores/{CoreDefinitionId}/versions/{CoreDefinitionVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCoreDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.GetCoreDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetCoreDefinitionVersionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreDefinitionId` | `path` | `CoreDefinitionId` | `string` | yes |
| `coreDefinitionVersionId` | `path` | `CoreDefinitionVersionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCoreDefinitionVersionResponse` | `getCoreDefinitionVersionResponseSchema` | `src/models/get-core-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getDeviceDefinitionVersion

- **Signature**: `getDeviceDefinitionVersion(request: Versions.GetDeviceDefinitionVersionRequest, options?: RequestOptions): ApiPromise<GetDeviceDefinitionVersionResponse, Versions.GetDeviceDefinitionVersionError>`
- **Wire**: `GET /greengrass/definition/devices/{DeviceDefinitionId}/versions/{DeviceDefinitionVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDeviceDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.GetDeviceDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetDeviceDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `deviceDefinitionId` | `path` | `DeviceDefinitionId` | `string` | yes |
| `deviceDefinitionVersionId` | `path` | `DeviceDefinitionVersionId` | `string` | yes |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDeviceDefinitionVersionResponse` | `getDeviceDefinitionVersionResponseSchema` | `src/models/get-device-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getFunctionDefinitionVersion

- **Signature**: `getFunctionDefinitionVersion(request: Versions.GetFunctionDefinitionVersionRequest, options?: RequestOptions): ApiPromise<GetFunctionDefinitionVersionResponse, Versions.GetFunctionDefinitionVersionError>`
- **Wire**: `GET /greengrass/definition/functions/{FunctionDefinitionId}/versions/{FunctionDefinitionVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFunctionDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.GetFunctionDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetFunctionDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `functionDefinitionId` | `path` | `FunctionDefinitionId` | `string` | yes |
| `functionDefinitionVersionId` | `path` | `FunctionDefinitionVersionId` | `string` | yes |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFunctionDefinitionVersionResponse` | `getFunctionDefinitionVersionResponseSchema` | `src/models/get-function-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getGroupVersion

- **Signature**: `getGroupVersion(request: Versions.GetGroupVersionRequest, options?: RequestOptions): ApiPromise<GetGroupVersionResponse, Versions.GetGroupVersionError>`
- **Wire**: `GET /greengrass/groups/{GroupId}/versions/{GroupVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGroupVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.GetGroupVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetGroupVersionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |
| `groupVersionId` | `path` | `GroupVersionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGroupVersionResponse` | `getGroupVersionResponseSchema` | `src/models/get-group-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getLoggerDefinitionVersion

- **Signature**: `getLoggerDefinitionVersion(request: Versions.GetLoggerDefinitionVersionRequest, options?: RequestOptions): ApiPromise<GetLoggerDefinitionVersionResponse, Versions.GetLoggerDefinitionVersionError>`
- **Wire**: `GET /greengrass/definition/loggers/{LoggerDefinitionId}/versions/{LoggerDefinitionVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLoggerDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.GetLoggerDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetLoggerDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `loggerDefinitionId` | `path` | `LoggerDefinitionId` | `string` | yes |
| `loggerDefinitionVersionId` | `path` | `LoggerDefinitionVersionId` | `string` | yes |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLoggerDefinitionVersionResponse` | `getLoggerDefinitionVersionResponseSchema` | `src/models/get-logger-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getResourceDefinitionVersion

- **Signature**: `getResourceDefinitionVersion(request: Versions.GetResourceDefinitionVersionRequest, options?: RequestOptions): ApiPromise<GetResourceDefinitionVersionResponse, Versions.GetResourceDefinitionVersionError>`
- **Wire**: `GET /greengrass/definition/resources/{ResourceDefinitionId}/versions/{ResourceDefinitionVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetResourceDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.GetResourceDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetResourceDefinitionVersionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceDefinitionId` | `path` | `ResourceDefinitionId` | `string` | yes |
| `resourceDefinitionVersionId` | `path` | `ResourceDefinitionVersionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetResourceDefinitionVersionResponse` | `getResourceDefinitionVersionResponseSchema` | `src/models/get-resource-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getSubscriptionDefinitionVersion

- **Signature**: `getSubscriptionDefinitionVersion(request: Versions.GetSubscriptionDefinitionVersionRequest, options?: RequestOptions): ApiPromise<GetSubscriptionDefinitionVersionResponse, Versions.GetSubscriptionDefinitionVersionError>`
- **Wire**: `GET /greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions/{SubscriptionDefinitionVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSubscriptionDefinitionVersionResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.GetSubscriptionDefinitionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetSubscriptionDefinitionVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionDefinitionId` | `path` | `SubscriptionDefinitionId` | `string` | yes |
| `subscriptionDefinitionVersionId` | `path` | `SubscriptionDefinitionVersionId` | `string` | yes |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSubscriptionDefinitionVersionResponse` | `getSubscriptionDefinitionVersionResponseSchema` | `src/models/get-subscription-definition-version-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### listComponentVersions2

- **Signature**: `listComponentVersions2(request: Versions.ListComponentVersions2Request, options?: RequestOptions): ApiPromise<ListComponentVersionsResponse, Versions.ListComponentVersions2Error>`
- **Wire**: `GET /greengrass/v2/components/{arn}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListComponentVersionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.ListComponentVersions2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListComponentVersions2Request` (3):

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

### listConnectorDefinitionVersions

- **Signature**: `listConnectorDefinitionVersions(request: Versions.ListConnectorDefinitionVersionsRequest, options?: RequestOptions): ApiPromise<ListConnectorDefinitionVersionsResponse, Versions.ListConnectorDefinitionVersionsError>`
- **Wire**: `GET /greengrass/definition/connectors/{ConnectorDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListConnectorDefinitionVersionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.ListConnectorDefinitionVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListConnectorDefinitionVersionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectorDefinitionId` | `path` | `ConnectorDefinitionId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConnectorDefinitionVersionsResponse` | `listConnectorDefinitionVersionsResponseSchema` | `src/models/list-connector-definition-versions-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### listCoreDefinitionVersions

- **Signature**: `listCoreDefinitionVersions(request: Versions.ListCoreDefinitionVersionsRequest, options?: RequestOptions): ApiPromise<ListCoreDefinitionVersionsResponse, Versions.ListCoreDefinitionVersionsError>`
- **Wire**: `GET /greengrass/definition/cores/{CoreDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCoreDefinitionVersionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.ListCoreDefinitionVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListCoreDefinitionVersionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreDefinitionId` | `path` | `CoreDefinitionId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCoreDefinitionVersionsResponse` | `listCoreDefinitionVersionsResponseSchema` | `src/models/list-core-definition-versions-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### listDeviceDefinitionVersions

- **Signature**: `listDeviceDefinitionVersions(request: Versions.ListDeviceDefinitionVersionsRequest, options?: RequestOptions): ApiPromise<ListDeviceDefinitionVersionsResponse, Versions.ListDeviceDefinitionVersionsError>`
- **Wire**: `GET /greengrass/definition/devices/{DeviceDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDeviceDefinitionVersionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.ListDeviceDefinitionVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListDeviceDefinitionVersionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `deviceDefinitionId` | `path` | `DeviceDefinitionId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDeviceDefinitionVersionsResponse` | `listDeviceDefinitionVersionsResponseSchema` | `src/models/list-device-definition-versions-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### listFunctionDefinitionVersions

- **Signature**: `listFunctionDefinitionVersions(request: Versions.ListFunctionDefinitionVersionsRequest, options?: RequestOptions): ApiPromise<ListFunctionDefinitionVersionsResponse, Versions.ListFunctionDefinitionVersionsError>`
- **Wire**: `GET /greengrass/definition/functions/{FunctionDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFunctionDefinitionVersionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.ListFunctionDefinitionVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListFunctionDefinitionVersionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `functionDefinitionId` | `path` | `FunctionDefinitionId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFunctionDefinitionVersionsResponse` | `listFunctionDefinitionVersionsResponseSchema` | `src/models/list-function-definition-versions-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### listGroupVersions

- **Signature**: `listGroupVersions(request: Versions.ListGroupVersionsRequest, options?: RequestOptions): ApiPromise<ListGroupVersionsResponse, Versions.ListGroupVersionsError>`
- **Wire**: `GET /greengrass/groups/{GroupId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGroupVersionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.ListGroupVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListGroupVersionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGroupVersionsResponse` | `listGroupVersionsResponseSchema` | `src/models/list-group-versions-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### listLoggerDefinitionVersions

- **Signature**: `listLoggerDefinitionVersions(request: Versions.ListLoggerDefinitionVersionsRequest, options?: RequestOptions): ApiPromise<ListLoggerDefinitionVersionsResponse, Versions.ListLoggerDefinitionVersionsError>`
- **Wire**: `GET /greengrass/definition/loggers/{LoggerDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListLoggerDefinitionVersionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.ListLoggerDefinitionVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListLoggerDefinitionVersionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `loggerDefinitionId` | `path` | `LoggerDefinitionId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLoggerDefinitionVersionsResponse` | `listLoggerDefinitionVersionsResponseSchema` | `src/models/list-logger-definition-versions-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### listResourceDefinitionVersions

- **Signature**: `listResourceDefinitionVersions(request: Versions.ListResourceDefinitionVersionsRequest, options?: RequestOptions): ApiPromise<ListResourceDefinitionVersionsResponse, Versions.ListResourceDefinitionVersionsError>`
- **Wire**: `GET /greengrass/definition/resources/{ResourceDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListResourceDefinitionVersionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.ListResourceDefinitionVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListResourceDefinitionVersionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceDefinitionId` | `path` | `ResourceDefinitionId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListResourceDefinitionVersionsResponse` | `listResourceDefinitionVersionsResponseSchema` | `src/models/list-resource-definition-versions-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### listSubscriptionDefinitionVersions

- **Signature**: `listSubscriptionDefinitionVersions(request: Versions.ListSubscriptionDefinitionVersionsRequest, options?: RequestOptions): ApiPromise<ListSubscriptionDefinitionVersionsResponse, Versions.ListSubscriptionDefinitionVersionsError>`
- **Wire**: `GET /greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSubscriptionDefinitionVersionsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Versions.ListSubscriptionDefinitionVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListSubscriptionDefinitionVersionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionDefinitionId` | `path` | `SubscriptionDefinitionId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSubscriptionDefinitionVersionsResponse` | `listSubscriptionDefinitionVersionsResponseSchema` | `src/models/list-subscription-definition-versions-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

