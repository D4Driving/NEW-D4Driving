# D4Driving website — working notes

Static site for D4Driving School of Motoring, Peterborough. Plain HTML/CSS/JS,
single-file pages, **no build step**, served by GitHub Pages from `main`.

**This file is read automatically at the start of every session. Keep it short.**
Detail belongs in the private ops repo, not here.

---

## Before doing anything

1. **`git branch` and `git log --oneline -5`.** Work may already exist on a
   branch, and the checked-out branch may not be `main`. A fix was duplicated
   in Aug 2026 because this step was skipped.
2. **Check "In flight" below** for work in progress.
3. `git fetch origin main && git merge origin/main` **before every push** — an
   hourly Action commits to this repo and will otherwise reject the push.

## In flight


| Branch | What | Status |
|---|---|---|
| `lesson-credit-ledger` | Supabase lesson-credit ledger — migrations, instructors table | Database is on the live project (7 Nov 2026); student pages and opening balances are not. Do not ship the rest without asking Robert |
| `new-learner-booking` | Online assessment booking: **live since 7 Nov 2026** (Integration Plan §43). The Edge Functions and migrations are on this branch, not `main`. Keep Cal.com's assessment event until at least 21 Nov 2026 | Live; branch not merged |
| — (ops repo) | **Local SEO:** executing since 25 Sep 2026, at Robert's pace. Will rewrite the article bodies of the 23 location pages with his sourced local detail, fixing the 27 broken links inside them — **don't edit those bodies in other work**. Resume from `LOCAL-SEO-STATE.md` in the ops repo | In progress |

`main` is live. Anything merged to `main` is on the public site within ~2 minutes.

## Where things live

| | |
|---|---|
| **This repo (public)** | The website only. Plus `CHANGELOG.md` (written nightly by a routine) and `D4Driving_Franchise_Integration_Plan.md` (the build history, numbered sections). |
| **`D4Driving/d4driving-ops` (private)** | Everything internal — `product/` (PRODUCT.md, DESIGN.md, design critique), `business/` (pricing update, launch kit, project instructions), `plans/` + `specs/` (engineering), `competitors.md` + `reports/`. **Business strategy goes here, never in this repo.** Cloned locally at `Desktop\D4Driving Ops`. |
| **Cloud routines** | Competitor watch (Mondays 07:00 → ops repo `reports/`) and doc catch-up (nightly 20:00 → `CHANGELOG.md`). The nightly one also flags this file when it goes stale. |

## Standing rules

- **Advise before building** anything structural. Present the plan, then build.
- **SEO check on every change**: title/meta, canonical (non-www), OG/Twitter,
  one h1, alt text, schema, sitemap, internal links. Same pass, not a follow-up.
- **Update the docs in the same session** work ships — the Integration Plan and
  the ops repo. Move finished items out of "Pending", don't just append.
- **Never `git add -A`** here. Stage explicit paths and read the file list
  before pushing. This repo is public and pushed history cannot be retracted;
  a blanket add has already swept a private nested repo into a commit once.
- **Never commit** student or customer data, or `*.csv`. Strategy, pricing and
  design docs belong in the ops repo, not here. See `.gitignore`.

## Gotchas that have bitten before

- **Canonical domain is non-www** (`d4driving.co.uk`); www 301-redirects.
  Machine-readable URLs — sitemap, schema, hreflang — must all use non-www.
- **The mobile menu (`#mnav`) must live OUTSIDE `<nav>`.** The sticky nav's
  `backdrop-filter` creates a containing block that traps `position: fixed`
  descendants inside the 68px bar, making the menu invisible when scrolled.
