<script setup lang="ts">
import { projectPath, projects } from "#shared/data/projects";
import { SITE_URL } from "#shared/data/site";

usePageMeta({
  title: "Work",
  description:
    "Websites, online stores and landing pages built by Okuru Christian with Next.js, React, Vue, Nuxt and Tailwind CSS.",
  path: "/projects",
});

useJsonLd({
  "@type": "ItemList",
  name: "Projects by Okuru Christian",
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: p.title,
      description: p.description,
      url: SITE_URL + projectPath(p),
      sameAs: p.links.live,
      image: SITE_URL + p.cover.src,
      genre: p.category,
      keywords: p.stack.join(", "),
      creator: { "@id": `${SITE_URL}/#person` },
    },
  })),
});
</script>

<template>
  <section class="wrap pt-10 md:pt-16 lg:pt-20">
    <p class="t-small text-quiet">Work · {{ projects.length }} projects</p>
    <h1 class="t-hero mt-3 max-w-[14ch]">Every site, from first idea to <span class="t-italic">launch.</span></h1>
    <p class="t-body mt-5 max-w-[44ch]">
      Online stores, brand sites and landing pages — built mobile first with React, Next.js, Vue and Nuxt.
    </p>
    <p class="t-small mt-3 max-w-[52ch] text-quiet">
      Scores: Lighthouse mobile, median of 3 runs (Dec 2026). Load time is when the main content appears on a slow 4G
      phone.
    </p>

    <div class="mt-6 lg:mt-10">
      <ProjectRow v-for="(project, i) in projects" :key="project.id" :project="project" :index="i" heading="h2" />
    </div>

    <div class="flex justify-center pt-6">
      <NuxtLink to="/contact" class="pill pill-dark pill-lg">Get in touch</NuxtLink>
    </div>
  </section>
</template>
