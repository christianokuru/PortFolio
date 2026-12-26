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
| `server/db/` | Database schema, migrations and starting content |
| `server/services/` | Database queries for projects and leads |
| `shared/schemas/` | Form rules used by both the browser and the API |
| `app/` | Pages, components, styles |
| `server/api/contact.post.ts` | Contact form: checks the message, saves it in Neon, emails it with Resend |

## Database (Neon)

- `projects`: read while the site is **built**, so pages stay static. After changing a row, redeploy to
  publish it. Images go in `public/projects/<slug>/`; set `hidden = true` to take a project off the site.
- `leads`: every contact form message. `emailed_at` is empty if the email failed.
- The live Worker connects through Cloudflare **Hyperdrive**, as the limited `portfolio_app` role.

```bash
npm run db:generate   # after editing server/db/schema.ts
npm run db:migrate    # apply migrations (needs the owner's DATABASE_URL)
npm run db:seed       # add the starting projects to an empty database
```

## Deploy

Cloudflare Workers Builds: build command `npm run build`, deploy command `npx wrangler deploy`.

| Setting | Where | Value |
|---|---|---|
| `DATABASE_URL` | Build variables (secret) | Neon direct connection string, `portfolio_app` role |
| `NUXT_RESEND_API_KEY` | Worker secrets | Resend key |
| `NUXT_IP_HASH_SECRET` | Worker secrets | Any long random string |

## Images

- Always `<NuxtImg>` with `width`, `height` and every breakpoint in `sizes`
  (`xs:100vw sm:100vw md:50vw ...`). A bare `sizes="100vw"` gives a broken srcset.
- `/demo` lets a visitor see their name on a sample shop. Link to a design with `/demo?name=Tola+Skin&color=pink` (colours: `shared/utils/brand.ts`, or any hex).
- Never pass `quality` or `format`: they put `&` in the path, which breaks on Cloudflare.
- Images are resized during the build, so any page that shows one must be prerendered.

## Secrets

Never commit them. `.env.example` lists every one.
