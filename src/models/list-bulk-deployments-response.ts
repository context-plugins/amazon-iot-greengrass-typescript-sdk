import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bulkDeploymentSchema, type BulkDeployment } from "./bulk-deployment.js";

export type ListBulkDeploymentsResponse = {
  /** A list of bulk deployments. */
  bulkDeployments?: BulkDeployment[];
  /** The token for the next set of results, or ''null'' if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBulkDeploymentsResponseSchema: Schema<ListBulkDeploymentsResponse> =
  s.object<ListBulkDeploymentsResponse>(
    {
      bulkDeployments: s.optional(s.array(s.lazy(() => bulkDeploymentSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        bulkDeployments: "BulkDeployments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
