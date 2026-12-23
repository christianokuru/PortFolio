<script setup lang="ts">
import type { Metrics } from "#shared/types/project";

const props = defineProps<{ metrics: Metrics }>();

const LABELS: { key: keyof Metrics; label: string }[] = [
  { key: "lighthouseMobile", label: "Lighthouse mobile" },
  { key: "loadTime", label: "Load time" },
  { key: "testCoverage", label: "Test coverage" },
  { key: "aiTimeSaved", label: "Time saved with AI" },
];

// Unmeasured numbers show as TODO in dev and are left out on the live site
const cells = computed(() =>
  LABELS.map((m) => ({ ...m, value: props.metrics[m.key] })).filter((m) => SHOW_TODOS || !isTodo(m.value)),
);
</script>

<template>
  <dl v-if="cells.length" class="mt-6 grid grid-cols-2 gap-x-4 md:mt-8 md:grid-cols-4 lg:mt-10">
    <div v-for="m in cells" :key="m.key" class="border-t border-line py-3">
      <dt class="t-small text-quiet">{{ m.label }}</dt>
      <dd class="t-title mt-1" :class="{ 'text-quiet': isTodo(m.value) }">{{ isTodo(m.value) ? "TODO" : m.value }}</dd>
    </div>
  </dl>
</template>
