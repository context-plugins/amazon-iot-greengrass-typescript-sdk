import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { installedComponentSchema, type InstalledComponent } from "./installed-component.js";

export type ListInstalledComponentsResponse = {
  /**
   * A list that summarizes each component on the core device. Greengrass nucleus v2.7.0 or later is
   * required to get an accurate lastStatusChangeTimestamp response. This response can be inaccurate
   * in earlier Greengrass nucleus versions. Greengrass nucleus v2.8.0 or later is required to get
   * an accurate lastInstallationSource and lastReportedTimestamp response. This response can be
   * inaccurate or null in earlier Greengrass nucleus versions.
   */
  installedComponents?: InstalledComponent[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstalledComponentsResponseSchema: Schema<ListInstalledComponentsResponse> =
  s.object<ListInstalledComponentsResponse>(
    {
      installedComponents: s.optional(s.array(s.lazy(() => installedComponentSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
