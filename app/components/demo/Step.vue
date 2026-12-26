<script setup lang="ts">
defineProps<{ n: number }>();
</script>

<template>
  <span class="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-[12px] leading-none font-medium text-canvas">{{ n }}</span>
</template>
