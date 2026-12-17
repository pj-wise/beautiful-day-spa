# Legacy URL migration

The current site (Weebly) uses `.html` URLs. Each one is permanently redirected (HTTP 308, which
search engines treat like a 301) to its new equivalent. The redirects are defined in
`src/config/routes.ts` → `legacyRedirects`, applied in `next.config.ts`, and tested in
`tests/unit/seo.test.ts` and `tests/e2e/seo.spec.ts`.

| Old URL                  | New URL            | Note                                                                       |
| ------------------------ | ------------------ | -------------------------------------------------------------------------- |
| `/index.html`            | `/`                |                                                                            |
| `/massage.html`          | `/massage-therapy` | Individual treatments now have their own pages, `/massage-therapy/<slug>`. |
| `/acupuncture.html`      | `/acupuncture`     |                                                                            |
| `/spa-etiquette.html`    | `/etiquette-faq`   |                                                                            |
| `/addressdirection.html` | `/contact`         |                                                                            |
| `/jobs.html`             | `/careers`         |                                                                            |
| `/covid19.html`          | `/etiquette-faq`   | The COVID page is retired.                                                 |
| `/wellness-suite.html`   | `/massage-therapy` | Pending a decision on a Wellness Suite page (see CONTENT_INVENTORY).       |

English keeps un-prefixed URLs to preserve existing search equity. Spanish and Chinese are new, at
`/es/…` and `/zh-CN/…`, cross-linked with `hreflang`.

## Launch checklist

1. **Before DNS cut-over:**
   - Crawl the old site (e.g. Screaming Frog) and confirm there are no other indexed URLs. Check
     Search Console → Pages for anything missing and add it to `legacyRedirects`.
   - Confirm the old Booker links (`secure-booker.com/abeautifuldayspa/...`) still forward to
     `go.booker.com`. Booker handles these, not this site.
2. **Deploy and set `NEXT_PUBLIC_SITE_URL`.** Run `curl -I https://www.beautifuldayspa.com/massage.html`
   and expect `308` → `/massage-therapy`.
3. **Search Console:**
   - Verify the domain property.
   - Submit `https://www.beautifuldayspa.com/sitemap.xml`.
   - Inspect the home page and a translated page.
4. **Google Business Profile:**
   - Update the website link to the home page, the appointment link to the Booker service menu, and
     the hours, once the hours conflict is resolved.
5. **Monitor for 4–6 weeks:**
   - Watch Search Console for 404s and coverage changes.
   - Keep the redirects permanently. They cost nothing.
6. **Inbound links:** update Facebook, Yelp and directory listings to the new URLs where possible.
