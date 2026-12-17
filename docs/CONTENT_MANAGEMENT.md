# Managing content

All business content is **typed TypeScript** in `src/content/`, and every UI string lives in
`messages/`. Pages never import content files directly. They call `getContent()`
(`src/integrations/cms`), which returns a `ContentRepository`.

## Common edits

| To change…                   | Edit                                                                                     | Notes                                                                                                                                                 |
| ---------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| A price                      | `src/content/treatments.ts` (`sixtyMinute(id, cash, other)`) or `enhancements.ts`        | Update all affected rows. `tests/unit/content.test.ts` pins the verified prices; update it in the same change so the change is reviewed deliberately. |
| A treatment's text           | `treatments.ts` (`name`, `tagline`, `summary`, `body`, `ritual`, `notes`, `seo`)         | Every field needs `en`, `es` and `zh-CN`, with the same number of paragraphs.                                                                         |
| How something is booked      | `booking.mode` on the treatment: `online`, `call`, `call-or-text` or `availability-only` | Buttons, menus, the /book table and schema follow automatically.                                                                                      |
| Hours or holiday closures    | `src/content/business.ts`                                                                | Closures are rules (fixed date, or "4th Thursday of November"), so they never go stale.                                                               |
| A seasonal banner            | `announcements` in `business.ts`                                                         | Shown only while `active` and between `startsOn`/`endsOn` (Pacific time).                                                                             |
| FAQs                         | `src/content/faqs.ts`                                                                    | Also emitted as FAQPage structured data.                                                                                                              |
| Cancellation policy, careers | `src/content/policies.ts`                                                                | Set `careers.open = false` to show "no open positions".                                                                                               |
| Privacy and terms            | `src/content/legal.ts`                                                                   | Update `legalUpdated` too. Legal review required.                                                                                                     |
| Practitioner photo           | `photo: { src, alt, approved: true }` in `practitioners.ts`                              | Real, approved photographs only.                                                                                                                      |
| Interface wording            | `messages/en.json`, `es.json`, `zh-CN.json`                                              | Keys and `{placeholders}` must match across all three (tested).                                                                                       |

After any edit, run `npm run check`. The site is statically generated, so a deploy publishes the change.

### Translation guidance

- **Spanish:** neutral US Spanish; formal _usted_.
- **Simplified Chinese:** mainland conventions, with prices shown as `US$` by `Intl`.
- Keep the distinction between _Japanese aesthetic_, _Japanese Shiatsu_ and _traditional Chinese
  medicine (Tui Na, acupuncture)_. Don't describe Chinese practices as Japanese.
- Have native speakers review both translations before launch.

## Moving to a headless CMS (when the owner wants self-service editing)

The site is ready for it, but it is not needed at launch: the content changes rarely, and a
code-reviewed change protects the "no invented prices or claims" rule.

**Recommended: Sanity.** It has a generous free tier, localized fields, and field-level validation
(prices can be required numbers). Its Studio can live inside this app at `/studio` behind Sanity's
own authentication.

Migration steps:

1. Model `treatment`, `enhancement`, `practitioner`, `faq` and `announcement` documents mirroring
   `src/content/types.ts`. Use internationalized fields or `@sanity/document-internationalization`.
2. Add a `verification` field (`verified-source` | `needs-owner-review`) and only publish verified
   documents.
3. Implement `sanityRepository: ContentRepository` in `src/integrations/cms/sanity.ts`, using GROQ
   queries and mapping to the same types.
4. Switch `getContent()` in `src/integrations/cms/index.ts` when `SANITY_PROJECT_ID` is set.
5. Add on-demand revalidation: a Sanity webhook calls a route handler that runs `revalidatePath`,
   and that route must verify the webhook secret.
6. Keep `content.test.ts`-style invariants as Sanity validation rules.

Any admin or editing route must use real authentication and server-side authorization (Sanity
Studio provides this). Never protect it with a hidden URL alone.

## Artwork

`npm run art` regenerates the botanical artwork from seeded procedural code in `scripts/`. It is
original, licence-free and reproducible:

- the hero garden, tree layers, mobile composition and branch sprig;
- the three vignettes and the washi texture;
- the icons and the OG image.

Use `--preview` for PNG previews in `.art-preview/`, `--only=name` for one asset, and `--fast` for
quick iterations.
