# KeyForce

Production website for **[keyforce.co.il](https://keyforce.co.il)** — emergency locksmith, Haifa & Krayot.

## Stack

- React 19 · TypeScript · Vite · TanStack Start
- Tailwind CSS v4
- Postgres (Neon) · PGLite in local preview
- Deploy target: **Vercel** (Frankfurt `fra1`)

## Quick start

```bash
npm install
npm run dev      # http://0.0.0.0:8080
npm run build
npm run typecheck
```

## Environment (Vercel / production)

| Variable | Required | Purpose |
|----------|----------|---------|
| `DATABASE_URL` | Yes (prod) | Neon Postgres pooled connection string |
| `TELEGRAM_BOT_TOKEN` | No | Lead notifications |
| `TELEGRAM_CHAT_ID` | No | Telegram chat id |
| `LEAD_WEBHOOK_URL` | No | Discord / generic webhook |

Local preview works without `DATABASE_URL` (embedded PGLite).

## Project layout

```
src/
  components/     # UI: public site + /ops console
  lib/            # data, i18n, leads, db, auth
  routes/         # TanStack Router pages
public/
  brand/          # Haifa hero WebP (LCP-optimized)
  fonts/          # Self-hosted Heebo + Inter
migrations/       # SQL schema (auth + leads)
scripts/          # migrate + smoke tests
```

## Deploy (Vercel)

1. Import this repository
2. Build: `npm run build` (default)
3. Set `DATABASE_URL` (Neon **pooled**)
4. Add domain `keyforce.co.il`
5. DNS: `A @ → 76.76.21.21`, `CNAME www → cname.vercel-dns.com`

Every push to `main` → production deploy.

## Ops

- Public site: `/`
- Internal console: `/ops` (Leads · Neon monitor · pricing)

## License

Private — KeyForce, Israel.
