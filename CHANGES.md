# Rebuild, December 2026

Branch: `rebuild-2026-12`, started from `origin/main`.

**Plan:** (1) check every number at its official source, (2) put them in one file and test the math, (3) rebuild the quiz and results, (4) add county, 2027 and partner pages, (5) new design and photos, (6) test, then ship.

## What changed

- **Quiz:** seven questions, one per screen, English and Spanish. The phone's Back button goes back one question.
- **Results:** one dollar headline, then cards in order of value and urgency. Each has a reason, a source and one "Do this next" step.
- **Keep the plan:** saved link with a QR code, text, email, and a one-page print sheet.
- **New pages:** `/medi-cal-2027` (with a 3-question check), `/county` and all 58 counties, `/sources`, `/partners` with seven printable sheets, and `/start?site=` for clinics.
- **Rewritten pages:** home, about, help, contact, hidden benefits, by age, by situation.
- **Design:** Source Serif 4 and Public Sans on off-white paper. Teal is the main color. Orange is only for dates.
- **Facts:** every program number is in `data/facts.ts` with its source and check date. Cards and tables draw from the same records in `data/programs.ts`.
- **Optional texting:** `/api/send-plan` and `/api/sms` return 404 until Twilio is set up.
- **Tests:** 43, plus `npm run check` (lint, types, tests, build) and `scripts/readability.mjs`.

## Wrong facts that were fixed

- Public charge. The old site said Medi-Cal does not count. A new federal rule started September 18, 2026, and it can.
- Medi-Cal after pregnancy lasts a year, not 60 days.
- Medi-Cal glasses are every 24 months, not every year.
- New undocumented adult applicants have not been able to get full Medi-Cal since January 1, 2026.
- The 2026 Part B premium is $202.90, not $185.
- The CalVet and WIC phone numbers were replaced.

## Choices I made

- **The headline adds only CalFresh and the Part B premium.** Those are the only amounts that can be worked out from official numbers and the answers. SSI, CalWORKs and others show on their cards but are not added.
- **"Up to about"** shows when there is income, because the CalFresh math assumes the largest housing deduction.
- **No dollar total if immigration is a worry.** Who can be counted depends on facts the quiz does not ask for.
- **The immigration answer never leaves the page.** It is not in the saved link, text, email or printout, because those end up on shared phones and tables.
- **Google Analytics was removed.** It was off in production, and the site promises no third-party trackers. Vercel Analytics stays, with saved plans cut off the address first.
- **Contact email.** It is read from `CONTACT_EMAIL` and is not in the code. Until that is set, pages show the feedback form only.
- **Six-month renewals.** Two state pages disagree (March or June 2027). The page says so and tells people to go by their letter.
- **Photos.** No photo shows a person in a way that suggests they are poor, sick or undocumented.
- **No Family PACT and no COBRA length.** I could not confirm them.
- Data lives in the existing `data/` folder, not a new `src/data/`.
- The `frontend-design` skill was not available.
- The Vercel command-line tool moved to dev tools. It had open security advisories and is not part of the site.

## Not verified

- **35 county phone numbers** come from the state directory but were not found on the county's own site.
- **Facts marked "found by search" on `/sources`.** The state health department blocks automated reading, so these were matched to its text in a search index.
- **Left blank on purpose:** WIC fruit and vegetable amounts, the yearly value of Extra Help, California's SSI add-on, General Assistance amounts, and the Medi-Cal income limit for people 65 or older or with a disability.
- **Twilio** was tested against a stand-in, not the real service.

## Checks

Run on a clean copy with a fresh install:

| Page, mobile | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 100 | 100 | 96 | 100 |
| Results | 92 | 100 | 96 | 100 |
| Medi-Cal 2027 | 100 | 100 | 96 | 100 |
| Sacramento | 100 | 100 | 96 | 100 |

- Reading level: the hardest page checked scored grade 6.2.
- Links: 83 internal pages, none broken. About 30 outside sites (Social Security, Unsplash, some counties) refuse automated checks, so those links need a click by hand.
