import type { CaseStudy, Metrics, Project, ProjectImage } from "#shared/types/project";
import { sql } from "drizzle-orm";
import { boolean, index, integer, jsonb, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

const createdAt = timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

export const projects = pgTable("projects", {
  id: integer().primaryKey(),
  slug: text().notNull().unique(),
  title: text().notNull(),
  category: text().notNull(),
  summary: text().notNull(),
  description: text().notNull(),
  links: jsonb().$type<Project["links"]>().notNull(),
  stack: text().array().notNull(),
  cover: jsonb().$type<ProjectImage>().notNull(),
  metrics: jsonb().$type<Metrics>().notNull().default({}),
  caseStudy: jsonb("case_study").$type<CaseStudy>(),
  concept: boolean().notNull().default(false),
  hidden: boolean().notNull().default(false),
  position: integer().notNull(),
  createdAt,
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const leadStatus = pgEnum("lead_status", ["new", "replied", "won", "lost", "spam"]);

export const leads = pgTable(
  "leads",
  {
    id: uuid().primaryKey().default(sql`gen_random_uuid()`),
    name: text().notNull(),
    lastName: text("last_name").notNull(),
    email: text().notNull(),
    phone: text().notNull(),
    message: text().notNull(),
    status: leadStatus().notNull().default("new"),
    /** Keyed hash, never the address itself. Only used to limit repeat messages. */
    ipHash: text("ip_hash"),
    /** Empty means the notification email never went out. */
    emailedAt: timestamp("emailed_at", { withTimezone: true }),
    createdAt,
  },
  (t) => [index("leads_ip_hash_created_at_idx").on(t.ipHash, t.createdAt), index("leads_created_at_idx").on(t.createdAt)],
);

/** Someone tapped "I want this store" on /demo. */
export const demoRequests = pgTable(
  "demo_requests",
  {
    id: uuid().primaryKey().default(sql`gen_random_uuid()`),
    name: text().notNull(),
    color: text().notNull(),
    style: text().notNull(),
    ipHash: text("ip_hash"),
    createdAt,
  },
  (t) => [index("demo_requests_ip_hash_created_at_idx").on(t.ipHash, t.createdAt)],
);
