<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 7 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-greengrass`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getBulkDeploymentStatus

- **Signature**: `getBulkDeploymentStatus(request: Operations.GetBulkDeploymentStatusRequest, options?: RequestOptions): ApiPromise<GetBulkDeploymentStatusResponse, Operations.GetBulkDeploymentStatusError>`
- **Wire**: `GET /greengrass/bulk/deployments/{BulkDeploymentId}/status`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBulkDeploymentStatusResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Operations.GetBulkDeploymentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetBulkDeploymentStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bulkDeploymentId` | `path` | `BulkDeploymentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBulkDeploymentStatusResponse` | `getBulkDeploymentStatusResponseSchema` | `src/models/get-bulk-deployment-status-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getDeploymentStatus

- **Signature**: `getDeploymentStatus(request: Operations.GetDeploymentStatusRequest, options?: RequestOptions): ApiPromise<GetDeploymentStatusResponse, Operations.GetDeploymentStatusError>`
- **Wire**: `GET /greengrass/groups/{GroupId}/deployments/{DeploymentId}/status`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDeploymentStatusResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Operations.GetDeploymentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDeploymentStatusRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `deploymentId` | `path` | `DeploymentId` | `string` | yes |
| `groupId` | `path` | `GroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDeploymentStatusResponse` | `getDeploymentStatusResponseSchema` | `src/models/get-deployment-status-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### getThingRuntimeConfiguration

- **Signature**: `getThingRuntimeConfiguration(request: Operations.GetThingRuntimeConfigurationRequest, options?: RequestOptions): ApiPromise<GetThingRuntimeConfigurationResponse, Operations.GetThingRuntimeConfigurationError>`
- **Wire**: `GET /greengrass/things/{ThingName}/runtimeconfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetThingRuntimeConfigurationResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Operations.GetThingRuntimeConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetThingRuntimeConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | `ThingName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetThingRuntimeConfigurationResponse` | `getThingRuntimeConfigurationResponseSchema` | `src/models/get-thing-runtime-configuration-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listBulkDeploymentDetailedReports

- **Signature**: `listBulkDeploymentDetailedReports(request: Operations.ListBulkDeploymentDetailedReportsRequest, options?: RequestOptions): ApiPromise<ListBulkDeploymentDetailedReportsResponse, Operations.ListBulkDeploymentDetailedReportsError>`
- **Wire**: `GET /greengrass/bulk/deployments/{BulkDeploymentId}/detailed-reports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBulkDeploymentDetailedReportsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Operations.ListBulkDeploymentDetailedReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBulkDeploymentDetailedReportsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bulkDeploymentId` | `path` | `BulkDeploymentId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBulkDeploymentDetailedReportsResponse` | `listBulkDeploymentDetailedReportsResponseSchema` | `src/models/list-bulk-deployment-detailed-reports-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### resetDeployments

- **Signature**: `resetDeployments(request: Operations.ResetDeploymentsRequest, options?: RequestOptions): ApiPromise<ResetDeploymentsResponse, Operations.ResetDeploymentsError>`
- **Wire**: `POST /greengrass/groups/{GroupId}/deployments/$reset`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ResetDeploymentsResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Operations.ResetDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResetDeploymentsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `GreengrassGroupsDeploymentsResetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassGroupsDeploymentsResetRequest` | `greengrassGroupsDeploymentsResetRequestSchema` | `src/models/greengrass-groups-deployments-reset-request.ts` |
| `ResetDeploymentsResponse` | `resetDeploymentsResponseSchema` | `src/models/reset-deployments-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### stopBulkDeployment

- **Signature**: `stopBulkDeployment(request: Operations.StopBulkDeploymentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StopBulkDeploymentError>`
- **Wire**: `PUT /greengrass/bulk/deployments/{BulkDeploymentId}/$stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Operations.StopBulkDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopBulkDeploymentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bulkDeploymentId` | `path` | `BulkDeploymentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### updateThingRuntimeConfiguration

- **Signature**: `updateThingRuntimeConfiguration(request: Operations.UpdateThingRuntimeConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateThingRuntimeConfigurationError>`
- **Wire**: `PUT /greengrass/things/{ThingName}/runtimeconfig`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Operations.UpdateThingRuntimeConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateThingRuntimeConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | `ThingName` | `string` | yes |
| `body` | `body` | — | `GreengrassThingsRuntimeconfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassThingsRuntimeconfigRequest` | `greengrassThingsRuntimeconfigRequestSchema` | `src/models/greengrass-things-runtimeconfig-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

