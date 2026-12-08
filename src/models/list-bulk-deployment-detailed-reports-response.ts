import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bulkDeploymentResultSchema, type BulkDeploymentResult } from "./bulk-deployment-result.js";

export type ListBulkDeploymentDetailedReportsResponse = {
  /** A list of the individual group deployments in the bulk deployment operation. */
  deployments?: BulkDeploymentResult[];
  /** The token for the next set of results, or ''null'' if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBulkDeploymentDetailedReportsResponseSchema: Schema<ListBulkDeploymentDetailedReportsResponse> =
  s.object<ListBulkDeploymentDetailedReportsResponse>(
    {
      deployments: s.optional(s.array(s.lazy(() => bulkDeploymentResultSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        deployments: "Deployments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