- **GitHub Pages is case-sensitive.** `Robert.webp` ≠ `robert.webp`.
- **The electric car claim is deliberately narrow.** Robert's automatic car is
  a Toyota C-HR+ (from 20 Sep 2026). Say "one of very few electric tuition cars
  in Peterborough" or "the first C-HR+ teaching in Peterborough" — never "first
  electric car in Peterborough": Elliott's runs a Nissan Leaf, and Robert
  rejected that claim himself (ops PRODUCT.md). The 2030 phase-out date in the
  EV FAQ was his call to keep. The car's photo is `chr-plus-roof-sign.webp`
  (27 Sep 2026). `yaris-cross.webp` and `chr-plus.webp` (the launch photo) are
  unreferenced but kept so old social shares don't 404; delete once they've
  aged out. After any og:image change, Facebook keeps showing its saved preview
  for weeks until someone presses **Scrape Again** at
  developers.facebook.com/tools/debug. Robert did this for the homepage on 3 Oct
  2026, when it was still showing the Yaris.
- **Instructors (16 Dec 2026): Robert, plus Stuart Janiak (PDI, trainee).** Robert
  sponsors Stuart. Page `stuart-janiak.html` plus a homepage section under Robert's.
  Stuart's bio is Robert's text VERBATIM (keep "Bahrani", "license", "OCT 2026");
  add no facts about Stuart Robert hasn't given. No prices on his page; bookings go
  through Robert's 07872 347686. Rakesh (former franchisee) left 9 Nov 2026: never
  mention him; `rakesh.d4driving.html` forwards to the homepage. Terms/Privacy
  franchisee clauses stay. Robert's Cal.com is authoritative for his availability.
- **The headline stats live in several places; update them all together.**
  - **YouTube subscribers:** currently **41,000+** (25 Dec 2026; was 37,000+). It
    appears twice in each remaining article (the author bio and the YouTube box),
    including `article-template.html`, plus `index.html` and `mock-test.html`. The
    homepage hero writes it as `41<span>k+</span>` and the mock test offer box as
    `41K+`, so search for all three forms. The Polish page's proof row writes it as
    `41<span>tys.</span>`; it was missed in the Oct sweeps and still said 25 tys.
    until 1 Nov 2026.
  - **Local passes:** **440+**. **First-time pass rate:** **84%**.
  - Both of those appear in the `index.html` hero (`440<span>+</span>`,
    `84<span>%</span>`), its meta and og descriptions, two FAQ answers and their
    FAQ schema, and in `nauka-jazdy-peterborough.html` (the badge, the proof row
    and the meta description).
  - Never replace a bare "430": image file names contain it. Match "430+" and
    "430<span>" only.
- **Article pages are static and hand-maintained.** Nothing regenerates them
  since Soro was cancelled. Re-run `tools/gen-articles.js` if articles change.
- **Availability comes from Cal.com via a Cloudflare Worker, not the GitHub
  Action.** `tools/availability-worker.js` (deployed to a `*.workers.dev` URL,
  set as `AVAIL_LIVE_URL` in `index.html`) proxies Cal.com's public
  `slots/getSchedule`, which is authoritative — it applies Robert's buffers and
  minimum notice, so it never offers a slot it would refuse to book. Cal.com
  sends no CORS headers, hence the proxy. The page fetches it per load, so the
  section is always live. `availability.json` is only the fallback now.
- **GitHub's `schedule` trigger cannot be relied on here — do not try to fix it
  with the cron expression.** The availability sync decayed from 23 runs/day to
  ~3 from 26 Aug 2026. Moving it off the hour (`0` -> `23`) was tried on 28 Aug
  and made no difference: gaps stayed at 5-18h, and GitHub ignores the requested
  minute entirely (runs land at :06, :11, :49). `created_at` == `run_started_at`
  on every run, so the runs are never created rather than queued and delayed.
  Not a quota - the repo is public, so Actions minutes are unlimited. Every run
  that does fire succeeds. If hourly freshness matters, trigger it externally via
  the `workflow_dispatch` API; the staleness banner on the page is the safety net,
  not the fix.
