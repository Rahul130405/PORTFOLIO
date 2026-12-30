# Deployment, Environment & Recovery Guide

## Prerequisites

- **Node.js `>= 23.6`** recommended (verified on `v24.14.0`).
  - `npm test` uses Node's built-in native TypeScript type stripping (`node --test tests/*.test.ts`), which is enabled by default on Node `>= 23.6` (`>= 22.6` requires `--experimental-strip-types`).
  - The Next.js application runtime itself supports Node `>= 18.17`, but Node 20 cannot run `npm test` as configured.
- **npm `>= 10`**
- A [Resend](https://resend.com/) account and API key
- A Vercel project connected to `https://github.com/Rahul130405/PORTFOLIO`

## Environment Variables

Copy `.env.example` to `.env.local` for local development. Configure the same variables in **Vercel Project Settings → Environment Variables**.

| Variable | Scope | Required | Description |
| :--- | :--- | :--- | :--- |
| `RESEND_API_KEY` | Server-only | Yes | Resend API key used by `sendEmail` Server Action. Never prefix with `NEXT_PUBLIC_`. |
| `CONTACT_TO_EMAIL` | Server-only | No | Override recipient email address (defaults to configured owner email). |
| `CONTACT_FROM_EMAIL` | Server-only | No | Verified Resend sender identity (defaults to `onboarding@resend.dev`). |
| `NEXT_PUBLIC_SITE_URL` | Public | No | Canonical origin for metadata, sitemap, and robots (defaults to `https://rrj-portfolio.vercel.app`). |
| `ENABLE_HSTS` | Server-only | No | Set to `true` on non-Vercel HTTPS deployments to enable `Strict-Transport-Security` and `upgrade-insecure-requests`. Enabled automatically when `VERCEL=1`. |

## Local Verification Checklist

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run build
npm run audit:prod
```

To preview the production build locally over plain HTTP without `upgrade-insecure-requests` breaking localhost asset loading:

```bash
npm run build
npm run start
```

(`Strict-Transport-Security` and `upgrade-insecure-requests` activate automatically on Vercel deployments where `VERCEL=1`, or when `ENABLE_HSTS=true` is set explicitly.)

## Vercel Deployment

The repository ships with `vercel.json`:
- Build Command: `npm run build`
- Output Directory: `.next`
- Framework: `nextjs`

After setting environment variables in Vercel:
1. Trigger a production deployment from `main`.
2. Verify HTTP security headers on the deployed URL (`curl -I https://rrj-portfolio.vercel.app/`).
3. Verify `/robots.txt`, `/sitemap.xml`, and `/opengraph-image` return HTTP `200`.
4. Submit a single test message via `/contact` and confirm receipt + clean structured log output in Vercel Function Logs.

## Backup & Recovery Strategy

This application stores **no persistent database state**. Recovery relies on:
1. **Source Control**: All content and code live in Git (`main` branch).
2. **Instant Rollback**: Vercel preserves immutable previous deployments; roll back via **Vercel Dashboard → Deployments → Instant Rollback** if a bad release occurs.
3. **Secret Rotation**: If `RESEND_API_KEY` is suspected compromised:
   - Immediately revoke the old key in the Resend dashboard.
   - Issue a new restricted key.
   - Update `RESEND_API_KEY` in Vercel Environment Variables and redeploy.
4. **Incident Review**: Inspect Vercel Function Logs for structured JSON events (`contact.rate_limited`, `contact.provider_error`, `contact.origin_mismatch`, `contact.config_error`).
