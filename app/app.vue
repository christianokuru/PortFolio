<script setup lang="ts">
import { PERSON, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SKILLS, SOCIALS } from "#shared/data/site";

// Structured data so search engines understand who the site is about
useJsonLd({
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PERSON.name,
      jobTitle: PERSON.role,
      url: SITE_URL,
      email: `mailto:${PERSON.email}`,
      image: `${SITE_URL}/og.png`,
      address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
      knowsAbout: ["Web development", "Front-end development", "Back-end development", ...SKILLS],
      sameAs: SOCIALS.filter((s) => !s.href.startsWith("https://wa.me")).map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
  ],
});
</script>

<template>
  <NuxtPwaManifest />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
