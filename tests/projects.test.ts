import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CASE_STUDIES } from "#shared/data/caseStudies";
import { projects } from "#shared/data/projects";

describe("project data", () => {
  it("has unique ids and slugs", () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it("has a file for every image", () => {
    const images = [
      ...projects.map((p) => p.cover.src),
      ...Object.values(CASE_STUDIES).flatMap((c) => [...c.gallery.map((g) => g.src), c.mobile.src, c.ogImage]),
    ];
    expect(images.filter((src) => !existsSync(`public${src}`))).toEqual([]);
  });
});
