# Deploying (Hetzner + Coolify or Dokploy)

One small server runs everything: the site/admin (this repo's `Dockerfile`) and Postgres,
both defined in `docker-compose.yml`. Uploaded photos live on a Docker volume on the
server (or optionally in Hetzner Object Storage).

## 1. Server

- Hetzner Cloud, shared vCPU, **2 vCPU / 4 GB RAM** (the CX23 tier at the time of writing; check
  current names and prices). Building Next.js needs ~2 GB RAM, so don't go smaller.
- Ubuntu 24.04, add your SSH key, and turn on **Backups** in the Hetzner console.
- Point a DNS A record (e.g. `admin-test.unfortunatevent.ca` first, the real domain later) at the
  server's IP.

## 2. Coolify (or Dokploy)

Install on the server with the one-line installer from their docs
(Coolify: `curl -fsSL https://cdn.coollabs.io/coolify/install.sh | sudo bash`), then open
`http://<server-ip>:8000` and create the admin account. Dokploy works the same way.

1. **New resource → Public/Private repository** (connect GitHub, repo
   `afacade/unfortunate-event`, branch `main` once merged).
2. **Build pack: Docker Compose**, file `docker-compose.yml`.
3. **Environment variables:**

   | Variable | Value |
   | --- | --- |
   | `POSTGRES_PASSWORD` | a long random password |
   | `PAYLOAD_SECRET` | `openssl rand -hex 32`. Never change it after launch (it signs logins). |
   | `SERVER_URL` | `https://unfortunatevent.ca` (whatever domain you use) |

4. On the **app** service set the domain (e.g. `https://unfortunatevent.ca`) and port **3000**.
   Coolify issues the HTTPS certificate. Leave the **db** service without a domain.
5. **Deploy.** The first start creates the database tables automatically (migrations run on boot).

## 3. First login and content

1. Open `https://<domain>/admin`, create the first admin user.
2. On the dashboard, click **Import content from the old site**. It loads the archive sections,
   products, photos, homepage video and settings from the static site. (The button only shows
   while the archive is empty.)
3. Create a login for the client under **Admin users** and send them `docs/EDITING.md`.

## Backups

- Hetzner server backups cover everything (database + uploads volume).
- For database-only dumps, add a **scheduled backup** on the Postgres service in Coolify (it can
  push to S3/Object Storage), or run on the server:
  `docker exec <db-container> pg_dump -U payload payload > backup.sql`

## Optional: uploads in Hetzner Object Storage

Create a bucket and S3 credentials in the Hetzner console, then add
`S3_BUCKET`, `S3_ENDPOINT` (e.g. `https://fsn1.your-objectstorage.com`), `S3_REGION` (e.g. `fsn1`),
`S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` and redeploy. New uploads go to the bucket; files
already on the volume need re-uploading. Only worth it if the archive gets large.

## Updates

Push to the deployed branch and Coolify rebuilds (turn on auto-deploy, or click Deploy). If a
change added a migration (`src/migrations`), it runs automatically on the next start.

## Notes

- Password-reset emails need an email adapter (not set up). Until then, another admin can reset
  a password from **Admin users**.
- Moving the domain off Framer = change DNS to the server's IP once the new site looks right.
