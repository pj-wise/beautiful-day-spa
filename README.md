# A Beautiful Day Spa — website

The redesigned website for **A Beautiful Day Spa**, a family-owned massage and acupuncture studio at
965 E Colorado Blvd, Pasadena (since 2008). Creative direction: _Sakura Sanctuary — a moment of
peace in Pasadena_.

- **Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict), Tailwind CSS 4,
  next-intl 4, Motion, Serwist (PWA), React Hook Form + Zod, Lucide.
- **Languages:** English (`/`), Español (`/es`), 简体中文 (`/zh-CN`).
- **Testing:** Vitest + Testing Library (unit and component), Playwright + axe (end to end and accessibility).

## Quick start

```bash
npm install
cp .env.example .env.local      # optional for local work; see docs/ENVIRONMENT.md
npm run dev                     # http://localhost:3000
```

| Command             | What it does                                                  |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Development server                                            |
| `npm run build`     | Production build (also bundles the service worker)            |
| `npm start`         | Serve the production build                                    |
| `npm run typecheck` | `tsc --noEmit`                                                |
| `npm run lint`      | ESLint (Next core-web-vitals + TypeScript rules)              |
| `npm test`          | Unit and component tests (Vitest)                             |
| `npm run test:e2e`  | Playwright against a production build (`npm run build` first) |
| `npm run check`     | typecheck → lint → unit tests → build                         |
| `npm run art`       | Regenerate the botanical artwork, icons and OG image          |
| `npm run format`    | Prettier (with Tailwind class sorting)                        |

**End-to-end notes**

- Run `npm run build` first. Playwright then starts `next start` on port 3200 itself.
- Use a locally installed Chrome instead of Playwright's Chromium: `PW_CHANNEL=chrome npm run test:e2e`.
- Capture review screenshots at 320 / 375 / 390 / 768 / 1024 / 1440 / 1920 px with
  `SCREENSHOTS=1 npm run test:e2e -- screenshots`. Output goes to `test-results/screenshots/`.

## Project map

```
messages/                 UI strings: en.json, es.json, zh-CN.json (keys must match; tested)
public/art/               Generated artwork (AVIF + WebP, several widths)
public/icons/, og/        PWA icons (incl. maskable) and the social share image
scripts/                  Procedural art generator (sharp; seeded, reproducible)
src/app/[locale]/         Localized pages (home, treatments, acupuncture, contact, …)
src/app/api/contact/      Contact form endpoint (validation, rate limit, spam checks)
src/app/serwist/          Service worker route; src/app/sw.ts is the worker
src/app/manifest/[locale] Localized web app manifests
src/components/           Layout, navigation, booking, botanical motif, UI primitives
src/content/              Typed business content — prices, treatments, FAQs, policies, legal
src/features/             Page sections (home, treatments, contact, gift, practitioners)
src/integrations/         Booking provider adapter, CMS adapter, analytics, contact transport
src/i18n/, src/proxy.ts   Locale routing (next-intl); Next 16 "proxy" (formerly middleware)
src/config/               Routes and redirects, security headers/CSP, navigation, site URL
tests/unit, tests/e2e     Vitest and Playwright suites
docs/                     Operating documentation (see below)
```

## Documentation

- [docs/CONTENT_INVENTORY.md](docs/CONTENT_INVENTORY.md): where every fact came from, and the
  **owner approvals needed before launch**.
- [docs/CONTENT_MANAGEMENT.md](docs/CONTENT_MANAGEMENT.md): how to edit prices, treatments,
  announcements and translations, plus the CMS adapter and the Sanity evaluation.
- [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md): environment variables.
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): hosting, security headers, PWA, analytics, performance,
  and the dependency audit.
- [docs/LEGACY_URL_MIGRATION.md](docs/LEGACY_URL_MIGRATION.md): 301 plan for the old `.html` URLs
  and the launch checklist.
- [docs/PHOTOGRAPHY_SHOT_LIST.md](docs/PHOTOGRAPHY_SHOT_LIST.md): real photography to commission.

## Principles that shape the code

- **No fabricated facts.** No invented reviews, ratings, credentials, amenities or prices.
  - Only the spa's published 60-minute, 30-minute and acupuncture rates appear.
  - Couples, deep-tissue and longer sessions show a pricing note instead of a price.
  - Content tests enforce this.
- **Honest booking.**
  - Booking happens on Booker by Mindbody, in a new tab, labelled as such.
  - Services the spa books by phone resolve to call or text.
  - The site never simulates availability, never shows confirmations, and never takes payment.
  - Spanish and Chinese visitors are told the booking site is English-only.
- **Privacy.**
  - The contact form has no health fields.
  - Maps load only on request.
  - Analytics stay off until the business approves a cookie-free provider, and never receive personal data.
  - The service worker never caches the API or any cross-origin (booking) traffic.
- **Accessibility (WCAG 2.2 AA).**
  - Semantic landmarks, a skip link and visible focus.
  - Native `<dialog>` for the mobile menu and native `<details>` for FAQs.
  - Announced form errors.
  - A pause control for ambient motion; reduced-motion visitors get none.
  - axe runs on 17 pages in CI.
