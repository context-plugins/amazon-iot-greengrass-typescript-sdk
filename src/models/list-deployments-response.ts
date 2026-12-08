import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentSchema, type Deployment } from "./deployment.js";

export type ListDeploymentsResponse = {
  /** A list that summarizes each deployment. */
  deployments?: Deployment[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDeploymentsResponseSchema: Schema<ListDeploymentsResponse> =
  s.object<ListDeploymentsResponse>(
    {
      deployments: s.optional(s.array(s.lazy(() => deploymentSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
