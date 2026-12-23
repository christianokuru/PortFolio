<script setup lang="ts">
defineProps<{ items: { q: string; a: string }[] }>();
const openIndex = ref<number | null>(null);
</script>

<template>
  <ul>
    <li v-for="(item, i) in items" :key="item.q" class="border-b border-line first:border-t lg:border-none">
      <button
        type="button"
        class="flex w-full items-center justify-between gap-6 py-4 text-left lg:py-5"
        :aria-expanded="openIndex === i"
        :aria-controls="`faq-${i}`"
        @click="openIndex = openIndex === i ? null : i"
      >
        <span class="t-body">{{ item.q }}</span>
        <span
          class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-paper transition-transform duration-300"
          :class="{ 'rotate-45': openIndex === i }"
          aria-hidden="true"
        >
          <svg width="8" height="8" viewBox="0 0 8 8">
            <path d="M4 0v8M0 4h8" stroke="currentColor" stroke-width="1" />
          </svg>
        </span>
      </button>
      <div
        :id="`faq-${i}`"
        class="grid transition-[grid-template-rows,visibility] duration-300"
        :class="openIndex === i ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'"
      >
        <div class="overflow-hidden">
          <p class="t-body max-w-[52ch] pb-5 text-quiet">{{ item.a }}</p>
        </div>
      </div>
    </li>
  </ul>
</template>
