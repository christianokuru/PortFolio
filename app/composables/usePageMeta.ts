import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "#shared/data/site";

const HOME_TITLE = "Okuru Christian — Full-Stack Developer in Lagos";

/** Complete page metadata: title, description, canonical link and share cards. */
export function usePageMeta(page: {
  path: string;
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
}) {
  const title = page.title ? `${page.title} — ${SITE_NAME}` : HOME_TITLE;
  const description = page.description ?? SITE_DESCRIPTION;
  const url = SITE_URL + (page.path === "/" ? "/" : page.path);
  const image = SITE_URL + (page.image ?? "/og.png");

  useHead({ link: [{ rel: "canonical", href: url }] });
  useSeoMeta({
    title,
    description,
    author: SITE_NAME,
    ogType: page.type ?? "website",
    ogUrl: url,
    ogSiteName: SITE_NAME,
    ogTitle: title,
    ogDescription: description,
    ogLocale: "en_US",
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: page.imageAlt ?? HOME_TITLE,
    twitterCard: "summary_large_image",
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  });
}

/** Adds structured data (schema.org) to the page. */
export function useJsonLd(data: Record<string, unknown>) {
  useHead({
    script: [
      {
        type: "application/ld+json",
        innerHTML: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
      },
    ],
  });
}
