<!-- Prints the visitor's brand on the blank label of a product photo. Place it with left/top/width/height. -->
<script setup lang="ts">
const props = defineProps<{ name: string; logo: string | null; tinted?: boolean }>();

// Biggest text that fits the label: limited by the longest word across and the number of lines down
// One word per line, but "& Co" stays together
const words = computed(() => props.name.split(/(?<!(?:^| )[&+]) /));
const size = computed(() => {
  const longest = Math.max(...words.value.map((w) => w.length));
  return Math.min(24, 145 / longest, 62 / words.value.length);
});
</script>

<template>
  <div class="absolute" style="container-type: inline-size" aria-hidden="true">
    <div v-if="tinted" class="absolute inset-0 bg-(--brand) mix-blend-multiply transition-colors duration-300" />
    <div class="absolute inset-0 flex items-center justify-center p-[8%] text-center">
      <!-- Plain img: the logo is made in the browser, so there is nothing for NuxtImg to resize -->
      <img v-if="logo" :src="logo" alt="" class="max-h-[60%] max-w-[80%] rounded-[2px] object-contain">
      <span
        v-else
        class="leading-[1.1] transition-colors duration-300"
        :class="tinted ? 'text-(--on-brand)' : 'text-black/80'"
        :style="{ fontSize: `${size}cqw` }"
      >
        <span v-for="(word, i) in words" :key="i" class="block">{{ word }}</span>
      </span>
    </div>
  </div>
</template>
