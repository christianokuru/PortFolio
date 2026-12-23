<!-- One project: title + tags, short description, then a raw, square-edged crop. -->
<script setup lang="ts">
import { CASE_STUDIES } from "#shared/data/caseStudies";
import type { Project } from "#shared/data/projects";

const props = withDefaults(defineProps<{ project: Project; index: number; heading?: "h2" | "h3" }>(), { heading: "h3" });

// Alternate the crop width and side so the gallery feels hand-placed, not gridded
const LAYOUTS = [
  "md:w-[78%] lg:w-[52%]",
  "md:ml-auto md:w-[70%] lg:w-[44%]",
  "md:ml-[10%] md:w-[74%] lg:ml-[30%] lg:w-[48%]",
];
const crop = computed(() => LAYOUTS[props.index % LAYOUTS.length]);
const caseStudy = computed(() => (props.project.slug in CASE_STUDIES ? `/projects/${props.project.slug}` : null));
</script>

<template>
  <article :id="`project-${project.id}`" class="scroll-mt-24 py-10 md:py-14 lg:py-16">
    <div class="grid gap-4 lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-5">
        <p class="t-small text-quiet">[{{ String(index + 1).padStart(2, "0") }}] · {{ project.category }}</p>
        <component :is="heading" class="t-title mt-2">
          <NuxtLink v-if="caseStudy" :to="caseStudy" class="underline-offset-4 hover:underline">{{ project.title }}</NuxtLink>
          <template v-else>{{ project.title }}</template>
        </component>
        <div class="mt-3 flex flex-wrap gap-1.5">
          <AppTag v-for="tech in project.stack" :key="tech" :label="tech" />
        </div>
      </div>

      <div class="flex flex-col gap-4 lg:col-span-7 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
        <p class="t-body max-w-[46ch]">{{ project.description }}</p>
        <div class="flex shrink-0 flex-wrap gap-2">
          <NuxtLink v-if="caseStudy" :to="caseStudy" class="pill pill-dark pill-lg">Case study</NuxtLink>
          <a
            v-if="project.links.live"
            :href="project.links.live"
            target="_blank"
            rel="noopener noreferrer"
            class="pill pill-lg"
            :class="caseStudy ? 'pill-soft' : 'pill-dark'"
          >
            <ArrowIcon /> Visit site
          </a>
          <a v-if="project.links.code" :href="project.links.code" target="_blank" rel="noopener noreferrer" class="pill pill-soft pill-lg">
            <ArrowIcon /> {{ caseStudy ? "Code" : "View code" }}
          </a>
        </div>
      </div>
    </div>

    <MetricsRow :metrics="project.metrics" />

    <NuxtLink
      :to="caseStudy ?? project.links.live ?? project.links.code"
      :target="caseStudy ? undefined : '_blank'"
      class="group mt-6 block overflow-hidden bg-paper md:mt-8 lg:mt-10"
      :class="crop"
      :aria-label="caseStudy ? `${project.title} case study` : `Open ${project.title}`"
    >
      <NuxtImg
        :src="project.cover.src"
        :alt="project.cover.alt"
        :width="project.cover.width"
        :height="project.cover.height"
        sizes="xs:100vw sm:100vw md:78vw lg:52vw xl:750px"
        loading="lazy"
        class="h-auto w-full transition-transform duration-700 group-hover:scale-[1.015]"
      />
    </NuxtLink>
  </article>
</template>
