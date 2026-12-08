import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { definitionInformationSchema, type DefinitionInformation } from "./definition-information.js";

export type ListSubscriptionDefinitionsResponse = {
  /** Information about a definition. */
  definitions?: DefinitionInformation[];
  /** The token for the next set of results, or ''null'' if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSubscriptionDefinitionsResponseSchema: Schema<ListSubscriptionDefinitionsResponse> =
  s.object<ListSubscriptionDefinitionsResponse>(
    {
      definitions: s.optional(s.array(s.lazy(() => definitionInformationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        definitions: "Definitions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
