export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** null = not measured, so it's left out on the site. */
export interface Metrics {
  /** Lighthouse mobile preset, median of 3 runs */
  lighthouseMobile?: number | null;
  /** Largest Contentful Paint (when the main content shows) on simulated slow 4G */
  loadTime?: string | null;
  testCoverage?: string | null;
  aiTimeSaved?: string | null;
}

/** A full write-up, shown at /projects/<slug>. */
export interface CaseStudy {
  tagline: string;
  /** Page title for search results; falls back to "<title>: <category> Case Study". */
  seoTitle?: string;
  metaDescription: string;
  overview: string[];
  features: string[];
  gallery: ProjectImage[];
  mobile: ProjectImage;
  /** 1200x630 share card */
  ogImage: string;
}

export interface Project {
  /** Stable, so links like /projects#project-14 keep working. */
  id: number;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  links: { live?: string; code?: string };
  stack: string[];
  cover: ProjectImage;
  metrics: Metrics;
  /** A store built to show the work, not for a paying client. */
  concept: boolean;
  hasCaseStudy: boolean;
}

export interface ProjectDetail {
  project: Project;
  study: CaseStudy;
  next: Pick<Project, "slug" | "title">;
}
