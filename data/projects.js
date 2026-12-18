// Each project: links.live (live site), links.code (GitHub repo) and summary (one line).
// Leave a link out if there isn't one; the buttons hide themselves.
// metrics: null = not measured yet (shown as TODO in dev, hidden on the live site).
export const projects = [
  {
    id: 14,
    image: "/projects/massive-barbeque.png",
    width: 1440,
    height: 900,
    title: "Massive Barbeque",
    description:
      "A full online ordering store for Massive Barbeque, a fire-grilled BBQ spot in Lagos. Customers order catfish, croaker, chicken and turkey, pay with Paystack, and watch their order update live from the grill to their door, with phone alerts. The owner runs orders, stock, coupons and repeat-customer insights from a custom admin dashboard.",
    links: {
      live: "https://www.massivebarbeque.com/",
      code: "https://github.com/christianokuru/Mr-Massive-Barbeque",
    },
    stack: ["Next.js", "Tailwind", "PostgreSQL", "Paystack"],
    category: "Restaurant Ordering & E-commerce",
    summary: "Online BBQ ordering with Paystack, live order tracking and an owner dashboard.",
    metrics: {
      lighthouseMobile: null, // TODO: Lighthouse mobile performance score (0–100)
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 15,
    image: "/projects/evera.webp",
    width: 2880,
    height: 1800,
    title: "Evéra",
    description:
      "A skincare store for melanin-rich skin. Shop by skin concern, take a skin quiz and buy routine sets with Paystack checkout in naira. Customer accounts with Better Auth, data in Neon Postgres through Drizzle ORM and order emails through Resend, deployed on Cloudflare Workers. Lighthouse mobile performance: 99.",
    links: {
      live: "https://evera.okuruchristian.workers.dev/",
      code: "https://github.com/christianokuru/Evera",
    },
    stack: ["Next.js", "PostgreSQL", "Drizzle ORM", "Better Auth", "Paystack"],
    category: "Full-Stack Skincare E-commerce",
    summary: "Skincare store for melanin-rich skin, with a skin quiz and Paystack checkout.",
    metrics: {
      lighthouseMobile: 99,
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 16,
    image: "/projects/ringler.webp",
    width: 2880,
    height: 1800,
    title: "Ringler",
    description:
      "An engagement ring store for lab-grown diamonds, with a ring builder for metal, stone size and ring size. Built in Nuxt with Nuxt UI, customer accounts with Better Auth and data in Neon Postgres through Drizzle ORM, deployed on Cloudflare Workers. Lighthouse mobile performance: 96.",
    links: {
      live: "https://ringler.okuruchristian.workers.dev/",
      code: "https://github.com/christianokuru/Rangler",
    },
    stack: ["Nuxt.js", "Nuxt UI", "PostgreSQL", "Drizzle ORM", "Better Auth"],
    category: "Full-Stack Jewellery E-commerce",
    summary: "Lab-grown diamond ring store with a step-by-step ring builder.",
    metrics: {
      lighthouseMobile: 96,
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 17,
    image: "/projects/melare.webp",
    width: 2880,
    height: 1800,
    title: "Melaré",
    description:
      "A skincare store with a quiz that builds each shopper a routine, naira and dollar pricing, and checkout through Paystack or Flutterwave. Customer accounts with Better Auth and data in Neon Postgres through Drizzle ORM. Lighthouse mobile performance: 100.",
    links: {
      live: "https://melare.vercel.app/",
      code: "https://github.com/christianokuru/Melare",
    },
    stack: ["Next.js", "PostgreSQL", "Drizzle ORM", "Better Auth", "Paystack"],
    category: "Full-Stack Skincare E-commerce",
    summary: "Skincare store with a routine quiz and Paystack or Flutterwave checkout.",
    metrics: {
      lighthouseMobile: 100,
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 13,
    image: "/projects/perferm.png",
    width: 1440,
    height: 900,
    title: "Perferm",
    description:
      "An online store for Perferm, a Lagos house of Arabian and niche luxury perfumes. Shop by collection or scent family, browse rich product pages and gift edits, with delivery across all 36 states of Nigeria.",
    links: {
      live: "https://perferm.vercel.app/",
      code: "https://github.com/christianokuru/Perferm",
    },
    stack: ["Next.js", "Tailwind", "Lenis"],
    category: "Luxury Perfume E-commerce",
    summary: "Luxury perfume store delivering across all 36 states of Nigeria.",
    metrics: {
      lighthouseMobile: null, // TODO: Lighthouse mobile performance score (0–100)
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 12,
    image: "/projects/ochre.png",
    width: 1440,
    height: 900,
    title: "Ochre",
    description:
      "A landing page for Ochre, a back office for independent studios that handles proposals, contracts and invoices in one place. Soft sunset gradients, live-feeling UI cards and an interactive proposal demo.",
    links: {
      live: "https://ochre-rose.vercel.app/",
      code: "https://github.com/christianokuru/Ochre",
    },
    stack: ["Next.js", "Tailwind"],
    category: "SaaS Landing Page",
    summary: "SaaS landing page for a studio back office, with an interactive proposal demo.",
    metrics: {
      lighthouseMobile: null, // TODO: Lighthouse mobile performance score (0–100)
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 2,
    image: "/projects/3d-product.png",
    title: "3D Product Visualization",
    description:
      "A 3D Product Visualization website that showcases Photorealistic 3D models of products.",
    links: {
      live: "https://3d-product-vizualization.vercel.app/",
      code: "https://github.com/christianokuru/3D-Product-Vizualization",
    },
    stack: ["Next.js", "Shadcn", "Tailwind"],
    category: "3D Product Visualization",
    summary: "Product site that shows photorealistic 3D models.",
    metrics: {
      lighthouseMobile: null, // TODO: Lighthouse mobile performance score (0–100)
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 3,
    image: "/projects/oats-collection.png",
    title: "Oats Collection",
    description:
      "A mobile-first storefront for Oats Collection, a skincare brand built around oats. Product listings, product pages and a clean shopping flow, built with Nuxt and Vue.",
    links: {
      live: "https://oats-collections.vercel.app/",
      code: "https://github.com/christianokuru/Oats-Collections",
    },
    stack: ["Nuxt.js", "Vue.js", "Tailwind"],
    category: "Skincare",
    summary: "Mobile-first Nuxt storefront for an oat-based skincare brand.",
    metrics: {
      lighthouseMobile: null, // TODO: Lighthouse mobile performance score (0–100)
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 5,
    image: "/projects/hours-collection.png",
    title: "Hours Collection",
    description:
      "A modern clothing e-commerce store offering trendy, high-quality fashion with a seamless shopping experience and stylish designs for every occasion.",
    links: {
      live: "https://hours-store.vercel.app/",
      code: "https://github.com/christianokuru/Hours-Ecommerce",
    },
    stack: ["Nuxt.js", "Vue.js", "Tailwind", "Figma"],
    category: "Clothing E-commerce Store",
    summary: "Clothing store built with Nuxt from a Figma design.",
    metrics: {
      lighthouseMobile: null, // TODO: Lighthouse mobile performance score (0–100)
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 7,
    image: "/projects/funiro.png",
    title: "Funiro",
    description:
      "Funiro is a sleek furniture site where style meets simplicity, offering modern pieces to make your space feel like home.",
    links: {
      live: "https://funiro-zeta.vercel.app/",
      code: "https://github.com/christianokuru/Funiro",
    },
    stack: ["Vue.js", "Tailwind", "Figma"],
    category: "Furniture E-commerce Store",
    summary: "Furniture store built in Vue from a Figma design.",
    metrics: {
      lighthouseMobile: null, // TODO: Lighthouse mobile performance score (0–100)
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 8,
    image: "/projects/crypgo.png",
    title: "Crypgo",
    description:
      "Crypgo is a sleek landing page for crypto enthusiasts, designed to showcase digital assets, market trends, and the future of decentralized finance in one place.",
    links: {
      live: "https://crypgo.vercel.app/",
      code: "https://github.com/christianokuru/CryptGo",
    },
    stack: ["Vue.js", "Tailwind", "Figma"],
    category: "Cryptocurrency",
    summary: "Crypto landing page built in Vue from a Figma design.",
    metrics: {
      lighthouseMobile: null, // TODO: Lighthouse mobile performance score (0–100)
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 9,
    image: "/projects/ui-ux-design.png",
    title: "Frontend Project",
    description:
      "The UI/UX team created the design of this website. I designed the website utilizing the mobile first strategy, however it has no functionality or pages.",
    links: {
      live: "https://nextjs2-okuruchristian-gmailcoms-projects.vercel.app/",
      code: "https://github.com/christianokuru/nextjs1",
    },
    stack: ["Next.js", "Tailwind", "Figma"],
    category: "Web Design",
    summary: "Mobile-first Next.js build of a UI/UX team’s design.",
    metrics: {
      lighthouseMobile: null, // TODO: Lighthouse mobile performance score (0–100)
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
  {
    id: 10,
    image: "/projects/portfolio.png",
    title: "My Portfolio Site",
    description:
      "This is my personal portfolio site showcasing my work and skills with modern design principles and smooth animations.",
    links: {
      live: "https://okuru-christian.vercel.app",
      code: "https://github.com/christianokuru/PortFolio",
    },
    stack: ["Next.js", "Tailwind", "Shadcn"],
    category: "Portfolio",
    summary: "This site: my work, skills and contact form.",
    metrics: {
      lighthouseMobile: null, // TODO: Lighthouse mobile performance score (0–100)
      loadTime: null, // TODO: e.g. "1.2s" (largest contentful paint on mobile)
      testCoverage: null, // TODO: e.g. "82%" (from vitest --coverage)
      aiTimeSaved: null, // TODO: e.g. "about 40%"
    },
  },
];
