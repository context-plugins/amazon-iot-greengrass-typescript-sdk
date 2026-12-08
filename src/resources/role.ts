import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  associateRoleToGroupResponseSchema,
  type AssociateRoleToGroupResponse,
} from "../models/associate-role-to-group-response.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  disassociateRoleFromGroupResponseSchema,
  type DisassociateRoleFromGroupResponse,
} from "../models/disassociate-role-from-group-response.js";
import {
  getAssociatedRoleResponseSchema,
  type GetAssociatedRoleResponse,
} from "../models/get-associated-role-response.js";
import {
  greengrassGroupsRoleRequestSchema,
  type GreengrassGroupsRoleRequest,
} from "../models/greengrass-groups-role-request.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import type { Servers } from "../servers.js";

export class Role {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Role To Group
   *
   * @remarks
   * Associates a role with a group. Your Greengrass core will use the role to access AWS cloud
   * services. The role's permissions should allow Greengrass core Lambda functions to perform
   * actions against the cloud.
   *
   * @returns Success
   *
   * @throws {@link Role.AssociateRoleToGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateRoleToGroup(
    request: Role.AssociateRoleToGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateRoleToGroupResponse, Role.AssociateRoleToGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}/role"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassGroupsRoleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateRoleToGroupResponseSchema },
        errorFactory: Role.AssociateRoleToGroupError,
      },
      options,
    );
  }

  /**
   * Disassociate Role From Group
   *
   * @remarks
   * Disassociates the role from a group.
   *
   * @returns Success
   *
   * @throws {@link Role.DisassociateRoleFromGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateRoleFromGroup(
    request: Role.DisassociateRoleFromGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<DisassociateRoleFromGroupResponse, Role.DisassociateRoleFromGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}/role"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: disassociateRoleFromGroupResponseSchema },
        errorFactory: Role.DisassociateRoleFromGroupError,
      },
      options,
    );
  }

  /**
   * Get Associated Role
   *
   * @remarks
   * Retrieves the role associated with a particular group.
   *
   * @returns Success
   *
   * @throws {@link Role.GetAssociatedRoleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAssociatedRole(
    request: Role.GetAssociatedRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAssociatedRoleResponse, Role.GetAssociatedRoleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}/role"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAssociatedRoleResponseSchema },
        errorFactory: Role.GetAssociatedRoleError,
      },
      options,
    );
  }
}

export namespace Role {
  export type AssociateRoleToGroupRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
    body?: GreengrassGroupsRoleRequest;
  };

  export class AssociateRoleToGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateRoleToGroupError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DisassociateRoleFromGroupRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
  };

  export class DisassociateRoleFromGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateRoleFromGroupError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetAssociatedRoleRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
  };

  export class GetAssociatedRoleError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssociatedRoleError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
