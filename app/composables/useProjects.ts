import type { Project } from "#shared/types/project";

/** Every visible project, in display order. Baked into the page when the site is built. */
export async function useProjects() {
  const { data, error } = await useFetch("/api/projects", { key: "projects" });
  if (error.value) throw createError({ statusCode: 500, statusMessage: "Couldn't load projects", fatal: true });
  return data.value ?? [];
}

/** Where a project's name or picture should lead: its case study, or its row on the Work page. */
export const projectPath = (p: Project) => (p.hasCaseStudy ? `/projects/${p.slug}` : `/projects#project-${p.id}`);
