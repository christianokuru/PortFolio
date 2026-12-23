# Okuru Christian: portfolio

Nuxt 4, Tailwind CSS 4, PWA. Hosted on Cloudflare Workers at [okuruchristian.dev](https://okuruchristian.dev).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run preview    # the built site in the real Cloudflare runtime
npm test
npm run typecheck
```

## Where things are

| Path | What it holds |
|---|---|
| `shared/data/site.ts` | Contact details, nav, skills, experience, FAQ |
| `shared/data/projects.ts` | Every project, in display order |
| `shared/data/caseStudies.ts` | Full case studies (`/projects/<slug>`) |
| `shared/schemas/` | Form rules used by both the browser and the API |
| `app/` | Pages, components, styles |
| `server/api/contact.post.ts` | Contact form: checks the message, then emails it with Resend |

**Add a project:** add an entry to `projects.ts` and its images to `public/projects/<slug>/`.
**Hide one:** set `hidden: true`.

## Images

- Always `<NuxtImg>` with `width`, `height` and every breakpoint in `sizes`
  (`xs:100vw sm:100vw md:50vw ...`). A bare `sizes="100vw"` gives a broken srcset.
- Images are resized during the build, so any page that shows one must be prerendered.

## Secrets

See `.env.example`. On Cloudflare: `npx wrangler secret put NUXT_RESEND_API_KEY`.
