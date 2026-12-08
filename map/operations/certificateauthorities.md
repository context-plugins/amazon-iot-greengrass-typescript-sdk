<!-- Generated file — do not edit; regenerated with the SDK. -->

# Certificateauthorities — operations

Accessor: `client.certificateauthorities` · Source: `src/resources/certificateauthorities.ts` · 5 operations · Request and error types: namespace `Certificateauthorities`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-greengrass`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGroupCertificateAuthority

- **Signature**: `createGroupCertificateAuthority(request: Certificateauthorities.CreateGroupCertificateAuthorityRequest, options?: RequestOptions): ApiPromise<CreateGroupCertificateAuthorityResponse, Certificateauthorities.CreateGroupCertificateAuthorityError>`
- **Wire**: `POST /greengrass/groups/{GroupId}/certificateauthorities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGroupCertificateAuthorityResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Certificateauthorities.CreateGroupCertificateAuthorityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificateauthorities.CreateGroupCertificateAuthorityRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateGroupCertificateAuthorityResponse` | `createGroupCertificateAuthorityResponseSchema` | `src/models/create-group-certificate-authority-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getGroupCertificateAuthority

- **Signature**: `getGroupCertificateAuthority(request: Certificateauthorities.GetGroupCertificateAuthorityRequest, options?: RequestOptions): ApiPromise<GetGroupCertificateAuthorityResponse, Certificateauthorities.GetGroupCertificateAuthorityError>`
- **Wire**: `GET /greengrass/groups/{GroupId}/certificateauthorities/{CertificateAuthorityId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGroupCertificateAuthorityResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Certificateauthorities.GetGroupCertificateAuthorityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificateauthorities.GetGroupCertificateAuthorityRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `certificateAuthorityId` | `path` | `CertificateAuthorityId` | `string` | yes |
| `groupId` | `path` | `GroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGroupCertificateAuthorityResponse` | `getGroupCertificateAuthorityResponseSchema` | `src/models/get-group-certificate-authority-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getGroupCertificateConfiguration

- **Signature**: `getGroupCertificateConfiguration(request: Certificateauthorities.GetGroupCertificateConfigurationRequest, options?: RequestOptions): ApiPromise<GetGroupCertificateConfigurationResponse, Certificateauthorities.GetGroupCertificateConfigurationError>`
- **Wire**: `GET /greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGroupCertificateConfigurationResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Certificateauthorities.GetGroupCertificateConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificateauthorities.GetGroupCertificateConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGroupCertificateConfigurationResponse` | `getGroupCertificateConfigurationResponseSchema` | `src/models/get-group-certificate-configuration-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listGroupCertificateAuthorities

- **Signature**: `listGroupCertificateAuthorities(request: Certificateauthorities.ListGroupCertificateAuthoritiesRequest, options?: RequestOptions): ApiPromise<ListGroupCertificateAuthoritiesResponse, Certificateauthorities.ListGroupCertificateAuthoritiesError>`
- **Wire**: `GET /greengrass/groups/{GroupId}/certificateauthorities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGroupCertificateAuthoritiesResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Certificateauthorities.ListGroupCertificateAuthoritiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificateauthorities.ListGroupCertificateAuthoritiesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGroupCertificateAuthoritiesResponse` | `listGroupCertificateAuthoritiesResponseSchema` | `src/models/list-group-certificate-authorities-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateGroupCertificateConfiguration

- **Signature**: `updateGroupCertificateConfiguration(request: Certificateauthorities.UpdateGroupCertificateConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateGroupCertificateConfigurationResponse, Certificateauthorities.UpdateGroupCertificateConfigurationError>`
- **Wire**: `PUT /greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateGroupCertificateConfigurationResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Certificateauthorities.UpdateGroupCertificateConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Certificateauthorities.UpdateGroupCertificateConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |
| `body` | `body` | — | `GreengrassGroupsCertificateauthoritiesConfigurationExpiryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassGroupsCertificateauthoritiesConfigurationExpiryRequest` | `greengrassGroupsCertificateauthoritiesConfigurationExpiryRequestSchema` | `src/models/greengrass-groups-certificateauthorities-configuration-expiry-request.ts` |
| `UpdateGroupCertificateConfigurationResponse` | `updateGroupCertificateConfigurationResponseSchema` | `src/models/update-group-certificate-configuration-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