- **The sitemap's `lastmod` reads each page's JSON-LD `dateModified`.** When you
  change an article's content, update its `dateModified`, or the sitemap keeps the old
  date. Don't bump it for site-wide sweeps such as the subscriber count. Pages without
  JSON-LD fall back to their last commit date (Integration Plan §39).
- **Bump the service worker cache version** (`sw.js`) on significant changes,
  or returning visitors keep the old assets. `/dl25/` (Robert's private,
  offline mock-test marker, Integration Plan §47) has its own `dl25/sw.js`:
  bump its `VERSION` when `dl25/index.html` changes.
- **48-hour booking notice lives in two systems** — `LEAD_HOURS` in
  `.github/workflows/blog-sync.yml` and Cal.com's own "Minimum Notice". Change
  one, change the other.
- **Deleting a code block:** read the whole region first. The Soro loader shared
  a `<script>` tag with the nav, burger and reveal JS; cutting to the closing
  tag destroyed all of it.
- **`404.html` is served at whatever dead address was requested** (e.g.
  `/post/…`), so every link and asset in it must be root-relative (`/…`); a
  relative link breaks there. Its `old-address-forwarder` script sends visitors
  from old Wix addresses to the pages that replaced them; keep its list current
  if one of those pages is ever renamed.
- **Folders like `about/`, `post/`, `service-page/` and `news/` are redirect
  pages, not clutter.** They send the old Wix addresses Google still knew about
  to their new pages (Integration Plan §27). Don't delete them, and keep them in
  step with the 404 forwarder.
- **Some brand colours fail contrast as text.** Ink Low (`#94a3b4`) and Sage
  (`#8fa3a0`) as text, white below 70% on slate, and red on slate all fail WCAG
  AA. Use Ink Mid, `--sage-hi` (`#b4c4c1`) and white at 70–85% (Integration
  Plan §30). Over a dark header the menu must be light until `.stuck`. The
  homepage and article pages still have the old colours (Pending).
- **Prices live in two places on the homepage:** the price cards in `index.html`
  and `lesson-calc.js`, which drives the lesson cost calculator under the block
  cards. Change one, change both, then run `node tools/test-lesson-calc.js`.
  The calculator reads the block payment links from the cards themselves.
  The booking card on every article (and `article-template.html`) also shows the £42,
  £37 and £45 prices, as do the homepage calendar badge and sticky phone button.
  `gift-cards.html` repeats the lesson and block prices too. Each gift card is
  its own Stripe Payment Link, so a price change there also needs the Stripe link
  changed. Robert makes cards and keeps the list in admin.html's Gift cards
  tab (Integration Plan §50). The certificate design loads from the admin-only
  `admin_templates` table: never put it, or any customer detail, in this public repo.
- **The waiting list form only works from d4driving.co.uk and localhost:4173.**
  The `waitlist-join` Edge Function refuses any other origin. If the site moves,
  add the new origin to `ALLOWED_ORIGINS` in the function (source in the ops
  repo, `supabase/waitlist/`) and redeploy. The public can't touch the
  `waitlist` table directly; only the admin page reads it (Integration Plan §37).
- **52 article files are forwarding pages now** (merged 25 Oct 2026, Integration Plan §40).
  Don't link to them, and don't recreate an article on the same topic: extend the kept
  page instead. The sitemap skips any page with `http-equiv="refresh"`. `blog.html` is
  the source for `articles.json` (`node tools/gen-articles.js .`), so a new article needs
  a card there, not just an `articles.json` entry.
- **Location pages carry Robert's own local knowledge.** Since the local SEO work
  (Oct 2026), road, junction and place names on the 23 location pages come only
  from his questionnaire answers in the private ops repo (`seo/questionnaires/`),
  and each was fact-checked by him. Never add a local name that isn't in those
  answers — run `seo/tools/check_page.py` from the ops repo before publishing.

## Owner

Robert — prefers plain summaries, decisions laid out with a recommendation, and
being asked before structural changes. Claims must be true and checkable; he
has corrected overclaiming before.
