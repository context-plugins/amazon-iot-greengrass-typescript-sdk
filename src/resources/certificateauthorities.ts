import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  createGroupCertificateAuthorityResponseSchema,
  type CreateGroupCertificateAuthorityResponse,
} from "../models/create-group-certificate-authority-response.js";
import {
  getGroupCertificateAuthorityResponseSchema,
  type GetGroupCertificateAuthorityResponse,
} from "../models/get-group-certificate-authority-response.js";
import {
  getGroupCertificateConfigurationResponseSchema,
  type GetGroupCertificateConfigurationResponse,
} from "../models/get-group-certificate-configuration-response.js";
import {
  greengrassGroupsCertificateauthoritiesConfigurationExpiryRequestSchema,
  type GreengrassGroupsCertificateauthoritiesConfigurationExpiryRequest,
} from "../models/greengrass-groups-certificateauthorities-configuration-expiry-request.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listGroupCertificateAuthoritiesResponseSchema,
  type ListGroupCertificateAuthoritiesResponse,
} from "../models/list-group-certificate-authorities-response.js";
import {
  updateGroupCertificateConfigurationResponseSchema,
  type UpdateGroupCertificateConfigurationResponse,
} from "../models/update-group-certificate-configuration-response.js";
import type { Servers } from "../servers.js";

export class Certificateauthorities {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Group Certificate Authority
   *
   * @remarks
   * Creates a CA for the group. If a CA already exists, it will rotate the existing CA.
   *
   * @returns Success
   *
   * @throws {@link Certificateauthorities.CreateGroupCertificateAuthorityError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGroupCertificateAuthority(
    request: Certificateauthorities.CreateGroupCertificateAuthorityRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateGroupCertificateAuthorityResponse,
    Certificateauthorities.CreateGroupCertificateAuthorityError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}/certificateauthorities"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: createGroupCertificateAuthorityResponseSchema },
        errorFactory: Certificateauthorities.CreateGroupCertificateAuthorityError,
      },
      options,
    );
  }

  /**
   * Get Group Certificate Authority
   *
   * @remarks
   * Retreives the CA associated with a group. Returns the public key of the CA.
   *
   * @returns Success
   *
   * @throws {@link Certificateauthorities.GetGroupCertificateAuthorityError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getGroupCertificateAuthority(
    request: Certificateauthorities.GetGroupCertificateAuthorityRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetGroupCertificateAuthorityResponse,
    Certificateauthorities.GetGroupCertificateAuthorityError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/groups/{GroupId}/certificateauthorities/{CertificateAuthorityId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CertificateAuthorityId", value: request.certificateAuthorityId, schema: s.string() },
          { name: "GroupId", value: request.groupId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGroupCertificateAuthorityResponseSchema },
        errorFactory: Certificateauthorities.GetGroupCertificateAuthorityError,
      },
      options,
    );
  }

  /**
   * Get Group Certificate Configuration
   *
   * @remarks
   * Retrieves the current configuration for the CA used by the group.
   *
   * @returns Success
   *
   * @throws {@link Certificateauthorities.GetGroupCertificateConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getGroupCertificateConfiguration(
    request: Certificateauthorities.GetGroupCertificateConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetGroupCertificateConfigurationResponse,
    Certificateauthorities.GetGroupCertificateConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGroupCertificateConfigurationResponseSchema },
        errorFactory: Certificateauthorities.GetGroupCertificateConfigurationError,
      },
      options,
    );
  }

  /**
   * List Group Certificate Authorities
   *
   * @remarks
   * Retrieves the current CAs for a group.
   *
   * @returns Success
   *
   * @throws {@link Certificateauthorities.ListGroupCertificateAuthoritiesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroupCertificateAuthorities(
    request: Certificateauthorities.ListGroupCertificateAuthoritiesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListGroupCertificateAuthoritiesResponse,
    Certificateauthorities.ListGroupCertificateAuthoritiesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}/certificateauthorities"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGroupCertificateAuthoritiesResponseSchema },
        errorFactory: Certificateauthorities.ListGroupCertificateAuthoritiesError,
      },
      options,
    );
  }

  /**
   * Update Group Certificate Configuration
   *
   * @remarks
   * Updates the Certificate expiry time for a group.
   *
   * @returns Success
   *
   * @throws {@link Certificateauthorities.UpdateGroupCertificateConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateGroupCertificateConfiguration(
    request: Certificateauthorities.UpdateGroupCertificateConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateGroupCertificateConfigurationResponse,
    Certificateauthorities.UpdateGroupCertificateConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => greengrassGroupsCertificateauthoritiesConfigurationExpiryRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateGroupCertificateConfigurationResponseSchema },
        errorFactory: Certificateauthorities.UpdateGroupCertificateConfigurationError,
      },
      options,
    );
  }
}

export namespace Certificateauthorities {
  export type CreateGroupCertificateAuthorityRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
  };

  export class CreateGroupCertificateAuthorityError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGroupCertificateAuthorityError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetGroupCertificateAuthorityRequest = {
    /** The ID of the certificate authority. */
    certificateAuthorityId: string;
    /** The ID of the Greengrass group. */
    groupId: string;
  };

  export class GetGroupCertificateAuthorityError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupCertificateAuthorityError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetGroupCertificateConfigurationRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
  };

  export class GetGroupCertificateConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupCertificateConfigurationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListGroupCertificateAuthoritiesRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
  };

  export class ListGroupCertificateAuthoritiesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupCertificateAuthoritiesError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateGroupCertificateConfigurationRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
    body?: GreengrassGroupsCertificateauthoritiesConfigurationExpiryRequest;
  };

  export class UpdateGroupCertificateConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGroupCertificateConfigurationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
