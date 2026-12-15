# To do, Aaron

Most important first.

## 1. Set your contact email

Your address is no longer in the code. In Vercel, add `CONTACT_EMAIL` under Settings, Environment Variables, for Production. Then redeploy. Until then, About, Contact and Partners show only the feedback form.

## 2. Have a person check these

- **The immigration and public charge text**, on `/by-situation#immigration` and in the quiz results. Ask an immigration lawyer or legal aid group.
- **Spanish.** I wrote it and no native speaker has read it. Files: `data/quizText.ts`, `data/programText.ts`, `lib/planText.ts`, `data/printDocs.ts`. Only the quiz, results and handouts are in Spanish. Links from them to English pages say so.
- **County numbers not confirmed on the county's own site.** Call Yolo first: Alameda, Alpine, Amador, Butte, El Dorado, Fresno, Glenn, Inyo, Kern, Kings, Lassen, Madera, Mendocino, Merced, Modoc, Mono, Monterey, Napa, Nevada, Placer, Riverside, San Luis Obispo, San Mateo, Santa Barbara, Santa Clara, Santa Cruz, Shasta, Siskiyou, Solano, Sutter, Trinity, Tulare, Tuolumne, Ventura, Yolo.
- **Lassen County** has no website listed. I could not find a working one.
- **Facts marked "found by search"** on `/sources`. Open each link and compare.
- **Clinic hours** on the Sacramento and Yolo pages, above all around the holidays.

## 3. Make it yours

- **"Why I built this"** in `app/page.tsx`. I used only facts from your old About page. Please rewrite it in your own words.
- **Your photo.** Save it as `public/images/aaron.jpg`. It shows on the next build.

## 4. Add real people and partners, when you have them

These sections stay hidden while the lists are empty. Get written permission first.

- Quotes and impact numbers: `data/socialProof.ts`
  `{ quote: "...", name: "Maria", place: "Davis" }` and `{ value: 120, label: "screenings", asOf: "2027-03-01" }`
- Clinic sites: `data/partners.ts` has an example to copy. Each site's link is `/start?site=its-slug`. Set `showAsPartner: true` to list it on the homepage.

## 5. Optional: texting with Twilio

Nothing shows until these are set in Vercel. Redeploy after adding them.

1. Make a Twilio account and buy a number. US carriers also need your number registered (A2P 10DLC or toll-free verification).
2. Add `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` and `TWILIO_FROM_NUMBER`. This turns on "Send it from MediGuide" in the results.
3. For the five-question text screener, also add `ENABLE_SMS_SCREENER=true` and `SMS_WEBHOOK_URL=https://mediguide.health/api/sms`. In Twilio, set that same address as the number's incoming message webhook (POST).
4. Twilio keeps its own message logs. Turn on message redaction there if you want them hidden.
5. The built-in limit (5 texts an hour per visitor) is per server and resets. Set a spending cap in Twilio too.

## 6. Keep the facts fresh

Check again every three months, and after any state or federal news about Medi-Cal in 2027. Change `data/facts.ts`, update the date `V` near the top, then run `npm run check`.

- **Now:** has the federal government answered California's request to delay the work rule? If so, update `/medi-cal-2027`, `data/printDocs.ts` and `wrStartNew` / `wrStartMember`.
- **January 2027:** new poverty guidelines, and the 2027 Medicare Savings Program and Extra Help limits.
- **July 2027:** WIC limits, and the Medi-Cal premium and dental changes for some immigrants.
- **October 2027:** CalFresh amounts, and the end of the work rule pause in seven counties.

## Good to know

This folder is inside iCloud, which copies the generated `.next` folder and can freeze builds. If `npm run build` hangs, move the project outside Documents.
