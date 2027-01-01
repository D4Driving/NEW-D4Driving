# D4Driving — Franchise Integration Plan
_Last updated: 26 December 2026_

> **This is the build history** — what was done, when, and why. For a quick
> orientation at the start of a session, read `CLAUDE.md` instead: it is one
> page and covers where everything lives, what is in flight, and the rules.
> Business strategy, pricing and design docs are in the private
> `D4Driving/d4driving-ops` repo. See §16.

## Context

Robert (D4Driving founder) is expanding by taking on a franchisee named **Rakesh Kumar**.
Rakesh operates under the D4Driving brand, covering the same areas and test centres
(Peterborough, Grantham, Kettering). Students book through d4driving.co.uk.
Payments are handled separately — each instructor manages their own Stripe account.

---

## Agreed Decisions

| Topic | Decision |
|---|---|
| Brand | Rakesh operates under D4Driving brand |
| Area | Same coverage — Peterborough, Grantham, Kettering |
| Payments | Rakesh handles his own (separate Stripe) |
| Revenue split | Handled privately between Robert and Rakesh |
| Booking pages | Robert: Cal.com embed on index.html · Rakesh: separate `rakesh.d4driving.html` |
| Instructor selector | Two-card selector on index.html — Robert card (embed), Rakesh card (→ his page) |
| Student source | Rakesh brings some; Robert provides a few per month via website |
| Site presence | Rakesh on index.html (About + booking selector) and his own dedicated page |
| Booking platform | Cal.com — separate free accounts: `cal.com/d4driving` (Robert), `cal.com/rakesh-d4driving` (Rakesh) |

---

## Files Created / Modified

### New Files

| File | Purpose |
|---|---|
| `rakesh.d4driving.html` | Rakesh's dedicated booking page — bio, car, 5 session types, 4 block packages |
| `mock-test.html` | Free Mock Test signup page — form, consent, 4 YouTube videos |
| `mock-test-consent.html` | Print-ready consent & terms document |
| `Rakesh.webp` | Rakesh's photo (pencil sketch portrait) |
| `VW_Golf.webp` | Photo of Rakesh's white VW Golf |

### Modified Files

| File | Changes |
|---|---|
| `index.html` | Rakesh about section, two-card instructor selector, fleet updated (3 cars), hero copy, 21K+ subscriber count, Free Mock Test nav + hero button, availability window 30→45 days |
| `.github/workflows/blog-sync.yml` | `DAYS_AHEAD` 30→45, `MAX_SLOTS` 20→30 |

---

## 1. Cal.com Setup — ✅ Complete

- Robert: `cal.com/d4driving` (existing, unchanged)
- Rakesh: `cal.com/rakesh-d4driving` (set up by Robert/Rakesh)

**Rakesh's event type URLs** (current as of Aug 2026 — slugs were changed by Rakesh, the originals 404):

| Session | Price | URL |
|---|---|---|
| Assessment, 90 min (new students, once) | £45 | `cal.com/rakesh-d4driving/1.5-hrs-assessment-lesson-manual` |
| 1-hr Lesson | £42 | `cal.com/rakesh-d4driving/1-hour-driving-tuition-manual-car` |
| 1.5-hr Lesson | £60 | `cal.com/rakesh-d4driving/1.5-hrs.-driving-lesson-manual` (note the dot in "hrs.") |
| 2-hr Lesson | £80 | `cal.com/rakesh-d4driving/2-hours-driving-lesson` |
| Test Prep ×3 locations | £160 | Sold via **Stripe links**, not Cal.com — see section 12 |

**Robert's test prep event types:** `cal.com/d4driving/peterborough-test-preparation`, `/grantham-test-preparation`, `/kettering-test-preparation`

---

## 2. Booking Section (`index.html`) — ✅ Complete

Two-card instructor selector added above Robert's Cal.com embed:

- **Robert card** (active/highlighted) — Toyota Aygo X · Manual & Toyota Yaris Cross · Auto — shows "↓ Calendar below", triggers the existing Cal.com embed
- **Rakesh card** — VW Golf · Manual — links to `rakesh.d4driving.html`

---

## 3. About / Instructor Section (`index.html`) — ✅ Complete

- Robert's existing "Hi, I'm Robert" section unchanged
- Rakesh's section added directly below — slate badge "Also on the Team", bio, 5 bullet checks, "Book with Rakesh →" button → `rakesh.d4driving.html`
- Rakesh bio written and approved by Robert
- Badge: 18+ Months Teaching (slate colour)

---

## 4. `rakesh.d4driving.html` — ✅ Complete

> ⚠️ Prices below are the **original June 2026 build**. Superseded by the 1 Aug 2026 rollout (section 11) — semi-intensive dropped, 5hr block added, test prep in 3 locations. Current prices: §11 and `D4Driving_Pricing_Update_July2026.md`.

**Sections:**

1. **Header** — dark slate, pills: Peterborough / VW Golf · Manual / working hours / 5-month availability window
2. **About Rakesh** — photo (`Rakesh.webp`), 18+ month badge, bio, 5 ADI checks
3. **His Car** — `VW_Golf.webp`, car spec grid, pills: Dual Controls / Manual / White / 72-plate
4. **Featured session** — dark slate card: Peterborough Test Prep · 4 hrs · £150 · "Book Test Prep →"
5. **Individual sessions** — 4-column grid: Assessment, Standard 1hr, Extended 1.5hr (Most Popular), Long 2hr
6. **Block packages** — 4 cards: 10hr £380 / 15hr £540 (Most Popular) / 20hr £720 / Semi-intensive 21.5hr £800
7. **Availability note** — slate section, "View All Available Slots →" → `cal.com/rakesh-d4driving`

---

## 5. Fleet Section (`index.html`) — ✅ Complete

- Grid updated from 2 → 3 columns (responsive: 3 → 2 → 1)
- Heading: "Modern Tuition Vehicles"
- Added VW Golf card (Rakesh's car)
- Coverage eyebrow: "Where My Students Pass" → "Where Our Students Pass"
- Hero copy: "Brand-new Toyota dual-control cars" → "Modern dual-controlled cars"

---

## 6. Free Mock Test — ✅ Complete

- `mock-test.html` — standalone page with form (Formspree endpoint `mwvzyrzz`), 4 YouTube video embeds, how-it-works section
- `mock-test-consent.html` — print-ready 8-section consent document
- Nav link added (desktop + mobile burger): "🎯 Free Mock Test" in red
- Hero button added alongside "Free Starter Pack": "🎯 FREE Mock Test — Peterborough"

---

## 7. Availability System (`blog-sync.yml` + `index.html`) — ✅ Complete

- `DAYS_AHEAD` changed: 30 → **45**
- `MAX_SLOTS` changed: 20 → **30**
- Fallback messages in `index.html` updated: "30 days" → "45 days"
- Root issue (empty slots) resolved: Google Calendar made **public** → Action re-triggered → slots now showing ✅
- Current `availability.json`: 18 slots, generated 31 May 2026 16:59 UTC

---

## 8. Rakesh's Payments & Contact — ✅ Complete (June 2026)

- Stripe payment links live on `rakesh.d4driving.html` for all 4 block packages:
  10hr £380 · 15hr £540 · 20hr £720 · Semi-intensive £800
- Rakesh's phone/WhatsApp (07590 719888) on his page in all 3 locations

---

## 9. Legal Pages — ✅ Complete (June 2026)

- `terms.html` — T&Cs v2.0, all 19 clauses, Formspree electronic acceptance form (`form_type: terms_acceptance`), PDF download
- `privacy.html` — Privacy Policy v1.0, all 10 sections, retention table, GDPR rights cards, ICO callout
- T&C + Privacy links in footers of all pages
- Stripe: T&C URL + Privacy URL set at account level; "Require T&C acceptance" enabled on payment links

---

## 10. SEO / GEO Round — ✅ Complete (4 July 2026)

- `sitemap.xml` (111 URLs) + `robots.txt` — sitemap auto-regenerated hourly by `blog-sync.yml` (new Step 3)
- **Canonical domain is non-www** (`d4driving.co.uk`) — www 301-redirects on GitHub Pages; all machine-readable URLs (sitemap, robots, schema) use non-www
- Sitemap submitted to Google Search Console — Success
- Structured data on `index.html`: `DrivingSchool` schema with `AggregateRating` (5.0, 33 reviews) + `FAQPage` schema (8 Q&As)
- FAQ section (`#faq`) — 8 accordion Q&As; linked from nav, mobile menu, footer
- Sticky mobile "Book Now" bar — appears after hero scrolls out, hides while booking section is on screen
- Hero stats updated: 25k+ YouTube subs · 430+ local passes · 83% first-time pass rate (new stat)
- Reviews section expanded 3 → 6 Google reviews
- Schema phone corrected to mobile (07872 347686)

---

## 11. Pricing Rollout — ✅ Complete (1 August 2026)

Full detail in `D4Driving_Pricing_Update_July2026.md`. Both pages live with new prices, all Stripe/Cal.com links swapped, old links deactivated, FB announcement posted. Rakesh's structure differs deliberately: no semi-intensive, and test prep in all 3 locations sold via Stripe (Robert's test prep books through Cal.com).

---

## 12. PWA, Analytics & Competitor Monitoring — ✅ Complete (2 August 2026)

**Progressive Web App activated.** `manifest.json` and `sw.js` had existed in the repo since May but were never linked from any page, so the site was never actually installable. Now wired into index, rakesh, mock-test and both templates: SW registration, install button in the footer (`#pwa-install`) with an iOS Add-to-Home-Screen tip, plus favicons which had been missing site-wide. Two fixes made in passing — the service worker would have permanently cached `availability.json` (now network-first for all `.json`), and the cache version was bumped to `d4driving-v3`. **Bump this version on significant site changes** so returning visitors get fresh assets. There is no native app; "install the D4Driving app" in the YouTube videos refers to this.

**Cloudflare Web Analytics** (cookieless, free, token in `index.html`). Snippet sits before `</body>` on all 132 pages including the templates, so new articles inherit it. **No cookie consent banner is required** because it sets no cookies and does not track individuals — `privacy.html` §4, §5 and §9.3 document this. Limitation: pageviews only, no custom event tracking — booking conversion figures come from Cal.com and Stripe dashboards. YouTube video descriptions carry `?utm_source=youtube`; the canonical tags added on 1 Aug prevent those tagged URLs being indexed as duplicates.

**Competitor Watch agent.** Weekly cloud routine (Mondays 07:00 UTC) monitoring 20+ Peterborough driving schools, writing dated reports to the private repo `D4Driving/intelligence-report`. Needs a cloud environment with **Full** network access — the default "Trusted" level blocks outbound fetches. Baseline finding: market runs £35–44/hr, D4Driving's £37/hr block floor is the most competitive among quality schools, and no local competitor has EV positioning.

**Daily Doc Catch-up agent** (added 3 Aug 2026). Nightly cloud routine (~9pm UK) that reads the day's commits and appends a plain-English summary to `CHANGELOG.md`. It is a **backstop only** — the docs are normally updated during the working session. It ignores the hourly `D4Driving-Bot` sync commits, writes nothing at all on quiet days, and is restricted to `CHANGELOG.md` alone: it must never edit this plan doc or any site file. Entries it marks with ⚠ are work not yet reflected here and should be folded in.

---

## 13. Polish Landing Page — ✅ Live 3 August 2026 (proofread and approved by Robert)

`nauka-jazdy-peterborough.html` — a Polish-language landing page. Robert speaks Polish and serves Peterborough's large Polish community, but the website never mentioned it. No local competitor advertises Polish (one advertises Romanian), and unlike pricing or pass-rate claims a rival cannot copy this without employing a Polish speaker.

**Audience (confirmed by Robert):** primarily **parents** unfamiliar with the UK licensing system, and Polish adults who want to learn to drive here. Polish teenagers in Peterborough generally speak better English than Polish, so the student-facing content is a short practical block, not half the page.

**Structure:** first-person Polish hero ("Jestem Polakiem. Uczę jazdy tutaj od 2017 roku.") → proof strip → **five-step explanation of how to get a UK licence** (provisional, theory, lessons, practical, full licence) which is the page's spine → split panel, "Dla rodziców" (weighted) and "Pierwsza lekcja" (short) → prices → real Google reviews left in English for verifiability → eight-question Polish FAQ → booking CTA.

