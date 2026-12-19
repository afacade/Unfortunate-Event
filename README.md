# unfortunatevent.ca (4VR)

The client site, rebuilt off Framer, now running on **Next.js + Payload CMS** so the client can
edit content from an admin panel at **`/admin`**. The look is the same as the static version
(the CSS is unchanged; screenshots were compared pixel for pixel).

- **Client guide (how to edit the site):** [docs/EDITING.md](docs/EDITING.md)
- **Deploying to a Hetzner server with Coolify or Dokploy:** [docs/DEPLOY.md](docs/DEPLOY.md)

## What's editable in the admin

| Admin section | What it controls |
| --- | --- |
| Archive sections | Tiles on /archive and their photo galleries (/archive/&lt;link-name&gt;). Drag to reorder. |
| Products | Shop items, price text, photos, Stripe Payment Link, Sold out / Hide. Drag to reorder. |
| Photos & videos | Every uploaded file. |
| Site settings | Homepage video + sphere photos, brand, top-left menu, social links, contact email, email-list form URL, refund policy. |
| Admin users | Who can log in. |

Payments still go through **Stripe Payment Links**: no API keys are stored in the site.

## Project layout

```
src/
  app/(frontend)/      public pages (/, /archive, /archive/[slug], /shop, /contact, /refund-policy) + site.css
  app/(payload)/       Payload admin and API (standard boilerplate)
  collections/         ArchiveSections, Products, Media, Users
  globals/             SiteSettings
  components/          header, footer, lightbox, sphere, admin import button
  lib/site.ts          reads CMS content for the pages
  migrations/          database migrations (run automatically on start in production)
  seed/                import of the old static content (seed/legacy-config.js + seed/images, seed/video)
Dockerfile, docker-compose.yml
```

## Local development

Needs Node 20+ and pnpm (`corepack enable`), plus a Postgres database
(`docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=dev postgres:16-alpine` is enough).

```bash
cp .env.example .env        # fill in DATABASE_URL and PAYLOAD_SECRET
pnpm install
pnpm dev                    # http://localhost:3000, admin at /admin
pnpm seed                   # optional: import the old site's content
```

In development Payload updates the database schema automatically. After changing any
collection or global, create a migration so production picks it up:

```bash
pnpm migrate:create <name>  # writes src/migrations/<date>_<name>.ts
pnpm generate:types         # refreshes src/payload-types.ts
```

If you add admin components or turn on the S3 plugin, run
`S3_BUCKET=x pnpm generate:importmap` (the dummy bucket keeps the S3 upload handler in the map).

Old URLs (`/shop.html`, `/archive.html#vfx`, ...) redirect to the new ones.
