import { CASE_STUDIES } from "./caseStudies";

// Single source for every project on the site, in display order.
// To take a project off the site without deleting it, set hidden: true.
// A project gets its own page at /projects/<slug> when it has an entry in caseStudies.ts.
//
// metrics: null = not measured, so it's left out.
// lighthouseMobile / loadTime: Lighthouse 12 mobile preset, median of 3 runs, 18 Dec 2026.
// loadTime is Largest Contentful Paint (when the main content shows) on simulated slow 4G.

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Metrics {
  lighthouseMobile?: number | null;
  loadTime?: string | null;
  testCoverage?: string | null;
  aiTimeSaved?: string | null;
}

export interface Project {
  /** Kept from the old site so links like /projects#project-14 still work. */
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
  concept?: boolean;
  hidden?: boolean;
}

const cover = (slug: string, alt: string, width = 1600, height = 1000): ProjectImage => ({
  src: `/projects/${slug}/cover.webp`,
  alt,
  width,
  height,
});

const ALL_PROJECTS: Project[] = [
  {
    id: 14,
    slug: "massive-barbeque",
    title: "Massive Barbeque",
    category: "Restaurant Ordering & E-commerce",
    summary: "Online BBQ ordering with Paystack, live order tracking and an owner dashboard.",
    description:
      "A full online ordering store for Massive Barbeque, a fire-grilled BBQ spot in Lagos. Customers order catfish, croaker, chicken and turkey, pay with Paystack, and watch their order update live from the grill to their door, with phone alerts. The owner runs orders, stock, coupons and repeat-customer insights from a custom admin dashboard.",
    links: {
      live: "https://www.massivebarbeque.com/",
      code: "https://github.com/christianokuru/Mr-Massive-Barbeque",
    },
    stack: ["Next.js", "Tailwind", "PostgreSQL", "Paystack"],
    cover: cover("massive-barbeque", "Massive Barbeque website", 1440, 900),
    metrics: { lighthouseMobile: 92, loadTime: "3.3s", testCoverage: null, aiTimeSaved: null },
  },
  {
    id: 15,
    slug: "evera-skincare",
    title: "Evéra",
    category: "Full-Stack Skincare E-commerce",
    summary: "Skincare store for melanin-rich skin, with a skin quiz and Paystack checkout.",
    description:
      "A skincare store for melanin-rich skin. Shop by skin concern, take a skin quiz and buy routine sets with Paystack checkout in naira. Customer accounts with Better Auth, data in Neon Postgres through Drizzle ORM and order emails through Resend, deployed on Cloudflare Workers.",
    links: {
      live: "https://evera.okuruchristian.workers.dev/",
      code: "https://github.com/christianokuru/Evera",
    },
    stack: ["Next.js", "PostgreSQL", "Drizzle ORM", "Better Auth", "Paystack"],
    cover: cover("evera-skincare", "Evéra luxury skincare website homepage: the headline “Your skin’s quiet luxury” over a smiling woman with melanin-rich skin, beside the Even Tone Tranexamic Serum"),
    metrics: { lighthouseMobile: 91, loadTime: "3.0s", testCoverage: null, aiTimeSaved: null },
    concept: true,
  },
  {
    id: 16,
    slug: "ringler",
    title: "Ringler",
    category: "Full-Stack Jewellery E-commerce",
    summary: "Lab-grown diamond ring store with a step-by-step ring builder.",
    description:
      "An engagement ring store for lab-grown diamonds, with a ring builder for metal, stone size and ring size. Built in Nuxt with Nuxt UI, customer accounts with Better Auth and data in Neon Postgres through Drizzle ORM, deployed on Cloudflare Workers.",
    links: {
      live: "https://ringler.okuruchristian.workers.dev/",
      code: "https://github.com/christianokuru/Rangler",
    },
    stack: ["Nuxt.js", "Nuxt UI", "PostgreSQL", "Drizzle ORM", "Better Auth"],
    cover: cover("ringler", "Ringler homepage with the headline “Ask the question. We’ll handle the diamond.” beside an oval lab-grown diamond engagement ring"),
    metrics: { lighthouseMobile: 92, loadTime: "3.3s", testCoverage: null, aiTimeSaved: null },
    concept: true,
  },
  {
    id: 17,
    slug: "melare",
    title: "Melaré",
    category: "Full-Stack Skincare E-commerce",
    summary: "Skincare store with a routine quiz and Paystack or Flutterwave checkout.",
    description:
      "A skincare store with a quiz that builds each shopper a routine, naira and dollar pricing, and checkout through Paystack or Flutterwave. Customer accounts with Better Auth and data in Neon Postgres through Drizzle ORM.",
    links: {
      live: "https://melare.vercel.app/",
      code: "https://github.com/christianokuru/Melare",
    },
    stack: ["Next.js", "PostgreSQL", "Drizzle ORM", "Better Auth", "Paystack"],
    cover: cover("melare", "Melaré homepage with the headline “Skin, but rarer.” beside a blush-pink serum dropper"),
    metrics: { lighthouseMobile: 93, loadTime: "2.9s", testCoverage: null, aiTimeSaved: null },
    concept: true,
  },
  {
    id: 13,
    slug: "perferm",
    title: "Perferm",
    category: "Luxury Perfume E-commerce",
    summary: "Luxury perfume store delivering across all 36 states of Nigeria.",
    description:
      "An online store for Perferm, a Lagos house of Arabian and niche luxury perfumes. Shop by collection or scent family, browse rich product pages and gift edits, with delivery across all 36 states of Nigeria.",
    links: {
      live: "https://perferm.vercel.app/",
      code: "https://github.com/christianokuru/Perferm",
    },
    stack: ["Next.js", "Tailwind", "Lenis"],
    cover: cover("perferm", "Perferm homepage with the headline “the art of arabian luxury” beside a portrait and a perfume bottle"),
    metrics: { lighthouseMobile: 94, loadTime: "2.9s", testCoverage: null, aiTimeSaved: null },
    concept: true,
  },
  {
    id: 12,
    slug: "ochre",
    title: "Ochre",
    category: "SaaS Landing Page",
    summary: "SaaS landing page for a studio back office, with an interactive proposal demo.",
    description:
      "A landing page for Ochre, a back office for independent studios that handles proposals, contracts and invoices in one place. Soft sunset gradients, live-feeling UI cards and an interactive proposal demo.",
    links: {
      live: "https://ochre-rose.vercel.app/",
      code: "https://github.com/christianokuru/Ochre",
    },
    stack: ["Next.js", "Tailwind"],
    cover: cover("ochre", "Ochre website", 1440, 900),
    metrics: { lighthouseMobile: 91, loadTime: "3.2s", testCoverage: null, aiTimeSaved: null },
  },
  {
    id: 5,
    slug: "hours-collection",
    title: "Hours Collection",
    category: "Clothing E-commerce Store",
    summary: "Clothing store built with Nuxt from a Figma design.",
    description:
      "A modern clothing e-commerce store offering trendy, high-quality fashion with a seamless shopping experience and stylish designs for every occasion.",
    links: {
      live: "https://hours-store.vercel.app/",
      code: "https://github.com/christianokuru/Hours-Ecommerce",
    },
    stack: ["Nuxt.js", "Vue.js", "Tailwind", "Figma"],
    cover: cover("hours-collection", "Hours Collection homepage with the headline “Define Your Moment” over a streetwear campaign photo"),
    metrics: { lighthouseMobile: 92, loadTime: "3.2s", testCoverage: null, aiTimeSaved: null },
    concept: true,
  },
  {
    id: 3,
    slug: "oats-collection",
    title: "OAT Collection",
    category: "Skincare",
    summary: "Mobile-first storefront for an oat-based skincare brand.",
    description:
      "A mobile-first storefront for OAT Collection, a skincare brand built around oats. Product listings, product pages and a clean shopping flow.",
    links: {
      live: "https://oats-collections.vercel.app/",
      code: "https://github.com/christianokuru/Oats-Collections",
    },
    stack: ["Next.js", "Tailwind"],
    cover: cover("oats-collection", "OAT Collection homepage with the brand name in large serif type over a skincare product photo"),
    metrics: { lighthouseMobile: null, loadTime: null, testCoverage: null, aiTimeSaved: null },
    concept: true,
  },
  {
    id: 2,
    slug: "3d-product-visualization",
    title: "3D Product Visualization",
    category: "3D Product Visualization",
    summary: "Product site that shows photorealistic 3D models.",
    description:
      "A 3D Product Visualization website that showcases Photorealistic 3D models of products.",
    links: {
      live: "https://3d-product-vizualization.vercel.app/",
      code: "https://github.com/christianokuru/3D-Product-Vizualization",
    },
    stack: ["Next.js", "Shadcn", "Tailwind"],
    cover: cover("3d-product-visualization", "3D Product Visualization website", 1304, 642),
    metrics: { lighthouseMobile: 96, loadTime: "2.4s", testCoverage: null, aiTimeSaved: null },
  },
  {
    id: 10,
    slug: "portfolio",
    title: "My Portfolio Site",
    category: "Portfolio",
    summary: "This site: my work, skills and contact form.",
    description:
      "This is my personal portfolio site showcasing my work and skills with modern design principles and smooth animations.",
    links: {
      live: "https://okuruchristian.dev",
      code: "https://github.com/christianokuru/PortFolio",
    },
    stack: ["Nuxt.js", "Tailwind", "Cloudflare"],
    cover: cover("portfolio", "Okuru Christian portfolio homepage"),
    metrics: { lighthouseMobile: null, loadTime: null, testCoverage: null, aiTimeSaved: null },
  },
  {
    id: 7,
    slug: "funiro",
    title: "Funiro",
    category: "Furniture E-commerce Store",
    summary: "Furniture store built in Vue from a Figma design.",
    description:
      "Funiro is a sleek furniture site where style meets simplicity, offering modern pieces to make your space feel like home.",
    links: {
      live: "https://funiro-zeta.vercel.app/",
      code: "https://github.com/christianokuru/Funiro",
    },
    stack: ["Vue.js", "Tailwind", "Figma"],
    cover: cover("funiro", "Funiro website", 1351, 620),
    metrics: { lighthouseMobile: null, loadTime: null, testCoverage: null, aiTimeSaved: null },
    hidden: true,
  },
  {
    id: 8,
    slug: "crypgo",
    title: "Crypgo",
    category: "Cryptocurrency",
    summary: "Crypto landing page built in Vue from a Figma design.",
    description:
      "Crypgo is a sleek landing page for crypto enthusiasts, designed to showcase digital assets, market trends, and the future of decentralized finance in one place.",
    links: {
      live: "https://crypgo.vercel.app/",
      code: "https://github.com/christianokuru/CryptGo",
    },
    stack: ["Vue.js", "Tailwind", "Figma"],
    cover: cover("crypgo", "Crypgo website", 1350, 609),
    metrics: { lighthouseMobile: 91, loadTime: "2.9s", testCoverage: null, aiTimeSaved: null },
    hidden: true,
  },
  {
    id: 9,
    slug: "frontend-project",
    title: "Frontend Project",
    category: "Web Design",
    summary: "Mobile-first Next.js build of a UI/UX team’s design.",
    description:
      "The UI/UX team created the design of this website. I designed the website utilizing the mobile first strategy, however it has no functionality or pages.",
    links: {
      live: "https://nextjs2-okuruchristian-gmailcoms-projects.vercel.app/",
      code: "https://github.com/christianokuru/nextjs1",
    },
    stack: ["Next.js", "Tailwind", "Figma"],
    cover: cover("frontend-project", "Frontend Project website", 1348, 632),
    metrics: { lighthouseMobile: null, loadTime: null, testCoverage: null, aiTimeSaved: null },
    hidden: true,
  },
];

export const projects = ALL_PROJECTS.filter((p) => !p.hidden);

export const projectById = (id: number) => projects.find((p) => p.id === id);
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/** Where a project's name or picture should lead: its case study, or its row on the Work page. */
export const projectPath = (p: Project) =>
  p.slug in CASE_STUDIES ? `/projects/${p.slug}` : `/projects#project-${p.id}`;
