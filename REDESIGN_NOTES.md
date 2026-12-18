# Design polish notes

Branch: `design/human-polish`. This is a refinement pass, not a redesign. No words, numbers, links, questions or results changed.

## What changed

1. **Tokens and type.** All colors are now CSS variables in `app/globals.css` (`--paper`, `--paper-deep`, `--ink`, `--ink-muted`, `--action`, `--action-hover`, `--alert-bg`, `--alert-edge`, `--rule`, `--focus`, plus `--action-soft` for the existing pale teal). `tailwind.config.ts` maps the old color names to them, so the rendered colors are the same. Paragraphs use `text-wrap: pretty`, and h1 to h3 use `balance`. `hanging-punctuation: first` is on. Dollar amounts and dates use same-width numerals (`.num`). Links have a 1px underline at 0.18em that thickens to 2px on hover. Sections use one divider (`.divider`), with more space above each heading than below it.
2. **Brand mark.** A two-way signpost (`components/Logomark.tsx`) sits before the wordmark. The same mark is used in `app/icon.svg`, `app/apple-icon.png`, `public/favicon.*`, the Android icons and both share images. `scripts/make-icons.mjs` redraws the PNG and ICO files from the SVG.
3. **Homepage hero.** From 1024px, the key dates sit in a right-hand panel. The panel has one 3px rust edge, each date in large serif numerals, and a thin rule between items. Close buttons and remembered dismissals work as before. When both are closed, the column goes away. Under the button is the footer's first sentence, in small muted text.
4. **"Start from where you are."** All six photos keep their 3:2 crop. Each has a focal point (`focus` in `data/photos.ts`), and all get one light tone: a little warmer, about 13% less saturated, with a faint paper wash. Each card is one link with an arrow after the title. On hover the title is underlined and the arrow moves 2px. Keyboard focus draws a 3px ring around the whole card. Under 640px, the cards become a short list with 96px square photos.
5. **Amount lists.** On the homepage, "What people usually miss" amounts sit in a fixed, right-aligned column of same-width numerals. Each source link has `aria-label="Source for …"`. Links to other sites get a small arrow icon (`Out` and `Source` in `components/ui.tsx`). The "most each program pays" note sits directly under the list as a footnote and is tied to it with `aria-describedby`. Results amounts use the same numerals.
6. **Trust details.**
   - **Date line:** contact, partners and by-age now end with "Facts last checked: … Where our facts come from." The date comes from `lastChecked()`, the same function the footer uses.
   - **Focus:** one 3px ink focus ring with a 2px gap is used everywhere, including the skip link.
   - **Print:** nav, close buttons and "Check my benefits" buttons are hidden. Regular pages print the address after outside links, in black on white, and the footer's disclaimer and date now print. Print sheets still fit on one page.
   - **Reduced motion:** turns off all transitions and the arrow nudge.
7. **Header and footer.**
   - **Header:** the current page gets a 2px teal underline in both the desktop and phone menus.
   - **Phone menu:** opening it moves focus to the first link. Escape closes it and returns focus to the Menu button.
   - **Footer:** the links sit in three columns, in their original order.
8. **Checker.**
   - **Progress:** "Question X of 7" uses same-width numerals. The progress track has a muted ink edge, so both track and fill are well over 3:1.
   - **County list:** it is still the phone's own list, with a drawn chevron.
   - **Buttons:** Back and Next have not moved.

## Decisions I made

