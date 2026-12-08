import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Certificateauthorities } from "./resources/certificateauthorities.js";
import { Greengrass } from "./resources/greengrass.js";
import { Operations } from "./resources/operations.js";
import { Role } from "./resources/role.js";
import { Tags } from "./resources/tags.js";
import { Versions } from "./resources/versions.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS IoT Greengrass V2. 5 operation(s).
 */
export class AmazonIotGreengrassClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #certificateauthorities?: Certificateauthorities;
  #greengrass?: Greengrass;
  #operations?: Operations;
  #role?: Role;
  #tags?: Tags;
  #versions?: Versions;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_IOT_GREENGRASS_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonIotGreengrassClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get certificateauthorities(): Certificateauthorities {
    return (this.#certificateauthorities ??= new Certificateauthorities(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get greengrass(): Greengrass {
    return (this.#greengrass ??= new Greengrass(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get role(): Role {
    return (this.#role ??= new Role(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get versions(): Versions {
    return (this.#versions ??= new Versions(this.#rawClient, this.#servers, this.#auth));
  }
}
