# Architecture Documentation

This document describes the architecture, data flow, API boundaries, security boundaries, and scaling characteristics of the developer portfolio application.

## High-Level Architecture

The application is a **Next.js 14 App Router** web application deployed on **Vercel**. It has no database, no user accounts, and no custom REST API routes. Portfolio content is statically compiled from a centralized TypeScript data store, and the single dynamic server boundary is the hardened contact form Server Action.

```mermaid
flowchart LR
  User["Visitor Browser"] --> Edge["Vercel Edge Network & Security Headers"]
  Edge --> Pages["Static/SSR App Router Pages (/, /about, /projects, /contact)"]
  Pages --> Data["Centralized Data Store (src/data/portfolio.ts)"]
  User -->|"POST Server Action (64kb limit)"| Action["sendEmail Action (src/app/actions.ts)"]
  Action --> RL["Sliding-Window Rate Limiter"]
  Action --> Val["Strict Input Validator & Sanitizer"]
  Action --> Env["Server Env Loader (src/lib/env.ts)"]
  Action --> Log["Structured Redacting Logger"]
  Action -->|"HTTPS (10s timeout)"| Resend["Resend Email API"]
```

## Request & Contact Submission Flow

```mermaid
sequenceDiagram
  participant B as Browser (ContactView)
  participant N as Next.js Server Action
  participant R as Rate Limiter
  participant V as Input Validator
  participant E as Resend API

  B->>N: sendEmail(FormData)
  N->>N: Check FormData instance & Origin/Host
  N->>R: check(clientIp)
  alt Rate limit exceeded
    R-->>N: allowed = false
    N-->>B: { success: false, code: "RATE_LIMITED" }
  else Allowed
    R-->>N: allowed = true
    N->>V: validateContactFormData(formData)
    alt Invalid input / unexpected fields
      V-->>N: ok = false
      N-->>B: { success: false, code: "VALIDATION_ERROR", fieldErrors }
    else Honeypot triggered
      V-->>N: isSpam = true
      N-->>B: { success: true } (silent drop)
    else Valid payload
      V-->>N: sanitized { name, email, message, subject }
      N->>E: resend.emails.send(...) (10s timeout)
      alt Provider error or timeout
        E-->>N: error
        N-->>B: { success: false, code: "DELIVERY_FAILED" }
      else Delivered
        E-->>N: { id }
        N-->>B: { success: true, message }
      end
    end
  end
```

## Directory & Module Boundaries

| Layer | Path | Responsibility |
| :--- | :--- | :--- |
| **App Routes** | `src/app/` | Pages (`/`, `/about`, `/projects`, `/contact`), `layout.tsx`, `opengraph-image.tsx`, `robots.ts`, `sitemap.ts`, `error.tsx`, `global-error.tsx`, `not-found.tsx`. |
| **Server Action** | `src/app/actions.ts` | Single server-side mutation boundary (`sendEmail`). Orchestrates CSRF check, rate limiting, validation, timeout-bounded email delivery, and structured logging. |
| **Security & Validation** | `src/lib/security/`, `src/lib/validation/` | Pure TypeScript modules (zero external deps, directly unit-tested with `node --test`). |
| **Config & Logging** | `src/lib/env.ts`, `src/lib/logger.ts` | Server-only env validation and secret-redacting JSON logger. |
| **Presentation** | `src/components/layout/`, `src/components/sections/` | Reusable layout (`Navbar`, `Background`, `Footer`, `RefreshRedirectHandler`) and route views. |
| **Data Store** | `src/data/portfolio.ts` | Typed single source of truth for profile, experience, skills, projects, research, achievements, education, and certifications. |
| **Hooks** | `src/hooks/usePortfolio.tsx` | Client hooks (`useScrollProgress`, `useReveal`, plus reusable utilities). |
| **Tests** | `tests/` | Automated unit, security control, and static integrity tests using Node.js native test runner. |

## Security Boundaries

1. **Browser (Untrusted)**: All rendered pages, client-side filtering/search, and form inputs are untrusted. No private secrets are bundled for the browser.
2. **HTTP Edge (`next.config.js`)**: Enforces CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP, and `64kb` Server Action payload limits.
3. **Server Action Boundary (`src/app/actions.ts`)**: Independently validates `FormData` structure, origin, rate limit, allowed keys, field types, character lengths, email syntax, and CRLF header neutralization.
4. **External Service (`Resend`)**: Called strictly server-side with a validated API key and 10-second timeout; errors are sanitized before returning to clients.

## Deployment Architecture

- **Platform**: Vercel serverless + global CDN edge.
- **Static Assets & Pages**: Pre-rendered and served from CDN edge nodes.
- **Dynamic Compute**: Only `sendEmail` runs as a serverless function.
- **SEO & Previews**: Dynamic `opengraph-image.tsx` (Edge runtime), `robots.ts`, and `sitemap.ts`.

## Scaling & Tradeoffs

- **No Database**: Eliminates DB latency, migration risk, connection exhaustion, and backup complexity for read-heavy static portfolio content.
- **No Redis / Queues**: Unjustified for low-volume contact traffic. If traffic or abuse grows, add Vercel WAF rate limiting or Upstash Redis without changing the `RateLimiter` interface.
- **Refresh Redirect Tradeoff**: `RefreshRedirectHandler.tsx` intentionally redirects browser reloads on sub-routes to `/`. Preserved to avoid changing existing UX; consider removing in the future if deep-link refresh persistence is preferred.
- **Legacy Unused Files**: `src/components/sections/OtherSections.tsx` and `src/components/sections/ProjectsSection.tsx`, plus unused `framer-motion` dependency, remain untouched to avoid breaking references outside the active multi-page routes.
