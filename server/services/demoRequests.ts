import type { BrandDesign } from "#shared/utils/brand";
import { and, eq, gt } from "drizzle-orm";
import type { H3Event } from "h3";
import { demoRequests } from "../db/schema";

/** Business names this visitor has already asked about since a given time. */
export const recentDemoNames = (event: H3Event, ipHash: string, since: Date) =>
  withDb(event, async (db) => {
    const rows = await db
      .select({ name: demoRequests.name })
      .from(demoRequests)
      .where(and(eq(demoRequests.ipHash, ipHash), gt(demoRequests.createdAt, since)));
    return rows.map((row) => row.name);
  });

export const saveDemoRequest = (event: H3Event, design: BrandDesign, ipHash: string | null) =>
  withDb(event, async (db) => {
    await db.insert(demoRequests).values({ ...design, ipHash });
    return true;
  });
