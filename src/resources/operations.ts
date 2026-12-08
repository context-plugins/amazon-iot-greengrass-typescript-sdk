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
  getBulkDeploymentStatusResponseSchema,
  type GetBulkDeploymentStatusResponse,
} from "../models/get-bulk-deployment-status-response.js";
import {
  getDeploymentStatusResponseSchema,
  type GetDeploymentStatusResponse,
} from "../models/get-deployment-status-response.js";
import {
  getThingRuntimeConfigurationResponseSchema,
  type GetThingRuntimeConfigurationResponse,
} from "../models/get-thing-runtime-configuration-response.js";
import {
  greengrassGroupsDeploymentsResetRequestSchema,
  type GreengrassGroupsDeploymentsResetRequest,
} from "../models/greengrass-groups-deployments-reset-request.js";
import {
  greengrassThingsRuntimeconfigRequestSchema,
  type GreengrassThingsRuntimeconfigRequest,
} from "../models/greengrass-things-runtimeconfig-request.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listBulkDeploymentDetailedReportsResponseSchema,
  type ListBulkDeploymentDetailedReportsResponse,
} from "../models/list-bulk-deployment-detailed-reports-response.js";
import {
  resetDeploymentsResponseSchema,
  type ResetDeploymentsResponse,
} from "../models/reset-deployments-response.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Bulk Deployment Status
   *
   * @remarks
   * Returns the status of a bulk deployment.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetBulkDeploymentStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBulkDeploymentStatus(
    request: Operations.GetBulkDeploymentStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBulkDeploymentStatusResponse, Operations.GetBulkDeploymentStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/bulk/deployments/{BulkDeploymentId}/status"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BulkDeploymentId", value: request.bulkDeploymentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBulkDeploymentStatusResponseSchema },
        errorFactory: Operations.GetBulkDeploymentStatusError,
      },
      options,
    );
  }

  /**
   * Get Deployment Status
   *
   * @remarks
   * Returns the status of a deployment.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDeploymentStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDeploymentStatus(
    request: Operations.GetDeploymentStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDeploymentStatusResponse, Operations.GetDeploymentStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}/deployments/{DeploymentId}/status"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DeploymentId", value: request.deploymentId, schema: s.string() },
          { name: "GroupId", value: request.groupId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDeploymentStatusResponseSchema },
        errorFactory: Operations.GetDeploymentStatusError,
      },
      options,
    );
  }

  /**
   * Get Thing Runtime Configuration
   *
   * @remarks
   * Get the runtime configuration of a thing.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetThingRuntimeConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getThingRuntimeConfiguration(
    request: Operations.GetThingRuntimeConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetThingRuntimeConfigurationResponse, Operations.GetThingRuntimeConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/greengrass/things/{ThingName}/runtimeconfig"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ThingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getThingRuntimeConfigurationResponseSchema },
        errorFactory: Operations.GetThingRuntimeConfigurationError,
      },
      options,
    );
  }

  /**
   * List Bulk Deployment Detailed Reports
   *
   * @remarks
   * Gets a paginated list of the deployments that have been started in a bulk deployment operation,
   * and their current deployment status.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBulkDeploymentDetailedReportsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listBulkDeploymentDetailedReports(
    request: Operations.ListBulkDeploymentDetailedReportsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListBulkDeploymentDetailedReportsResponse,
    Operations.ListBulkDeploymentDetailedReportsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/greengrass/bulk/deployments/{BulkDeploymentId}/detailed-reports",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BulkDeploymentId", value: request.bulkDeploymentId, schema: s.string() }],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBulkDeploymentDetailedReportsResponseSchema },
        errorFactory: Operations.ListBulkDeploymentDetailedReportsError,
      },
      options,
    );
  }

  /**
   * Reset Deployments
   *
   * @remarks
   * Resets a group's deployments.
   *
   * @returns Success
   *
   * @throws {@link Operations.ResetDeploymentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  resetDeployments(
    request: Operations.ResetDeploymentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ResetDeploymentsResponse, Operations.ResetDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/greengrass/groups/{GroupId}/deployments/$reset"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassGroupsDeploymentsResetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: resetDeploymentsResponseSchema },
        errorFactory: Operations.ResetDeploymentsError,
      },
      options,
    );
  }

  /**
   * Stop Bulk Deployment
   *
   * @remarks
   * Stops the execution of a bulk deployment. This action returns a status of ''Stopping'' until
   * the deployment is stopped. You cannot start a new bulk deployment while a previous deployment
   * is in the ''Stopping'' state. This action doesn't rollback completed deployments or cancel
   * pending deployments.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopBulkDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopBulkDeployment(
    request: Operations.StopBulkDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StopBulkDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/bulk/deployments/{BulkDeploymentId}/$stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BulkDeploymentId", value: request.bulkDeploymentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StopBulkDeploymentError,
      },
      options,
    );
  }

  /**
   * Update Thing Runtime Configuration
   *
   * @remarks
   * Updates the runtime configuration of a thing.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateThingRuntimeConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotGreengrassError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateThingRuntimeConfiguration(
    request: Operations.UpdateThingRuntimeConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateThingRuntimeConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/greengrass/things/{ThingName}/runtimeconfig"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ThingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => greengrassThingsRuntimeconfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateThingRuntimeConfigurationError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type GetBulkDeploymentStatusRequest = {
    /** The ID of the bulk deployment. */
    bulkDeploymentId: string;
  };

  export class GetBulkDeploymentStatusError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetBulkDeploymentStatusError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetDeploymentStatusRequest = {
    /** The ID of the deployment. */
    deploymentId: string;
    /** The ID of the Greengrass group. */
    groupId: string;
  };

  export class GetDeploymentStatusError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<GetDeploymentStatusError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type GetThingRuntimeConfigurationRequest = {
    /** The thing name. */
    thingName: string;
  };

  export class GetThingRuntimeConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetThingRuntimeConfigurationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListBulkDeploymentDetailedReportsRequest = {
    /** The ID of the bulk deployment. */
    bulkDeploymentId: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: string;
    /** The token for the next set of results, or ''null'' if there are no additional results. */
    nextToken?: string;
  };

  export class ListBulkDeploymentDetailedReportsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ListBulkDeploymentDetailedReportsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type ResetDeploymentsRequest = {
    /** The ID of the Greengrass group. */
    groupId: string;
    /** A client token used to correlate requests and responses. */
    xAmznClientToken?: string;
    body?: GreengrassGroupsDeploymentsResetRequest;
  };

  export class ResetDeploymentsError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<ResetDeploymentsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type StopBulkDeploymentRequest = {
    /** The ID of the bulk deployment. */
    bulkDeploymentId: string;
  };

  export class StopBulkDeploymentError extends ApiError {
    declare readonly payload: Declared<"badRequestException", BadRequestException> | Undeclared;

    static readonly errors: ErrorDecoders<StopBulkDeploymentError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
    ];
  }

  export type UpdateThingRuntimeConfigurationRequest = {
    /** The thing name. */
    thingName: string;
    body?: GreengrassThingsRuntimeconfigRequest;
  };

  export class UpdateThingRuntimeConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThingRuntimeConfigurationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
