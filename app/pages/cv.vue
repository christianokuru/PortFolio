<script setup lang="ts">
import { PERSON } from "#shared/data/site";

usePageMeta({
  title: "CV",
  description:
    "CV of Okuru Christian, a frontend-focused full-stack developer in Lagos, Nigeria: projects, experience and skills.",
  path: "/cv",
});

// Page previews rendered from the PDF. Re-render them (pdftoppm -r 150) whenever the CV changes.
const PAGES = ["/cv/page-1.webp", "/cv/page-2.webp"];
const UPDATED = "December 2026";
const pdf = encodeURI(PERSON.cvPath);

const FACTS = [
  { label: "Role", value: "Full-stack, frontend-focused" },
  { label: "Based in", value: "Lagos · WAT (UTC+1)" },
  { label: "Works", value: "Remote, worldwide" },
  { label: "Core stack", value: "Next.js · Nuxt · Postgres" },
];
</script>

<template>
  <section class="wrap pt-10 md:pt-16 lg:pt-20">
    <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <p class="t-small text-quiet">Curriculum vitae · Updated {{ UPDATED }}</p>
        <h1 class="t-hero mt-3 max-w-[14ch]">The work, <span class="t-italic">on paper.</span></h1>
        <p class="t-body mt-5 max-w-[44ch]">
          Projects with live links and code, experience and skills, in two pages. Read it here, open it full screen, or
          download a copy.
        </p>
      </div>

      <div class="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
        <a :href="pdf" download class="pill pill-dark pill-lg">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 1.5v6.5M3.2 5.4 6 8l2.8-2.6M2 10.5h8" />
          </svg>
          Download PDF
        </a>
        <a :href="pdf" target="_blank" rel="noopener noreferrer" class="pill pill-soft pill-lg"><ArrowIcon /> Open full screen</a>
      </div>
    </div>

    <!-- Quick facts for a recruiter skimming before reading -->
    <dl class="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 md:grid-cols-4 lg:mt-14">
      <div v-for="f in FACTS" :key="f.label">
        <dt class="t-small text-quiet">{{ f.label }}</dt>
        <dd class="mt-1 text-[15px] leading-snug">{{ f.value }}</dd>
      </div>
    </dl>

    <!-- Desktop: the real PDF, so every link in it stays clickable -->
    <div class="mt-10 hidden md:block lg:mt-14">
      <div class="mx-auto max-w-[880px] rounded-[20px] bg-paper p-3 lg:p-4">
        <!-- Browsers with a PDF viewer show the real file; others fall back to page images -->
        <object
          :data="`${pdf}#view=FitH&toolbar=0&navpanes=0`"
          type="application/pdf"
          aria-label="Okuru Christian CV"
          class="block h-[85vh] min-h-[720px] w-full rounded-[12px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_40px_-12px_rgba(0,0,0,0.18)]"
        >
          <div class="h-full space-y-4 overflow-y-auto rounded-[12px] bg-paper">
            <a v-for="(src, i) in PAGES" :key="src" :href="pdf" target="_blank" rel="noopener noreferrer" class="block bg-white">
              <NuxtImg :src="src" :alt="`CV page ${i + 1}`" width="1241" height="1754" sizes="xs:100vw sm:100vw md:880px lg:880px xl:880px" loading="lazy" class="h-auto w-full" />
            </a>
          </div>
        </object>
      </div>
      <p class="t-small mt-4 text-center text-quiet">
        Not loading?
        <a :href="pdf" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4">Open the PDF in a new tab</a>.
      </p>
    </div>

    <!-- Phones: PDFs don't embed well, so show crisp page previews that open the real file -->
    <div class="mt-10 space-y-4 md:hidden">
      <a
        v-for="(src, i) in PAGES"
        :key="src"
        :href="pdf"
        target="_blank"
        rel="noopener noreferrer"
        class="block overflow-hidden rounded-[14px] border border-line bg-white shadow-[0_10px_30px_-14px_rgba(0,0,0,0.25)]"
        :aria-label="`Open CV page ${i + 1} as PDF`"
      >
        <NuxtImg :src="src" :alt="`CV page ${i + 1}`" width="1241" height="1754" sizes="xs:100vw sm:100vw md:100vw lg:880px xl:880px" loading="lazy" class="h-auto w-full" />
      </a>
      <p class="t-small text-center text-quiet">Tap a page to open the PDF with working links.</p>
    </div>

    <div class="mt-14 flex flex-col items-center gap-3 text-center lg:mt-20">
      <p class="t-body max-w-[36ch]">Like what you see? I’m open to remote roles and freelance work.</p>
      <NuxtLink to="/contact" class="pill pill-dark pill-lg">Get in touch</NuxtLink>
    </div>
  </section>
</template>
