# Environment variables

Copy `.env.example` to `.env.local` for local work. In production, set the variables in the hosting
dashboard. `NEXT_PUBLIC_*` values are compiled into the browser bundle, so never put secrets in them.

| Variable                                                       | Required             | Scope           | Purpose                                                                                                                                                                                  |
| -------------------------------------------------------------- | -------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                         | Production           | Build           | Canonical origin, no trailing slash (e.g. `https://www.beautifuldayspa.com`). Used for canonical URLs, hreflang, the sitemap, Open Graph and JSON-LD. Defaults to the production domain. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`                         | Optional             | Build           | Google Search Console HTML-tag token.                                                                                                                                                    |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION`                           | Optional             | Build           | Bing Webmaster Tools token (`msvalidate.01`).                                                                                                                                            |
| `CONTACT_TRANSPORT`                                            | For the contact form | Server          | `resend` delivers by email. `console` logs messages, in development only. Empty: the form says delivery is unavailable and offers the phone number. It never fakes success.              |
| `RESEND_API_KEY`                                               | With `resend`        | Server (secret) | API key from resend.com. The sending domain must be verified there.                                                                                                                      |
| `CONTACT_TO_EMAIL`                                             | With `resend`        | Server          | Inbox that receives messages (default `info@beautifuldayspa.com`).                                                                                                                       |
| `CONTACT_FROM_EMAIL`                                           | With `resend`        | Server          | Verified sender, e.g. `A Beautiful Day Spa <website@beautifuldayspa.com>`. The visitor's address is set as Reply-To.                                                                     |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER`                               | Optional             | Build           | `none` (default), `plausible` or `umami`. Leave `none` until the business approves a provider.                                                                                           |
| `NEXT_PUBLIC_ANALYTICS_DOMAIN`                                 | With Plausible       | Build           | Site domain registered in Plausible.                                                                                                                                                     |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SCRIPT_URL` | With Umami           | Build           | Umami site ID and script URL (self-hosted or Umami Cloud).                                                                                                                               |
| `NEXT_PUBLIC_BOOKER_LOCATION`                                  | Optional             | Build           | Booker location slug (default `abeautifuldayspa`). Change it only if the spa moves Booker accounts.                                                                                      |

Test-only variables (not for production):

- `PW_CHANNEL=chrome`: run Playwright with local Chrome.
- `E2E_BASE_URL`: test a deployed preview instead of a local server.
- `SCREENSHOTS=1`: capture the review screenshot set.

Enabling an analytics provider also adds its origin to the Content Security Policy automatically
(`src/integrations/analytics/config.ts` → `analyticsOrigins`).
