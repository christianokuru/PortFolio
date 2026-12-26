<script setup lang="ts">
import { DEMO_FAQ, DEMO_INCLUDED } from "#shared/data/demo";

usePageMeta({
  title: "See Your Brand on an Online Store (Free Demo)",
  description:
    "Type your business name, pick a colour and see your own online store in seconds. Free, no sign-up. Built by Okuru Christian, web developer in Lagos.",
  path: "/demo",
});

const { typed, color, style, logo, logoError, invitedName, design, link, whatsappHref, setLogo, notifyInterest } = useBrandDesign();

const VIEWS = ["Computer", "Phone"] as const;
const view = ref<(typeof VIEWS)[number]>("Computer");

// Pressing Go on a phone keyboard closes it and brings the shop into view
const shop = useTemplateRef("shop");
function showShop() {
  (document.activeElement as HTMLElement | null)?.blur();
  if (window.innerWidth < 1024) shop.value?.scrollIntoView({ behavior: "smooth" });
}

const copied = ref("");
async function copyLink() {
  try {
    await navigator.clipboard.writeText(link.value);
    copied.value = "Link copied";
  } catch {
    copied.value = "Copy the link from your browser’s address bar";
  }
  setTimeout(() => (copied.value = ""), 4000);
}
</script>

<template>
  <div>
    <section class="wrap grid grid-cols-[minmax(0,1fr)] gap-8 pt-6 wrap-anywhere md:pt-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-10 lg:pt-8 xl:grid-cols-[380px_minmax(0,1fr)] xl:gap-14">
      <!-- What this is, then the two steps -->
      <div class="lg:sticky lg:top-[100px] lg:self-start">
        <p class="text-[13px] text-ink/70">Free store demo</p>
        <h1 class="mt-2 font-serif text-[38px] leading-[0.98] font-light tracking-[-0.035em] md:text-[48px] lg:text-[46px]">
          <template v-if="invitedName">{{ invitedName }}, this could be your online <span class="italic">store.</span></template>
          <template v-else>See your business as an online <span class="italic">store.</span></template>
        </h1>
        <p class="mt-3 max-w-[42ch] text-[15px] leading-[1.5]">
          <template v-if="invitedName">This is a sample shop with your name on it. Change anything you like.</template>
          <template v-else>Type your name, pick a colour and watch the sample shop become yours.</template>
          Like it? I’ll build you the real one.
        </p>

        <DemoBrandControls
          v-model:name="typed"
          v-model:color="color"
          v-model:brand-style="style"
          class="mt-6"
          :logo="logo"
          :logo-error="logoError"
          @done="showShop"
          @logo="setLogo"
          @remove-logo="logo = null"
        />

        <div class="mt-6 hidden lg:block">
          <DemoCallToAction :href="whatsappHref" :copied="copied" @want="notifyInterest" @copy="copyLink" />
        </div>
      </div>

      <!-- The shop -->
      <div ref="shop" class="min-w-0 scroll-mt-[72px]">
        <div class="mb-3 flex min-h-9 items-center justify-between gap-3">
          <h2 class="flex items-center gap-2.5 text-[15px] font-medium">
            <DemoStep :n="3" /> {{ design.name ? `Here’s ${design.name}` : "Here’s your shop" }}
          </h2>
          <div class="hidden rounded-full bg-paper p-1 lg:flex" role="group" aria-label="Preview size">
            <button
              v-for="v in VIEWS"
              :key="v"
              type="button"
              class="h-8 rounded-full px-3.5 text-[13px]"
              :class="view === v ? 'bg-ink text-canvas' : ''"
              :aria-pressed="view === v"
              @click="view = v"
            >
              {{ v }}
            </button>
          </div>
        </div>
        <div :class="{ 'lg:mx-auto lg:w-[390px]': view === 'Phone' }">
          <DemoStorePreview :design="design" :logo="logo" />
        </div>

        <!-- Phones: the button stays at hand while the shop is on screen -->
        <div class="sticky bottom-0 z-10 -mx-4 mt-4 border-t border-line bg-canvas px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] md:-mx-6 md:px-6 lg:hidden">
          <DemoCallToAction :href="whatsappHref" :copied="copied" @want="notifyInterest" @copy="copyLink" />
        </div>
      </div>
    </section>

    <section class="wrap section">
      <div class="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 class="t-display max-w-[12ch]">What the real store <span class="t-italic">gives you.</span></h2>
          <p class="mt-4 max-w-[44ch] text-[15px] leading-[1.6] lg:text-base">
            The demo is only a picture of your shop. The real one takes orders. See stores I’ve built for
            <NuxtLink to="/projects/evera-skincare" class="underline underline-offset-4">skincare</NuxtLink>,
            <NuxtLink to="/projects/massive-barbeque" class="underline underline-offset-4">food</NuxtLink> and
            <NuxtLink to="/projects/ringler" class="underline underline-offset-4">jewellery</NuxtLink>.
          </p>
        </div>
        <ul>
          <li v-for="item in DEMO_INCLUDED" :key="item.title" class="border-t border-line py-4 text-[15px] leading-[1.5] lg:text-base">
            <strong class="font-medium">{{ item.title }}</strong> {{ item.text }}
          </li>
        </ul>
      </div>
    </section>

    <section class="wrap">
      <div class="grid gap-6 lg:grid-cols-2 lg:gap-16">
        <h2 class="t-display max-w-[11ch]">Good to <span class="t-italic">know.</span></h2>
        <FaqList :items="DEMO_FAQ" />
      </div>
    </section>
  </div>
</template>
