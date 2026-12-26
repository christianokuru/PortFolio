<script setup lang="ts">
defineProps<{ href: string; copied: string }>();
defineEmits<{ want: []; copy: [] }>();
</script>

<template>
  <div>
    <div class="flex gap-2">
      <a
        :href="href"
        target="_blank"
        rel="noopener noreferrer"
        class="grid h-12 flex-1 place-items-center rounded-full bg-ink px-5 text-[15px] font-medium text-canvas transition-colors hover:bg-ink/80"
        @click="$emit('want')"
      >
        I want this store
      </a>
      <button type="button" class="h-12 rounded-full bg-paper px-5 text-[15px] transition-colors hover:bg-line" @click="$emit('copy')">
        Copy link
      </button>
    </div>
    <p role="status" class="mt-2 text-[12px] leading-[1.4] text-ink/70">
      {{ copied || "Sends me your design and opens WhatsApp. No payment." }}
    </p>
  </div>
</template>
