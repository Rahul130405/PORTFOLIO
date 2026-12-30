# Security Policy & Hardening Summary

This document outlines the security controls implemented in the portfolio application, known limitations, environment variable hygiene, and recommended future improvements.

## Supported Scope

- **Application**: Next.js 14 App Router portfolio (`src/app`, `src/components`, `src/lib`).
- **Server Boundary**: Single Next.js Server Action (`sendEmail` in `src/app/actions.ts`).
- **Hosting**: Vercel (`vercel.json`).

## Implemented Security Controls

### 1. HTTP Security Headers (`next.config.js`)
Every route sets:
- `Content-Security-Policy` (strict `default-src 'self'`, `connect-src 'self'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, `object-src 'none'`; `unsafe-eval` excluded in production; `upgrade-insecure-requests` enabled on Vercel HTTPS deployments or when `ENABLE_HSTS=true`).
- `Strict-Transport-Security` (`max-age=63072000; includeSubDomains; preload`, enabled on Vercel HTTPS deployments or when `ENABLE_HSTS=true`).
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Resource-Policy: same-origin`
- `poweredByHeader: false` and `images.dangerouslyAllowSVG: false`.

### 2. Server Action Input Validation & Injection Protection (`src/lib/validation/contact.ts`)
- Strict allowlist of permitted fields (`name`, `email`, `message`, `website`, plus Next.js internal `$ACTION_*` metadata).
- Rejects unexpected parameters, duplicate fields, non-string (`File`) uploads on text fields, excessive field counts, and oversized payloads.
- Enforces strict character bounds (`name`: 2–100, `email`: 5–254, `message`: 10–5000).
- Strips ASCII control characters and neutralizes CRLF sequences (`\r`, `\n`) before constructing email subjects and single-line headers (prevents email header injection).
- Validates email format conservatively on the server.
- Includes a visually hidden honeypot field (`website`) that silently absorbs basic bot submissions.

### 3. Abuse & DoS Protection (`src/lib/security/rate-limit.ts`, `next.config.js`)
- Bounded in-memory sliding-window rate limiter on `sendEmail`: 5 requests per 15 minutes per client IP, capped at 5,000 buckets to prevent memory exhaustion.
- Server Action body size limit configured to `64kb`.
- Outbound Resend call wrapped in a 10-second timeout.
- Best-effort `Origin` / `Host` match check in addition to Next.js built-in Server Action CSRF protection.

### 4. Secrets, Privacy & Error Handling (`src/lib/env.ts`, `src/lib/logger.ts`, `.gitignore`)
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` are server-only environment variables and are never exposed to browser bundles or prefixed with `NEXT_PUBLIC_`.
- `.gitignore` excludes `.env`, `.env.*` (except `.env.example`), private keys, certificates, and credential files.
- Structured JSON server logger (`src/lib/logger.ts`) automatically redacts secret-like keys and never logs API key prefixes or raw message bodies.
- Emails are masked (`a***@domain.com`) in operational logs.
- Client error responses contain only safe, generic messages — never stack traces or raw provider error strings.
- Git history scan verified no real API keys or private credentials were committed.

### 5. Safe External Links & Client Hygiene
- All external URLs are checked against a strict protocol allowlist (`https:`, `http:`, `mailto:`) via `src/lib/security/url.ts`.
- All `target="_blank"` anchors use `rel="noopener noreferrer"`.
- No `dangerouslySetInnerHTML`, `eval`, or dynamic HTML injection exists in the application.

### 6. Dependency Hygiene
- Upgraded `next` and `eslint-config-next` from `14.2.0` to the patched `14.2.35` release line.
- Updated `resend` to the latest compatible release and applied non-breaking `npm audit fix` updates.

## Controls Not Applicable by Design

The following subsystems are intentionally absent because the portfolio does not require them:
- User authentication, sessions, cookies, and RBAC.
- Database storage, SQL/NoSQL queries, migrations, and backups.
- File upload handling.
- AI / LLM runtime inference or prompt processing.
- Payment or checkout processing.

## Known Limitations & Recommendations

1. **In-Memory Rate Limiting in Serverless**: On Vercel, each warm serverless isolate keeps its own in-memory map. For globally distributed rate limiting, enable **Vercel Firewall / WAF rate limiting rules** or back the limiter with **Upstash Redis**.
2. **Next.js 14 Lifecycle**: `14.2.35` patches known 14.2.x vulnerabilities without breaking React 18 compatibility. Some advisories resolved only in Next.js 15/16 require a planned major upgrade (with React 19 testing).
3. **CSP `unsafe-inline`**: Next.js 14 App Router inline scripts/styles use `'unsafe-inline'`. Moving to nonce-based CSP requires dynamic middleware rendering (disabling static generation for pages).
4. **Resend Sender Domain**: `onboarding@resend.dev` is suitable for initial setup/testing. Verify a custom sending domain in Resend and set `CONTACT_FROM_EMAIL` for production deliverability.
5. **External Monitoring**: Configure Vercel Analytics / Log Drains or Sentry if persistent alerting is needed.

## Reporting a Vulnerability

If you discover a security vulnerability, please report it privately via the contact email listed on the portfolio rather than opening a public issue.
