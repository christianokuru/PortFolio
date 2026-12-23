import type { ContactMessage } from "#shared/schemas/contact";
import { and, count, eq, gt } from "drizzle-orm";
import type { H3Event } from "h3";
import { leads } from "../db/schema";

/** How many messages this visitor has sent since a given time. */
export const countRecentLeads = (event: H3Event, ipHash: string, since: Date) =>
  withDb(event, async (db) => {
    const [row] = await db
      .select({ total: count() })
      .from(leads)
      .where(and(eq(leads.ipHash, ipHash), gt(leads.createdAt, since)));
    return row?.total ?? 0;
  });

export const saveLead = (event: H3Event, message: ContactMessage, ipHash: string | null) =>
  withDb(event, async (db) => {
    const [row] = await db
      .insert(leads)
      .values({ ...message, ipHash })
      .returning({ id: leads.id });
    return row!.id;
  });

export const markLeadEmailed = (event: H3Event, id: string) =>
  withDb(event, (db) => db.update(leads).set({ emailedAt: new Date() }).where(eq(leads.id, id)));
