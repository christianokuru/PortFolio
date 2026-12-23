<script setup lang="ts">
import { PERSON } from "#shared/data/site";

usePageMeta({
  title: "Contact",
  description:
    "Start a project with Okuru Christian, full-stack developer in Lagos. Send a message, email or call to talk about your website.",
  path: "/contact",
});

const DETAILS = [
  { label: "Email", value: PERSON.email, href: `mailto:${PERSON.email}` },
  { label: "Phone", value: PERSON.phone, href: PERSON.phoneHref },
  { label: "Location", value: PERSON.location },
];
</script>

<template>
  <section class="wrap pt-10 md:pt-16 lg:pt-20">
    <div class="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <p class="t-small text-quiet">Contact</p>
        <h1 class="t-hero mt-3 max-w-[11ch]">Let’s build something <span class="t-italic">together.</span></h1>
        <p class="t-body mt-5 max-w-[40ch]">
          Tell me what you’re building, what you need and when you’d like to launch. No prep needed.
        </p>
        <AvailabilityBadge class="mt-5" />

        <dl class="mt-10">
          <div
            v-for="d in DETAILS"
            :key="d.label"
            class="grid grid-cols-[80px_1fr] gap-4 border-t border-line py-3 lg:grid-cols-[120px_1fr]"
          >
            <dt class="t-body text-quiet">{{ d.label }}</dt>
            <dd class="t-body break-words">
              <a v-if="d.href" :href="d.href" class="underline-offset-4 hover:underline">{{ d.value }}</a>
              <template v-else>{{ d.value }}</template>
            </dd>
          </div>
        </dl>
      </div>

      <ContactForm />
    </div>
  </section>
</template>
