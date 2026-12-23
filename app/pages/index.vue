<script setup lang="ts">
import { AI_TOOLS } from "#shared/data/ai";
import { projectById, projectPath, projects } from "#shared/data/projects";
import { CORE_STACK, EDUCATION, EXPERIENCE, FAQ, PERSON } from "#shared/data/site";

usePageMeta({ path: "/" });

const pick = <T extends { id: number }>(items: T[]) =>
  items.flatMap((item) => {
    const project = projectById(item.id);
    return project ? [{ ...item, project }] : []; // hidden projects drop out
  });

// Collage tiles: unequal widths and heights, bottom-aligned like prints on a table
const collage = pick([
  { id: 13, size: "w-[240px] lg:w-[420px] h-[170px] lg:h-[290px]" },
  { id: 12, size: "w-[230px] lg:w-[400px] h-[175px] lg:h-[300px]" },
  { id: 15, size: "w-[260px] lg:w-[420px] h-[150px] lg:h-[250px]" },
  { id: 2, size: "w-[280px] lg:w-[470px] h-[140px] lg:h-[230px]" },
  { id: 14, size: "w-[210px] lg:w-[340px] h-[175px] lg:h-[290px]" },
  { id: 3, size: "w-[250px] lg:w-[400px] h-[155px] lg:h-[260px]" },
  { id: 16, size: "w-[200px] lg:w-[320px] h-[185px] lg:h-[300px]" },
  { id: 17, size: "w-[260px] lg:w-[430px] h-[150px] lg:h-[240px]" },
]);

const featured = pick([14, 15, 16, 17, 13, 12].map((id) => ({ id })));

const stack = pick([
  { id: 5, place: "left-[6%] top-[8%] w-[62%] -rotate-[4deg]" },
  { id: 3, place: "right-[5%] top-[30%] w-[58%] rotate-[3deg]" },
  { id: 2, place: "left-[14%] bottom-[7%] w-[60%] -rotate-[1deg]" },
]);

// Names link to their project. A name with no project (BernodeHub) stays plain text.
const proof = ["Evéra", "Ringler", "Melaré", "Perferm", "Ochre", "BernodeHub", "OAT Collection", "Massive Barbeque"].map(
  (name) => ({ name, project: projects.find((p) => p.title === name) }),
);

const PROMISES = [
  { label: "Mobile first", tilt: "-rotate-[6deg]" },
  { label: "Fast loading", tilt: "rotate-[3deg]" },
  { label: "SEO ready", tilt: "-rotate-[2deg]" },
  { label: "Easy to update", tilt: "rotate-[7deg]" },
  { label: "Clean code", tilt: "-rotate-[4deg]" },
];

