import { getProjectDetail } from "../../services/projects";

export default defineEventHandler(async (event) => {
  const detail = await getProjectDetail(event, getRouterParam(event, "slug") ?? "");
  if (!detail) throw createError({ statusCode: 404, statusMessage: "Project not found" });
  return detail;
});
