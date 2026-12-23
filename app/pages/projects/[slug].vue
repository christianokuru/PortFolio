<!-- Case study: one page per entry in shared/data/caseStudies.ts -->
<script setup lang="ts">
import { CASE_STUDIES } from "#shared/data/caseStudies";
import { projectBySlug, projects } from "#shared/data/projects";
import { SITE_URL } from "#shared/data/site";

const slug = String(useRoute().params.slug);
const project = projectBySlug(slug);
const study = Object.hasOwn(CASE_STUDIES, slug) ? CASE_STUDIES[slug] : undefined;

if (!project || !study) {
  throw createError({ statusCode: 404, statusMessage: "Project not found", fatal: true });
}

const withStudy = projects.filter((p) => p.slug in CASE_STUDIES);
const next = withStudy[(withStudy.indexOf(project) + 1) % withStudy.length]!;

const path = `/projects/${slug}`;
usePageMeta({
  path,
  title: study.seoTitle ?? `${project.title}: ${project.category} Case Study`,
  description: study.metaDescription,
  image: study.ogImage,
  imageAlt: project.cover.alt,
  type: "article",
});
useJsonLd({
  "@graph": [
    {
      "@type": "CreativeWork",
      "@id": `${SITE_URL}${path}#work`,
      name: project.title,
      headline: study.tagline,
      description: study.metaDescription,
      genre: project.category,
      url: SITE_URL + path,
      sameAs: project.links.live,
      image: [project.cover, ...study.gallery].map((i) => SITE_URL + i.src),
      keywords: project.stack.join(", "),
      creator: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/projects` },
        { "@type": "ListItem", position: 3, name: project.title, item: SITE_URL + path },
      ],
    },
  ],
});
</script>

<template>
  <article v-if="project && study" class="wrap pt-10 md:pt-16 lg:pt-20">
    <p class="t-small text-quiet">
      <NuxtLink to="/projects" class="underline-offset-4 hover:underline">Work</NuxtLink>
      · {{ project.category }}<template v-if="project.concept"> · Concept store</template>
    </p>
    <h1 class="t-hero mt-3">{{ project.title }}</h1>

    <div class="mt-5 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <p class="t-title max-w-[34ch]">{{ study.tagline }}</p>
        <div class="mt-5 flex flex-wrap gap-1.5">
          <AppTag v-for="tech in project.stack" :key="tech" :label="tech" />
        </div>
      </div>
      <div class="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
        <a v-if="project.links.live" :href="project.links.live" target="_blank" rel="noopener noreferrer" class="pill pill-dark pill-lg">
          <ArrowIcon /> Try the live site
        </a>
        <a v-if="project.links.code" :href="project.links.code" target="_blank" rel="noopener noreferrer" class="pill pill-soft pill-lg">
          <ArrowIcon /> View code
        </a>
      </div>
    </div>

    <NuxtImg
      :src="project.cover.src"
      :alt="project.cover.alt"
      :width="project.cover.width"
      :height="project.cover.height"
      sizes="xs:100vw sm:100vw md:100vw lg:100vw xl:1376px"
      preload
      fetchpriority="high"
      class="mt-10 h-auto w-full bg-paper lg:mt-14"
    />

    <MetricsRow :metrics="project.metrics" />

    <div class="grid gap-12 pt-14 lg:grid-cols-12 lg:gap-16 lg:pt-24">
      <section class="lg:col-span-7">
        <h2 class="t-display">The <span class="t-italic">idea.</span></h2>
        <p v-for="text in study.overview" :key="text" class="t-body mt-5 max-w-[60ch]">{{ text }}</p>
      </section>
      <section class="lg:col-span-5">
        <h2 class="t-small text-quiet">What it does</h2>
        <ul class="mt-3">
          <li v-for="feature in study.features" :key="feature" class="t-body border-t border-line py-3">{{ feature }}</li>
        </ul>
      </section>
    </div>

    <section class="grid gap-4 pt-14 md:grid-cols-12 lg:gap-6 lg:pt-24" aria-label="Screenshots">
      <div class="grid content-start gap-4 md:col-span-8 lg:gap-6">
        <NuxtImg
          v-for="shot in study.gallery"
          :key="shot.src"
          :src="shot.src"
          :alt="shot.alt"
          :width="shot.width"
          :height="shot.height"
          sizes="xs:100vw sm:100vw md:66vw lg:66vw xl:910px"
          loading="lazy"
          class="h-auto w-full bg-paper"
        />
      </div>
      <div class="rounded-[20px] bg-paper p-8 md:col-span-4 md:self-start lg:p-12">
        <NuxtImg
          :src="study.mobile.src"
          :alt="study.mobile.alt"
          :width="study.mobile.width"
          :height="study.mobile.height"
          sizes="xs:80vw sm:80vw md:30vw lg:30vw xl:360px"
          loading="lazy"
          class="mx-auto h-auto w-full max-w-[300px] rounded-[20px]"
        />
      </div>
    </section>

    <section class="pt-16 text-center lg:pt-28">
      <h2 class="t-display mx-auto max-w-[16ch]">Want a store like <span class="t-italic">this?</span></h2>
      <div class="mt-6 flex flex-wrap justify-center gap-2">
        <NuxtLink to="/contact" class="pill pill-dark pill-lg">Get in touch</NuxtLink>
        <NuxtLink :to="`/projects/${next.slug}`" class="pill pill-soft pill-lg">
          Next: {{ next.title }} <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </section>
  </article>
</template>
