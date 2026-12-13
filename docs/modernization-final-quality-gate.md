# Stiven Catalyst 2.0 — Final Quality Gate of the modernization phase

Prepared on 11 December 2026, under the proposal in issue #470 and the conditions set at its approval. This is a
read-only audit: no production code, test, workflow, dependency or lockfile was changed for it, and no finding was
corrected in it. This pull request adds this one document.

Updated on 12 December 2026, after the independent audit of the report: the one High finding, FQG-01, was corrected
in its own pull request (#474), merged and verified on the live site. Sections 1 to 13 remain the record of the
audited state; what changed afterwards is in section 14, and the places it touches point there.

Final update on 13 December 2026: the two Medium findings were corrected as well, each in its own audited pull
request (FQG-11 in #475, FQG-02 in #477), and one test was hardened (#478). Section 15 holds that evidence, the
maintenance register and the final verdict. Sections 1 to 14 are kept as they were written, as the history of the
audit.

| | Commit | What it is |
|---|---|---|
| Baseline | `3409bbaab0c6103893477a26007d13d6000b62f5` | `main` before PR #449 (first parent of its merge commit) |
| Secondary baseline | `e48aa6a75f68f50121a4e1f845459fcbe9d466c0` | `main` before the Catalogue/Library work (#452) |
| Audited state | `93519e4ff2501fb545cdfec91ae4233c827d5f1f` | `main` after PR #469 |
| State after the correction | `4031db30548f8c95911ddb7ff171e1dcfc856757` | `main` after PR #474 (FQG-01); four files differ from the audited state (section 14) |
| Final state | `83bc7659df11a1710d75dcea49e8d96297d83d33` | `main` after PRs #475, #477 and #478 (section 15) |

Statuses: **PASS**, **FAIL**, **PARTIAL**, **NOT VERIFIED**. A status is PASS only where the evidence is named.
Severities: Critical, High, Medium, Low, Cosmetic.

## 1. Executive summary

The modernization kept what it had to keep. In the build, every one of the 1178 pages of the baseline still exists
at the same address, with the same canonical address, hreflang set, title and robots rule; live, each of the 1164
addresses of the sitemap answers 200. No storage key, cookie or outside request was added, and the
Content-Security-Policy directives are the same. The three languages have the same pages and the same interface
keys. Of the files production serves, 14 were compared with the audited build and all 14 are identical.

In Chromium, the engine the project tests in, the audited state is clean: 1587 unit tests and 1026 browser tests
pass on `main`, the SEO audit reports 0 errors and 0 warnings, and a scan of 22 pages in three languages at nine
widths found no script error, no lasting horizontal overflow and no outside request.

This gate ran the project's own tests in Firefox and WebKit for the first time, and that found what the Chromium
suite could not:

- **One High finding, a regression of the modernization (FQG-01).** In WebKit with "reduce motion" on, at desktop
  widths, the Tab key cannot pass the first place of the new menu that has lines under it: the focus drops to the
  page and starts again from the top, on every page. The baseline does not do this. Not checked in a real Safari.
  **Corrected after the gate** (PR #474, section 14).
- **One Medium finding, older than the modernization and made larger by it (FQG-02).** A search opened with a
  query draws the footer first and then pushes it away when the results arrive: layout shift 0.15–0.23 before,
  0.28–0.52 now.
- Two Low findings in WebKit only (a little menu that stays open on a touch tablet, and the place in the Library
  on the way back), and a small number of Low and Cosmetic observations that were there before.

**Verdict at the audited state: NO-GO for closing the phase as it stood**, because of FQG-01 alone. Nothing found
called for rolling anything back. The reasoning is in section 12.

**Verdict after the correction of FQG-01: GO WITH ACCEPTED LIMITATIONS** (section 14). The correction is merged,
published and verified live in Chromium, Firefox and WebKit on Linux, with and without reduced motion. A real Safari
remains NOT VERIFIED; the owner's check there (section 13) is a separate piece of evidence about a separate
environment.

**Final verdict, 13 December 2026: GO WITH ACCEPTED LIMITATIONS** (section 15). FQG-02 and FQG-11 are corrected,
merged, published and verified; no finding above Low remains open from this gate. The limitations accepted are the
Low and Cosmetic findings FQG-03 to FQG-10, the open issues listed in section 15, and the areas that are still NOT
VERIFIED: a real Safari, real phones and tablets, screen readers and field data.

## 2. Method and environment

| | |
|---|---|
| Machine | Linux container of the audit session (4 cores); three git worktrees of the three commits above, each built with `npm run build` and served by the repository's `tests/browser/server.mjs` on its own port |
| Dependencies | `package.json` and `package-lock.json` are identical in the three commits; nothing was installed into the repository |
| Chromium | 158.0.8127.88 (headless), the container's own, as the project's tests use it |
| Firefox | 157.0 (Playwright build `firefox-1555`), installed outside the repository for this audit only |
| WebKit | 27.2 (Playwright build `webkit-2370`), installed outside the repository for this audit only. **This is the WebKit engine on Linux, not Safari.** Nothing here is a verification in a real Safari |
| Playwright | 1.64.1, the repository's |
| Production | https://stivencatalyst.com, read on 11 December 2026, 10:24 UTC (`last-modified` 08:59:44 GMT) |

The audit scripts live outside the repository and are not part of this pull request. Each result below names what
was run. Where a number comes from a CI run, the run is named.

Three things could not be done, and are marked NOT VERIFIED where they matter:

- **Field data (CrUX).** PageSpeed Insights answered `429 Quota exceeded` on both attempts (anonymous daily quota).
  Whether Chrome has field data for this site is not known. No analytics was installed.
- **Real devices and real Safari.** None is available here. Section 13 is the checklist for the owner.
- **Screen readers.** Not tested.

## 3. Before and after

| | Baseline `3409bbaa` | Audited `93519e4f` |
|---|---|---|
| HTML pages built | 1178 | 1181 (the Library, in three languages) |
| Addresses in the sitemap | 1161 | 1164 |
| Addresses removed | – | **0** |
| Canonical, hreflang, title or robots changed on an existing page | – | **0 of 1178** |
| Links in the header of the homepage | 31 | 19 |
| Primary places in the menu | 7 (Homepage, Start here, Writing, Tools, CV, Publications, About) | 4 (Start here, Library, Tools, About); the brand leads home |
| Pages reachable from each homepage by links, and the deepest | 1173, 3 clicks | 1176, 3 clicks |
| Pages one click further from home | – | 5 per language (Challenges, the three magazine archives, the book *Njeriu i Urtë*) |
| Literal storage keys in the source / `sc-` names | 12 / 82 | 12 / 82, the same lists |
| Cookies set, outside requests on load | 0, 0 | 0, 0 |
| CSP directives (script hashes aside) | 4 forms | the same 4 forms |
| Interface keys, German and Albanian | 8038 each | 8068 each, no key in one language only |
| Unit tests on `main` | 1555 | 1587 |
| Browser tests on `main` | 324 (17.8 min, run 47735245020) | 1026 (38.3 min, run 48741178109) |
| SEO audit | – | 0 errors, 0 warnings |

**Editorial and technical changes, kept apart.** Between the baseline and the audited state 95 files changed
(+3907 −428).

- *Editorial:* 33 Markdown files (+137 −117): 24 essay files, that is 8 essays in three languages, and 9 records
  that go with them. All of them are in PR #449 and PR #450, that is before the secondary baseline. From `e48aa6a7` to the audited state no
  editorial file changed; the only Markdown file touched is `BRAND.md` (+3 −1), which now describes the hero and
  the signature.
- *Technical:* styles 8 files (+542 −112), scripts 9 files (+581 −98), templates 17 files (+259 −76), interface
  strings 2 files (+62 −2), tests 23 files (+2317 −21), the workflow 1 file (+4 −1: the job limit, 35 → 50 minutes).

Merged in this phase, in order: #449, #450, #452, #453, #455, #456, #457, #460, #459, #463, #465, #468, #469.

## 4. Results of the twelve areas

| # | Area | Status | In one line |
|---|---|---|---|
| 1 | Navigation and information architecture | **PARTIAL** | Every destination kept and reachable; FQG-01 (corrected since, section 14) and FQG-03 in WebKit |
| 2 | Library, Search and My Shelf | **PARTIAL** | Pass in Chromium and Firefox; FQG-02 (search layout shift); FQG-04 in WebKit |
| 3 | Homepage, planets and visual identity | **PASS** | Signature, panels and planets behave the same in three engines |
| 4 | Consistency of English, German and Albanian | **PASS** | Same pages, same keys, right `lang` on every page scanned |
| 5 | Responsive behaviour | **PASS** | No lasting overflow at nine widths; one passing observation (FQG-07) |
| 6 | Accessibility and the keyboard | **FAIL** at the audited state; **PARTIAL** after the correction (section 14) | FQG-01; the automated axe rules and structure checks pass, which is not WCAG conformance; screen readers NOT VERIFIED |
| 7 | Chromium, Firefox and WebKit | **PARTIAL** | 736 of 832 pass in Firefox, 726 of 832 in WebKit; every failure triaged |
| 8 | Performance | **PARTIAL** | Homepages and reading pages level with the baseline; FQG-02; field data NOT VERIFIED |
| 9 | SEO, sitemap, canonical, hreflang | **PASS** | Nothing removed or changed; three pages added |
| 10 | Privacy and local storage | **PARTIAL** | The behaviour checked passes: nothing added by the phase. The wording of the privacy notes (#412) is an open problem |
| 11 | Stability and duration of CI | **PARTIAL** | Green, but the browser step now takes 35–38 minutes on a slow runner |
| 12 | Open issues | – | #467 answered (it predates the phase); the others unchanged |

### Area 1 — Navigation and information architecture

| Check | SHA, environment | Result | Evidence | Existing or regression |
|---|---|---|---|---|
| Every page of the baseline still exists | `3409bbaa` → `93519e4f`, built files | PASS | 0 of 1178 HTML addresses removed; 3 added (`/library.html` in three languages); 1 file added (`/js/library.js`) | – |
| Internal links and assets resolve | `93519e4f`, built files | PASS | Every `href` and `src` of the 1181 pages resolves to a built file. The only 9 unresolved are podcast-app addresses (`podcast://`, `overcast://`, `pktc://`), the same 9 as in the baseline | Existing, intended |
| Destinations dropped from the header are still reachable | both, link graph from `/`, `/de/`, `/sq/` | PASS | No page lost its way in. 5 pages per language are one click further (1 → 2): Challenges, Management Review, Operational Treatise, From the Floor, *Njeriu i Urtë*. Deepest page: 3 clicks in both | Accepted with the approved menu |
| Pages no link leads to | both | PASS | 5 in both, the same: `/404.html`, `/offline.html`, the three "all writing in one file" downloads | Existing, intended |
| Four places, brand leads home, every destination one step away, widths 900–1024, touch tablet | `93519e4f`, CI run 48741178109, Chromium | PASS | `menu.spec.mjs`, 144 tests | – |
| The same in Firefox | `93519e4f`, Firefox 157.0 | PASS | `menu.spec.mjs` 144 of 144 | – |
| The same in WebKit | `93519e4f`, WebKit 27.2 | **FAIL** | 21 of 144 fail: FQG-01 (3), FQG-03 (18) | Regression (PR #457) |

### Area 2 — Library, Search and My Shelf

| Check | SHA, environment | Result | Evidence | Existing or regression |
|---|---|---|---|---|
| Library: formats, field, series, order, address, way back, without scripts, nothing stored | `93519e4f`, CI run 48741178109, Chromium | PASS | `library.spec.mjs` | – |
| The same in Firefox | Firefox 157.0 | PASS | `library.spec.mjs`, no failure | – |
| The same in WebKit | WebKit 27.2 | PARTIAL | 16 failures, all on the way back: FQG-04 | New with the Library (PR #453) |
| Library way back, measured by hand | `93519e4f`, three engines, 3 languages × 2 widths | PASS | The row returns to within 1 px of where it was in 18 of 18 (WebKit: also with the service worker allowed, 6 of 6) | – |
| Search: formats, thirty at a time, address, way back, nothing stored | `93519e4f`, three engines | PASS | `search-formats.spec.mjs` passes in Chromium (CI), Firefox, and WebKit (one timeout under load, passed when run again alone) | – |
| Both books found in every language | `93519e4f`, three engines | PASS | `book-search.spec.mjs`, 36 tests each | – |
| Save to My Shelf, save all work to a file, restore it in an empty browser | `93519e4f`, Chromium (CI), Firefox, WebKit | PASS | `journeys.spec.mjs:156` (in Firefox one timeout under load, passed when run again alone) | – |
| Layout stability of a search opened with a query | both builds, Chromium | **FAIL** | FQG-02 | Existing, made larger |

### Area 3 — Homepage, planets and visual identity

| Check | SHA, environment | Result | Evidence | Existing or regression |
|---|---|---|---|---|
| Signature on a fresh arrival: two animations start and end (0.35 s and 2 s), the class goes, the mark equals the static mark, the field takes text meanwhile | `93519e4f`, three engines, 3 languages × 1440 and 390 px | PASS | 18 of 18 by an own measurement with tolerances. In two cells (German, 390 px, Firefox and WebKit) the headline changed height once during the load: that is the font arriving, not the signature (FQG-05; it happens with reduced motion too) | – |
| Not drawn again on reload or on a link of the site; static under reduced motion | the same | PASS | 0 animation starts in 18 of 18, for each of the three cases | – |
| Nothing stored for it | `93519e4f`, Chromium (CI) | PASS | `mark-signature.spec.mjs`; no new key in the source (area 10) | – |
| Planet panels: the words do not move when a panel opens, changes or closes | `93519e4f`, three engines, 3 languages × 1440, 768, 390 px | PASS | Largest movement 0 px in 27 of 27; Escape closes and the focus returns to the chip | – |
| German headline keeps its lines with and without the display font, 901–1920 px | `93519e4f`, Chromium and Firefox, 6 widths | PASS | 2 lines in both states at every width. In WebKit the font could not be held back by the test, so that state is NOT VERIFIED there | – |
| Planets, moons, motion switch | `93519e4f`, Chromium (CI) | PASS | `planet-panels*.spec.mjs`, `planet-escape.spec.mjs`, `motion.spec.mjs` | – |
| Identity against `BRAND.md` | `93519e4f`, Chromium, screenshots at 1440 and 390 px, opened and looked at | PASS | Logo, wordmark, headline "Management without theatre." with the circled full stop, the four planets and the dark stage are as before; the hero now has the search field and two actions, as approved | – |
| Escape in the search field of the hero closes an open panel | `93519e4f` | Recorded | FQG-08 | Existing |

### Area 4 — English, German and Albanian

| Check | SHA, environment | Result | Evidence |
|---|---|---|---|
| The same pages in each language | `93519e4f`, built files | PASS | 392 pages in German and in Albanian, 397 in English; the 5 only in English are `/404.html`, `/offline.html` and the three download files, as in the baseline |
| The same interface keys | `93519e4f`, `src/_data/de/ui.json`, `src/_data/sq/ui.json` | PASS | 8068 keys each, none in one language only |
| `lang` of the page | `93519e4f`, Chromium, 66 pages | PASS | 0 mismatches |
| hreflang | `93519e4f`, built files | PASS | No hreflang points to a missing page; unchanged on all 1178 baseline pages |
| Menu, Library, Search, hero, signature, panels in each language | `93519e4f`, CI | PASS | Every spec of the phase runs per language |

### Area 5 — Responsive behaviour

| Check | SHA, environment | Result | Evidence | Existing or regression |
|---|---|---|---|---|
| No horizontal overflow at 360, 390, 768, 900, 901, 1024, 1280, 1440, 1920 px | `93519e4f`, Chromium, 22 pages × 3 languages × 9 widths = 594 loads | PASS | 591 loads with none. 3 loads of the Contact page showed 8–32 px, 350 ms after the load; with the fonts ready there is none at any width (FQG-07) | The baseline shows the same on 3 loads |
| No script error | the same 594 loads | PASS | 0 console errors, 0 page errors | – |
| The right menu for the width, 900 / 901 / 920 / 980 / 1024 px | `93519e4f`, CI | PASS | `menu.spec.mjs` | – |
| Library and Search at 360 and 1024 px | `93519e4f`, CI | PASS | `library.spec.mjs:216`, `search-formats.spec.mjs:110` | – |

### Area 6 — Accessibility and the keyboard

| Check | SHA, environment | Result | Evidence | Existing or regression |
|---|---|---|---|---|
| axe-core, WCAG 2.0 and 2.1 A and AA, 13 pages × 3 languages × 2 widths × 2 themes | `93519e4f`, Chromium (CI), Firefox, WebKit | PASS | `a11y-pages.spec.mjs`: no violation in any engine (one timeout in Firefox under load, passed when run again alone) | – |
| One `h1`, one `main`, a skip link, every image with `alt` | `93519e4f`, Chromium, 66 pages | PASS | 0 exceptions | – |
| Search to a result by the keyboard only | `93519e4f`, Chromium (CI), Firefox | PASS | `journeys.spec.mjs:44` | – |
| Tab through the header and into the page | `93519e4f`, WebKit 27.2, reduced motion, 1440 px | **FAIL** | FQG-01 | **Regression** (PR #457) |
| Contrast of the motion control of the hero | `93519e4f`, CI | PASS | `mark-signature.spec.mjs:214`, 4.5:1 or more in every state | – |
| A tool scrolls to its result at once under reduced motion | `93519e4f`, Firefox and WebKit | PARTIAL | FQG-06 | Existing |
| Screen readers | – | **NOT VERIFIED** | Not tested | – |

### Area 7 — Chromium, Firefox and WebKit

The repository's own tests of the phase (15 spec files, unchanged, all six projects) were run in each engine against
the audited build. Then every failure was looked at, and the ones that were exact-equality or timing assumptions were
measured again by hand with a stated tolerance.

| Engine | Tests | Passed | Failed | Product findings among the failures |
|---|---|---|---|---|
| Chromium 158 (CI, run 48741178109, whole suite) | 1026 | 1026 | 0 | – |
| Firefox 157.0 | 832 | 736 | 96 | FQG-05 and FQG-06 (both existing) |
| WebKit 27.2 | 832 | 726 | 106 | FQG-01, FQG-03, FQG-04 (new), FQG-05, FQG-06 (existing) |

Both runs were made with six workers on a four-core machine while another scan was running; a failure by timeout
was therefore run again alone before it was counted.

**Firefox, the 96 failures**

| Tests | Count | What the test expects | What Firefox does | Measured by hand | Conclusion |
|---|---|---|---|---|---|
| `mark-signature` | 36 | The strings `"0deg"` and `0.35` exactly | `"2.27037e-14deg"` and `0.3499999940395355` | Signature passes 6 of 6 | The test, not the page |
| `planet-panels` | 40 | Boxes equal to 0.1 px between two readings | 130.1 against 130.0 and the like | Words move 0 px in 9 of 9 | The test, not the page |
| `headline-fit` | 14 | Chromium's line count in the fallback font, and 0.02 px | 2 lines where Chromium has 3 before the rule; 0.05 px | 2 lines in both font states at 6 widths | The test, not the page |
| `motion:122` | 2 | 270 px of wheel scroll within 120 ms | Reaches it in 76–139 ms | – | Timing of the test |
| `motion:143` | 1 | Smooth scroll is instant under reduced motion | It glides | – | **FQG-06** |
| `journeys`, `a11y-pages` | 3 | – | Timeouts at 30 s under load | Pass when run again alone | Load |

**WebKit, the 106 failures**

| Tests | Count | What happens | Conclusion |
|---|---|---|---|
| `menu:128` | 18 | The little menu stays open after a tap on the page | **FQG-03** |
| `menu:15`, `journeys:44` | 4 | Tab does not reach the lines under a place (light projects, which ask for reduced motion) | **FQG-01** |
| `library:127`, `library:178` | 16 | The row is not in view after the way back | **FQG-04** |
| `mark-signature` | 14 | An extra `animationstart` while the test holds the animation at its first frame; by hand, 2 starts and no replay in 6 of 6 | The test's way of holding the animation |
| `headline-fit` | 37 | `document.fonts.check()` answers true while the font file is held back, so the test cannot set up its "late" and "never" states (36); one timeout | The fallback state is NOT VERIFIED in WebKit |
| `motion:122` | 6 | 270 px of wheel scroll takes 158–180 ms, not 120 | Timing of the test |
| `motion:143` | 3 | Smooth scroll glides under reduced motion | **FQG-06** |
| `planet-panels` | 4 | 0.1 px rounding, as in Firefox; by hand 0 px in 9 of 9 | The test, not the page |
| `home-hero`, `search-formats` | 3 | Timeouts under load; pass when run again alone | Load |
| `audit-journeys:91` | 1 | A team-sync test of the tools, picked up by its file name; its stand-in for the sync server is refused by WebKit | Outside this gate; not assessed |

### Area 8 — Performance

See section 6. Status PARTIAL: the homepages, an essay, the Writing page and the Tools page are level with the
baseline in LCP, layout shift, weight and number of requests; FQG-02 is the exception; field data is NOT VERIFIED.

### Area 9 — SEO

See section 9. PASS.

### Area 10 — Privacy and local storage

See section 9. PARTIAL. What was checked is behaviour, and it passes: the phase added no storage key, cookie or
outside request, and left the Content-Security-Policy directives as they were. That is not a statement that the
site's privacy notes are accurate: #412 is open, and team sync and the reader's own sharing were not exercised in
this gate.

### Area 11 — CI

See section 10. PARTIAL.

### Area 12 — Open issues

See section 11.

## 5. Regression register

Everything found, in one list. "Regression" means the baseline does not show it.

| ID | Severity | Finding | Where | Existing or regression | Status of the evidence |
|---|---|---|---|---|---|
| **FQG-01** (#472) | **High** | With reduced motion, Tab cannot go past a place of the menu that has lines under it. The focus falls to the page and the next Tab starts at the skip link again, so Tab alone never reaches Tools, About, the languages, My Shelf, Search, the theme or the page. Shift+Tab and the skip link still work; the lines under the places cannot be reached by the keyboard at all. Two of their pages, Writing (`/writing.html`) and the CV page (`/cv.html`), are linked from nowhere but the header, in any language, so in this setting the keyboard cannot open them from the site | WebKit 27.2, widths above 900 px, every page (the header is shared). Not at phone width | **Regression** (the menu of PR #457). Baseline and secondary baseline: focus never lost | Reproduced 3 of 3 pages on the audited build, 0 of 4 on the two baselines. Real Safari NOT VERIFIED. **Corrected** in PR #474 and verified live (section 14) |
| **FQG-02** (#473) | **Medium** | A search opened with `?q=` paints the footer and the "browse" line in the first screen, then moves them away when the results are drawn: one layout shift of 0.28–0.52 (before: 0.15–0.23). The field and the results themselves do not move. Without a query the shift is 0 | Search, three languages, Chromium | Existing; **larger since the compact field** (PR #455), because more of the footer is in the first screen | Measured 3 of 3 runs, identical values |
| **FQG-03** | Low | On a touch tablet in landscape, a tap on the text of the page does not close a little menu that was opened by a tap. It closes on a tap on another place, or by going somewhere. Chromium and Firefox close it | WebKit 27.2 with touch, 1024 px | **Regression** (PR #457: the touch behaviour is new) | Reproduced; real iPad NOT VERIFIED |
| **FQG-04** | Low | The Library's way back can end several hundred pixels from the row when the page above it changes height after the return (WebKit has no scroll anchoring). Seen only while the test intercepts requests: 3 of 4 with interception, 0 of 4 without; the repository's own test fails there 16 times. Search's way back passes | WebKit 27.2 | New with the Library (PR #453) | Partly reproduced; real Safari NOT VERIFIED |
| **FQG-05** | Low | German homepage at 900 px and below: the headline has two lines in the fallback font and three once the display font arrives, so what is under it moves down by 35 px (360), 38 px (390) or 77 px (768). PR 08 corrected the same effect above 900 px only, as its scope said | Firefox 157 and WebKit 27.2 on this machine's fallback font; not in Chromium; English and Albanian not affected | **Existing**: identical in the baseline | Measured on both builds. The fallback font of a real phone differs: NOT VERIFIED there |
| **FQG-06** | Low | Under reduced motion a tool that brings its result into view still glides there in Firefox and WebKit; Chromium makes it instant by itself | Tools (`scrollIntoView({ behavior: "smooth" })`) | **Existing**: tool code, untouched by the phase | `motion.spec.mjs:143` fails in both engines |
| **FQG-07** | Cosmetic | The Contact headline is 3–32 px wider than the screen for a moment at 768–900 px, before the display font arrives. None once the fonts are in | Contact, three languages | **Existing**: the baseline shows it as well | Seen in 3 of 594 loads; 0 of 42 with the fonts ready |
| **FQG-08** | Low | Escape pressed in the search field of the hero closes an open planet panel, because the field is inside the hero | Homepage | Existing behaviour of the hero; recorded at the audit of PR #469 and left as it is | Verified on production before PR #469 |
| **FQG-09** | Low | Homepage, phone with the processor slowed four times: blocking time 1211–1255 ms before, 1510–1694 ms now in English; German and Albanian overlap (684–1532 against 963–1279; 1445–1773 against 1079–1997) | Homepage, Chromium, lab | Not established: three runs each, the spread is as large as the difference | PARTIAL. Not a measurement of INP |
| **FQG-10** | Low | Five destinations per language are one click further from the homepage (section 4, area 1) | Menu | Accepted with the approved menu | Measured |
| **FQG-11** | Medium | CI: the browser step takes 35–38 minutes on a slow runner against 22–25 locally, under a job limit of 50; the Pages deployment passed its own 10-minute limit once | Workflow | Process risk, see section 10 | Measured from the runs |

Recorded before this gate and unchanged by the phase: #412 (Medium, wording of the privacy notes), #451 (Low, one
timeout of the Shift Handover test), #454 (Low and Cosmetic, Library observations), #458 (Low, test duration), #467
(Low, see section 11).

Not a finding: the 96 and 106 failing tests in Firefox and WebKit are mostly the tests' own exact-equality and timing
assumptions (section 4, area 7). Whether to make those tests portable is a separate decision; nothing was changed.

## 6. Performance report

Laboratory measurements, Chromium 158, the two builds served by the same local server on the same machine, cold
cache, service worker blocked, three runs each, median shown.

- *Phone:* 390 × 844, processor slowed four times, network 1.6 Mbit/s down with 150 ms latency.
- *Desktop:* 1440 × 900, no throttling.
- *Weight:* the local server does not compress. "gzip" is each text response compressed with gzip level 6 by the
  script, as an estimate of what production sends (production does send gzip).
- **TBT is the blocking time of long tasks after the first paint in the laboratory. It is not INP, and INP was not
  measured.**

**Phone**

| Page | Build | FCP ms | LCP ms | CLS | TBT ms | gzip kB | Requests |
|---|---|---|---|---|---|---|---|
| `/` | baseline | 2328 | 2328 | 0 | 1213 | 147 | 20 |
| `/` | audited | 2260 | 2260 | 0 | 1539 | 147 | 20 |
| `/de/` | baseline | 2268 | 2268 | 0 | 987 | 154 | 20 |
| `/de/` | audited | 2296 | 2296 | 0 | 787 | 155 | 20 |
| `/sq/` | baseline | 2280 | 2280 | 0 | 1270 | 149 | 20 |
| `/sq/` | audited | 2232 | 2232 | 0 | 1589 | 150 | 20 |
| `/search.html?q=handover` | baseline | 1516 | 2680 | **0.227** | 2241 | 496 | 11 |
| `/search.html?q=handover` | audited | 1580 | 1580 | **0.518** | 2372 | 407 | 10 |
| `/tools.html` | baseline | 2780 | 3336 | 0 | 37 | 218 | 16 |
| `/tools.html` | audited | 2752 | 3328 | 0 | 182 | 220 | 16 |
| `/writing.html` | baseline | 1540 | 2196 | 0 | 0 | 160 | 10 |
| `/writing.html` | audited | 1556 | 2248 | 0 | 0 | 162 | 10 |
| `/insights/61-resellers/` | baseline | 1680 | 1680 | 0 | 0 | 103 | 17 |
| `/insights/61-resellers/` | audited | 1740 | 1740 | 0 | 0 | 103 | 17 |
| `/library.html` | audited (new) | 2684 | 2684 | 0 | 0 | 159 | 15 |

**Desktop**

| Page | Build | LCP ms | CLS | TBT ms | gzip kB | Requests |
|---|---|---|---|---|---|---|
| `/` | baseline / audited | 328 / 320 | 0 / 0 | 0 / 0 | 147 / 147 | 20 / 20 |
| `/de/` | baseline / audited | 340 / 284 | **0.053 / 0** | 0 / 0 | 154 / 155 | 20 / 20 |
| `/sq/` | baseline / audited | 316 / 304 | 0 / 0 | 0 / 0 | 149 / 150 | 20 / 20 |
| `/search.html?q=handover` | baseline / audited | 152 / 80 | **0.150 / 0.277** | 0 / 313 | 496 / 407 | 11 / 10 |
| `/tools.html` | baseline / audited | 324 / 292 | 0 / 0 | 0 / 0 | 362 / 364 | 24 / 24 |
| `/writing.html` | baseline / audited | 148 / 136 | 0 / 0 | 0 / 0 | 160 / 162 | 10 / 10 |
| `/insights/61-resellers/` | baseline / audited | 132 / 152 | 0.004 / 0 | 0 / 0 | 84 / 85 | 16 / 16 |
| `/library.html` | audited (new) | 132 | 0.007 | 0 | 144 | 15 |

What the numbers say:

- **Homepages:** first paint, LCP, weight and requests are level. The signature and the search field cost about 1 kB.
- **German homepage on a desktop:** the layout shift of 0.053 is gone (PR 08).
- **Search with a query:** LCP is about a second earlier on the phone (2680 → 1580 ms) and the page is 89 kB
  lighter, but the layout shift roughly doubled. This is FQG-02.
- **TBT on the homepage** is dominated by the planets and varies from run to run by more than the difference between
  the builds (FQG-09). No conclusion is drawn from it.
- **Field data:** NOT VERIFIED (section 2).

## 7. Accessibility report

**This is not a statement of WCAG conformance.** axe-core tests the part of the success criteria that a program can
test, on the 13 pages it was given. Conformance also needs what no program checks here: a person with a screen
reader, the keyboard on every page, zoom and reflow, and judgement of names and alternatives. FQG-01 is itself a
keyboard failure that axe did not and could not report.

| | Result |
|---|---|
| axe-core, its rules tagged WCAG 2.0/2.1 A and AA, in Chromium, Firefox and WebKit | PASS: no violation of those automated rules (13 pages × 3 languages × 2 widths × 2 themes) |
| Structure on 66 pages: one `h1`, one `main`, skip link, `alt`, `lang` | PASS |
| Keyboard in Chromium and Firefox: menu, little menus, Escape, focus return, Library, search to a result, planet panels | PASS (the specs of the phase) |
| Keyboard in WebKit without reduced motion | PASS: Tab walks the places and the lines under them in order |
| Keyboard in WebKit with reduced motion | **FAIL: FQG-01** at the audited state; PASS after PR #474 (section 14) |
| Reduced motion: the signature gives way; the motion switch stops the planets | PASS in three engines |
| Reduced motion: a tool scrolling to its result | PARTIAL: FQG-06 (existing, Firefox and WebKit) |
| Contrast of the hero's motion control, both themes, every state | PASS (4.5:1 or more) |
| Screen readers (VoiceOver, NVDA, TalkBack) | **NOT VERIFIED** |
| Real Safari, real touch devices | **NOT VERIFIED** |

**FQG-01 in detail.** WebKit 27.2, `prefers-reduced-motion: reduce`, 1440 px. Pressing Tab from the top of `/`,
`/de/library.html` and `/sq/tools.html`:

- audited build: skip link → brand → Start here → Library → *the page itself* → skip link → … In 45 presses the
  focus was lost 9 times, reached 3 controls of the header, and never reached the page;
- baseline and secondary baseline, same pages, same setting: the focus was never lost, 30 controls of the header
  were reached, and the page was reached;
- audited build without reduced motion: never lost; the places and their lines come in order.

The cause as it was understood at the audit, then a plausible one and since shown by experiment (section 14): under reduced motion the stylesheet removes every transition of the little menu, so
it is hidden in the instant the focus leaves its place, which is before WebKit has settled on the next element; the
other engines choose the next element first. With motion allowed, the menu's own 0.25 s delay hides this. Ways
round it today: the skip link followed by Enter reaches the page, and Shift+Tab walks the header backwards; the
lines under the places stay out of reach of the keyboard. Publications, Downloads, Projects and Contact have another
link in the footer; Writing and the CV page have none outside the header on any page of the site (checked on all 397
English pages), so in this setting they can be opened only by typing the address.

## 8. Cross-browser matrix

| Journey | Chromium 158 | Firefox 157.0 | WebKit 27.2 (not Safari) |
|---|---|---|---|
| Menu: four places, brand home, widths | PASS | PASS | PASS without reduced motion; **FAIL with it (FQG-01)** |
| Little menus on a touch tablet | PASS | PASS | **PARTIAL (FQG-03)** |
| Library: filters, field, address, without scripts | PASS | PASS | PASS |
| Library: way back | PASS | PASS | **PARTIAL (FQG-04)** |
| Search: formats, all results, address, way back | PASS | PASS | PASS |
| Books in the search | PASS | PASS | PASS |
| My Shelf: save, export, restore | PASS | PASS | PASS |
| Hero: search field and two ways in | PASS | PASS | PASS |
| Signature: fresh arrival, no replay, reduced motion | PASS | PASS | PASS |
| Planet panels: words do not move, keyboard, Escape | PASS | PASS | PASS |
| German headline, display font present and absent, above 900 px | PASS | PASS | Present: PASS. Absent: NOT VERIFIED |
| German headline at 900 px and below while the font arrives | PASS | **PARTIAL (FQG-05)** | **PARTIAL (FQG-05)** |
| axe, automated rules tagged WCAG A and AA | PASS | PASS | PASS |
| Nothing leaves the site | PASS | PASS | PASS |

## 9. SEO and privacy verification

**SEO**

| Check | Result | Evidence |
|---|---|---|
| Addresses of the baseline kept, in the build | PASS | 0 of 1178 HTML files removed. A comparison of built files; live, only the 1164 addresses of the sitemap were requested (below) |
| Canonical on existing pages | PASS | 0 changed; every indexable page has one that points to itself |
| hreflang on existing pages | PASS | 0 changed; none points to a missing page |
| Titles and robots rules on existing pages | PASS | 0 changed |
| Sitemap, in the build | PASS | 1164 addresses, each of them a file of the build of `93519e4f`; 0 removed, 3 added (the Library). This is a check of built files, not of the live site |
| Sitemap, live over HTTP | PASS | The sitemap served by production on 11 December 2026, 12:41 UTC, lists 1164 addresses; each was requested once and **1164 of 1164 answered 200**, none redirected. The other pages of the site (17 intended exclusions, redirects, feeds) were not requested live |
| The repository's SEO audit on the audited build | PASS | 1181 pages, 1164 indexable, 17 intended exclusions, **0 errors, 0 warnings** |
| Production is the audited build | PASS | 14 files compared with the local build of `93519e4f` by checksum, all identical: the three homepages, the Library, Search, `script.js`, `js/cosmos.js`, `js/library.js`, `js/search.js`, the two stylesheets, the sitemap, `robots.txt`, `sw.js` |

**Privacy and storage**

Every PASS below is about the behaviour named in its row, on the pages and builds named. None of them is a statement
about the privacy of the site as a whole.

| Check | Result | Evidence |
|---|---|---|
| Storage keys | PASS | The 12 literal keys and the 82 `sc-` names of the source are the same lists in both commits |
| Storage written on a first visit | PASS | `sc-seen-writing`, `sc-seen-publications` (local) and `sc-persist-asked` (session), the same in both builds, on 594 and 567 loads |
| Cookies | PASS | None set; no use of `document.cookie` in the source of either commit |
| Outside requests on load | PASS | None on 594 loads of the audited build (22 pages × 3 languages × 9 widths) |
| Search sends nothing outside; no analytics | PASS | `no-analytics.spec.mjs` in three engines |
| Library and Search store nothing | PASS | `library.spec.mjs:251`, `search-formats.spec.mjs:110` |
| The signature stores nothing | PASS | `mark-signature.spec.mjs:53`, last assertion (Chromium, CI) |
| Content-Security-Policy | PASS | The four directive forms are identical once the script hashes are set aside; the one hash that changed belongs to the inline script of the page head |
| Wording of the privacy notes on the tools (#412) | **Open**, existing | "Nothing is sent or uploaded" stands on 50 English tool pages in both builds, while team sync and the reader's own sharing do send work. Not changed by the phase and not corrected here |
| Team sync, sharing and work files | NOT VERIFIED | Outside this gate: the tools were not exercised |

## 10. CI reliability

108 runs of "Build and deploy" from 6 to 11 December 2026.

| | Pull requests | `main` |
|---|---|---|
| Runs | 79 | 28 |
| Success | 73 | 27 |
| Failure | 3 | 1 |
| Cancelled | 3 | 0 |
| Needed a second attempt | 4 | 1 |
| Wall time of first-attempt successes: shortest / median / longest | 15.1 / 21.4 / 60.7 min | 16.9 / 23.9 / 47.5 min |

- **The four failures:** `97e7fedf` (#457) and `abad2505` (#465) were new tests that loaded too many pages inside
  one 30 s test; each was split, with every assertion kept. `154fa986` on `main` was two tests failing after the
  merge of #455, corrected by #456. `58c47388`, on the Library branch, was not looked at again in this gate.
- **The three cancellations:** `fe10f337` (#459), where both attempts passed the old 35-minute job limit; #460
  raised it to 50 and split `book-search`. The other two are on the branch of #450 and were not looked at again.
- **Growth.** Browser tests on `main`: 324 at the baseline, 1026 now. On the last three builds of `main` the browser
  step took 35.1, 37.5 and 38.3 minutes and the job 41.6, 43.9 and 44.7 minutes, against 22–25 minutes for the same
  tests locally. The margin under the 50-minute limit is five to eight minutes on a slow runner.
- **Deployment.** On `93519e4f` the Pages deployment stayed in "syncing files" past its own 10-minute limit and
  was cancelled; the one permitted re-run of that job alone succeeded. Seen once.
- **Open:** #458 (duration) and #451 (one timeout of the Shift Handover test, cause not known, not seen again in
  these runs).

Status PARTIAL: CI is green and its failures were real and explained, but the next few dozen browser tests will
reach the limit on a slow runner. As decided at the audit of PR 08, the limit is not to be raised again without a
separate proposal on dividing or trimming the suite. This gate adds no test.

## 11. Remaining issues

| Issue | What this gate found | Class |
|---|---|---|
| **#467** hero words move in one frame while the page is still being parsed | **It predates the modernization.** 800 loads per page and build with eight pages loading at once, at 900, 901 and 1024 px: the pattern (a shift of the hero's words while the document is still loading) appeared on the baseline in 4 loads of `/` and 11 of `/de/`, and on the audited build in 3 of `/` and 6 of `/de/`. Sizes 0.006–0.100 before, 0.014–0.074 now. Rare, and only under load | Low, existing |
| **#412** privacy notes say "Nothing is sent or uploaded" | Unchanged: 50 English tool pages in both builds | Medium, existing, outside the phase |
| **#451** Shift Handover transfer timed out once | Not seen again in 108 runs; cause still not known | Low, existing |
| **#454** Library observations (share button over list rows, German digraphs, undated entries) | Unchanged. Its fourth point, other browsers, is answered by this gate | Low and Cosmetic |
| **#458** duration of `book-search` and of the suite | The split holds (36 tests, longest 17 s in CI): Low. The duration of the suite as a whole is FQG-11: Medium | Low (the test); Medium (FQG-11) |
| Escape in the hero's search field | FQG-08, left as decided | Low |
| Animated scroll on the way back from a search result (noted after #456) | Not measured again in this gate | Low, recorded |

## 12. Known limitations and the verdict

**Known limitations of this audit**

1. WebKit on Linux is not Safari. FQG-01, FQG-03 and FQG-04 are engine findings until someone sees them, or does
   not, in a real Safari.
2. No real phone, tablet or screen reader.
3. Field data availability remains NOT VERIFIED. PageSpeed Insights returned a quota error. No analytics was installed.
4. The Firefox and WebKit runs cover the 15 spec files of the phase, not the tool suites.
5. Laboratory performance is three runs per cell on a shared machine; differences under about 10 % are not findings.
6. The fallback fonts of this machine are not those of a phone; FQG-05 and FQG-07 depend on them.
7. In WebKit the state "display font absent" could not be set up, so the German headline is verified there only
   with the font present.

**Final release verdict: NO-GO for closing the phase as it stands.**

- The reason is one finding, FQG-01: a regression that takes Tab navigation of the header away from keyboard users
  in WebKit who ask for reduced motion. It is confined (one engine, one setting, widths above 900 px), it has two
  ways round it, and it is not confirmed in a real Safari. It is still a keyboard failure introduced by this phase,
  and a quality gate should not pass that as a limitation without a decision.
- Nothing else stands in the way. FQG-02 and FQG-11 are Medium: the first is older than the phase and the second is
  a risk of the CI process, not a defect of the site. FQG-03 to FQG-10 are Low or Cosmetic.
  Every guarantee the phase was given holds where it was checked: addresses, SEO, storage keys, cookies, outside
  requests, languages and identity. The wording of the privacy notes (#412) is open, as it was before the phase.
- **No rollback is suggested.** The live site is the audited build and is sound in Chromium and Firefox.

What changes the verdict to **GO WITH ACCEPTED LIMITATIONS**: a focused correction of FQG-01 in its own small pull
request, verified in WebKit with and without reduced motion and in the two other engines.

The check in a real Safari (section 13, step 3) is kept apart from that, because the two environments are not the
same thing:

- *WebKit 27.2 on Linux* (Playwright's build) is where FQG-01 was measured. That result stands for that build,
  whatever Safari does. It is not a statement about every browser that uses this engine: other builds, versions and
  platforms were not tested and may differ.
- *Safari on a Mac or an iPad* has not been tested. If the Tab key walks the whole header there with "Reduce motion"
  on, that narrows who is affected; it does not show the Linux result to be an artefact, and it does not replace the
  correction. If it fails there too, the finding reaches far more readers and its severity stands confirmed.

The limitations that would then be accepted are FQG-02 to FQG-11, the open issues of section 11, and the three
NOT VERIFIED items (screen readers, real devices, field data). FQG-02 is the one worth its own small proposal next.

Nothing was corrected in this audit, and nothing here is to be merged without independent audit and the owner's
approval.

## 13. Manual checklist for the owner

About fifteen minutes, on https://stivencatalyst.com. A computer and a real phone; an iPad if there is one.

**Computer (any browser)**

1. Open the homepage from a bookmark or by typing the address. The point of the full stop appears, the ring draws
   itself around it, and it settles in about two seconds. Reload: it is simply there, not drawn again.
2. The menu shows Start here, Library, Tools, About. The logo leads home. Under Library: Writing, Publications,
   Downloads. Under Tools: the four families and the CV. Under About: Projects and Contact.

**Safari on a Mac — a separate check of the keyboard in the menu (FQG-01 was measured in WebKit on Linux, not here)**

3. System Settings → Accessibility → Display (or Motion) → turn on **Reduce motion**. In Safari → Settings → Advanced, turn on
   **Press Tab to highlight each item on a webpage**. Open the homepage and press Tab again and again.
   - *Expected:* Start here, Library, then Writing, Publications, Downloads, then Tools and its lines, About and
     its lines, the languages, My Shelf, Search, the theme, then the page.
   - *What FQG-01 looked like in WebKit on Linux before its correction:* after Library the highlight disappears and
     the next Tab starts again at "Skip to content". If Safari does this now, note it, and whether Writing (under
     Library) and the CV (under Tools) can be reached at all. Whatever Safari shows is a result about Safari; it
     neither confirms nor cancels the Linux measurement.
   Then turn Reduce motion off and try once more: it should walk through.

**Phone**

4. Homepage: the headline, the search field and the two buttons fit the screen; nothing scrolls sideways.
5. In German (`/de/`), reload a few times and watch the headline while the page appears: does the text under it
   jump down once? (FQG-05)
6. Type a word in the search field of the homepage and search. Open a result, go back: the same list, at the same
   place. Watch the bottom of the screen as the results appear: the footer shows for a moment and moves away
   (FQG-02).
7. Library: choose a format, scroll down, open a piece, go back: the same filter and the same place (FQG-04 if not).
8. Tap a planet: its panel opens under the planets and the headline does not move. Tap a moon: its tool opens.
9. Open an essay and read to the end: comfortable size, nothing cut off, the share button over no text you need.

**iPad in landscape, if there is one**

10. Tap Library in the menu: the little menu opens. Tap on the text of the page: does it close? (FQG-03 if it
    stays.) Tap Library twice: the Library opens.

**Screen reader, if there is time (VoiceOver on the phone)**

11. Swipe through the homepage header and the first screen: every control has a name, and the headline is read as
    one heading. This is NOT VERIFIED until done.

## 14. After the gate: the correction of FQG-01

Added on 12 December 2026. Nothing in sections 1 to 13 was re-measured except where this section says so.

| | |
|---|---|
| Pull request | #474, closes #472 |
| Audited and merged commit | `7a1f38a5ca5a491b51da8e0c7f043e2caa630664`, approved by the independent audit and the owner |
| `main` after the merge | `4031db30548f8c95911ddb7ff171e1dcfc856757` |
| Files | `src/script.js` (+7/−1), `src/css/01-foundation.css` (+8/−2) and the generated `src/styles.css`, `tests/browser/menu-focus.spec.mjs` (new) |

**Cause, shown by experiment in WebKit 27.2 on the audited build.** A little menu is shown by `:focus-within` and
hidden by `visibility`. Between one line and the next, `:focus-within` lets go for an instant. Under reduced motion
there is no transition, so the menu is hidden in that instant and the next line is gone when WebKit looks for it.
With the build as it was: 8 focus losses. With motion allowed: 0. With a hide delay kept under reduced motion: 0
losses but lines skipped, which is a mask and was not used. Never hiding by `visibility`: 0 losses, 23 stops.

**Correction.** The script marks a place for as long as the focus is inside it and un-marks it only when the focus
goes elsewhere; the styles show the menu for that mark as for `:focus-within`. No transition, delay or animation was
added, the menu's structure and look are unchanged, and without scripts `:focus-within` remains.

| Check | Environment | Status | Evidence |
|---|---|---|---|
| Tab forward and Shift+Tab back through the header, Escape with return of the focus, Enter on a line | `7a1f38a5` build against the audited build; Chromium 158, Firefox 157.0, WebKit 27.2; with and without reduced motion; EN, DE, SQ; dark and light | PASS | WebKit, reduced motion: 9 focus losses before, 0 after, 23 header stops, `main` reached. Every other cell: 0 before and after |
| The repository's menu tests, unchanged, plus the new one (216) | Same build, three engines | PASS in Chromium and Firefox (216 of 216); PARTIAL in WebKit (198 of 216) | The 18 WebKit failures are FQG-03, at the same line as before the change; `menu.spec.mjs:15`, which failed 3 times in WebKit at the audit, passes |
| CI on the merged commit and on `main` | `7a1f38a5` (run 48791737216), `4031db30` (run 48989385858) | PASS | 1587 unit tests, 1098 browser tests, first attempt both times; deploy success |
| The live site serves the corrected files | https://stivencatalyst.com, 12 Dec 2026 | PASS | `script.js` and `styles.css` identical (md5) to the build of `4031db30` |
| The same keyboard walk on the live site | Chromium 158, Firefox 157.0, WebKit 27.2; with and without reduced motion; EN, DE, SQ; 1440 px | PASS | 18 of 18: 0 focus losses, the six lines under the places reached, `main` reached, Escape and Enter as expected, 0 page errors. Before the deploy the same check showed the defect in WebKit with reduced motion in all three languages |
| Real Safari (macOS, iPadOS), an iPad with a keyboard, screen readers | – | **NOT VERIFIED** | Section 13 |

The new test runs in Chromium, the only engine of the project's CI. There it fails without the correction on the
missing mark, not on a lost focus: the loss itself is WebKit behaviour and is shown only by the measurements above,
made in the audit environment.

**What this changes in the report.** Area 6 goes from FAIL to PARTIAL (screen readers, real devices and a real
Safari remain NOT VERIFIED; the axe rules are not WCAG conformance). Area 1 stays PARTIAL for FQG-03. In the
cross-browser matrix the menu row for WebKit with reduced motion passes; FQG-03 stays.

**CI since the gate (FQG-11).** With 1098 browser tests the `build` job took 46 min 23 s on PR #474 and 41 min 50 s
on `main`, of a limit of 50. A proposal to run the browser tests in parallel shards, with no test removed and no
limit raised, is with the audit (#458); nothing of it is implemented.

**Final release verdict after the correction: GO WITH ACCEPTED LIMITATIONS.**

The limitations accepted with it:

- **FQG-02** (Medium, #473): layout shift on a search opened with a query. A proposal is with the audit; not
  corrected.
- **FQG-11** (Medium, #458): the duration of the browser suite in CI. A proposal is with the audit; not corrected.
- **FQG-03 to FQG-10** (Low and Cosmetic), as recorded in section 5, for prioritised maintenance.
- **#412**: the wording of the privacy notes, for its own limited pull request.
- **NOT VERIFIED:** a real Safari, real phones and tablets, screen readers, field data (CrUX).

Nothing here is to be merged without independent audit and the owner's approval.

## 15. Final update: FQG-11, FQG-02, the Library test, and the final verdict

Added on 13 December 2026. Nothing in sections 1 to 14 was re-measured except where this section says so. Each
change below went through the same path: its own pull request, CI on the exact commit, independent audit, the
owner's approval, merge at the audited commit, and verification on `main` and on the live site.

### 15.1 FQG-11 — the browser suite in parallel shards (#475, closes #458)

| | |
|---|---|
| Audited and merged commit | `fadfad57bd993846669afa3deace31cb60f21f8b` |
| `main` after the merge | `71e103ed277d33e310f816d46dcb98b2fcc64e6e` |
| Files | `.github/workflows/deploy.yml`, `scripts/ci-browser-tests.mjs` (new). No test, assertion, retry, test timeout or production file |

The site is built once (`site`, 15 minutes), the browser tests run as four shards (25 minutes each, none stops the
others), and the required check `build` (10 minutes) passes only if `site` and every shard succeeded, every test of
the suite ran exactly once, and the packed site matches its checksums. The deployment follows `build` on `main`
only, as before. The check's name, the permissions and the branch rules are unchanged.

| Check | Status | Evidence |
|---|---|---|
| Every test runs exactly once, by identity (project, file and line, title) | PASS | The gate compares the list of the whole suite with the lists of the four shards and fails on a missing, doubled or unknown test. Run 49001243805: "ran exactly once: 1098" |
| A failed, cancelled or skipped shard blocks the gate and the deployment | PASS | Four real runs: all shards failing (48999730873), one shard failing (49003759233), `site` failing with the shards skipped (49003632992), a cancel during the shards (49005484989). `build` failed and `deploy` did not run in each |
| The same on `main` itself | PASS | Run 49009414468, attempt 1: one test failed in shard 3 (see 15.3), `build` failed, `deploy` skipped. Attempt 2, the single permitted re-run of that shard only: 274 passed, "ran exactly once: 1098", "7437 files, each as built", deployment success |
| Integrity of the built site from the build to the deployment | PASS | `site.tar` is checked against the checksum passed as a job output, and each file against its own, by every shard and by the gate |
| Re-run of one job | PASS | Shard 4 alone re-run on a green run: artifact found, checksum correct, gate passed again. Not exercised after the artifact's one day of retention |
| Published files against checksums | PARTIAL | 7435 of 7437 live files identical to a **local** build of `71e103ed`; `media/.gitkeep` is not published, as intended; `sitemap.xml` has the same 1167 lines in another order. The artifact's own list could not be read: its storage host is not reachable from the audit environment |
| Live smoke check | PASS | EN, DE, SQ at 1440 and 390 px, Chromium: home, Library, search, Tools; no error, no overflow |

Time, with the same 1098 tests: one job took 41–46 minutes of a limit of 50 before; the sharded runs took 17–22
minutes from start to gate, the longest shard job 15 min 45 s of its 25. The runner time, summed over the jobs, is about the same as before (about
42 minutes in each of the two runs added up: 49001243805 and 49120621612), and the run keeps an artifact of about
819 MB for one day. The artifact's size and the uneven size of the shards (shard 3 is the heaviest) were accepted by
the audit as non-blocking observations.

### 15.2 FQG-02 — the search holds its place (#477, closes #473)

| | |
|---|---|
| Audited and merged commit | `cb6fab6d6773d44980dab4bd5387ebec58f242f5` |
| `main` after the merge | `582b0f13e06e053cbc30fc4eb18c2ec89000d06e` |
| Files | `src/css/03-search-start-contact.css` and the generated `src/styles.css` (one rule), `tests/browser/search-stability.spec.mjs` (new, 96 tests). `src/js/search.js` unchanged |

The search page fills the first screen at least (`min-height: 100svh`), so the footer is not in view to be pushed
away when the list arrives. Nothing is hidden and no script was changed.

A first variant also hid the line "Or browse" while the answer loaded. It reached the same layout shift but, on the
slow phone profile, made that line — the page's largest element — paint at about 6.5 s in part of the loads. The
audit held it; it was withdrawn and is not on `main`.

| Check | Environment | Status | Evidence |
|---|---|---|---|
| Layout shift, built pages | Chromium, lab; EN, DE, SQ; 390, 768, 1440 px; many results, one result, nothing found, no question, index 1.5 s late; fast, and a slow phone at 390 px; 5 loads per cell, 60 cells, no other load on the machine | PASS | Largest value 0.054 (before: 0.518). Many results: 0.054 / 0.026 / 0.017 at 390 / 768 / 1440 px (before: 0.518 / 0.376 / 0.277–0.312). Identical in all five loads of every cell |
| LCP, same cells | Same | PASS | Medians 52–92 ms on the fast profile and 1560–1600 ms on the slow phone, against 52–92 and 1560–1616 on `main` |
| The line "Or browse" and its links are there with a late, refused or missing index, after a cleared or changed question, and without scripts | New tests, six projects, three languages | PASS | 96 of 96; 27 of the 96 fail on a build of `main` |
| Formats, order, "Show more", books, the address, the way back | The existing search tests, unchanged | PASS | In CI, and 186 of 186 for the three search specs in Firefox 157.0 and in WebKit 27.2 on Linux |
| CI on the merged commit and on `main` | Runs 49023913306 and 49120621612 | PASS | 1587 unit tests, 1194 browser tests, each exactly once, first attempt both times; deployment success |
| The live site | https://stivencatalyst.com, 13 Dec 2026, Chromium; EN, DE, SQ at 1440, 768, 390 px | PASS | 9 of 9. Layout shift 0.017 / 0.026 / 0.054 (the same script before the deployment: 0.277–0.312 / 0.376 / 0.518); formats, "Show more", a result far down and the way back to the same list and place (0 px); no error. `styles.css` identical to the build, `search.js` identical to the one before |
| Layout shift and LCP in Firefox, WebKit, a real Safari, on real devices, in the field | – | **NOT VERIFIED** | Those engines do not report layout shifts. Field data availability remains NOT VERIFIED. PageSpeed Insights returned a quota error. No analytics was installed. |

The visible change: on a search with few results the footer starts below the first screen.

### 15.3 The Library way-back test (#478, for #476)

On the first run of `main` after #475, one browser test failed: `library.spec.mjs:178`, with
`page.goBack: Protocol error (Page.getNavigationHistory): Not attached to an active page`. The same error had
appeared once before, in the CI of #459. Neither commit touched the Library or the test.

- **The cause is not proven.** The error was not reproduced in 450 runs under load, nor in 48 replays with the next
  page held back. It is not classified as a runner fault.
- A replay did show a weakness of the test: its last step clicked a book and went back at once, and when the click
  had not taken the page anywhere yet, the final assertion was made on the Library page that never left.
- **What #478 does** (one test file, +7/−1, audited at `4d419f14`, merged with `main` as `d0931508`): the step waits
  for the book's address, goes back, and asserts that the address is the Library again and that the collection
  closed by hand is closed. Every earlier assertion is kept; no retry, no timeout.

This is **test hardening, not a proven elimination of the protocol error.** If the error returns, #476 is where it
is recorded.

| Check | Status | Evidence |
|---|---|---|
| The changed spec, three times in six projects, Chromium | PASS | 432 of 432 |
| CI on the audited commit and on the combined state with `main` | PASS | Runs 49025478427 (1098 browser tests) and 49122850157 (1194), first attempt both |
| `main` after the merge | PASS | Run 49124621191 on `83bc7659`, first attempt: 1587 unit tests, 1194 browser tests, each exactly once; deployment success. No published file changes |
| Firefox, WebKit | **NOT VERIFIED** | Not run for this change |

### 15.4 Status of the findings of this gate

| ID | Severity | Status on 13 December 2026 |
|---|---|---|
| FQG-01 | High | **Corrected** (#474), verified live in three engines on Linux. Real Safari NOT VERIFIED |
| FQG-02 | Medium | **Corrected** (#477), verified live in Chromium |
| FQG-11 | Medium | **Corrected** (#475), verified on `main` |
| FQG-03 to FQG-10 | Low, Cosmetic | Open, unchanged; in the maintenance register below |

### 15.5 Maintenance register

Planned maintenance, in the order suggested. Nothing here blocks the closing of the phase; each item wants its own
small pull request and audit.

| Priority | Item | Class | Why this place |
|---|---|---|---|
| 1 | **#412** — the privacy notes of the tool pages say "Nothing is sent or uploaded", which team sync and sharing contradict | Medium, existing; a maintenance finding outside the completed modernization scope | A statement to readers that is not accurate; a limited change of wording |
| 2 | **FQG-03** — on a touch tablet in WebKit a tap on the page does not close a little menu opened by a tap | Low, regression of the phase | The one regression of the phase that is still open; needs a look in a real Safari first |
| 3 | **#476** — the Library protocol error, cause not proven | Low, process | It stopped a deployment once; watch for a return after #478 |
| 4 | **FQG-05** — German headline at 900 px and below re-wraps when the display font arrives | Low, existing | The same effect PR 08 corrected above 900 px |
| 5 | **FQG-04** — the Library's way back in WebKit can end away from the row | Low | Seen only with request interception; confirm in a real Safari before any change |
| 6 | **FQG-06** — tools still glide to their result under reduced motion in Firefox and WebKit | Low, existing | Tool code, outside the phase |
| 7 | **#451** — one timeout of the Shift Handover test, cause open | Low, existing | Its own investigation |
| 8 | **#467** — hero words can move in one frame under load | Low, existing | Rare; predates the phase |
| 9 | **FQG-09** — blocking time of the homepage on a slow phone | Low, not established | Needs a better measurement before any work |
| 10 | **#454**, **FQG-07**, **FQG-08**, **FQG-10**, the animated scroll on the way back from a search result | Low and Cosmetic | Recorded; FQG-08 and FQG-10 are accepted behaviour |
| – | The portability of the tests that fail in Firefox and WebKit for their own exact-equality and timing assumptions (section 4, area 7) | Process | A separate decision; nothing was changed |
| – | The branch `claude/ci-shards-proof` (fault injection used to prove the gate, never a pull request) | Housekeeping | Holds nothing needed; the audit environment is not permitted to delete branches, so the owner deletes it |

### 15.6 Known limitations, unchanged

1. WebKit on Linux is not Safari. No real Safari (macOS, iPadOS) was used at any point.
2. No real phone or tablet, and no screen reader. The owner's checklist of section 13 is still to be done.
3. Field data availability remains NOT VERIFIED. PageSpeed Insights returned a quota error. No analytics was installed. Every
   performance figure is a laboratory value from Chromium.
4. The Firefox and WebKit runs cover the spec files of the phase and of the corrections, not the tool suites.
5. The axe rules that pass are not a statement of WCAG conformance.
6. The live sitemap check is HTTP status; the build comparison of addresses is a separate check (section 9).
7. For FQG-11, the published files were compared with a local build of the same commit, not with the CI artifact's
   own checksum list.
8. The cause of the Library protocol error (#476) and of the Shift Handover timeout (#451) is not known.

### 15.7 Final release verdict

**GO WITH ACCEPTED LIMITATIONS.**

- Every finding of this gate above Low is corrected, merged at its audited commit, published and verified: FQG-01
  (High), FQG-02 and FQG-11 (Medium).
- The guarantees given to the phase hold where they were checked: every address, canonical address, hreflang set,
  title and robots rule of the baseline; no new storage key, cookie or outside request; the same
  Content-Security-Policy; three languages with the same pages; the original identity.
- What is accepted with this verdict: FQG-03 to FQG-10, the issues of the maintenance register, and the areas that
  remain NOT VERIFIED — a real Safari, real phones and tablets, screen readers, field data.
- No rollback is suggested and none was needed at any point.

The modernization phase ends with the approval and merge of this report. Everything in 15.5 moves to planned
maintenance. This document changes no code and is not to be merged without independent audit and the owner's
approval.
