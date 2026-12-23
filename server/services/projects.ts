import type { CaseStudy, Project, ProjectDetail } from "#shared/types/project";
import { asc, eq } from "drizzle-orm";
import type { H3Event } from "h3";
import { projects } from "../db/schema";

type Row = Omit<Project, "hasCaseStudy"> & { caseStudy: CaseStudy | null };

async function visibleRows(event: H3Event): Promise<Row[]> {
  if (hasDb(event)) {
    return withDb(event, (db) =>
      db.select().from(projects).where(eq(projects.hidden, false)).orderBy(asc(projects.position)),
    );
  }
  if (import.meta.prerender) console.warn("[projects] DATABASE_URL is not set: building with the seed content");
  const { projectSeed } = await import("../db/seed/projects");
  return projectSeed.filter((p) => !p.hidden);
}

/** Only what the pages show: leaves out positions, dates and full case studies. */
const toProject = (row: Row): Project => ({
  id: row.id,
  slug: row.slug,
  title: row.title,
  category: row.category,
  summary: row.summary,
  description: row.description,
  links: row.links,
  stack: row.stack,
  cover: row.cover,
  metrics: row.metrics,
  concept: row.concept,
  hasCaseStudy: !!row.caseStudy,
});

export const listProjects = async (event: H3Event) => (await visibleRows(event)).map(toProject);

export async function getProjectDetail(event: H3Event, slug: string): Promise<ProjectDetail | null> {
  const rows = (await visibleRows(event)).filter((row) => row.caseStudy);
  const index = rows.findIndex((row) => row.slug === slug);
  const row = rows[index];
  if (!row?.caseStudy) return null;
  const next = rows[(index + 1) % rows.length]!;
  return { project: toProject(row), study: row.caseStudy, next: { slug: next.slug, title: next.title } };
}