**Claims discipline:** DVLA/DVSA fees are *not* stated, only linked to gov.uk, so the page cannot go stale or mislead. D4Driving's own prices are stated because they are product truth.

**SEO:** reciprocal `hreflang` (pl / en-GB / x-default) on both this page and `index.html`, self-canonical, Polish `FAQPage` JSON-LD, `og:locale pl_PL`, sitemap priority 0.9, and a language switch (nav pill above 1140px, mobile menu and footer at every width).

**Status:** Polish proofread and approved by Robert. Remaining is promotion only — Search Console submission, Peterborough Polish Facebook groups, and possible Polish-language blog content. It routes to Robert only; Rakesh's languages are not established.

---

## 14. Booking Notice & Nav Changes — ✅ 3 August 2026

**48-hour minimum notice.** The advertised availability list no longer shows anything sooner than 48 hours out (`LEAD_HOURS` in `blog-sync.yml`, rolling and rounded up to the next whole hour). Tested across weekday, Friday-evening, Saturday and Sunday starts — the Friday case correctly rolls past the closed Sunday to Monday morning. **Cal.com's own "Minimum Notice" has been set to 48h by Robert**, so the website and the booking system now agree; these are two separate systems and must be kept in step if either changes.

**Nav simplified.** The red "Book Online" CTA was removed from the navigation bar on all pages (it appeared under four labels: "Book Online", "Book Now", "Book with Rakesh", "Umów lekcję"). Booking remains available via the hero CTA, price cards, mobile sticky bar, mobile menu and footer. A 🇵🇱 language switch now sits in the bar at every width, sized to a 44px touch target; it falls back to the letters "PL" on platforms without flag glyphs.

---

## 15. Soro Decommissioned — ✅ 20 August 2026

Soro was cancelled (cost). Everything that depended on it has been removed.

**Homepage "Driving Tips" section.** It was the last component still wired to the feed, and it had two faults: its cards linked to `article.html?i=N` — **a file that never existed in the repo, so every card 404'd** — and when the feed didn't respond the grid sat on "Loading articles…", collapsing the section so anchor links appeared to land in the wrong place. It now reads `articles.json` from this repo (125 entries, real article URLs), generated by `tools/gen-articles.js` from `blog.html`. Re-run that script by hand if articles ever change.

**Anchor offset.** Separately, every in-page anchor scrolled section headings underneath the 68px fixed nav. `scroll-padding-top: 88px` added to the six pages with a fixed nav.

**The hourly Action.** `blog-sync.yml` fetched the cancelled feed and regenerated `blog.html` plus every article page each hour — which also meant **any manual edit to an article was overwritten within the hour**. That step is removed. The workflow is renamed **"Availability & Sitemap Sync"** (same file path, so run history is preserved) and now does only availability + sitemap. This also closes a real risk: availability generation ran in the *same job*, so when the feed finally went dark the failure would have stopped live availability slots updating. The commit step now stages `availability.json` and `sitemap.xml` explicitly rather than `git add .`.

**Article pages are now fully static and hand-maintained.** Nothing regenerates them.

---

## 16. Documentation Consolidated — ✅ 20 August 2026

Work on this site was spread across enough places that it had started costing
real money: a fix was built from scratch in August that a forgotten branch had
already solved, better. The cause was not missing documentation — it was that
nothing was read *automatically* at the start of a session.

