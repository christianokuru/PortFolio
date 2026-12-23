import { drizzle } from "drizzle-orm/node-postgres";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import type { H3Event } from "h3";
import { Client } from "pg";

/**
 * On Cloudflare: Hyperdrive, or the DATABASE_URL secret until Hyperdrive is connected.
 * While building or in dev: DATABASE_URL, straight to Neon.
 */
function connectionString(event: H3Event): string | undefined {
  const env = event.context.cloudflare?.env;
  return env?.HYPERDRIVE?.connectionString || env?.DATABASE_URL || process.env.DATABASE_URL || undefined;
}

export const hasDb = (event: H3Event) => !!connectionString(event);

/**
 * Runs queries on one connection, then closes it.
 * Workers can't share connections between requests; Hyperdrive does the pooling.
 */
export async function withDb<T>(event: H3Event, run: (db: NodePgDatabase) => Promise<T>): Promise<T> {
  const client = new Client({ connectionString: connectionString(event), connectionTimeoutMillis: 8000 });
  await client.connect();
  try {
    return await run(drizzle(client));
  } finally {
    const closing = client.end().catch(() => {});
    if (event.context.cloudflare) event.waitUntil(closing);
    else await closing;
  }
}