const REASONS = [
  { title: "Mobile first.", text: "Every layout starts on the phone, then grows to tablet and desktop." },
  { title: "Design to code, faithfully.", text: "I turn Figma files into responsive pages that match the design closely." },
  { title: "10+ websites shipped.", text: "Online stores, SaaS and brand sites, landing pages and more." },
  { title: "Modern stack.", text: "React, Next.js, Vue and Nuxt with Tailwind CSS — fast to build, easy to grow." },
];
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="wrap pt-10 md:pt-16 lg:pt-20">
      <h1 class="t-hero max-w-[15ch]">
        Full-stack developer building fast, <span class="t-sans-splice">mobile-first</span> web
        <span class="t-italic">apps.</span>
      </h1>

      <p class="t-body mt-5 max-w-[44ch] lg:mt-6">
        I’m {{ PERSON.name }}, a frontend-focused full-stack developer. I build polished React/Next.js and Vue/Nuxt
        frontends, backed by PostgreSQL, auth and payments. I use AI coding tools like Claude Code every day and review
        every line before it goes live. Open to remote roles and freelance work.
      </p>

      <div class="mt-5 flex flex-wrap gap-1.5 lg:mt-6">
        <AppTag v-for="t in CORE_STACK" :key="t" :label="t" />
      </div>
      <div class="mt-1.5 flex flex-wrap items-center gap-1.5">
        <span class="t-small mr-1 text-quiet">Built with</span>
        <AppTag v-for="t in AI_TOOLS" :key="t" :label="t" />
      </div>

      <div class="mt-7 flex flex-wrap gap-2 lg:mt-9">
        <NuxtLink to="/projects" class="pill pill-dark pill-lg">See my work</NuxtLink>
        <NuxtLink to="/cv" class="pill pill-soft pill-lg">View CV</NuxtLink>
      </div>
    </section>

    <!-- Collage -->
    <section class="relative mt-12 lg:mt-16" aria-label="Recent work">
      <div class="no-scrollbar flex snap-x snap-mandatory items-end gap-3 overflow-x-auto px-4 md:px-6 lg:gap-4 lg:px-8">
        <NuxtLink
          v-for="({ project, size }, i) in collage"
          :key="project.id"
          :to="projectPath(project)"
          class="relative shrink-0 snap-start overflow-hidden bg-paper"
          :class="size"
          :aria-label="project.title"
        >
          <NuxtImg
            :src="project.cover.src"
            :alt="project.cover.alt"
            :width="project.cover.width"
            :height="project.cover.height"
            sizes="xs:280px sm:280px md:280px lg:470px xl:470px"
            :loading="i < 2 ? 'eager' : 'lazy'"
            class="absolute inset-0 h-full w-full object-cover object-left-top"
          />
        </NuxtLink>
      </div>
      <span class="pill pill-dark pointer-events-none absolute bottom-3 left-4 md:hidden">
        Swipe <span aria-hidden="true">→</span>
      </span>
    </section>

    <!-- Proof row -->
    <section class="wrap section text-center">
      <p class="t-small mx-auto max-w-[36ch] md:max-w-none">10+ websites shipped for stores, startups and creative brands.</p>
      <ul class="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:mt-8 lg:gap-x-16">
        <li
          v-for="({ name, project }, i) in proof"
          :key="name"
          class="text-quiet"
          :class="
            i % 2
              ? 'font-sans text-[15px] font-medium tracking-[-0.02em] lg:text-[22px]'
              : 'font-serif text-[19px] italic lg:text-[28px]'
          "
        >
          <NuxtLink v-if="project" :to="projectPath(project)" :title="project.summary" class="transition-colors hover:text-ink">
            {{ name }}
          </NuxtLink>
          <template v-else>{{ name }}</template>
        </li>
      </ul>
    </section>

    <!-- Selected work -->
    <section class="wrap">
      <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h2 class="t-display max-w-[14ch]">Selected work, built to be <span class="t-italic">used.</span></h2>
        <NuxtLink to="/projects" class="pill pill-dark pill-lg self-start lg:self-auto">
          See all {{ projects.length }} projects
        </NuxtLink>
      </div>
      <div class="mt-4 lg:mt-8">
        <ProjectRow v-for="({ project }, i) in featured" :key="project.id" :project="project" :index="i" />
      </div>
    </section>

    <AiWorkflow />

    <!-- Approach -->
    <section class="wrap section pt-0 md:pt-0 lg:pt-0">
      <div class="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <ul class="mb-8 flex flex-wrap gap-2 lg:mb-10" aria-label="What you get">
            <li v-for="p in PROMISES" :key="p.label" class="pill pill-soft" :class="p.tilt">{{ p.label }}</li>
          </ul>

          <h2 class="t-display max-w-[13ch]">Designed with care. Built to <span class="t-italic">last.</span></h2>
          <p class="t-body mt-5 max-w-[42ch]">
            For businesses that want a website people enjoy using. Clear layouts, smooth details and code that’s easy to
            grow later.
          </p>
          <NuxtLink to="/about" class="pill pill-dark pill-lg mt-6">More about me</NuxtLink>

          <h3 class="t-body mt-10 font-medium">Why clients work with me</h3>
          <ul class="mt-3 space-y-3">
            <li v-for="r in REASONS" :key="r.title" class="t-body max-w-[46ch]">
              <span aria-hidden="true">→ </span><strong class="font-medium">{{ r.title }}</strong> {{ r.text }}
            </li>
          </ul>
        </div>

        <!-- Quiet utility surface holding a small stack of crops -->
        <div class="relative min-h-[300px] overflow-hidden rounded-[20px] bg-paper md:min-h-[440px] lg:min-h-0">
          <NuxtLink
            v-for="{ project, place } in stack"
            :key="project.id"
            :to="projectPath(project)"
            :title="project.summary"
            :aria-label="`${project.title}: ${project.summary}`"
            class="absolute bg-canvas p-1.5 transition-transform duration-300 hover:-translate-y-1 lg:p-2"
            :class="place"
          >
            <NuxtImg
              :src="project.cover.src"
              :alt="project.cover.alt"
              :width="project.cover.width"
              :height="project.cover.height"
              sizes="xs:60vw sm:60vw md:60vw lg:400px xl:400px"
              loading="lazy"
              class="h-auto w-full"
            />
            <p class="mt-1.5 text-[10px] text-quiet lg:text-xs">{{ project.title }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Experience (unboxed columns) -->
    <section class="wrap section pt-0 md:pt-0 lg:pt-0">
      <h2 class="t-small text-quiet">Experience &amp; education</h2>
      <div class="mt-6 grid gap-8 md:grid-cols-3 lg:mt-8">
        <div v-for="item in [...EXPERIENCE, ...EDUCATION]" :key="item.place">
          <p class="t-title">{{ item.role }}</p>
          <p class="t-body mt-1">{{ item.place }}</p>
          <p class="t-small mt-2 text-quiet">{{ item.dates }} · {{ item.type }}</p>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="wrap section pt-0 md:pt-0 lg:pt-8">
      <div class="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 class="t-display max-w-[11ch]">Questions before we <span class="t-italic">start?</span></h2>
          <p class="t-body mt-4 max-w-[38ch]">The things people usually ask before we work together.</p>
          <NuxtLink to="/contact" class="pill pill-dark pill-lg mt-5">Get in touch</NuxtLink>
        </div>
        <FaqList :items="FAQ" />
      </div>
    </section>
  </div>
</template>
