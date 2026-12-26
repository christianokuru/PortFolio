import tailwindcss from "@tailwindcss/vite";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./shared/data/site";

// Every page is static, so inline scripts (Nuxt's payload, theme script) can't use a nonce.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'self'", // the CV page embeds the PDF
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  devtools: { enabled: true },
  modules: [
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxtjs/color-mode",
    "@nuxtjs/robots",
    "@nuxtjs/sitemap",
    "@vite-pwa/nuxt",
  ],
  css: ["~/assets/css/main.css"],
  vite: { plugins: [tailwindcss()] },

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [
        { rel: "icon", type: "image/png", sizes: "48x48", href: "/icons/favicon-48.png" },
        { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
      ],
      meta: [
        { name: "theme-color", content: "#ffffff", media: "(prefers-color-scheme: light)" },
        { name: "theme-color", content: "#0a0a0a", media: "(prefers-color-scheme: dark)" },
        // Google Search Console ownership check
        { name: "google-site-verification", content: "D0g86W68cmXrvwBgvp-ypLCXx1Lr9G35zUqalM-Lnuw" },
      ],
    },
  },

  // Follows the visitor's system setting until they pick a theme with the toggle
  colorMode: { classSuffix: "", preference: "system", fallback: "light", storageKey: "theme" },

  // Self-hosted at build time (no visitor request to Google). Preloaded so text doesn't jump.
  fonts: {
    defaults: { subsets: ["latin"] },
    families: [
      { name: "Cormorant Garamond", provider: "google", weights: [300, 400], styles: ["normal", "italic"], preload: { styles: ["normal", "italic"] } },
      { name: "DM Sans", provider: "google", weights: [400, 500, 700], styles: ["normal"], preload: true },
    ],
  },

  // Images are resized while building and served as plain files: no optimizer to pay for.
  // This only covers prerendered pages, so any page with <NuxtImg> must be prerendered.
  image: {
    provider: "ipxStatic",
    // Don't set quality or format here: a second setting puts "&" in the file path, and Cloudflare
    // redirects those in a loop, which breaks every image on the live site (not locally).
    screens: { xs: 320, sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 },
  },

  site: { url: SITE_URL, name: SITE_NAME },
  robots: { disallow: ["/api/"] },

  pwa: {
    registerType: "autoUpdate",
    manifest: {
      name: `${SITE_NAME}: Full-Stack Developer`,
      short_name: "Okuru",
      description: SITE_DESCRIPTION,
      start_url: "/",
      scope: "/",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#ffffff",
      icons: [
        { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    generateSW: {
      navigateFallback: null,
      // Precache only styles and fonts; the rest is cached as it's used (saves mobile data)
      globPatterns: ["**/*.{css,woff2}"],
      runtimeCaching: [
        {
          urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/_nuxt/"),
          handler: "CacheFirst",
          options: { cacheName: "scripts", expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 } },
        },
        {
          urlPattern: ({ request, sameOrigin }) => sameOrigin && request.destination === "image",
          handler: "StaleWhileRevalidate",
          options: { cacheName: "images", expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 } },
        },
        {
          urlPattern: ({ request }) => request.mode === "navigate",
          handler: "NetworkFirst",
          options: { cacheName: "pages", networkTimeoutSeconds: 4 },
        },
      ],
    },
  },

  // Server only. On Cloudflare set these as NUXT_RESEND_API_KEY, NUXT_RESEND_FROM, NUXT_CONTACT_EMAIL.
  runtimeConfig: {
    ipHashSecret: "", // NUXT_IP_HASH_SECRET
    resendApiKey: "",
    resendFrom: "Portfolio <portfolio@mail.kylva.com>",
    contactEmail: "",
  },

  nitro: {
    preset: "cloudflare_module",
    // Optional native driver that pg looks for; it can't run on Workers
    alias: { "pg-native": "unenv/mock/empty" },
    cloudflare: { deployConfig: true, nodeCompat: true },
    prerender: { crawlLinks: true, routes: ["/", "/demo"], failOnError: true },
  },

  $production: {
    routeRules: {
      "/**": {
        headers: {
          "Content-Security-Policy": CSP,
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "SAMEORIGIN",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
          "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
        },
      },
      "/_ipx/**": { headers: { "Cache-Control": "public, max-age=2592000" } },
    },
  },
});
