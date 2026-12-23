<script setup lang="ts">
import { AI_TOOLS } from "#shared/data/ai";
import { EDUCATION, EXPERIENCE, PERSON, SKILLS } from "#shared/data/site";

usePageMeta({
  title: "About",
  description:
    "About Okuru Christian: frontend-focused full-stack developer in Lagos with a B.Eng in Electrical & Electronics Engineering. Skills, experience and contact details.",
  path: "/about",
});

const HISTORY = [
  { title: "Experience", items: EXPERIENCE },
  { title: "Education", items: EDUCATION },
];
const TAGS = [
  { title: "Skills", items: SKILLS },
  { title: "AI tools", items: AI_TOOLS },
];
const INFO = [
  { label: "Name", value: PERSON.name },
  { label: "Role", value: PERSON.role },
  { label: "Experience", value: "Since 2024" },
  { label: "Based in", value: PERSON.location },
  { label: "Nationality", value: "Nigerian" },
  { label: "Language", value: "English" },
  { label: "Freelance", value: "Available" },
  { label: "Email", value: PERSON.email, href: `mailto:${PERSON.email}` },
  { label: "Phone", value: PERSON.phone, href: PERSON.phoneHref },
];
</script>

<template>
  <div>
    <section class="wrap pt-10 md:pt-16 lg:pt-20">
      <p class="t-small text-quiet">About</p>
      <h1 class="t-hero mt-3 max-w-[15ch]">
        A full-stack developer with an <span class="t-italic">engineer’s</span> eye.
      </h1>

      <div class="mt-6 grid gap-5 lg:mt-10 lg:grid-cols-12">
        <p class="t-body max-w-[48ch] lg:col-span-5">
          I studied Electrical and Electronics Engineering, but curiosity pulled me into web development. Now I blend
          that technical thinking with an eye for design to build clean, user-friendly interfaces.
        </p>
        <p class="t-body max-w-[48ch] lg:col-span-5 lg:col-start-7">
          I approach every project with care, creativity and a problem-solving mindset — so your idea turns into a fast,
          intuitive website that works on every screen.
        </p>
      </div>

      <div class="mt-7 flex flex-wrap gap-2">
        <NuxtLink to="/contact" class="pill pill-dark pill-lg">Get in touch</NuxtLink>
        <NuxtLink to="/cv" class="pill pill-soft pill-lg">View CV</NuxtLink>
      </div>
    </section>

    <AiWorkflow />

    <section class="wrap section pt-0 md:pt-0 lg:pt-0">
      <div class="grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div class="space-y-12">
          <div v-for="group in HISTORY" :key="group.title">
            <h2 class="t-small text-quiet">{{ group.title }}</h2>
            <ul class="mt-3">
              <li
                v-for="item in group.items"
                :key="item.place"
                class="grid gap-1 border-t border-line py-4 lg:grid-cols-[1fr_auto] lg:gap-6"
              >
                <div>
                  <p class="t-title">{{ item.role }}</p>
                  <p class="t-body">{{ item.place }}</p>
                </div>
                <p class="t-small text-quiet lg:text-right">
                  {{ item.dates }}<br class="hidden lg:block"><span class="lg:hidden"> · </span>{{ item.type }}
                </p>
              </li>
            </ul>
          </div>

          <div v-for="group in TAGS" :key="group.title">
            <h2 class="t-small text-quiet">{{ group.title }}</h2>
            <div class="mt-4 flex flex-wrap gap-1.5">
              <AppTag v-for="s in group.items" :key="s" :label="s" />
            </div>
          </div>
        </div>

        <div>
          <h2 class="t-small text-quiet">Details</h2>
          <dl class="mt-3">
            <div
              v-for="row in INFO"
              :key="row.label"
              class="grid grid-cols-[110px_1fr] gap-4 border-t border-line py-3 lg:grid-cols-[160px_1fr]"
            >
              <dt class="t-body text-quiet">{{ row.label }}</dt>
              <dd class="t-body break-words">
                <a v-if="row.href" :href="row.href" class="underline-offset-4 hover:underline">{{ row.value }}</a>
                <template v-else>{{ row.value }}</template>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  </div>
</template>
