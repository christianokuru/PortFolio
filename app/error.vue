<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const missing = computed(() => props.error.statusCode === 404);

useHead({
  title: () => (missing.value ? "Page not found — Okuru Christian" : "Something went wrong — Okuru Christian"),
  meta: [{ name: "robots", content: "noindex" }],
});
</script>

<template>
  <main class="wrap flex min-h-dvh flex-col items-start justify-center">
    <p class="t-small text-quiet">{{ error.statusCode }}</p>
    <h1 class="t-hero mt-3 max-w-[14ch]">
      <template v-if="missing">Nothing on this <span class="t-italic">wall.</span></template>
      <template v-else>Something went <span class="t-italic">wrong.</span></template>
    </h1>
    <p class="t-body mt-5 max-w-[40ch]">
      {{ missing ? "That page has moved or never existed." : "Please try again in a moment." }}
    </p>
    <div class="mt-7 flex flex-wrap gap-2">
      <a href="/" class="pill pill-dark pill-lg">Go home</a>
      <a href="/projects" class="pill pill-soft pill-lg">See my work</a>
    </div>
  </main>
</template>
