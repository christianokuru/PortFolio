<script setup lang="ts">
import { PERSON, SOCIALS } from "#shared/data/site";
</script>

<template>
  <footer class="wrap pt-20 pb-8 lg:pt-32 lg:pb-6">
    <!-- Big closing wordmark with a small inset crop -->
    <div class="text-center">
      <p class="font-serif text-[54px] leading-[0.9] font-light tracking-[-0.045em] md:text-[96px] lg:text-[150px]">
        Okuru<span class="relative mx-2 inline-block h-[0.62em] w-[0.9em] translate-y-[0.04em] overflow-hidden align-baseline lg:mx-4">
          <NuxtImg
            src="/projects/perferm/cover.webp"
            alt=""
            width="1600"
            height="1000"
            sizes="xs:60px sm:60px md:100px lg:140px xl:140px"
            loading="lazy"
            class="absolute inset-0 h-full w-full object-cover object-left-top"
          /></span><br class="md:hidden">Christian
      </p>

      <p class="t-body mx-auto mt-6 max-w-[34ch] lg:mt-8">
        Tell me what you’re building and what you need. I’ll tell you how I can help.
      </p>
      <div class="mt-5 flex justify-center gap-2">
        <NuxtLink to="/contact" class="pill pill-dark pill-lg">Get in touch</NuxtLink>
        <a :href="`mailto:${PERSON.email}`" class="pill pill-soft pill-lg">Email me</a>
      </div>
      <p class="t-small mt-3 text-quiet">{{ PERSON.email }}</p>
    </div>

    <!-- Bottom bar -->
    <div class="mt-16 flex flex-col items-center gap-5 lg:mt-24 lg:flex-row lg:justify-between">
      <div class="flex flex-wrap justify-center gap-1.5">
        <a v-for="s in SOCIALS" :key="s.name" :href="s.href" target="_blank" rel="noopener noreferrer" class="pill pill-line">
          {{ s.name }}
        </a>
      </div>
      <p class="t-small text-center">Based in Lagos. Open to remote roles and freelance work.</p>
      <NuxtLink to="/cv" class="pill pill-line">View CV <span aria-hidden="true">+</span></NuxtLink>
    </div>
  </footer>
</template>
