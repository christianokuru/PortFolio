// What Cloudflare passes to the Worker (see wrangler.jsonc)
declare module "h3" {
  interface H3EventContext {
    cloudflare?: { env?: { HYPERDRIVE?: { connectionString: string }; DATABASE_URL?: string } };
  }
}

export {};
