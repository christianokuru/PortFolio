<script setup lang="ts">
import { NAV, PERSON, SOCIALS } from "#shared/data/site";

const route = useRoute();
const open = ref(false);
const isCurrent = (href: string) => route.path === href;

// Close the menu when the page changes
watch(() => route.fullPath, () => (open.value = false));

// Stop the page scrolling behind the open menu (native and smooth scroll)
watch(open, (isOpen) => {
  document.body.style.overflow = isOpen ? "hidden" : "";
  if (isOpen) useLenis()?.stop();
  else useLenis()?.start();
});
</script>

<template>
  <div>
    <header class="fixed inset-x-0 top-0 z-50 bg-canvas">
      <div class="wrap grid h-[60px] grid-cols-[1fr_auto] items-center lg:h-[76px] lg:grid-cols-[1fr_auto_1fr]">
        <!-- Phone: menu pill + theme toggle on the left -->
        <div class="flex items-center gap-1.5 justify-self-start lg:hidden">
          <button type="button" class="pill pill-line" :aria-expanded="open" aria-controls="site-menu" @click="open = true">
            Menu
            <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden="true">
              <path d="M0 1h14M0 5h14M0 9h14" stroke="currentColor" stroke-width="1.2" />
            </svg>
          </button>
          <ThemeToggle />
        </div>

        <!-- Desktop: nav pills on the left -->
        <nav class="hidden items-center gap-2 lg:flex" aria-label="Main">
          <NuxtLink
            v-for="item in NAV"
            :key="item.href"
            :to="item.href"
            class="pill"
            :class="isCurrent(item.href) ? 'pill-soft' : 'pill-line'"
          >
            {{ item.name }}
          </NuxtLink>
        </nav>

        <!-- Wordmark: right on phones, centred two-line lockup on desktop -->
        <NuxtLink
          to="/"
          aria-label="Okuru Christian, home"
          class="justify-self-end text-right font-serif text-[22px] leading-none font-light tracking-[-0.03em] lg:justify-self-center lg:text-center lg:text-[28px] lg:leading-[0.85]"
        >
          <span class="lg:block">Okuru</span>&#32;<span class="lg:block">Christian</span>
        </NuxtLink>

        <!-- Desktop: availability + conversion on the right -->
        <div class="hidden items-center justify-end gap-4 lg:flex">
          <AvailabilityBadge />
          <ThemeToggle />
          <NuxtLink to="/contact" class="pill pill-dark">Get in touch</NuxtLink>
        </div>
      </div>
    </header>

    <!-- Spacer for the fixed header -->
    <div class="h-[60px] lg:h-[76px]" aria-hidden="true" />

    <!-- Phone menu -->
    <div
      id="site-menu"
      class="fixed inset-0 z-[60] flex flex-col bg-canvas transition-[opacity,visibility] duration-300 lg:hidden"
      :class="open ? 'visible opacity-100' : 'invisible opacity-0'"
      :aria-hidden="!open"
      @keydown.esc="open = false"
    >
      <div class="wrap flex h-[60px] items-center justify-between">
        <button type="button" class="pill pill-line" @click="open = false">
          Close
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.2" />
          </svg>
        </button>
        <NuxtLink to="/" class="font-serif text-[22px] leading-none font-light tracking-[-0.03em]" @click="open = false">
          {{ PERSON.name }}
        </NuxtLink>
      </div>

      <nav class="wrap mt-10 flex flex-col gap-1" aria-label="Mobile">
        <NuxtLink
          v-for="(item, i) in [{ name: 'Home', href: '/' }, ...NAV]"
          :key="item.href"
          :to="item.href"
          class="flex items-baseline gap-3 py-1 font-serif text-[44px] leading-none font-light tracking-[-0.035em]"
          @click="open = false"
        >
          <span class="font-sans text-[11px] tracking-normal text-quiet">[0{{ i + 1 }}]</span>
          <span :class="{ italic: isCurrent(item.href) }">{{ item.name }}</span>
        </NuxtLink>
      </nav>

      <div class="wrap mt-auto pb-8">
        <AvailabilityBadge />
        <div class="mt-4 flex flex-wrap gap-2">
          <NuxtLink to="/contact" class="pill pill-dark pill-lg" @click="open = false">Get in touch</NuxtLink>
          <NuxtLink to="/cv" class="pill pill-soft pill-lg" @click="open = false">View CV</NuxtLink>
        </div>
        <div class="t-small mt-6 flex flex-wrap gap-x-4 gap-y-2 text-quiet">
          <a v-for="s in SOCIALS" :key="s.name" :href="s.href" target="_blank" rel="noopener noreferrer">{{ s.name }}</a>
        </div>
      </div>
    </div>
  </div>
</template>
