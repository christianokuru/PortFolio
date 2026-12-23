import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CASE_STUDIES } from "../server/db/seed/caseStudies";
import { projectSeed } from "../server/db/seed/projects";

describe("project seed", () => {
  it("has unique ids and slugs", () => {
    expect(new Set(projectSeed.map((p) => p.id)).size).toBe(projectSeed.length);
    expect(new Set(projectSeed.map((p) => p.slug)).size).toBe(projectSeed.length);
  });

  it("attaches every case study to a project", () => {
    expect(projectSeed.filter((p) => p.caseStudy).length).toBe(Object.keys(CASE_STUDIES).length);
  });

  it("has a file for every image", () => {
    const images = projectSeed.flatMap(({ cover, caseStudy: c }) => [
      cover.src,
      ...(c ? [...c.gallery.map((g) => g.src), c.mobile.src, c.ogImage] : []),
    ]);
    expect(images.filter((src) => !existsSync(`public${src}`))).toEqual([]);
  });
});
