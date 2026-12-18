// Single source for personal details used across the site.
// Everything here comes from the previous version of the portfolio.

// Public address of the site. Set NEXT_PUBLIC_SITE_URL if you move to a custom domain.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://okuru-christian.vercel.app"
).replace(/\/$/, "");

export const SITE_DESCRIPTION =
  "Okuru Christian is a frontend-focused full-stack developer in Lagos, Nigeria, building fast, mobile-first web apps and online stores with React, Next.js, Vue, Nuxt, PostgreSQL and Paystack, using an AI-assisted workflow.";

export const PERSON = {
  name: "Okuru Christian",
  role: "Full-Stack Developer",
  email: "okuruchristian@gmail.com",
  phone: "+234 905 995 2426",
  phoneHref: "tel:+2349059952426",
  location: "Lagos, Nigeria",
  cvPath: "/FRONTEND - OKURU CHRISTIAN.pdf",
};

export const NAV = [
  { name: "Work", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "CV", href: "/cv" },
  { name: "Contact", href: "/contact" },
];

export const SOCIALS = [
  { name: "GitHub", href: "https://github.com/christianokuru" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/christian-okuru-a883403a5" },
  { name: "X", href: "https://x.com/Dev_Chrisss" },
  { name: "Telegram", href: "https://t.me/Bitter_noodles" },
  { name: "WhatsApp", href: "https://wa.me/2349059952426" },
];

// Small dot colour for each technology tag (the only colour in the UI besides green)
export const TECH_DOTS = {
  "Next.js": "#000000",
  React: "#22b5d8",
  "Vue.js": "#3fb27f",
  "Nuxt.js": "#00c58e",
  Tailwind: "#38bdf8",
  "Tailwind CSS": "#38bdf8",
  GSAP: "#88ce02",
  Lenis: "#ff98a2",
  Figma: "#f24e1e",
  Shadcn: "#7c3aed",
  "Shadcn-Vue": "#7c3aed",
  "Sanity.io": "#f03e2f",
  CSS: "#2965f1",
  HTML5: "#e34f26",
  CSS3: "#2965f1",
  JavaScript: "#e6c400",
  Git: "#f05032",
  PostgreSQL: "#336791",
  "Node.js": "#5fa04e",
  Paystack: "#0ba4db",
  TypeScript: "#3178c6",
  "Better Auth": "#111111",
  "Drizzle ORM": "#c5f74f",
  Neon: "#00e599",
  "Nuxt UI": "#00dc82",
  // AI tools and testing
  "Claude Code": "#d97757",
  Cursor: "#000000",
  Copilot: "#8957e5",
  Vitest: "#6e9f18",
  Playwright: "#2ead33",
  Lighthouse: "#f44b21",
};

export const CORE_STACK = ["Next.js", "React", "Vue.js", "Nuxt.js", "TypeScript", "PostgreSQL", "Better Auth", "Paystack", "Tailwind CSS"];

export const SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Next.js",
  "Vue.js",
  "Nuxt.js",
  "Tailwind CSS",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Drizzle ORM",
  "Better Auth",
  "Paystack",
  "Git",
];

export const EXPERIENCE = [
  {
    role: "Freelance Full-Stack Developer",
    place: "Remote",
    dates: "2024 – Present",
    type: "Freelance",
  },
  {
    role: "Front-End Developer",
    place: "BernodeHub, Calabar",
    dates: "Nov 2024 – Nov 2025",
    type: "Full time",
  },
  {
    role: "Front-End Developer (Volunteer)",
    place: "New Horizons, Abuja",
    dates: "Feb 2024 – Apr 2024",
    type: "Volunteer",
  },
];

export const EDUCATION = [
  {
    role: "B.Eng, Electrical & Electronics Engineering",
    place: "Afe Babalola University, Ado-Ekiti",
    dates: "Sept 2017 – Oct 2022",
    type: "Degree",
  },
];

export const FAQ = [
  {
    q: "What do you build with?",
    a: "Mostly Next.js and React, or Vue and Nuxt, styled with Tailwind CSS. For the back end (payments, databases, logins and admin dashboards) I use Node.js and PostgreSQL. For motion I use GSAP. I pick the stack that suits your project, not the other way round.",
  },
  {
    q: "Can you build from my Figma design?",
    a: "Yes. I turn Figma files into responsive pages that match the design closely, starting with the phone layout and scaling up to desktop.",
  },
  {
    q: "What kinds of websites have you built?",
    a: "Online stores (including a luxury perfume shop), a SaaS landing page, brand and product sites, a restaurant site and a 3D product viewer. You can see them all on the Work page.",
  },
  {
    q: "How long does a website take?",
    a: "It depends on the number of pages and features. A single landing page is much quicker than a full online store. After a short chat I’ll give you a clear timeline.",
  },
  {
    q: "Do you work with clients outside Nigeria?",
    a: "Yes. I’m based in Lagos and work remotely, so we can plan the project over email, WhatsApp or a video call.",
  },
];