- **The mark is a two-way signpost.** The site's job is to show people which way to start, and a signpost says that without words. It is built from three flat shapes. The arms are offset left and right, so it can't be read as a medical cross. It doesn't look like a caduceus, the California bear, a seal or an insurer's logo. I chose it over a single-arm sign, which read as the letter "P" or a flag at 16px.
- **The old favicon is replaced.** It was an "M" with a medical cross, which the brief rules out.
- **No single focus color can be 3:1 against both paper and the teal button.** Paper needs a dark color and teal needs a light one, so the two ranges don't overlap. The ring is ink (14.1:1 on paper, 12.7:1 on pale teal, 12.9:1 on the date panel). It always sits 2px outside the element, so it never touches teal.
- **Contrast audit: nothing needed darkening.**
  - Rust on peach: 5.23:1.
  - Muted ink on the footer: 6.27:1.
  - Teal links on paper: 8.22:1.
  - White on teal: 8.86:1.
  - Muted ink on paper: 6.97:1.
  - The only failing pair was the old progress track (the rule color on paper, about 1.4:1), which is fixed.
- **Share images keep their current headline,** not the homepage h1, so the existing alt text stays accurate. Only the mark changed.
- **No headings in the footer.** Every heading I could draw from existing words duplicated a link label ("Check my benefits" over a "Check my benefits" link). The brief says to keep one block in that case, so the links are grouped by spacing only, in the same order.
- **The date line goes only on pages without one.** Pages that already end with "Facts on this page last checked … See every source" keep that line and don't get a second one. About already says when facts were last checked, and Sources is the page the line links to, so neither gets it. The homepage has the footer right below, so it doesn't either.
- **"What people usually miss" stays a list,** not a `<dl>`. A `<dl>` would put the program name before the amount and change the reading order. The existing hidden "for <program>" text stays, and `aria-label` gives the same name.
- **The footnote stays at 16px,** not smaller, because many readers are older adults.
- **The independence sentence shows at all widths.** It is one short line and doesn't crowd the phone layout.
- **Photo tone is a CSS filter,** not re-encoded files. The original files and alt text are untouched, and the tone switches off for print.
- **Footer on print sheets.** The footer now prints on regular pages, but not on the saved plan or the handouts. Those carry their own small print, and printing the footer pushed them to two pages.
- **Dev tools.** `playwright-core` (with installed Chrome, set by `CHROME_PATH`) and `@axe-core/playwright` are dev dependencies, so no browser download is needed. No runtime dependencies were added.
- **Commits are grouped by file.** Some files serve several workstreams. For example, `app/page.tsx` holds the hero, cards and list, and `components/ui.tsx` holds the source icon and the date line. Each such file went into the commit of its largest change.
- **Builds ran in a copy outside iCloud.** iCloud Drive copies the `.next` folder and froze builds in this folder.

## Future improvement

Real photos of California places and people, taken for this site, would beat stock photos.

## Verification (against the local production build)

| Check | Result |
|---|---|
| Text parity | Pass. Only the allowed lines were added. |
| Link parity | Pass. Every baseline link is still on its page. |
| Checker parity | Pass. Four checker runs and two 2027 runs are byte-identical. |
| axe at 375px and 1280px, all 24 routes | Pass. No serious or critical problems. |
| Keyboard on `/` and `/find-my-benefits` | Pass. The skip link comes first, focus is visible on every stop, and the phone menu opens and closes. |
| Side scrolling | None at 375, 768, 1024 or 1280px. |
| Print | Saved plan and every handout still fit on one page. |
| Home page JS | 188,890 to 189,458 bytes gzipped (+568 bytes). |
| Lint, typecheck, tests | All pass (43 tests). |

## Skipped

- **No pull request.** The GitHub CLI (`gh`) isn't installed and there's no GitHub token, so the PR wasn't opened. The branch is pushed. Open the PR from the link in the summary.
- **Verify not run against the preview.** Vercel built the preview at https://medi-guide-cnc39334v-joaaronkim-clouds-projects.vercel.app, but Vercel Deployment Protection sends every request to a Vercel sign-in page. To run the check yourself, sign in, or turn on "Protection Bypass for Automation" in Vercel and pass the bypass token. Then run `BASE=<preview URL> SKIP_SHOTS=1 node scripts/design-verify.mjs`. The local production build passed every check.
- **Production not updated.** `PROMOTE_TO_PRODUCTION` was not set, so nothing was merged.
