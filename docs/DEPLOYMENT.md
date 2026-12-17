# Deployment, security & operations

## Hosting

**Recommended: Vercel.** It is zero-config for Next.js 16. Any Node 20+ host that runs `next start`
also works.

1. Import the repository, framework "Next.js". The build command is `npm run build`.
2. Set the environment variables (see [ENVIRONMENT.md](ENVIRONMENT.md)). At minimum set
   `NEXT_PUBLIC_SITE_URL`, plus `CONTACT_TRANSPORT=resend` with its keys once Resend is set up.
3. Add the domains `beautifuldayspa.com` and `www.beautifuldayspa.com`, with one redirecting to the
   other to match `NEXT_PUBLIC_SITE_URL`.
4. Use preview deployments for review. Test one with `E2E_BASE_URL=https://<preview> npm run test:e2e`.

All pages are statically generated in three languages and revalidate daily, which keeps
date-based content such as holiday closures current. Only `/api/contact` runs on demand.

## Security

Headers are set for every route in `next.config.ts` (`src/config/security.ts`):

- **Content-Security-Policy:**
  - `default-src 'self'`.
  - No third-party scripts unless an approved analytics provider is enabled (its origin is then
    added automatically).
  - Frames allowed only from Google Maps, which loads on request.
  - `frame-ancestors 'none'`, `object-src 'none'`, `form-action 'self'`, `upgrade-insecure-requests`.
  - **Trade-off:** `script-src` includes `'unsafe-inline'`, because statically generated pages
    can't carry per-request nonces for Next's inline hydration scripts. The site renders no user
    content, so the XSS surface is minimal. If stricter CSP is required, switch to dynamic rendering
    with nonces, at the cost of static performance.
- **Strict-Transport-Security:** `max-age=31536000`. Add `includeSubDomains; preload` only after
  confirming every subdomain (mail, legacy hosts) serves HTTPS.
- X-Content-Type-Options, X-Frame-Options DENY, Referrer-Policy, a restrictive Permissions-Policy,
  and COOP `same-origin`.
- **Contact API:**
  - Same-origin check and an 8 KB body cap.
  - Zod validation on the server.
  - Honeypot and minimum fill time.
  - Rate limit of 5 per 10 minutes per IP. In memory per instance: for strict global limits on
    serverless, swap `src/lib/rate-limit.ts` for Upstash Redis / Vercel KV with the same signature.
  - Messages are emailed, never stored.
- **No admin routes exist.** Any future editing interface must use real authentication and
  server-side authorization (see CONTENT_MANAGEMENT.md).
- The current site already serves HTTPS. The new site keeps it and adds the headers above.

### Dependency audit

`npm audit` reports 2 **moderate** findings: a ReDoS in `semver` (GHSA-rfgr-cjwv-66j6), pulled in
by `@serwist/turbopack`.

- It runs only at **build time**, when bundling the service worker, on version strings the project
  controls. It is not shipped to browsers and not reachable from requests.
- No upstream fix exists yet. Re-run `npm audit` and update `@serwist/turbopack` when a patched
  release lands.

## Progressive web app

- **Manifests:** one per language (`/manifest/en|es|zh-CN`), with standard and maskable icons and
  theme `#F8F5EE`.
- **Service worker** (`src/app/sw.ts`, served from `/serwist/sw.js`):
  - Precaches the app shell (JS/CSS, about 1.6 MB), the icons and the three localized offline pages.
  - Pages are network-first, with the last copy used offline.
  - Artwork is cache-first.
  - **Never caches** `/api/*` or any cross-origin request: booking, gift certificates, maps and
    analytics always go to the network.
  - Offline visits to unseen pages get the branded offline page, which explains that booking needs
    a connection and offers the phone number.
- **Updates:** a new worker waits, and the visitor sees a "new version available → Refresh" prompt.
  Pages never reload on their own.
- **Install prompt:** shown only to returning visitors (second visit or later, after 20 seconds),
  and suppressed for 45 days after "Not now".

## Analytics

Off by default (`NEXT_PUBLIC_ANALYTICS_PROVIDER=none`). When the business approves one, use
**Plausible** or **Umami**: cookie-free, with no consent banner needed under most US rules.

- Events are coarse labels only: `booking_cta_click`, `phone_call_click`, `text_message_click`,
  `directions_click`, `gift_certificate_click`, `contact_form_success` (topic only),
  `language_change`, `treatment_select`, `map_load`.
- No names, emails, phones, message text or health information are ever sent.
- Do Not Track is honoured.
- `booking_cta_click` measures **intent to book**, not completed appointments. Booker doesn't report
  completions to this site, so dashboards should label it that way.

## Performance

Targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, Lighthouse ≥ 90.

- Every page is static HTML with no layout shift: images have explicit dimensions and fonts use
  `display: swap` with metric fallbacks.
- The hero is layered AVIF/WebP. The background layer has `fetchpriority="high"`. Phones download
  only the mobile composition (desktop layers get a 1-pixel placeholder).
- Petals are one lightweight canvas, capped at DPR 1.5 and 8 petals at about 30 fps on phones. It
  pauses offscreen, in hidden tabs, under reduced motion and when the visitor pauses it.
- Scroll reveals use CSS scroll-driven animations (zero JavaScript; content is visible by default).
- Chinese fonts load as unicode-range slices on Chinese pages only, and are never precached.
- GSAP and Lenis were evaluated and **not** used. Motion plus CSS covers every animation, and native
  scrolling is better for accessibility and INP.

Measure after deployment with PageSpeed Insights (mobile) on `/`, `/massage-therapy` and `/zh-CN`,
and watch Core Web Vitals in Search Console.
