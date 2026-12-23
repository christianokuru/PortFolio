<script setup lang="ts">
import { TECH_DOTS } from "#shared/data/site";

const props = defineProps<{ label: string }>();
const colour = computed(() => {
  const dot = TECH_DOTS[props.label] ?? "#878787";
  return dot === "#000000" ? "currentColor" : dot; // black dots must stay visible in dark mode
});
</script>

<template>
  <span class="tag">
    <span class="dot" :style="{ backgroundColor: colour }" aria-hidden="true" />
    {{ label }}
  </span>
</template>
