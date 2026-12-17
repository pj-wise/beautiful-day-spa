# Content inventory & owner approvals

Every business fact on the new site comes from one of two places:

- the current website (beautifuldayspa.com, read in December 2026);
- the spa's live Booker by Mindbody pages.

Nothing was invented. Where the two sources disagree, the website version is published and the
conflict is listed below.

## Sources

| Fact                                                                                                                              | Source                                      | Where it lives                                  |
| --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ----------------------------------------------- |
| Name, address, phone, email, Facebook, geo coordinates                                                                            | Website footer, contact page, Google tag    | `src/content/business.ts`                       |
| Hours: every day 10 AM – 9 PM                                                                                                     | Website                                     | `business.ts` → `openingHours`                  |
| Holiday closures (Thanksgiving, Christmas, New Year's Day)                                                                        | Website                                     | `business.ts` → `holidayClosures`               |
| Parking (Academy Center Lot, $3 reimbursement, two reserved rear spots via Market Alley)                                          | Contact/directions page + parking map image | `business.ts`, `messages/*` `contactPage.*`     |
| 60-min prices (cash / other): Signature & Swedish $55/$60, Foot $55/$60, Prenatal $65/$70, Tui Na $75/$80, Shiatsu $105/$110      | Massage page                                | `src/content/treatments.ts`                     |
| 30-min prices $40/$45, not pre-bookable                                                                                           | Massage page                                | `treatments.ts`                                 |
| Enhancements: Deep tissue +$10, Hot stone +$20 (free with $50+ services), CBD + aroma $15, CBD $10, Jojoba + aroma $10, Jojoba $5 | Massage page                                | `src/content/enhancements.ts`                   |
| Acupuncture $80, about 45–60 min, assessment included, new clients call/text, superbill on request                                | Acupuncture page                            | `treatments.ts`, `faqs.ts`                      |
| Practitioner bios and education (George Shi, L.Ac.; Benjamin Leventer, DAIM, L.Ac.)                                               | Acupuncture page                            | `src/content/practitioners.ts`                  |
| "All therapists certified by the California Massage Therapy Council… vetted and trained by the owner"                             | Home page                                   | hero trust line, `practitionersPage.therapists` |
| "A full 60-minute massage, not 45- or 50-minute sessions"                                                                         | Spa etiquette page                          | hero trust line, FAQ                            |
| Cancellation policy: 4 h massage / 24 h acupuncture; 50% / 100% late fee; no-shows full price; no email booking                   | Spa etiquette page                          | `src/content/policies.ts`                       |
| Careers: bilingual front desk, $21/h weekdays, $23/h weekends, paid lunch, apply by email with subject "Front Desk Wanted"        | Jobs page                                   | `policies.ts` → `careers`                       |
| Online booking URL, gift-certificate URL, English-only UI, "therapists assigned at random — text us for a specific therapist"     | Booker pages (verified in a browser)        | `src/integrations/booking/booker.ts`            |
| Couples room photo, parking map                                                                                                   | Existing website images (owned by the spa)  | `public/images/`                                |

## Owner approvals needed before launch

### Facts to confirm

1. **Hours conflict.** The website says 10 AM – 9 PM; Booker lists 7 AM – 9 PM. The site publishes
   10 – 9. Confirm, and correct Booker if needed.
2. **Tui Na booking.** The website says "call to book"; Booker sells Tui Na online. The site says
   call to book. Confirm which is right.
3. **Couples pricing.** Booker lists couples prices (Signature for two: 60 min $120, 120 min $240;
   CBD couples $145 / $265). Per the brief they are **not published** until approved. Approve them,
   then add them to `treatments.ts`.
4. **Longer sessions (90 / 120 min).** Booker shows 120-minute prices. The site only says longer
   sessions are "subject to availability", without prices. Approve published prices if you want them shown.
5. **Hot stone.** Is it still free with any service of $50 or more, including the 60-minute
   Signature/Swedish massage? It is marked `needs-owner-review` in `enhancements.ts`.
6. **Careers posting.** Is the front-desk position still open? Set `careers.open` accordingly.
7. **Eaton fire relief announcement** (January gift-certificate donation). Its year was unclear,
   so it is **inactive**. Set dates and `active: true` in `business.ts` to run it again.
8. **"Free Diagnosis"** is published as "assessment included". Confirm the wording.
9. **Herbal regimen price** ($6–10/day) is not shown. Confirm whether to show it.
10. **Wellness Suite / Wellness Lounge** ($73, or $106 for two, on Booker) is not featured; the
    old URL redirects to Massage Therapy. Should it have its own page?
11. **Practitioner bios** (`needs-owner-review`): George and Benjamin should each approve their bio,
    education and the Chinese rendering of their names.

### Claims withheld for practitioner and compliance review

These appear on the current website and were deliberately **not** republished:

- **Prenatal:** therapists avoid "pressure points that are harmful to the baby"; references to
  "363 pressure points".
- **Acupuncture:** "non-invasive chiropractic adjustments" (a scope-of-practice question).
- **Birth induction through manual therapy, $170.**
- **Acupuncture FAQ:** research claims about effects on body systems and that acupuncture "can help
  to resolve pain". These were rewritten in neutral language; please review.

### Legal and policy

- The Privacy Policy and Terms (`src/content/legal.ts`) describe how this website actually works
  and restate the published booking policy. **Have the business's legal adviser review them.**
- Confirm the terms on Booker's gift certificates (expiry, refunds); the site defers to them.

### Assets

- Real photography: see [PHOTOGRAPHY_SHOT_LIST.md](PHOTOGRAPHY_SHOT_LIST.md). Until then the site
  uses original generated botanical art, and typographic monograms for the practitioners.
- **Reviews:** none are shown. If you want them, use only genuine reviews with permission and a
  link to the source (for example a Google Business Profile embed). Never add rating markup for reviews
  that aren't on the page.

### Accounts and integrations

- **Contact form delivery:** create a Resend account and verify the sending domain (see ENVIRONMENT.md).
- **Analytics:** choose and approve a provider (Plausible or Umami recommended), or keep it off.
- **Google Business Profile and Search Console:** verify ownership, then submit the new sitemap.