**`CLAUDE.md` at the repo root** is the fix. It is loaded every session without
being asked for, so it is deliberately kept to about a page: where each document
lives, what work is in flight, the standing rules, and the handful of gotchas
that have actually bitten (non-www canonical, the mobile menu's `backdrop-filter`
trap, case-sensitive Pages hosting, the hourly Action's push races). Anything
longer belongs elsewhere — length is what makes an auto-read file get skimmed.

**One private repo for everything internal.** `D4Driving/intelligence-report`
was renamed **`D4Driving/d4driving-ops`** and now holds:

| Path | What moved in |
|---|---|
| `product/` | PRODUCT.md, DESIGN.md, Design_Critique_2026-05-03.md |
| `business/` | Pricing update (+PDF), Launch Kit, Project Instructions |
| `plans/`, `specs/`, `LESSON-LEDGER-STATE.md` | Absorbed from the separate `D4Driving-internal-docs` repo |
| `competitors.md`, `reports/` | Unchanged, so the weekly routine kept working |

Seven of those documents had been gitignored out of this public repo and were
therefore **in no version control at all** — no history, and nothing if the
machine were lost. They now have both.

The nested `docs/superpowers/` checkout inside this repo's working tree is gone.
It was the hazard behind the `git add -A` accident that staged a private repo
into a public commit; its contents live in the ops repo instead.

**Both cloud routines repointed.** The weekly competitor watch now targets the
renamed repo and stages explicit paths instead of `git add -A`, since the repo
holds unrelated documents now. The nightly doc catch-up additionally reconciles
`CLAUDE.md` — it may retire an In-flight row when work demonstrably lands, and
otherwise flags staleness rather than editing.

**Branches tidied.** `blog-decouple-from-soro` deleted (fully merged); local-only
`master` deleted (a May commit superseded by main — identical photo, and it still
said 16,000 subscribers). `lesson-credit-ledger` left alone; it is live work.

**One incidental fix.** A real, unverified UK mobile number was serving as the
`e.g.` value in the ledger schema docs. Replaced with Ofcom's reserved fiction
range (`+447700900123`). It remains in the old `D4Driving-internal-docs` history,
which is private and can be left, or the repo deleted outright — Robert's call.

---

## 17. Availability Feed Went Stale — ✅ 28 August 2026

**Symptom:** Robert noticed the Next Available Slots section was not refreshing.

**Root cause: GitHub stopped firing the hourly schedule.** The workflow itself
was healthy the whole time — every run green, and a manual dispatch finished in
10 seconds. The trigger was the problem. The cron sat on `0 * * * *`, and GitHub
documents `schedule` as best-effort with **the start of every hour** as its
highest-load window; runs there get delayed or dropped. The decay was sharp:

| Date | Runs |
|---|---|
| 15–25 Aug | 23/day (hourly, correct) |
| 26 Aug | 17 |
| 27 Aug | 3 |
| 28 Aug | 1 |

Nothing in the repo changed to cause it — there were no non-bot commits between
24 and 28 August. It was not the 20 August rewiring, which ran cleanly for five
days afterwards.

**What it actually cost.** Not a blank section — confident wrong answers. The
manual re-run removed three slots (4, 11 and 15 September) that were already
booked. The site had advertised them as free for 11½ hours, under a pulsing
"Available" badge and the words "pulled live from Robert's diary".

**Fixes:**

- **`blog-sync.yml`** — cron moved to `23 * * * *`, off the contended slot.
- **Staleness is now declared.** Past 3 hours the timestamp turns red and a
  banner reads "These times were last checked N hours ago, so some may already
  be taken." Under 3 hours nothing changes. GitHub can still drop runs; this
  makes that visible rather than silent, which is the part that actually
  protects students. Durations also read as "11 hours" now, not "688 min".
- **Day-grouping bug.** Slots were grouped by *weekday name*, so a second
  Friday was filed under the first Friday's heading — 19 slots were rendering
  beneath 16 headings, with 11 Sep sitting under "Friday, 4 Sep". Now keyed on
  the calendar date.
- **Service worker.** The network-first rule for `.json` tested the whole URL,
  but the page requests `availability.json?t=<timestamp>`, which does not end in
  `.json`. The rule never matched, so those requests took the cache-first path
  and wrote a **new, permanently-retained cache entry on every page view**. Now
  tests the pathname; cache bumped to `v5` to purge what accumulated.
- **Deleted `blank.yml`**, the stock "Hello, world!" starter workflow, which
  fired a runner job on every push — including all ~23 daily bot commits.

### Working hours were being applied in the wrong timezone

Found while confirming the feed was accurate. The hours are declared `9-19`, but
GitHub runners are UTC and `setHours()`/`getDay()` resolve against the process
timezone — so every summer the window silently became **10:00-20:00 BST**. The
9am hour was invisible to the slot finder, and the calendar shows **24 lessons
starting at 9am** over the next 45 days, so it is prime time. Saturdays shifted
the same way, advertising 5-6pm past the 17:00 finish.

Fixed by pinning `TZ: Europe/London` on the job, which also handles the GMT/BST
switch instead of being right for half the year. Slot dates are no longer
labelled from `toISOString()` either — that is UTC, so a run during the
00:00-01:00 BST hour would have dated slots to the previous day.

Separately, the declared hours did not match reality: `end: 19` means the last
lesson *finishes* at 7pm, so a 7pm start could never be advertised — yet the
calendar had 15 of them. Robert confirmed his actual hours on 28 Aug 2026:
**weekdays 9am-8pm, Saturdays 10am-5pm**. Weekdays widened to `end: 20`;
Saturday already matched.

Verified live: earliest offered start moved from 10:00 to **09:00**, and the
site now shows a 9 Oct slot at 9:00am-12:30pm that the old window could not see.

**Still unproven at time of writing:** the new cron had not yet fired. GitHub's
scheduling is not observable from outside, so moving off `:00` is the documented
lever, not a guarantee. The staleness banner exists precisely because it may
not be enough.

---

## 18. Availability Moved to Cal.com — ✅ 29 August 2026

**The cron fix from §17 did not work.** Three days of data: still ~3 runs/day
against an hourly cron, gaps of 5–18h, and GitHub ignoring the requested minute
entirely (runs landed at :06, :11, :28, :49). `created_at` == `run_started_at`
on every run, so the runs are never *created*, not queued and delayed. Not a
quota — the repo is public, so Actions minutes are unlimited. Every run that
does fire succeeds. No cron expression will fix this.

**Cal.com is also the better source.** Its public `slots/getSchedule` endpoint
needs no auth and returns Robert's real bookable slots, already accounting for
his buffers, minimum notice and Cal.com schedule. Deriving free gaps from the
raw Google Calendar only approximates that — it was advertising 28 Sep and
6 Oct, which Cal.com has no bookable slot for at all. Students would have
clicked through to nothing.

**Cal.com sends no CORS headers** (verified: 204, no `access-control-allow-origin`),
so the page cannot call it directly. `tools/availability-worker.js` is a
Cloudflare Worker that fetches it server-side and re-serves it with CORS, in the
same shape `availability.json` already uses. It merges consecutive bookable
start times into blocks (08:00, 09:00, 10:00 → one 08:00–11:00 block), so the
existing card design is unchanged.

Fetching per page load means the section is always live and GitHub's scheduler
stops mattering.

**Live.** Worker deployed by Robert at
`https://fancy-dream-5431.fancy-surf-7864.workers.dev/`, wired up via
`AVAIL_LIVE_URL` in `index.html`.

Verified end to end: the page fetches only the Worker, reports "Updated just
now", and the two phantom days (28 Sep, 6 Oct) that Cal.com will not book are
gone. Forcing the Worker to fail falls back to `availability.json` and still
renders every slot, so an outage degrades to slightly-stale rather than to
nothing.

`blog-sync.yml` still runs — it generates the sitemap, and `availability.json`
is now the fallback source. Its unreliable schedule no longer matters, because
nothing time-critical depends on it.

---

## 19. Slot Cards Book Directly on Cal.com — ✅ 29 August 2026

Tapping a slot opened WhatsApp, so every booking needed Robert in the loop.
The cards now lead with **Book this slot** into Cal.com, which takes the booking
and the payment; **or message Robert** stays underneath for anyone who would
rather talk first — Robert's call, so nobody hits a payment wall with no
alternative.

**Two link shapes, because the cards show ranges.** A card covering a single
hour deep-links straight to the booking form with that time locked in
(`?month=&date=&slot=`). A card covering several hours links to that day's time
picker instead (`?month=&date=`) — a card reading "9:00am–1:00pm" covers four
bookable hours, and sending someone to a fixed 9am form would contradict it.
Verified live: the 25 Sep "1:00pm–3:00pm" card lands on a picker offering
exactly 1:00pm and 2:00pm.

**New students.** Slots are computed for the 1-hour lesson (£42), which is the
wrong product for someone who has never driven — they need the 90-minute
assessment (£45). The site cannot know which is which, so the footer now points
them there rather than silently selling the wrong thing.

### 1 hour and 1.5 hours, via a duration toggle

Cal.com slots each duration against its **own** interval, so the times genuinely
differ — on 16 Sep the 1-hour slot is 11:00 but the 1.5-hour is 10:30. They
cannot share a card. Rather than put a second button on every card (they are
already tall), the page shows a duration toggle above the grid and swaps the
whole list; switching re-renders from data already fetched, with no second
request.

1.5 hours fits on **11 of the 12 days** that have any availability, so it was
worth surfacing rather than leaving people to find it on Cal.com. The 2-hour
lesson fits on 6 days — add `2-hrs-driving-lesson` to `DURATIONS` in the Worker
to offer it too.

The Worker fetches both durations in parallel and returns them as `options`,
keeping the flat `slots` array as the 1-hour list so the fallback file and any
cached older page keep working. The page synthesises a single 1-hour option
when `options` is absent, and hides the toggle when there is only one choice —
so the page change was safe to ship before the Worker was redeployed.

Prices are deliberately **not** shown on the cards. Cal.com charges £42 and £60
and displays that at the point of booking; repeating it on the site would be a
second source of truth to drift.

**Accessibility.** "Book this slot" repeats on all 13 cards, so each link
carries an `aria-label` naming its real date and time; the button is a 44px
touch target with a visible focus ring.

---

## 20. 2-Hour Lessons, and Rakesh's Availability — ✅ 29 August 2026

**Robert now offers 1, 1.5 and 2 hours.** The 2-hour lesson fits on 6 of the
next 45 days, so it earns its place in the toggle.

**The Worker serves either instructor.** Durations are per-instructor because
the two Cal.com accounts use different slugs — Rakesh renamed his, and his
1.5-hour one contains a literal dot (`1.5-hrs.-driving-lesson-manual`). It takes
an `?instructor=` param, defaults to Robert so the existing call keeps working,
and echoes the account back so the page builds booking URLs against the right
one. Both accounts also have a 90-minute assessment event, deliberately kept out
of the duration list — different product, linked separately.

**Rakesh got a different treatment, deliberately.** His Cal.com returns
09:00–18:00 free on **38 of the next 45 days** — the only busy time in five
weeks is a 12:00–13:00 gap on two Mondays. Rendering that the way Robert's page
does would have been 30 near-identical all-day rows, which reads as an empty
diary rather than as availability, and sits badly next to Robert's 13 fragmented
blocks. Worth revisiting if his Cal.com is ever connected to a fuller diary.

So his panel carries one honest line instead — *"Rakesh can next take a lesson
on Monday 31 August, with openings on 38 of the next 45 days"* — above the
booking-page link that was already there. His page already has four priced
lesson cards linking into Cal.com, so a grid would have duplicated them.

To make that claim accurate, the Worker returns `daysAvailable` counted BEFORE
the 30-block cap, rather than a number that reflects how much we happen to
render. The line is hidden unless the fetch succeeds, so a Worker outage costs
nothing — the static copy stands on its own.

**Softened same day, once Robert confirmed why the diary looked empty:** Rakesh
also takes bookings through the **Total Drive app**, and those never reach
Cal.com. So the feed is a reliable signal that he has room, but not proof that
any particular slot is free — naming a date, or counting open days, was a
promise it could not keep, and a student could have booked a slot already
filled elsewhere.

The feed now only picks which soft phrasing to use — *"space within the next
few days"* when the earliest slot is inside a week, *"availability over the
coming weeks"* otherwise — and the line always sends people to WhatsApp to
confirm. It still hides entirely when he has nothing free or the Worker is
unreachable.

This keeps the genuinely useful part (he has room, and Robert's next slot is
weeks out) without asserting a slot is bookable. `daysAvailable` stays in the
Worker — unused by the page now, but the honest number if a future page wants
it.

---

## 21. Subscriber Count Raised to 32,000+ — ✅ 29 August 2026

The channel passed 32K, so the site's 25,000+ was understating it. Replaced
across **128 files / 257 occurrences**: every article page carries it twice (the
author bio and the newsletter box), plus `index.html` in four places and
`mock-test.html`'s og:description.

Two traps worth knowing. The hero stat is written `25<span>k+</span>`, so a
search for "25,000" misses it entirely. And `article-template.html` had to be
updated too, or the next generated article would have reintroduced the old
number. Both are noted in `CLAUDE.md`.

Done as a byte-level replace so the files kept their existing line endings —
the diff is 257 insertions and 257 deletions with nothing else touched.

---

## 22. Homepage Reordered — ✅ 1 September 2026

Robert reordered the page around price and availability first, proof second,
who-and-what third.

| # | Section | | # | Section |
|---|---|---|---|---|
| 1 | Hero | | 8 | Meet Our Instructors |
| 2 | Status bar | | 9 | Rakesh (separate block) |
| 3 | Lesson Prices | | 10 | Peterborough & Beyond |
| 4 | Next Available Slots | | 11 | Recent Passes |
| 5 | Choose Your Instructor | | 12 | YouTube |
| 6 | Google Reviews | | 13 | Driving Tips |
| 7 | Tuition Vehicles | | 14 | Theory promo, FAQ, Contact |

**Hero buttons:** Earliest Availability (primary red, → availability), See
Prices, Book Online, Call. The **AI receptionist number is retired** — it
appeared exactly once on the whole site, in the button this replaced. The hero
now calls Robert's mobile, matching the `tel:07872347686` format used in the
other 394 places.

**Method.** The file was split on its `<!-- ═══ NAME ═══ -->` markers and
verified to reassemble **byte-identically** before anything moved, so only the
order changed. Two blocks are easy to miss: the status bar is a bare `div`, not
a section, and Rakesh's instructor block is separate from "Meet Our
Instructors" — they must move together.

**Backgrounds had to be redone.** Sections alternate two shades, and reordering
left same-shade sections butting together with no seam. Re-alternated the whole
run; verified zero adjacent clashes. Note `#fleet` had no inline background at
all (it relied on the `.sec` default), so it needed one adding.

**Cosmetic issues found at launch:**

- **Resolved the same day:** on desktop the four hero buttons needed two rows —
  657px plus gaps in a 680px column. Shortening the call button's label to
  "Call Robert" (commit 6a1afbc) fits them on one row with 34px to spare. On
  mobile they stack as four full-width buttons.
- `#prices` is **6,604px tall** and now sits first, so there is a long scroll
  before anything else. Worth watching if reviews start getting less attention.

---

## 23. Electric Toyota C-HR+ Launch — ✅ 20 September 2026

Robert's automatic car changed from the Toyota Yaris Cross to a **fully
electric Toyota C-HR+**, 2026 (76) plate, collected 20 September. The website
launched the same day.

**Positioning — read this before touching the copy.** The ops notes record
that Robert rejected *"first electric driving school car in Peterborough"* as
overclaiming (Elliott's runs a Nissan Leaf) and narrowed it to the defensible
claims. Nine weekly competitor checks through 7 Sep 2026 showed nobody in
Peterborough promotes an EV on their homepage, so being first to *say* it is
the position. The two claims used are **"one of very few electric tuition cars
in the city"** and **"the first C-HR+ teaching in Peterborough"**. The angle is
future-proofing: with new petrol and diesel cars phased out from 2030, the car
you pass in is the car you'll drive. Robert chose to keep the 2030 date.

**Where it went**, loudest first: the red status bar became the launch banner;
the hero subheading names the car; the fleet card was rewritten with an
*Electric* pill; a new FAQ carries the full argument in both the visible
accordion and the FAQPage schema; the instructor selector, contact dropdown,
alt text and meta description were updated. "electric driving lessons
Peterborough" is a search no competitor is contesting.

**Photo.** Robert's own shot on collection day, cropped to the Yaris file's
1.45 ratio so the hero and fleet card crop it identically, resized to 1080
wide. The phone's "AI-generated content" corner label — which the Yaris photo
had carried on the live site all along — was cropped out. 22 references
across 11 files, including the og:image on every page, so shared links
preview the new car. `yaris-cross.webp` is left in place, unreferenced,
because social platforms cache og:image by URL; delete once old shares age
out. The Toyota press render Robert also sent is unused — it doesn't match
the real-photo style of the other two fleet cards.

**Done as a branch** (`chr-plus-launch`) so the text could be written and
approved on 18 Sep without the site ever saying C-HR+ while still showing the
Yaris. Merged the moment the photo was in.

**Worth doing later:** the C-HR+ has no D4Driving roof sign in the photo (it
was taken at the dealership). A photo with the sign fitted would match the
Aygo X card better.

---

## 24. Logo No Longer Overlaps the Tagline on Phones — ✅ 12 September 2026

On a 375px phone the D4Driving logo sat on top of the "Peterborough's Most
Trusted Driving School" tagline. The cause was the hero centring its content
vertically in a full-height screen with no top padding. On desktop the content is
short, so centring lands it well below the fixed nav. On a phone the four stacked
buttons and two guide links nearly fill the screen, so centring pushed the
tagline up to 35px — underneath the 92px nav. Measured overlap: 32px vertical,
54px horizontal.

Fixed by reserving the nav's height as top padding on burger-menu widths
(`#hero { padding-top: 100px }` inside the existing 960px breakpoint), so
centring can never place content behind the nav. Desktop is untouched by
construction: its padding stays 0 and the tagline sits at exactly the same
position (173px). Commit 859e167.

---

## 25. Broken Wix-era Links Fixed — ✅ 25 September 2026

Article bodies still linked to Wix-era addresses — `/post/…`, `/service-page/…`,
`/news/…` and five old extensionless slugs — which all 404 on GitHub Pages.
**54 links on 19 pages** now point at live pages. The other **27** sit inside the
23 location pages' article bodies and are left for the local SEO rewrite, which
fixes them page by page (Robert's call, 25 Sep).

**Robert approved the mapping before it shipped:**

| Kind | Links | Now points to |
|---|---|---|
| Same article, new address | 21 | That article |
| Old booking page (`/service-page/…`) | 10 | `index.html#prices`, which prices all three test-prep centres, the assessment and the 1- and 1.5-hour lessons |
| Old article gone | 11 | The nearest current article |
| Old target didn't fit the linked words | 12 | A page that fits the words. For example, a heading "How long should your first lesson be?" had linked to an article on how many lessons you need |

No link had to be removed. New links use the canonical
`https://d4driving.co.uk/<page>.html`, so they skip the www redirect.

**Method.** Each exact `<a href="…">` was replaced byte for byte, and each had to
occur exactly once in its page, so line endings and every other byte stayed put:
53 lines changed, since two links share a line. A separate checker parsed every
changed page against the committed version. It confirmed that only those 54
hrefs changed, every target exists, `#prices` exists and no page links to
itself. A full rescan then found no broken internal links outside the 27 held
back.

**Traps worth knowing:**

- **The location pages hold 27 broken links on 10 pages, not 26 on 9.** One is
  written `https://Www.d4driving.co.uk/tips.html`, with a capital W, and
  `tips.html` never existed. Host names are case-insensitive, so a link checker
  must lowercase the host before deciding whether a link is internal. The local
  SEO plan's checker doesn't yet (noted in `LOCAL-SEO-STATE.md`).
- **Two false positives for a naive grep:** the `ARTICLE_SLUG` link in
  `article-template.html` is a placeholder by design, and the hrefs inside
  `index.html`'s `<script>` blocks are code, not links.

---

## 26. Branded 404 Page — ✅ 27 September 2026

A dead address used to show GitHub's bare error page, with no way back to the
site. `404.html` now matches the site's header and footer. It has a "Wrong turn?"
headline, four cards (Lesson prices, Check availability & book, Driving tips,
Free mock test), a WhatsApp strip, the phone number and a link to the Polish
page. Robert approved the design on 27 Sep.

**Old Wix addresses forward themselves.** A script at the top of the page
(`old-address-forwarder`) sends visitors on before the page draws:

| Old address | Goes to |
|---|---|
| The 18 moves listed in the script (renamed articles, `/faq`, `/tips.html`, the old Kettering news post, the mock-test booking page, `/book-online`) | The page that replaced each one |
| Any `/service-page/…` | `/#prices` |
| `/blog/…` | `/blog.html` |
| Any other `/post/<slug>` | `/<slug>.html`, only once a HEAD request confirms that page exists, so it can never bounce to another dead address |

All 38 old addresses found in the §25 link fix forward to a live page.

**Traps worth knowing:**

- **GitHub Pages serves this page at the dead address itself** (e.g.
  `/post/…`), so every link and asset in it is root-relative (`/…`). A relative
  link would resolve inside the dead folder and break. This is noted in
  `CLAUDE.md`.
- **It is kept out of search.** It's `noindex`, and it's in the sitemap
  workflow's `EXCLUDE` list (the workflow lists every top-level `.html`).
- **Forwarding helps people, not Google.** The page still returns HTTP 404, so
  no link value passes. It carries the Cloudflare beacon, so dead addresses
  that *don't* forward show up in Web Analytics by path.

**Accessibility.** The page has a skip link, a `main` landmark, `aria-expanded`
on the menu button, Escape to close the menu, visible keyboard focus, and
`lang="pl"` on the Polish link. Text contrast is checked to WCAG AA. That meant
a white headline, and brighter footer and desktop-menu text than the template
page it was built from.

**Tested** with 20 edge cases plus all 38 known old addresses, running the page's
own script. The tests were mutation-checked: three planted bugs, all caught. In a
browser at 1280px and 375px, it was checked with a made-up address, an old
article, an old booking page, `/faq/` and an unknown `/post/` address.

---

## 27. Redirect Pages for Old Wix URLs — ✅ 27 September 2026

The 404 page forwards *people*, but it returns HTTP 404, so Google passes no
link value through it. Search Console's *Not found (404)* list (Robert's export,
27 Sep, last crawled 18 Apr – 22 Jul) had **22 old Wix addresses** that Google
still knew about. **19 now have a redirect page** at the exact old address:
`<old path>/index.html`, which GitHub Pages reaches with a 301 from `/about` to
`/about/`. Each has an instant meta refresh plus `location.replace()`, a
`rel=canonical` to the new page (fragment dropped) and `noindex`. These are the
same four signals jekyll-redirect-from uses.

| Old address | Now goes to |
|---|---|
| `/about`, `/contact`, `/faq`, `/testimonials`, `/book-online` | `/#about`, `/#contact`, `/#faq`, `/#reviews`, `/#booking` |
| `/plans-pricing`, `/lessons`, 4 × `/service-page/…` | `/#prices` |
| `/news` · `/news/check-my-you-tube-channel-!` | `/blog.html` · `/#youtube` |
| `/one-to-one-driving-tuition-benefits` | `one-to-one-driving-tuition-benefits-explained.html` |
| 5 × `/post/…` | 3 go to the same article under its new address. The other 2 go to the nearest article: `…designed-for-anxious-learners…` → `driving-lessons-for-anxious-adults-in-peterborough.html`, and `…hands-on-driving-lessons…-1` → `driving-tuition-that-builds-real-confidence.html` |

**Left on the 404 page, on purpose:** `/refer-friends`, `/referral` and
`/loyalty`. The site has no referral or loyalty scheme now, so there's nothing to
point them at. If Robert restarts one, add a page and a redirect.

**Kept in step with the 404 page.** Its forwarder lists the same addresses, so
variants such as `/About` still get through. A test checks that every redirect
page and the forwarder agree on the destination.

**Stays out of the sitemap by construction:** the sync workflow lists only
top-level `.html` files, and these all sit in subfolders.

---

## 28. Google Hasn't Read 78 Pages; Sitemap Contradiction Removed — ✅ 27 September 2026

Search Console lists **78 pages as "Discovered – currently not indexed"**, all
never crawled ("Last crawled 1970-01-01"). The count has sat at 63–82 since
1 July, and only 60 pages are indexed. They include **14 of the 23 location
pages** and Rakesh's page. The homepage, blog, free mock test and Polish page
are all indexed.

Nothing on the pages keeps Google out. None has `noindex`, every canonical is
correct, and all 73 articles are linked from `blog.html`. Only three pairs of
articles closely overlap. So this is Google's crawl priority for the site. What
raises it is outside links, and a request to index each rewritten page. The
details and the list are in the ops repo's `LOCAL-SEO-STATE.md`, for the local
SEO work.

**Fixed:** `admin.html` and `mock-test-consent.html` were in the sitemap while
`robots.txt` blocks them. Both are also `noindex`, so the sitemap sent Google a
contradiction. They are now in the sync workflow's `EXCLUDE` list and out of
today's sitemap (136 URLs). The workflow's own script, run locally, produces the
same list.

---

## 29. C-HR+ Photo Now Shows the Roof Sign — ✅ 27 September 2026

The C-HR+ photo is now Robert's new shot with the D4Driving roof sign fitted,
taken in a car park. He confirmed it's straight from the camera, with nothing
removed, added or changed. The launch photo (§23) had no roof sign and carried
the phone's "AI-generated content" label, which had been cropped out. This
closes §23's "worth doing later".

It's resized to 1080 wide (1080 × 727, 123 KB) and saved as a new file,
`chr-plus-roof-sign.webp`. The launch photo was cropped to a 1.45 ratio; this
one keeps its own shape, since every use crops it with `cover`. 22 references
across 11 files moved over, including the og:image on every page.
`chr-plus.webp` stays in place, unreferenced, for the same reason as
`yaris-cross.webp`: social platforms cache og:image by URL. Service worker cache
v22. The same photo goes to the newspapers with the press release (ops repo,
local SEO Task 4).

---

## 30. Readable Text on Four Pages — ✅ 27 September 2026

Text on `privacy.html`, `terms.html`, `rakesh.d4driving.html` and
`mock-test.html` now meets WCAG AA: 4.5:1, or 3:1 for text 24px and up. Robert
approved the colours on 27 Sep. For the headline he chose all white over a
lighter red.

The ratios were measured in the browser, text by text, with see-through colours
flattened onto what is actually painted behind them:

| What | Before | After |
|---|---|---|
| Menu at the top of the page, over the dark header | Ink Mid, 1.9 | White at 85%, 8.5. The current page's link is solid white, and red again once the bar turns white |
| Red word in the headline ("Policy", "Conditions", "Rakesh Kumar") | 1.8 | All-white headline, 11.0 |
| Small label above the headline, plus the two on the mock test page's dark sections | Sage, 4.1 | New token `--sage-hi` `#b4c4c1`, 6.1 |
| Footer tagline, headings and copyright; links and "Back to top" | White at 35–50%, 2.8–4.1 | White at 70%, 6.3; links at 75%, 7.0 (same as `404.html`) |
| Pale grey small print: Rakesh's price cards and car pills, the Terms note and date box | Ink Low, 2.4–2.6 | Ink Mid, 5.4–5.7 |
| Mock test offer box: labels, and the ▶ icon (a plain glyph drawn dark on a dark tile) | 3.6, and 1.2 | 5.3, and white at 9.1 |

- **The mock test page's current-page link** moved from an inline style to
  `aria-current="page"`. The inline style would have beaten the light-menu rule,
  and screen readers now announce the current page.
- **The bar's state (`.stuck`) is also set on load**, not only on scroll. With
  light links, a page opened part-way down (for example a link to
  `terms.html#acceptance`) must never show them over the white part of the page.
- **Left alone:** the five tick marks in the mock test offer list measure 4.38.
  They're icons beside the words, and icons need 3:1.

**Checked** at 1280px and 375px, at the top of each page and scrolled: no failing
text left on any of the four pages apart from those ticks, and no sideways
scroll. SEO: one h1 per page with the same words; no title, meta, schema or
link changes. Service worker cache v23.

**Not done here:** the homepage and the article pages have the same problems.
They are listed under Pending as their own job.

---

## 31. Local SEO Pilot: The Nervous-Adults Page — ✅ 3 October 2026

This is the first of the 23 location pages rewritten under the local SEO plan
(ops repo `plans/2026-09-24-local-seo.md`, Task 11). The page is
`driving-lessons-for-anxious-adults-in-peterborough.html`. It was chosen because
it had the most impressions of any location page beyond page one: 51, at
position 18.0.

- **New section:** "Where your first lessons happen in Peterborough", written
  only from Robert's questionnaire answers. Lessons start from the learner's
  address. Nervous learners' first drives are on quiet residential roads around
  Stanground (south of town) or Gunthorpe (north). Lessons are planned around
  the learner. Robert fact-checked both place names before it went live.
- **One sentence on the C-HR+,** in the manual-or-automatic section, taken from
  Robert's approved press quote.
- **Fixed:** three old `/post/` links now point at the current articles, and a
  capital-W homepage link now points at the homepage. A sentence making claims
  about Peterborough's roads that hadn't come from Robert is now general advice.
- **Other changes:** `dateModified` added to the Article schema; title, meta,
  canonical, URL and H1 unchanged; service worker cache v24.

**Format for the other 22 pages**, set by Robert on this pilot:
- written about "Robert", not in the first person
- his local knowledge in its own section
- each page about the same length as before
- no videos

The rules live in the ops repo's `seo/page-format.md`.
`seo/tools/check_page.py` checks every page before it's published.

---

## 32. Local SEO Batch 2: Peterborough Route and Test Pages — ✅ 25 October 2026

Six pages get Robert's own test-centre knowledge, one at a time as his answers
come in. This is the ops repo's local SEO plan, Task 12, in the format set in
§31.

- ✅ **6 Oct 2026: `peterborough-driving-test-prep-that-works.html`.** A new
  section, "What the Peterborough test routes include", covers four things:
  - Arriving: the 10-minute car park rule, then reversing into a bay.
  - The roads: the road types and seven roundabouts that test routes commonly
    use.
  - Where learners get caught out: Eye Services, the Junction 20 Spiral,
    Rivergate, and Hampton from Fletton Parkway into Nene Parkway.
  - Manoeuvres: including bay parking at the test centre or the nearby Lido
    car park.

  Robert fact-checked it before it went live. Three old links were fixed and
  `dateModified` added; service worker cache v25. Google had never crawled
  this page, so Robert requests indexing for it.
- ✅ **6 Oct 2026: `best-driving-practice-routes-in-peterborough.html`,** the
  strongest location page (400 impressions in 3 months, mostly page one). A new
  section near the top, "Where Robert suggests practising in Peterborough",
  covers four things:
  - quiet streets in Stanground and Gunthorpe
  - two car parks for parking practice
  - the approaches to Hampton Roundabout and the Eye Roundabout
  - Nene Parkway between Orton Longueville and Longthorpe Parkway roundabouts,
    as a first dual carriageway

  Nine areas the old copy named without Robert's input were removed. A link
  to the test-prep page helps Google find that page. Fact-checked by Robert;
  service worker cache v26.
- ✅ **7 Oct 2026: `roundabout-lane-discipline-lesson-peterborough.html`.** A
  new section, "How Robert builds up roundabouts in Peterborough", sets out his
  progression: Bretton or Ravensthorpe, then the traffic-controlled roundabout
  near the City Hospital, then the Junction 20 Spiral and Eye Services
  roundabouts. It adds lane-discipline points from his test-route answers.
  Fact-checked by Robert; service worker cache v27.
- ✅ **7 Oct 2026: `warmup-lesson-before-your-peterborough-test.html`.** A new
  section, "Robert's warm-up before a Peterborough test", covers the usual
  hour-long relaxing drive, where it starts (Stanground in the south, Gunthorpe
  or Dogsthorpe in the north), the test-time factor and the car park rule.
  Three old links were fixed. Robert allowed this test-day page fewer place
  names. Never crawled before, so Robert requests indexing.
- ✅ **25 Oct 2026: `review-test-preparation-sessions-peterborough.html`.** A
  new section, "What Robert's 4-hour test preparation session in Peterborough
  covers", lists:
  - the DVSA curriculum and risk checks
  - the manoeuvres
  - the road types
  - the roundabouts, from city-centre minis through Bretton and Ravensthorpe to
    the multi-lane ones
  - two live test routes picked at random (one by sat nav, one by signs)
  - the closing mock test and debrief

  A second section, "Independent driving on the Peterborough test", gives the
  two main sign-following routes, through Boongate Roundabout and Fletton
  Parkway. It doesn't reuse answer 8 (myths), which the test centre guide (§38)
  already uses. Two links were fixed, one of which pointed to Rakesh's page.
  9 sourced names.
- ✅ **25 Oct 2026: `test-preparation-success-story-peterborough.html`.** The
  invented story at the top was replaced with a real, anonymous one from
  Robert's answer 16:
  - found through YouTube, test within a month
  - the 4-hour session and a mock test with a few faults
  - 5 more hours, and a second mock before he used Robert's car
  - a pass and a Google review

  Links fixed. Robert allowed no place names on this page (min_local 0).
- Both fact-checked by Robert ("all OK, yes publish both"). Cache v33. **Batch
  2 is complete: 6 of 6 live.**

---

## 33. Lesson Cost Calculator — ✅ 8 October 2026

A slider under the block-booking cards on the homepage (`#lesson-calculator`).
Learners pick 1–40 hours and see the best price, the price per hour, and the
saving against single lessons at £42 an hour. Robert agreed every rule before
it was built:
- **Price:** the cheapest mix of 5, 10, 15 and 20-hour blocks and 1, 1.5 and
  2-hour lessons. For example, 23 hours = a 20-hour block plus two 1.5-hour
  lessons, £860.
- **Left out:** the Semi-Intensive package, because it includes test prep.
- **The assessment:** the £45 assessment is mentioned, not added.
- **The button:** it buys the block when the hours are exactly one block, and
  otherwise goes to `#booking`.

How it's built:
- The logic is in `lesson-calc.js`, tested by `tools/test-lesson-calc.js`
  (node). The page reads the block payment links from the cards.
- Accessibility: a labelled range input, `aria-valuetext` with the hours and
  price, and results in an `aria-live` region.
- Checked at 1280px and 375px with no overflow. The script is added to the
  service worker's offline cache; cache v29.

---

## 34. Interactive Test Routes and the Route Admin — ✅ 26 July 2026, extended since

Real DVSA-area practice routes at `routes.html`: a Leaflet map per test centre,
numbered turn-by-turn waypoints, instructor notes, a walkthrough video and a
GPX download for the learner's sat-nav. Built so routes can later be sold as
per-centre packs — the commercial model lives in the private ops repo (§16).

**Why it needed a database.** The first version kept GPX files in a public
`gpx/` folder and the route list in a JavaScript object inside the page. That
is fine until you want to charge for a route: `d4driving.co.uk/gpx/…` was a
public URL anyone could guess, so there was nothing to gate. The folder was
deleted on 26 July and the data moved to Supabase.

**Project `d4driving-routes`** — ref `zzgmwdbvboalehafyict`, London, free tier.
Tables: `centres`, `routes` (the GPS track stored as JSONB), `waypoints`,
`profiles`, `entitlements`.

- **Row Level Security is the entire security model.** The key in `routes.html`
  is a publishable one and is meant to be public, so every access decision is
  enforced in Postgres and never in the page. Verified by request rather than
  by reading code: an anonymous visitor gets the full catalogue but only the
  free routes' track, waypoints and notes, and writes return 401.
- **`entitlements` is keyed by email, not by user id**, so access can be
  granted before the buyer has ever signed in — which is what a payment webhook
  needs. Scopes are `route`, `pack`, `centre` or `all`, so "includes every route
  we add later" needs no backfill.
- **`routes_public` is a teaser view**, deliberately `SECURITY DEFINER` so a
  locked route can still be advertised — name, distance, whether it has a video
  — to someone who has not paid. **Never add `track`, `notes`, `waypoints` or
  `youtube_id` to that view.** Supabase's advisor flags it as a critical
  finding; that is expected, and the reason is recorded as a comment on the view
  itself. It should still be hardened before anything goes on sale — see
  Pending Tasks.

**Adding a route needs no code.** The tabs are built from the catalogue at
runtime, so a new route at a centre that is already live is just a database row,
uploaded through the admin page. Only a brand-new centre needs markup: convert
its coming-soon panel to the map layout, add `#map-<slug>` to the two height
rules, and add the slug to the fit/GPX button loop. Grantham was converted this
way on 2 August.

**`admin.html`** — `noindex` plus a `robots.txt` disallow, and kept out of the
sitemap. It signs in with email and password, deliberately *not* a magic link,
so the admin never depends on SMTP being configured. Three tabs: routes
(metadata, waypoint names, GPX upload), members (grant and revoke access by
email) and test centres (status and pack pricing). Gated by `profiles.is_admin`
in RLS, not by a password in JavaScript. Uploaded routes land unpublished so
nothing half-finished appears on the site.

**Pupil sign-in is a magic link**, since a learner uses the site for a few
months and a password is friction they would only ever reset. Email goes out
through Brevo SMTP configured in Supabase. Two traps worth remembering: the
Brevo SMTP **username is not the sending address** (it is a `…@smtp-brevo.com`
login), and Brevo's IP allowlisting must stay **off**, because Supabase sends
from rotating addresses.

**Estimated time is assumed, not measured.** GPX files carry no timestamps, so
the figure is distance ÷ 35 km/h, chosen so a route reads as no longer than the
roughly 40 minutes a real DVSA test runs. Past about 22 km it drifts over again,
and the fix then is a per-route speed column rather than raising the constant a
third time.

Four things that bit, all fixed:
- **The service worker swallowed it.** `sw.js` serves navigations and `*.json`
  network-first but everything else cache-first, and the Supabase REST URLs are
  neither — so a route published in the admin never appeared on the site, no
  matter how often you refreshed. Supabase requests now bypass the worker
  entirely, which is also the safer choice: those responses vary by
  `Authorization` header, so a cached copy could serve paid content to someone
  who had since signed out.
- **One failed call blanked the whole page** (9 Oct). `Promise.all` over three
  requests threw away a perfectly good catalogue when a cold-start 401 hit a
  secondary one. Now `Promise.allSettled`, with a single retry in the fetch
  helper. Covered by `tools/test-routes-catalogue.js`, which extracts the
  functions out of `routes.html` at run time rather than copying them, so it
  keeps testing the shipped code.
- **The admin editor wiped unsaved work.** A background token refresh re-ran the
  loader, which rebuilt the open form from the database mid-typing; saving then
  wrote the blanks back over the record. Auth events now only act when the
  signed-in user actually changes, and the loader never re-renders an open
  editor.
- **"Published" did not mean visible.** Publishing only lists a route; without
  "Free to view" the map, waypoints, notes and video stay gated, which looks
  exactly like a save that failed. Both tickboxes now say what they do, with a
  live line underneath spelling out what the current combination means.

**Not built yet:** payment. The entitlement model and the admin are in place but
nothing is on sale, so every published route is currently free.

---

## 35. Driving Lesson Gift Cards — ✅ 19 October 2026

A new page, `gift-cards.html`. It came out of the 19 Oct comparison with another
Peterborough school's website (private ops repo, `reports/2026-10-19-mpl-website-comparison.md`).
Robert agreed every rule before it was built:
- **Seven cards, each a Stripe Payment Link:** 1-hour £42, 2-hour £80, and 5, 10,
  15 and 20-hour blocks at the block prices, plus "choose the amount" from £42 to
  £1,000. Every link asks for the recipient's name, the email to send it to and an
  optional message. All seven were checked live: the right price, Live mode, and
  £42 and £1,000 enforced on the any-amount link.
- **Terms on the page:**
  - valid 12 months
  - lesson and block cards cover the hours named even if prices rise; amount
    cards are spent at the prices on the day
  - usable with Robert (automatic or manual) or Rakesh (manual), with no
    assessment lesson needed
  - transferable, including any unused balance, reissued with the same expiry
  - refundable within 14 days if unused
- **Delivered by hand, on purpose.** Robert makes the PDF with a private gift card
  maker and emails it within 24 hours. There are no email-service accounts and
  nothing extra to break. The maker, the process, the transfer rule and the code
  list (a spreadsheet Git ignores, because it holds customer names) are in the
  ops repo under `business/gift-cards/`. **Never put the maker on this public
  site:** it would let anyone print a convincing fake gift card. A code is only
  real if it's on Robert's list.
- **Links to it:** the Extras dropdown, the mobile menu, and a line under the
  lesson calculator. In the sitemap at 0.8 (also added to `PRIORITY` in
  `blog-sync.yml` so the hourly rebuild keeps it). Product and FAQ schema.
- Checked at 1280px and 375px with no overflow. Cache v30.

---

## 36. Subscriber Count Raised to 36,000+ — ✅ 19 October 2026

Was 32,000+ (§21). Replaced in all 128 files: 258 × "36,000+" in the article
bios and newsletter boxes, `index.html` and `mock-test.html`, plus the
homepage hero's `36<span>k+</span>` and the mock test offer box's `36K+`.
`article-template.html` is included, so new articles inherit it.

---

## 37. Lesson Waiting List — ✅ 22 October 2026

People can join a waiting list for Robert's lessons. Robert sees the list in the
admin page and taps WhatsApp to offer a slot himself. **Nothing is ever sent to
a learner automatically.** The design was agreed with Robert first; the plan is
in the ops repo (`plans/2026-10-22-waiting-list.md`).

- **`waiting-list.html`:** the sign-up form. It asks for:
  - name, UK mobile, area or postcode
  - automatic, manual or either
  - preferred times (weekday mornings, afternoons, evenings; Saturdays)
  - experience, an optional test date and an optional message
  - a required consent tick box

  Linked from a box under the free slots on the homepage and from each "no
  availability" message. In the sitemap at 0.7, which is also in `PRIORITY`.
- **Where the data goes:** table `public.waitlist` in the `d4driving-routes`
  Supabase project.
  - **Anon has no grants at all.** The form posts to the Edge Function
    `waitlist-join`, deployed with `verify_jwt` off. The function does its own
    checks:
    - only https://d4driving.co.uk and localhost:4173 may call it
    - a honeypot field named `website`
    - strict validation, and the mobile is normalised to +447…
    - a cap of 40 joins an hour across the whole list
  - It upserts on the phone number, so joining again updates the entry and
    keeps its place in the queue.
  - The admin reads, updates and deletes through RLS, using `is_admin()`.
  - Verified by request: anon reads and inserts both return 401. Robert tested the admin tab live (Remove) on 22 Oct.
- **Retention:** the pg_cron job `waitlist-purge` deletes entries 3 months
  after they were last updated, every night at 03:15. "Booked" and "Remove" in
  the admin page delete straight away.
- **Admin tab:**
  - type the slot, then filter by gearbox ("either" always matches) or time
  - each person's WhatsApp button opens `wa.me` with the offer already written,
    and marks them as offered
  - a test date within 6 weeks shows in red
- **Email alert to info@** on each join, through the Brevo API. The secret
  `BREVO_API_KEY` was set by Robert on 22 Oct 2026, from a Brevo key limited to
  transactional email, and the test alert arrived. Without the key, entries are
  still saved and only the email is skipped.
- **Privacy policy:** now v1.1. New clause 3.1(g) (consent), a retention row,
  and Supabase, Brevo and WhatsApp added under third parties.
- **The admin page installs as its own phone app, "D4 Admin"** (22 Oct). It has its
  own `admin-manifest.json` (id `/admin.html`, separate from the public site's
  `manifest.json`) and `admin-icon-*.png` / `admin-apple-touch-icon.png`, with
  the logo and a red ADMIN label.
- The function and migration source are in the ops repo under
  `supabase/waitlist/`. Cache v31.


---

## 38. Peterborough Test Centre Guide — ✅ 23 October 2026

A new page, `peterborough-driving-test-centre.html`, modelled on a competitor's
Fengate guide (ops `reports/2026-10-19-mpl-website-comparison.md`, item 3). It
uses the article layout, and is listed in `articles.json`, the sitemap (0.7, also
in `PRIORITY`), and Article, Breadcrumb and FAQPage schema.

- **Robert's choices:**
  - Peterborough only
  - a Google Maps link, not an embed
  - one of his YouTube videos (`AZMB9sCyrI8`, nocookie, lazy-loaded)
  - main button: Peterborough test prep
  - written about Robert in the third person
- **Sources:**
  - Local detail comes only from his answers 1, 4, 7, 8 and 17–22 in ops
    `seo/questionnaires/peterborough.md`.
  - Rules and figures come from GOV.UK and DVSA, linked inline. They're listed
    with dates in ops `seo/test-centre-guide/peterborough-official-facts.md`.
- **Pass rate:** 52.8% (Apr 2025–Mar 2026) against 50.0% for GB, from DVSA
  table DRT122A. **Refresh it each summer**, when DVSA publishes the next year.
- **Myths checked:**
  - Kept: the AA's 56% kerb figure (May 2025 survey), and stalling, crossing
    hands, wrong turns and quotas (DVSA and GOV.UK).
  - The mirrors and radio points appear as Robert's own advice, at his request.
- **The checker flags "Fengate"** because it isn't word for word in an answer.
  Robert confirmed the address in answer 22 ("address is right"), so that flag is
  known and accepted.
- Robert fact-checked the draft and said yes on 23 Oct. Cache v32.
---

## 39. Sitemap Last-Modified Dates — ✅ 25 October 2026

The hourly **Availability & Sitemap Sync** job now writes a `<lastmod>` date for every
page (local SEO plan Task 17, Robert's yes on 25 Oct).
- **Where the date comes from:** each page's own JSON-LD date (`dateModified`, else
  `datePublished`). Pages without one use the file's last commit date, which is why
  the checkout now fetches full history (`fetch-depth: 0`).
- **Why not git dates alone:** the 19 Oct subscriber-count sweep touched 128 pages.
  Git dates would mark them all as changed that day, and Google discounts dates that
  don't track real content changes.
- **Checked:** 139 of 139 URLs dated, with 117 distinct dates. Google had discovered
  139 pages, matching the sitemap.
---

## 40. 52 Near-Duplicate Articles Merged — ✅ 25 October 2026

Search Console (data to 16 Oct) had 33 pages indexed and 111 that Google chose not
to index, mostly groups of articles answering the same question. With Robert's yes,
52 articles in 17 groups now forward to the strongest page in their group.
- **Which page was kept:** a location page if the group has one, then a page already
  indexed, then the most impressions, then the plainest title. Location page bodies
  were not touched.
- **How the forwards work:** each old file is a small forwarding page (`noindex`,
  canonical, instant refresh), the same pattern as the Wix redirect folders (§27). The
  old addresses keep working.
- **Links:**
  - links on 35 pages now point straight at the kept pages, including the 404
    forwarder and four of the Wix folders, so there are no double hops
  - `blog.html` lost 52 cards and gained the test centre guide card it was missing
  - `articles.json` was regenerated with 74 articles
- **Sitemap:** the job now skips any page containing `http-equiv="refresh"`, so the
  sitemap lists 87 real pages. Cache v34.
- **Don't edit the forwarding pages as articles.** The group list and reasons are in
  ops `reports/2026-10-25-article-overlap-draft.md`. Check Search Console's indexed
  count in 4–8 weeks.
---

## 41. Stats Refreshed: 37,000+, 440+, 84% — ✅ 25 October 2026

Robert's new figures are 37,000+ YouTube subscribers (was 36,000+), 440+ local passes
(was 430+) and an 84% first-time pass rate (was 83%). They're updated in all 78 files
where they appear, with none of the old values left. That includes the Polish page and
the homepage FAQ schema. Cache v35. The full list of places is in `CLAUDE.md`.

---

## 42. Test Ready Pack (printable revision PDFs) — ✅ 1 November 2026

A new page, `test-ready.html`, sells two printable PDF products through **Payhip**:
the **Test Ready Pack** (£12, `payhip.com/b/9mizR`: 13-page guide plus 24 show me,
tell me cards) and the **Complete Bundle** (£24, `payhip.com/b/XVHru`: adds a 15-page
Practice at Home guide for supervisors). Robert chose Payhip over Shopify and over
Stripe with home-made delivery.
- **The PDFs never go in this repo.** It's public, so anything here is free to
  download. Payhip holds the files and delivers them after payment; it also handles
  EU VAT. The page links to the Payhip product pages (plain links, no Payhip script),
  plus Payhip's watermarked previews (`payhip.com/preview/…`).
- **Images:** `test-ready-pack-cover.webp` and `test-ready-bundle-cover.webp` are
  renders of the PDF covers; `test-ready-og.jpg` (1200×630) is the social preview.
- **Links to it:** a callout box above the author box on six articles (test-day tips,
  common faults, manoeuvres, parallel parking, independent driving, pre-test
  checklist) and an upsell section on `starter-pack.html`. Also in the homepage's
  Extras dropdown (after Gift Cards) and the mobile menu, added the same day at
  Robert's request (cache v38). There's no homepage section for it. The articles'
  `dateModified` was left alone, because a promo box isn't new article content. No
  location pages were touched.
- **SEO:** one h1, non-www canonical, OG/Twitter, Product (×2) and FAQ schema. In the
  sitemap at 0.8 and in `PRIORITY` in `blog-sync.yml`.
- Checked at 1280px and 375px with no overflow. Cache v37.
- **Launch plan:** a soft launch. Robert runs the YouTube poll and links from video
  descriptions. If 20–30 people buy, promote it wider. The source drafts, the PDF
  build scripts and the sales copy are in the private ops repo, not here.
- **Follow-ups done the same day:** Robert checked the PDFs' facts against gov.uk
  and renamed the bundle in Payhip. `starter-pack.html` said "teaching since 2009";
  Robert confirmed 2017, which now matches the rest of the site.

---

## 43. Online Assessment Booking — ✅ 7 November 2026

New learners can book and pay for the 90-minute assessment on the site, at
`book-assessment.html`: postcode check, manual or automatic, a live time from
Robert's Google Calendar, details and terms, a hold, then £45 through Stripe
Checkout. A paid booking creates the calendar event and sends the confirmation by
Brevo. Tested end to end with Stripe's sandbox, then with one real £45 booking,
refunded.

**Rules, set by Robert.** 48 hours' notice, 45 days ahead, starts on the hour or half
hour, Mon–Fri 09:00–20:00, Sat 10:00–17:00, Sunday off, and 30 clear minutes either
side of a diary entry. One assessment per learner. Stilton and Folksworth are not
offered online. On 7 November he kept the gap and start times after seeing that
looser rules would add almost nothing while the diary is this full.

**Links.** The homepage top bar, the assessment price card and the "Brand new to
driving?" line go to the new page. Everything else still books through Cal.com.
**Cal.com's assessment event stays live until at least 21 November 2026.** To roll
back, point those links at `https://cal.com/d4driving/driving-assessment` again.

**Where the code is.** Only the page and its script are on `main`. The three Edge
Functions (`assessment-availability`, `assessment-checkout`, `assessment-webhook`) and
the migrations live on the `new-learner-booking` branch and are deployed from there.
Function settings are held in Supabase, never in this repo.

## 44. Rakesh Removed — ✅ 9 November 2026

Rakesh ended his franchise agreement, so the site now shows Robert only.

- **Homepage:** the instructor picker is gone ("Book Your Lesson."), the VW Golf
  is out of the fleet (two cars, two columns), the "Hi, I'm Rakesh" section is
  gone, "Meet Your Instructor." replaces "Meet Our Instructors.", and both FAQs
  (and their schema) name Robert only. Section backgrounds re-alternated.
- **`rakesh.d4driving.html`** is a noindex forwarding page to the homepage, out of
  the sitemap and the sitemap job's PRIORITY map.
- **Gift cards:** Robert only, automatic or manual. No cards were sold for Rakesh.
- **Removed files:** `Rakesh.webp`, `VW_Golf.webp`, `vw-golf.webp`.
- **Availability Worker source** no longer lists Rakesh. The deployed Cloudflare
  copy still does until Robert pastes the new file in; harmless, as the site
  never asks for him.
- **Kept, by Robert's choice:** the Terms and Privacy franchisee clauses, and all
  headline stats (all Robert's own passes).
- The Supabase `instructors` table still has his row, already `active = false`.

---

## 45. Robert's Private Task Page (`brain.html`) — ✅ 16 November 2026

- **Not part of the public site.** `brain.html` is the web page for Robert's personal
  "second brain" (tasks, notes and repeating tasks; the rest of it is a Telegram bot).
  Nothing links to it and it shows nothing without his access code.
- **Kept out of search the same way as `admin.html`:** `noindex`, a `robots.txt`
  disallow, and left out of the sitemap (`EXCLUDE` in `blog-sync.yml`).
- **Where the data lives:** Supabase project `d4driving-routes`, in its own `brain`
  schema, reached only through the `brain` Edge Function. The page holds no key; the
  access code arrives in the link the bot gives him and is stored in his browser only.
- **Don't restyle it with the site brand or add it to any menu.** It is a personal tool
  that happens to be hosted here.
- **Voice (16 Nov 2026):** a 🎙 button records from the microphone (it sends after a 1.5-second
  pause) and the spoken reply plays automatically; 🔊/🔇 in the header switches speech off per
  device. Recording is done in the page as 16 kHz WAV and sent to the Edge Function's `/api/voice`;
  speech comes back from `/api/speak` as MP3. The microphone needs HTTPS, which the site has.
- **News (16 Nov 2026):** asking for the news (typed, voice note, the page, or `/news`) returns a
  briefing in three parts: UK headlines (BBC), Peterborough & local (BBC Cambridgeshire,
  Peterborough Telegraph, Google News) and Driving & DVSA (GOV.UK, Google News). Free RSS feeds,
  summarised by the bot's AI; only on request, never scheduled. Nothing changed in this page.
- **Pupils, expenses and mileage (16 Nov 2026):** lesson notes per pupil (progress, plan for next
  lesson, test date and centre), shown in the morning plan; business expenses (actual costs) and
  daily business mileage per car, copied to a Google Sheet in Robert's Drive by his calendar
  script. Stored only in the bot's private `brain` schema (RLS on, no public access) — pupil
  data never goes in this repo or on the site. Nothing changed in this page.
- **Mileage tab (21 Dec 2026):** business miles as stacked bars (Aygo blue, C-HR+ red, matching the
  calendar colours), daily, weekly, monthly or yearly; yearly switches between tax year (from
  6 April) and calendar year. Data comes from the Edge Function's `/api/mileage`, behind the same
  access code. The bot can also add the other electricity rate to a home charge already logged.

## 46. Homepage and Polish Page Redesign, Boston Added — ✅ 24 November 2026

- **Calm, premium look with subtle scroll motion**, on `index.html` and `nauka-jazdy-peterborough.html`.
  Brand colours and font unchanged. New code lives in `assets/css/redesign.css` and
  `assets/js/redesign.js` (shared; the language comes from `<html lang>`, and booking links go to
  `#booking` on the homepage and `#cta` on the Polish page).
- **New sections:** hero video of the C-HR+ (PC only; phones, reduced motion and Save-Data get the
  still image), "Your journey" (5 stages, over an aerial video), an interactive car with six tap
  points, an "Are you test-ready?" quiz, and "Play" (road-signs memory game and 8 Highway Code
  theory questions). Scores and answers are never stored.
- **Breathe intro:** the first click on a booking link per visit shows a 3-second, skippable
  screen, then scrolls to the booking section. Booking itself is unchanged.
- **Comfort panel** (bottom left): larger text, high contrast, calm motion; saved in the
  visitor's browser only.
- **Media** in `assets/media/`, made with Higgsfield (GPT Image 2 with `chr-plus-roof-sign.webp`
  as the reference, videos with Kling 3.0; Seedance 2.0 needs the Pro plan). Originals are in
  Robert's `Desktop\D4Driving Higgsfield` folder.
- **Boston test centre added:** fourth centre card, a £160 Boston Test Prep card
  (`cal.com/d4driving/boston-test-preparation`), hero, meta description, schema `areaServed`, FAQ
  and FAQ schema; the author bio on every article and `article-template.html`; `starter-pack.html`.
  Article body text and `routes.html` (no Boston routes yet) were left alone on purpose.
- Service worker cache v44.

## 47. DL25 Mock Test Marker (`/dl25/`) — ✅ 28 November 2026

A private app for marking mock tests on page 1 of the DVSA DL25 sheet, used by Robert on his phone or tablet in the car.

- **Files:** `dl25/index.html` (the whole app, no libraries), `dl25/sw.js` (its own service worker, scope `/dl25/`), `dl25/manifest.webmanifest` (lets it be added to the home screen).
- **Marking:** all the page 1 fields and fault rows. Each row has +/− driving faults and S and D on/off buttons, plus undo. The result is automatic (more than 15 driving faults, or any S or D, is a fail) and can be overridden to Pass, Fail or None.
- **Sending:** a branded PNG result card and a DL25-style A4 PDF, both drawn on a canvas. The PDF is a JPEG wrapped by a small writer built into the page. Both go through the share menu (`navigator.share`) and download where sharing isn't available. Each is labelled "mock test, not an official DVSA result".
- **Offline:** network first, cache when offline. **Bump `VERSION` in `dl25/sw.js` whenever `dl25/index.html` changes.**
- **Privacy:** tests are kept only in the device's `localStorage` (`d4-dl25-tests`), never on a server or in the repo. Each test is marked Sent or Not sent yet. Clearing the browser data deletes them, and they don't sync between devices.
- **Hidden:** `noindex`, `Disallow: /dl25/` in `robots.txt`, not linked anywhere. The sitemap only scans the root, so the page is left out automatically.

## 48. Animated Route Playback on `routes.html` — ✅ 29 November 2026

Each route map has a **▶ Play route** button. The line draws itself turn by turn, the map zooms in on each waypoint, and a counter names the turn ("Turn 3 of 14: Queensgate Rdbt – straight, 2nd exit"). Plan and decisions are in the ops repo (`plans/2026-11-28-route-player-on-routes-page.md`).

- **Files:** `route-anim.js` (the animation, a classic script exposing `RouteAnim.create`) and the "ANIMATED PLAYBACK" block in `routes.html`.
- **Only plays what RLS returned.** It animates the track `loadRoute()` already fetched, so a locked route has no button and no track. **Never bundle route tracks or GPX files into a static file for it.**
- **Controls:** Play only when pressed, no autoplay (Robert's call). While playing: Pause/Resume/Replay, previous turn, next turn, and ✕ to exit (Fit and GPX are hidden meanwhile). Buttons are 44 px, keyboard-usable with a visible focus ring, and the counter is an `aria-live` status. `prefers-reduced-motion` steps turn to turn with no fly animation. Switching route or area stops playback.
- **Names:** unnamed waypoints show as "Turn N". A leading "3." in a name is dropped, since the counter already numbers it.
- **Map tiles: MapTiler** (`streets-v2`), with a key **restricted in the MapTiler dashboard to `d4driving.co.uk`**, so on localhost the page uses OpenStreetMap. A refused key returns a PNG saying "Invalid key", not an error, so the page checks `tiles.json` once and picks the layer from that. Never put Robert's unrestricted local key (used by the private Route Player and video renderer) in this repo.
- **Service worker cache v46.** Map tiles (MapTiler and OSM) now bypass the service worker. MapTiler tiles are CORS responses, so the cache-first rule would otherwise have stored every tile ever viewed.
- SEO: meta and OG descriptions mention playback. Added `og:url` and Twitter card tags. No new page and no sitemap change.
- **Not yet built:** a teaser animation (first few turns) for paid routes. Robert approved it for when the packs launch. It needs a server-side teaser track designed together with the `routes_public` hardening below.

## 49. Mock Theory Test on `theory-quiz.html` — ✅ 6 December 2026

The 20-question quiz became a full mock theory test, at Robert's request: free, no sign-up, progress saved on the student's device.

- **Modes:** a mock test in the official format (50 questions, 57-minute timer, pass mark 43, flag, jump to any question, change answers, review at the end); practice by topic with the answer and explanation after each question; "Weak spots", which brings back every question answered wrong until it is answered right. Hazard perception: a card asks pupils to WhatsApp Robert their name and email; he sends them a Driving Test Success Anytime registration link with 3 months' free access (6 Dec 2026).
- **Question bank:** 701 of D4Driving's own questions across the 14 DVSA topics, written from the Highway Code and GOV.UK guidance. They are **not** the official DVSA revision questions: those are sold under a commercial licence, and the page says so in its footer. The 150 old questions were kept, remapped to the 14 topics, and 12 wrong or out-of-date answers were fixed (2022 Highway Code zebra and junction priority, hill parking, phone law, tyre checks).
- **Edit the source, not the JSON:** `tools/theory-bank/*.txt` (one question per line: `question | correct | wrong | wrong | wrong | explanation`), then `node tools/build-theory-bank.js`, which checks the format, duplicates and topics and writes `questions.json`.
- **Mock test spread:** each mock draws from every topic in proportion to the bank, so it roughly matches the real test's mix. The real test's three video case-study questions are not included, and the page says so.
- **Progress:** `localStorage` key `d4-theory-v1` stores right and wrong counts per question id and the last 50 mock scores. **Question ids are positions in the build**, so adding questions in the middle of a file shifts later ids and scrambles saved progress. Add new questions in a new file (`06-…txt`) or at the end of the last one.
- **Road sign images (6 Dec 2026):** 59 sign questions show the official sign. The images are the Department for Transport's traffic sign images (gov.uk/guidance/traffic-sign-images): Crown copyright, free to reuse under the Open Government Licence v3.0 if reproduced accurately and credited. The credit is in the page footer. `tools/theory-bank/sign-images.json` maps the start of each question to a file in `theory-signs/`. `python tools/make-sign-images.py <folder of extracted DfT JPGs>` makes the WebP files, and the build fails if a mapping matches no question or its image is missing. "Ahead only" is DfT's direction-arrow sign (606) turned upright. Two wrong questions were fixed while matching: the ford sign shows the word "Ford" (the car-into-water sign is the quayside sign), and the headroom sign is a red triangle, not yellow and black. Service worker cache v49.
- **Road marking images (6 Dec 2026):** all 7 marking questions show a picture (box junction, double yellow lines, edge line, give way triangle, zebra zigzags, hazard warning line, deflection arrow). They come from GOV.UK's Highway Code (JPG) and Know Your Traffic Signs (SVG), Crown copyright under the OGL. The KYTS drawings are tall, thin road strips, so they were rendered, cropped to the road and, apart from the arrow, turned to landscape, then saved as `theory-signs/marking-*.webp`. A `.sign[src*=\"marking-\"]` CSS rule shows them larger than the signs. The full download (408 images plus an index) is in `D:\CLAUDE PROJECTS\ROAD MARKINGS` on Robert's PC. Cache v51.
- Homepage promo updated (700+ questions, 57-minute mock). Service worker cache v48. SEO: new title, meta, OG and Twitter tags, WebApplication schema with `dateModified`, one h1.

## 50. Gift Cards Tab in `admin.html` — ✅ 19 December 2026

Replaces the offline maker and spreadsheet (`certificate.html` stays in the ops repo as a backup).

- **Tables:** `gift_cards` (the list) and `admin_templates` (the certificate design). Both admin-only through RLS `is_admin()`, with no anon grants. The design is in the database because this repo is public and a copy would let anyone print a convincing fake.
- **Functions:** `gift_card_use` and `gift_card_transfer`, both SECURITY INVOKER, so each step is all-or-nothing and RLS still applies.
- **PDF:** made in the browser with html2canvas and jsPDF, pinned with integrity hashes and loaded only when a PDF is made. Nothing is emailed automatically.
- **Source:** ops repo `supabase/gift-cards/`. Privacy policy is now version 1.2.

---

## 51. Price, Refund and Assessment Wording — ✅ 21 December 2026

Numbers unchanged; wording made consistent across the site.

- **Prices:** the booking card on all 73 articles and `article-template.html` now leads with £42/hr, with "Blocks from £37/hr when you buy 20 hours" and the £45 assessment for new students. The homepage calendar badge and sticky phone button match. A price change now means updating the articles too.
- **Refunds:** full refund within 14 days, less lessons taken; after that, unused hours less unavoidable costs. Set out in Terms v2.1 (clauses 10.3 to 10.6), with matching lines on `gift-cards.html` and `christmas.html`.
- **Terms PDF:** `D4Driving_Terms_And_Conditions_v2.1.pdf` replaces v2 in every link. The v2 PDF stays online for students who accepted it.
- **Assessment:** the homepage and gift card page now say a gift card or Christmas block needs no separate assessment.
- Service worker bumped to `d4driving-v55`.

---

## 52. Photo and Video Consent — ✅ 25 December 2026

Prepared for DVSA's mandatory instructor code of practice (expected early 2027, date not confirmed), which bars sharing pupils' images or video without explicit written consent.

- **Terms v2.2:** new clauses 13.5 to 13.10. Consent is optional, separate from accepting the terms, and can be withdrawn at any time.
- **Acceptance form:** separate Yes/No questions for pass photos and lesson video, both set to No. Under-18s need a parent or guardian to tick as well. Answers arrive in the same Formspree email.
- **Privacy Policy v1.3:** the dashcam clause no longer rules out consented sharing; new purpose 3.1(i), retention rows, right to withdraw consent, and Formspree and the social platforms listed.
- **PDFs:** `D4Driving_Terms_And_Conditions_v2.2.pdf` and `D4Driving_Privacy_Policy_v1.3.pdf` replace the older ones in every link. Old PDFs stay online for students who accepted them.
- **Mock test consent v1.1** (`mock-test-consent.html`): new Section 5 on withdrawing consent, all social channels named, and the form records the consent version.
- Service worker bumped to `d4driving-v57`.

---

## 53. Consents Tab in `admin.html` — ✅ 25 December 2026

A searchable record of who has said yes to photos and video, beside the Formspree emails.

- **Table:** `consents` in `d4driving-routes`. Admin-only through RLS `is_admin()`, no anon grants. The newest answer per form and email counts; a new No marks an earlier Yes as withdrawn.
- **Forms:** `terms.html` and `mock-test.html` post to the Edge Function `consent-submit` (`verify_jwt` off, own origin, honeypot, validation and hourly-cap checks), then email through Formspree. The email's `admin_record` line says if the entry was NOT SAVED, so Robert can add it by hand.
- **Tab:** search, filter, withdraw photo or video, a 7-day take-down reminder with a count on the tab, and a form for paper or message answers. It does not remove anything from social media.
- **Also fixed:** the terms form could be sent with a blank name or email; both are now required. The mock test form now shows an error if sending fails.
- **Privacy Policy:** v1.4 (consent records in Supabase, retention). Service worker `d4driving-v58`.
- **Source:** ops repo `supabase/consents/`.

---

## 54. YouTube Subscribers: 41,000+ — ✅ 25 December 2026

- Every "37,000+", "37k+", "37K+" and Polish "37 tys." on the site is now 41. The live count was 41,100 that day.
- Article `dateModified` not bumped, as this is a site-wide sweep. Service worker `d4driving-v59`.

## 55. Full Diary Sends Learners On, and TikTok — ✅ 26 December 2026

Asked for by Robert after the site audit found no free assessment times for 45 days.

- `book-assessment.html`: when a covered postcode has no free times, choosing manual opens Stuart's page and choosing automatic opens the waiting list. Before, both ended on a "diary is full" message.
- Each page shows a short note saying why (`?from=full`). Stuart's note also links to Robert's waiting list.
- The postcode and car choice fill in the waiting list form. They travel in the tab's `sessionStorage` (`d4-diary-full`), never in the address.
- If the last time goes while someone is booking, the message stays, with a link to Stuart added for manual.
- Titles, canonicals and schema on those three pages are unchanged. Service worker `d4driving-v60`.
- Also at Robert's request: `index.html` links to TikTok (`@d4drivingsom`) beside YouTube in the contact section and the footer, and in the schema `sameAs`.

---

## 56. Forms That Sent Nothing — ✅ 26 December 2026

- The homepage "Any Questions?" form said "Message sent!" but had no code to send anything. It was already like that on 1 April 2026. It is now two buttons: WhatsApp and call.
- The "Notify me" boxes for Boston and King's Lynn on `routes.html` did the same. They now open WhatsApp with the question filled in.
- New check: `node tools/check-site.js` fails if a form on any page sends nothing. Service worker `d4driving-v61`.

## 57. Website Redesign, Stage 1 — ✅ 26 December 2026

Robert chose the design (road signs and price boards, his own photo at the wheel), approved the plan, tried a private preview and said yes.

- **New homepage:** "When can you start?" (car and postcode, handed to `book-assessment.html` in the tab's storage, never in the address), "Where are you starting from?", filmed routes, pass rate, prices, instructors, passes and reviews. It says when Robert is next free, or that he is full, only when the booking diary has answered.
- **New pages** for what used to be homepage sections: `prices.html`, `book.html`, `driving-lessons.html`, `instructors.html`, `reviews.html`, `questions.html`, `ready-check.html`. `/#prices` and the other old addresses, the old Wix folders and the 404 page all lead to them.
- **`routes.html`:** 27 filmed drives by area and 5 roundabout guides, played on the page from youtube-nocookie.com only when pressed. The maps, playback, GPX and sign-in are below them, unchanged in function.
- **One menu and footer** on every public page, built from `tools/chrome/` by `tools/build-chrome.js`; bottom bar on phones; TikTok link; font Hanken Grotesk served from this site instead of Google.
- **Removed:** the "Breathe in" screen, the "Aa Comfort" button, the studio car picture and AI films (the films stay on the Polish page until stage 2), the Christmas banner.
- **Checks:** `check-site.js`, `check-pages.js` (layout and accessibility), and browser tests `test-home`, `test-pages`, `test-chrome`, `test-routes-page`. Service worker `d4driving-v63`.
- **To undo:** `git revert -m 1` the merge commit named "Redesign stage 1" on `main`, then bump the cache version.

---

## 58. Website Redesign, Stage 2 — ✅ 26 December 2026

Robert tried a private preview, asked for changes, and said yes.

- **Now in the new design:** `book-assessment.html`, `waiting-list.html`, `stuart-janiak.html`, `gift-cards.html`, `mock-test.html`, `test-ready.html`, `starter-pack.html`, `theory-quiz.html`, `manoeuvres-quiz.html`, `christmas.html`, `black-friday.html`, `terms.html`, `privacy.html`, `404.html`, `nauka-jazdy-peterborough.html`. Prices, payment links, forms and downloads are the same; wording was compared with the live pages and only small labels, emoji and repeated badges went. Stuart's bio is unchanged.
- **Robert's rule on areas:** regular lessons only in Peterborough and surrounding areas, with "Check your postcode" under it; Peterborough, Grantham, Kettering and Boston for 4-hour test preparation and test days; King's Lynn "coming soon". Applied to the lessons, prices, booking, questions, routes, home and starter pack pages.
- **Local passes:** 450+ (was 440+); The Ortons 83+, Stanground 74+, "Hamptons".
- **Faults fixed:** no main heading on the manoeuvres quiz, unlabelled list on the mock test form, weak contrast, a made-up cover on the starter pack page (now the PDF's real first page).
- **Polish page:** the car picture with points to press is now an open-and-close list with the same six texts. The AI films are gone.
- **Removed as unused:** `assets/css/redesign.css`, `assets/js/redesign.js`, `assets/media/`.
- **Files:** `assets/css/forms.css`, `assets/css/legal.css`. **New tests:** `test-booking.js`, `test-tools.js`. Service worker `d4driving-v64`.
- **Offer pages put away (Robert's request, 26 Dec 2026):** `black-friday.html`, and `christmas.html` once its offer ended at midnight on 26 December, are saved in `_saved-offers/`, which the site does not publish. Their addresses forward to `prices.html`. The README there says how to bring one back.
- **To undo:** `git revert -m 1` the merge commit named "Redesign stage 2" on `main`, then bump the cache version.

## 59. Website Redesign, Stage 3 — ✅ 26 December 2026

Robert tried a private preview and said yes. The redesign is complete.

- **All 74 articles and `article-template.html`** use the shared design. The article texts are identical (`check-site.js --bodies`). On phones the article now comes before the booking sign and share links.
- **Driving tips list (`blog.html`):** search, six topics instead of the single "Driving Tips" category, 12 articles at a time. Every link stays in the page for search engines. It is a text list on purpose: the article pictures are visibly computer-made.
- **"More on…" links** lead to three real articles on the same topic; before, all three went to `blog.html`. Every article is suggested by at least one other.
- **Pictures:** the 73 from the old blog provider's storage are now in `assets/img/articles/`. Page, sharing and search-engine pictures all use the new addresses.
- **Booking:** buttons go to our own pages, not straight to Cal.com. Grantham and Kettering articles and the test centre guide offer 4-hour test preparation, following Robert's rule on areas (§58).
- **Search-engine details:** titles, descriptions, addresses and dates are unchanged; the author link now points at `instructors.html#robert`.
- **Files:** `assets/css/article.css`, `assets/js/tips.js`, `tools/test-articles.js`; `tools/gen-articles.js` rewritten for the new list. Service worker `d4driving-v65`.
- **To undo:** `git revert` the commit named "Redesign stage 3" on `main`, then bump the cache version.

---

## 60. Article Corrections: 2026 Booking Rules, Independent Driving, Hempsted (27 December 2026)

Robert asked for three factual corrections to the driving tips articles. Each was checked against GOV.UK on the same day.

- **`dvsa-driving-test-changes-2026-explained.html`:** the speculative opening section is replaced with the confirmed booking rules (only the learner can book, two changes, three nearest centres, no cancellation finder services), linked to GOV.UK. The description is updated on the page, `blog.html` and `articles.json`.
- **Independent driving is now "20 to 35 minutes"** (was about 20) in `how-to-prepare-for-independent-driving.html`, `peterborough-driving-test-prep-that-works.html` and `peterborough-driving-test-centre.html`.
- **"Hampstead" is now "Hempsted"** in `review-test-preparation-sessions-peterborough.html`, matching `routes.html`.
- **For the Local SEO work:** some of these are location pages. If their text is rebuilt from the ops repo, carry the corrections over.
- **Files:** `dateModified` updated on all five pages; service worker `d4driving-v66`.

---

## 61. The Learner's Road on the Homepage — ✅ 1 January 2027

Robert liked a path on another website that draws itself as you scroll. Ours is a road: a grey C-HR+ with L-plates drives through five signs, from First lesson to Pass, after "Where are you starting from?".

- **How it works:** `assets/js/road.js` measures where the signs sit, draws the road past them and moves the car with the visitor's scrolling. It redraws when the page changes size. No library.
- **Details:** the car keeps left and backs up on scrolling up. Signs light as it arrives, and the L-plates go at the end, beside a "Check free times" button.
- **Calm by design:** nothing moves without scrolling. With reduced motion the finished road shows at once; without JavaScript the signs are a plain list. Screen readers get an ordered list, not the drawing.
- **Wording:** the five steps match `driving-lessons.html#steps`. Change one, change both.
- **Files:** `index.html`, `assets/css/home.css`, `assets/js/road.js`, tests in `tools/test-home.js`; service worker `d4driving-v67`.

---

## Pending Tasks

| Item | Owner | Notes |
|---|---|---|
| **Redesign: compare Search Console** | Claude | After 2 and 4 weeks (9 and 23 January 2027): clicks and positions before and after (§59) |
| **Own photos for the articles** | Robert, then Claude | The 73 article pictures are computer-made. Replace over time with real photos (§59) |
| **Unused `blog-template.html`** | Robert | Left from the old blog provider, still in the old design, used by nothing. Safe to delete |
| **King's Lynn test preparation** | Robert, then Claude | Shows "coming soon". When Robert adds the Cal.com event, replace that with a price and Book link on `prices.html` and `driving-lessons.html`, and update the sentences on the home, booking, questions and routes pages (§58) |
| **Grantham and Kettering lesson articles** | Local SEO work | Both read as regular lessons there; reword towards test preparation (§58) |
| **Local SEO — real links + genuinely local pages** | Robert + Claude | Spec and 17-task plan in the private ops repo (`specs/` and `plans/2026-09-24-local-seo*`). Executing since 25 Sep 2026, at Robert's pace. Pilot page live 3 Oct (§31). Batch 2, the six Peterborough route and test pages, is complete: all 6 live by 25 Oct (§32). Next is batch 3 (Peterborough general pages). Resume from `LOCAL-SEO-STATE.md` in the ops repo. The 23 location pages' article bodies will be rewritten — don't edit them in other work |
| **Cal.com T&C checkboxes** | Robert + Rakesh | Add required booking question to every event type: "I agree to D4Driving's Terms & Conditions: d4driving.co.uk/terms.html" |
| **Rakesh's Cal.com assessment price** | Rakesh | His 1.5hr assessment event displays no price — should show £45 |
| **Google review count in schema** | Robert + Claude | `aggregateRating` in index.html is a fixed number (36 at Aug 2026) — refresh every couple of months |
| **Rakesh's pricing on `index.html`** | Robert | Block packages for Rakesh not yet on main site pricing section — optional, his page covers it |
| **Orphaned file `vw-golf.webp`** | Robert | Old hyphen-filename version still in repo; safe to delete once confirmed unused |
| **Retired images `yaris-cross.webp` and `chr-plus.webp`** | Claude | Unreferenced since the C-HR+ launch (§23) and the roof-sign photo (§29), but kept so old social-media shares still show a preview. Safe to delete from about late October 2026 (`yaris-cross.webp`) and mid-November 2026 (`chr-plus.webp`) |
| **Test route packs — payment** | Robert + Claude | The entitlement model and the admin page are built (§34), but nothing is on sale, so every published route is free. Needs a Stripe Payment Link per centre and a webhook writing an `entitlements` row keyed by the buyer's email. Robert creates the links and holds the signing secret. Commercial model in the private ops repo |
| **Route playback teaser for paid routes** | Claude | Approved by Robert (28 Nov 2026) for when packs launch: the first few turns of a locked route animate (§48). Needs a server-side teaser track (RPC or view, first N waypoints only); design it with the `routes_public` hardening, never by adding `track` to that view |
| **Harden `routes_public` before the first pack sells** | Claude | Supabase's advisor flags the teaser view as a critical `SECURITY DEFINER` finding (§34). Harmless today — every published route is free — but one careless column added to that view would un-gate all paid content at once. Fix: grant `anon` only the teaser columns on `routes` and filter the definer view to `is_free = true`, then re-verify the anon / signed-in / entitled / admin access matrix by request |
| **Hazard perception clips** | Robert | Pupils use DTS Anytime for now (§49). Options: film his own dashcam clips with scoring windows (recommended), or license DVSA's. The player can be built once the clips exist |
| **Test route content** | Robert | Six routes are still unpublished. Grantham's only route needs waypoint names and a description before that centre can go live at all; Kettering's Pytchley route needs waypoint names and a walkthrough video |

---

## Brand Tokens (reference)

| Token | Value |
|---|---|
| Red | `#BD2026` |
| Red hover | `#d4252c` |
| Slate | `#2C3E50` |
| Sage | `#8FA3A0` (not for small text: 4.1 on slate, 2.6 on white) |
| Sage light | `#b4c4c1` (`--sage-hi`): small text on slate, 6.1 |
| Text on slate | White at 70% or more; menu 85% (§30) |
| Background | `#fbfdff` |
| Background 2 | `#f3f7fb` |
| Font | Hanken Grotesk, `assets/fonts/` |
| Border radius | 16px |
| Glass card | `backdrop-filter: blur`, `rgba` white bg |

---

## Architecture Notes

- Static HTML, no bundler. Pages share `assets/css/site.css`. The menu and footer come from `tools/chrome/` (§57)
- Hosting: **GitHub Pages** — `CNAME` contains `d4driving.co.uk`, branch: `main`
- **Canonical domain is non-www**; `www` 301-redirects to it. Every machine-readable URL — sitemap, schema, hreflang, canonical tags — must use the bare domain. Getting this wrong is what made Search Console report "couldn't fetch" for the sitemap in July 2026
- GitHub Pages runs on Linux → **case-sensitive filenames** (e.g. `Rakesh.webp` ≠ `rakesh.webp`)
- GitHub Action (file `blog-sync.yml`, now named **"Availability & Sitemap Sync"**) runs **hourly** — always `git fetch origin main && git merge origin/main` before pushing to avoid rejected pushes
- Formspree endpoint: `https://formspree.io/f/mwvzyrzz` (Robert's account, `info@d4driving.co.uk`)
- Cal.com embed (Robert): `calLink: "d4driving"`, `month_view`, inline
- Cal.com links (Rakesh): direct URL links, no embed
- **Supabase** is the only dynamic data source on the site — project `d4driving-routes`, ref `zzgmwdbvboalehafyict`, London, free tier. Only `routes.html` and `admin.html` talk to it; every other page is static. Access control is Row Level Security, because the key in the page is publishable by design (§34)
- `sw.js` serves navigations and `*.json` network-first and **everything else cache-first**, so any new dynamic endpoint must be added to its bypass list or the first response will be served for ever. Supabase is already bypassed (§34). Bump `CACHE` on significant changes — the current number is in the file
