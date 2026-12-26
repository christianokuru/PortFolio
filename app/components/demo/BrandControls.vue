<!-- Steps 1 and 2 of the store demo: business name, then colour, logo and lettering. -->
<script setup lang="ts">
import { BRAND_COLORS, BRAND_MAX, brandPalette } from "#shared/utils/brand";
import type { BrandStyle } from "#shared/utils/brand";

defineProps<{ logo: string | null; logoError: string }>();
const emit = defineEmits<{ done: []; logo: [file: File | undefined]; removeLogo: [] }>();
const name = defineModel<string>("name", { required: true });
const color = defineModel<string>("color", { required: true });
const style = defineModel<BrandStyle>("brandStyle", { required: true });

const isCustom = computed(() => !BRAND_COLORS.some((c) => c.hex === color.value));
const STYLES = [
  { id: "elegant", label: "Elegant", font: "font-serif text-[19px] italic" },
  { id: "modern", label: "Modern", font: "font-medium text-[15px]" },
] as const;

function pickLogo(event: Event) {
  const input = event.target as HTMLInputElement;
  emit("logo", input.files?.[0]);
  input.value = ""; // so the same file can be chosen again
}
</script>

<template>
  <form class="space-y-5" @submit.prevent="emit('done')">
    <div>
      <label for="brand-name" class="flex items-center gap-2.5 text-[15px] font-medium">
        <DemoStep :n="1" /> Type your business name
      </label>
      <input
        id="brand-name"
        v-model="name"
        type="text"
        enterkeyhint="go"
        autocomplete="organization"
        placeholder="e.g. Tola Skin"
        :maxlength="BRAND_MAX"
        class="mt-2.5 h-12 w-full rounded-[14px] border border-ink/50 bg-canvas px-4 text-base outline-hidden placeholder:text-ink/60 focus:border-ink focus:ring-1 focus:ring-ink"
      >
    </div>

    <fieldset>
      <legend class="flex items-center gap-2.5 text-[15px] font-medium"><DemoStep :n="2" /> Pick your colour</legend>
      <div class="mt-1.5 -ml-1 flex flex-wrap">
        <label v-for="c in BRAND_COLORS" :key="c.id" class="grid size-11 cursor-pointer place-items-center" :title="c.label">
          <input v-model="color" type="radio" name="brand-color" :value="c.hex" class="peer sr-only">
          <span class="sr-only">{{ c.label }}</span>
          <span
            class="size-8 rounded-full outline-2 outline-offset-2 outline-transparent peer-checked:outline-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-focus-visible:ring-offset-4"
            :style="{ background: c.hex }"
          />
        </label>
        <label class="relative grid size-11 cursor-pointer place-items-center" title="Choose any colour">
          <span class="sr-only">Choose any colour</span>
          <input v-model="color" type="color" class="peer absolute inset-0 size-full cursor-pointer opacity-0">
          <span
            class="grid size-8 place-items-center rounded-full border border-ink/50 text-lg leading-none outline-2 outline-offset-2 outline-transparent peer-focus-visible:outline-ink"
            :class="{ 'outline-ink!': isCustom }"
            :style="isCustom ? { background: color, color: brandPalette(color).onBrand } : undefined"
            aria-hidden="true"
          >+</span>
        </label>
      </div>

      <div class="mt-2 flex flex-wrap items-center gap-2">
        <div class="flex rounded-full bg-paper p-1" role="group" aria-label="Lettering">
          <button
            v-for="s in STYLES"
            :key="s.id"
            type="button"
            class="h-9 rounded-full px-3.5 leading-none"
            :class="[s.font, style === s.id ? 'bg-ink text-canvas' : 'text-ink']"
            :aria-pressed="style === s.id"
            @click="style = s.id"
          >
            {{ s.label }}
          </button>
        </div>
        <button v-if="logo" type="button" class="h-11 rounded-full bg-paper px-4 text-[14px]" @click="emit('removeLogo')">
          Remove logo
        </button>
        <label
          v-else
          class="grid h-11 cursor-pointer place-items-center rounded-full bg-paper px-4 text-[14px] focus-within:ring-2 focus-within:ring-ink hover:bg-line"
        >
          Add your logo
          <input type="file" accept="image/png,image/jpeg,image/webp" class="sr-only" @change="pickLogo">
        </label>
      </div>
      <p role="status" class="text-[13px] text-red-700 dark:text-red-400" :class="{ 'mt-2': logoError }">{{ logoError }}</p>
    </fieldset>
  </form>
</template>
