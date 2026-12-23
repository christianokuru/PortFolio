// "How I build with AI": copy for the section on the home and About pages.
// Anything still marked TODO is hidden on the live site and shown as "TODO" in `npm run dev`.

export const AI_TOOLS = ["Claude Code", "Cursor", "Copilot"];

export const AI_WORKFLOW =
  "I build with Claude Code. It writes a first draft fast; I review and test every piece of generated code before it ships. Nothing goes live because the AI said it works.";

export const AI_REVIEW = [
  {
    title: "Code review",
    text: "I read every diff before it’s merged: logic, security, naming, and anything the AI guessed at.",
  },
  {
    title: "Vitest unit tests",
    text: "Code that handles money, forms and data gets unit tests, so a later change can’t quietly break it.",
  },
  {
    title: "Playwright end-to-end tests",
    text: "Real-browser tests click through the key flows on phone and desktop sizes, the way a customer would.",
  },
  {
    title: "Lighthouse checks",
    text: "Pages are checked for speed, accessibility and SEO on a mobile profile before launch.",
  },
];

// One real before-and-after. Taken from the Kylva image update (kylva.com, Dec 2026).
// Replace any field with "TODO" to hide the card until you fill it in.
export const AI_EXAMPLE = {
  project: "Kylva",
  href: "https://kylva.com",
  problem: "Images on kylva.com were too heavy for phones on mobile data.",
  produced:
    "Claude Code moved every image to <NuxtImg> with sizes=\"100vw\", which looked right.",
  fixed:
    "Checking the generated srcset showed phones still got 1200px+ files: a bare sizes value breaks the srcset in @nuxt/image 2.0. I listed every breakpoint explicitly, then checked each page in Playwright on phone and desktop.",
  result:
    "Home page image weight on a phone fell from 338 KB to 142 KB after the image update, with 0 broken images.",
};
