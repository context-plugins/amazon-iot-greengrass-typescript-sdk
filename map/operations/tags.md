<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tags — operations

Accessor: `client.tags` · Source: `src/resources/tags.ts` · 6 operations · Request and error types: namespace `Tags`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-greengrass`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listTagsForResource

- **Signature**: `listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<ListTagsForResourceResponse, Tags.ListTagsForResourceError>`
- **Wire**: `GET /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTagsForResourceResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Tags.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTagsForResourceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsForResourceResponse` | `listTagsForResourceResponseSchema` | `src/models/list-tags-for-resource-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listTagsForResource1

- **Signature**: `listTagsForResource1(request: Tags.ListTagsForResource1Request, options?: RequestOptions): ApiPromise<GreengrassListTagsForResourceResponse, Tags.ListTagsForResource1Error>`
- **Wire**: `GET /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GreengrassListTagsForResourceResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Tags.ListTagsForResource1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTagsForResource1Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassListTagsForResourceResponse` | `greengrassListTagsForResourceResponseSchema` | `src/models/greengrass-list-tags-for-resource-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### tagResource

- **Signature**: `tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.TagResourceError>`
- **Wire**: `POST /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Tags.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.TagResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `body` | `body` | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### tagResource1

- **Signature**: `tagResource1(request: Tags.TagResource1Request, options?: RequestOptions): ApiPromise<string, Tags.TagResource1Error>`
- **Wire**: `POST /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Tags.TagResource1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.TagResource1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `GreengrassListTagsForResourceResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassListTagsForResourceResponse` | `greengrassListTagsForResourceResponseSchema` | `src/models/greengrass-list-tags-for-resource-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

### untagResource

- **Signature**: `untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.UntagResourceError>`
- **Wire**: `DELETE /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Tags.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.UntagResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `tagKeys` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### untagResource1

- **Signature**: `untagResource1(request: Tags.UntagResource1Request, options?: RequestOptions): ApiPromise<string, Tags.UntagResource1Error>`
- **Wire**: `DELETE /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Tags.UntagResource1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.UntagResource1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `tagKeys` | `query` | — | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |

