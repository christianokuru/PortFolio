<!--
  The sample shop. Always light, coloured only by --brand and friends, and sized by its own
  width (@container), so the same markup is a phone or a computer layout.
-->
<script setup lang="ts">
import { DEMO_PRODUCTS } from "#shared/data/demo";
import { brandPalette } from "#shared/utils/brand";
import type { BrandDesign } from "#shared/utils/brand";

const props = defineProps<{ design: BrandDesign; logo: string | null }>();

const name = computed(() => props.design.name || "Your Brand");
const address = computed(
  () => `${name.value.toLowerCase().normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "") || "yourbrand"}.com`,
);
const vars = computed(() => {
  const p = brandPalette(props.design.color);
  return { "--brand": p.brand, "--on-brand": p.onBrand, "--tint": p.tint, "--brand-text": p.text };
});
const heading = computed(() => (props.design.style === "modern" ? "font-sans font-medium tracking-[-0.03em]" : "font-serif tracking-[-0.02em]"));

const products = useTemplateRef("products");
const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

// A working bag makes it feel like a real shop. Nothing is sent anywhere.
const bag = ref<number[]>([]);
const total = computed(() => bag.value.reduce((sum, price) => sum + price, 0));
const atCheckout = ref(false);
function add(price: number) {
  bag.value.push(price);
  atCheckout.value = false;
}
</script>

<template>
  <div
    class="@container overflow-hidden rounded-[16px] border border-black/15 bg-white text-[#161412] shadow-[0_24px_60px_-30px_rgb(0_0_0/0.45)]"
    :style="vars"
    role="region"
    :aria-label="`Sample shop for ${name}`"
  >
    <!-- Browser bar -->
    <div class="flex items-center gap-3 border-b border-black/10 bg-[#f3f2f0] px-3 py-2" aria-hidden="true">
      <span class="flex gap-1.5"><i v-for="n in 3" :key="n" class="size-2.5 rounded-full bg-black/15" /></span>
      <span class="min-w-0 flex-1 truncate rounded-full bg-white px-3 py-1 text-center text-[12px] text-black/70">{{ address }}</span>
      <span class="w-[42px]" />
    </div>

    <p class="bg-(--brand) px-3 py-2 text-center text-[12px] text-(--on-brand) transition-colors duration-300">
      Delivery across Nigeria · Pay by card or transfer
    </p>

    <!-- Shop header -->
    <div class="flex min-h-16 items-center justify-between gap-4 px-4 @xl:px-8">
      <img v-if="logo" :src="logo" :alt="`${name} logo`" class="max-h-11 max-w-[160px] object-contain">
      <p v-else class="min-w-0 text-[24px] leading-none @xl:text-[28px]" :class="heading">{{ name }}</p>
      <div class="flex shrink-0 items-center gap-6 text-[14px]">
        <span class="hidden gap-6 @2xl:flex" aria-hidden="true"><span>Shop</span><span>About</span><span>Contact</span></span>
        <span>Bag ({{ bag.length }})</span>
      </div>
    </div>

    <!-- Hero: their name on the bottle -->
    <div class="grid bg-(--tint) transition-colors duration-300 @xl:grid-cols-2">
      <div class="flex flex-col items-start justify-center px-4 py-8 @xl:p-8 @4xl:p-12">
        <p class="text-[34px] leading-[1.02] @xl:text-[42px] @4xl:text-[56px]" :class="heading">Good skin starts here.</p>
        <p class="mt-3 max-w-[30ch] text-[15px] leading-[1.5] text-black/75">
          Simple, gentle skincare from {{ name }}, delivered to your door.
        </p>
        <button
          type="button"
          class="mt-5 grid h-11 place-items-center rounded-full bg-(--brand) px-6 text-[14px] font-medium text-(--on-brand) transition-colors duration-300"
          @click="products?.scrollIntoView({ behavior: 'smooth' })"
        >
          Shop now
        </button>
      </div>
      <!-- Phones: the bottle comes first, cropped to the part that carries their name -->
      <div class="order-first aspect-[1/1.02] overflow-hidden @xl:order-none @xl:aspect-auto">
        <div class="relative -mt-[14%] @xl:mt-0">
          <NuxtImg
            src="/demo/bottle.webp"
            alt="Amber dropper bottle with your business name on the label"
            width="800"
            height="1000"
            sizes="xs:100vw sm:100vw md:100vw lg:480px xl:480px"
            class="h-auto w-full"
          />
          <DemoProductLabel :name="name" :logo="logo" tinted class="top-[48.9%] left-[34.2%] h-[28.5%] w-[32.3%]" :class="heading" />
        </div>
      </div>
    </div>

    <!-- Products -->
    <div ref="products" class="scroll-mt-20 px-4 py-8 @xl:px-8 @xl:py-10">
      <p class="text-[26px] leading-none @xl:text-[32px]" :class="heading">Best sellers</p>
      <ul class="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 @2xl:grid-cols-4 @2xl:gap-x-4">
        <li v-for="p in DEMO_PRODUCTS" :key="p.id">
          <div class="relative overflow-hidden rounded-[8px]">
            <NuxtImg
              :src="`/demo/${p.id}.webp`"
              :alt="p.alt"
              width="640"
              height="800"
              sizes="xs:50vw sm:50vw md:50vw lg:240px xl:240px"
              loading="lazy"
              class="h-auto w-full"
            />
            <DemoProductLabel v-if="p.id === 'serum'" :name="name" :logo="null" class="top-[50.5%] left-[38%] h-[22%] w-[24%]" :class="heading" />
          </div>
          <p class="mt-2.5 text-[15px] leading-snug">{{ p.name }}</p>
          <p class="text-[14px] text-black/70">{{ naira(p.price) }}</p>
          <button
            type="button"
            class="mt-2 h-11 w-full rounded-full border border-(--brand-text) text-[14px] font-medium text-(--brand-text) transition-colors duration-200 hover:bg-(--brand) hover:text-(--on-brand)"
            :aria-label="`Add ${p.name} to bag`"
            @click="add(p.price)"
          >
            Add to bag
          </button>
        </li>
      </ul>

      <div aria-live="polite">
        <div v-if="bag.length" class="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-(--tint) p-4">
          <p class="text-[15px]">
            <template v-if="atCheckout">Your customer would pay {{ naira(total) }} here, by card or transfer. This is a demo, so nothing is charged.</template>
            <template v-else>{{ bag.length }} {{ bag.length === 1 ? "item" : "items" }} · <strong class="font-medium">{{ naira(total) }}</strong></template>
          </p>
          <button
            type="button"
            class="h-11 rounded-full bg-(--brand) px-6 text-[14px] font-medium text-(--on-brand)"
            @click="atCheckout ? (bag = [], atCheckout = false) : (atCheckout = true)"
          >
            {{ atCheckout ? "Empty the bag" : "Checkout" }}
          </button>
        </div>
      </div>
    </div>

    <!-- Brand story -->
    <div class="grid bg-(--brand) text-(--on-brand) transition-colors duration-300 @xl:grid-cols-2">
      <NuxtImg
        src="/demo/portrait.webp"
        alt="Smiling woman in a white robe and towel holding a cup of coffee"
        width="900"
        height="1100"
        sizes="xs:100vw sm:100vw md:100vw lg:480px xl:480px"
        loading="lazy"
        class="aspect-[5/4] h-full w-full object-cover object-[50%_35%] @xl:aspect-square"
      />
      <div class="flex flex-col justify-center px-4 py-8 @xl:p-8 @4xl:p-12">
        <p class="text-[28px] leading-[1.05] @4xl:text-[40px]" :class="heading">Made for skin like yours.</p>
        <p class="mt-3 max-w-[34ch] text-[15px] leading-[1.5]">
          This is where {{ name }}’s story goes: who you are, what you make and why people love it.
        </p>
      </div>
    </div>

    <p class="px-4 py-5 text-center text-[13px] text-black/70">© {{ name }} · Sample products and prices</p>
  </div>
</template>
