<!-- Generated file — do not edit; regenerated with the SDK. -->

# Role — operations

Accessor: `client.role` · Source: `src/resources/role.ts` · 3 operations · Request and error types: namespace `Role`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-greengrass`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateRoleToGroup

- **Signature**: `associateRoleToGroup(request: Role.AssociateRoleToGroupRequest, options?: RequestOptions): ApiPromise<AssociateRoleToGroupResponse, Role.AssociateRoleToGroupError>`
- **Wire**: `PUT /greengrass/groups/{GroupId}/role`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateRoleToGroupResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Role.AssociateRoleToGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Role.AssociateRoleToGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |
| `body` | `body` | — | `GreengrassGroupsRoleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GreengrassGroupsRoleRequest` | `greengrassGroupsRoleRequestSchema` | `src/models/greengrass-groups-role-request.ts` |
| `AssociateRoleToGroupResponse` | `associateRoleToGroupResponseSchema` | `src/models/associate-role-to-group-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### disassociateRoleFromGroup

- **Signature**: `disassociateRoleFromGroup(request: Role.DisassociateRoleFromGroupRequest, options?: RequestOptions): ApiPromise<DisassociateRoleFromGroupResponse, Role.DisassociateRoleFromGroupError>`
- **Wire**: `DELETE /greengrass/groups/{GroupId}/role`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateRoleFromGroupResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Role.DisassociateRoleFromGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Role.DisassociateRoleFromGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateRoleFromGroupResponse` | `disassociateRoleFromGroupResponseSchema` | `src/models/disassociate-role-from-group-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getAssociatedRole

- **Signature**: `getAssociatedRole(request: Role.GetAssociatedRoleRequest, options?: RequestOptions): ApiPromise<GetAssociatedRoleResponse, Role.GetAssociatedRoleError>`
- **Wire**: `GET /greengrass/groups/{GroupId}/role`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAssociatedRoleResponse`
- **Error**: `AmazonIotGreengrassError` with `kind: "api"`, an instance of `Role.GetAssociatedRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Role.GetAssociatedRoleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `GroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAssociatedRoleResponse` | `getAssociatedRoleResponseSchema` | `src/models/get-associated-role-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

