# D4Driving website — working notes

Static site for D4Driving School of Motoring, Peterborough. Plain HTML/CSS/JS,
served by GitHub Pages from `main` exactly as committed. The only generated part is
the shared menu and footer: edit `tools/chrome/`, then run `node tools/build-chrome.js`.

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
| `claude/stoic-pasteur-sd54kc` | **Website redesign** (Integration Plan §57 to §59). All three stages live 26 Dec 2026. Compare Search Console after 2 and 4 weeks (9 and 23 Jan 2027) | Live |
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
- **The menu and footer are the same on every public page.** Never edit them between
  the `<!-- chrome:… -->` markers in a page: change `tools/chrome/menus.json` (Polish
  wording in `pl.json`) and run `node tools/build-chrome.js`. A new page needs the
  markers and, to highlight its menu entry, a line in `tools/chrome/pages.json`. Never
  put the phone menu inside an element with `backdrop-filter`: it traps `position: fixed`.
- **Before pushing page changes**, run `node tools/check-site.js --bodies` (links, SEO,
  prices, payment links, article texts unchanged) and the browser tests `test-home`,
  `test-pages`, `test-chrome`, `test-routes-page`, `test-booking`, `test-tools` and `test-articles` in `tools/`. Page styles are in
  `assets/css/site.css`, forms in `forms.css`, terms and privacy in `legal.css`, articles and the
  tips list in `article.css`.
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
  - **YouTube subscribers:** currently **41,000+** (25 Dec 2026; was 37,000+). It is in
    `tools/chrome/menus.json` (then rebuild), `index.html`, `instructors.html`, the
    box about Robert under each article, and `article-template.html`. The
    mock test page also writes `41K+`, and the Polish page `41<span>tys.</span>`.
  - **Local passes:** **450+** (26 Dec 2026; was 440+), split by area on `index.html` and
    `driving-lessons.html` (Hamptons, Werrington, The Ortons, Stanground). **First-time pass rate:** **84%**, on the homepage also
    "84 in 100". Both are in `index.html` (text, bars and its og/twitter descriptions),
    `reviews.html`, `questions.html`, `driving-lessons.html` and the Polish page (badge,
    proof row, meta description).
  - **Counts:** "74 articles" and "27 filmed drives" are in `menus.json` and `index.html`;
    the 27 also in `routes.html`, whose area counts must match its lists (tested).
  - Never replace a bare "430": image file names contain it. Match "430+" and
    "430<span>" only.
- **Where Robert teaches (his rule, 26 Dec 2026):** regular lessons only in Peterborough and
  surrounding areas. Peterborough, Grantham, Kettering and Boston are for 4-hour test
  preparation and test days; King's Lynn says "coming soon" until he adds a Cal.com event.
  Never offer regular lessons in the other towns (`test-pages.js` checks the main pages).
- **Finished offers live in `_saved-offers/`** (Black Friday; Christmas from 27 Dec 2026), which
  GitHub Pages does not publish. Their old addresses forward to `prices.html`. How to reuse
  one is in the README there.
- **Article pages are static and hand-maintained.** Nothing regenerates them
  since Soro was cancelled. Everything between `<div class="article-content">` and
  `<!-- /article text -->` is the text. Each article links to three others on its topic
  (`data-topic` on `blog.html`), and its picture is in `assets/img/articles/` (1200 px and 640 px).
- **Availability comes from Cal.com via a Cloudflare Worker, not the GitHub
  Action.** `tools/availability-worker.js` (deployed to a `*.workers.dev` URL,
  set as `AVAIL_LIVE_URL` in `assets/js/free-times.js`, used by `book.html`) proxies Cal.com's public
  `slots/getSchedule`, which is authoritative — it applies Robert's buffers and
  minimum notice, so it never offers a slot it would refuse to book. Cal.com
  sends no CORS headers, hence the proxy. The page fetches it per load, so the
  section is always live. `availability.json` is only the fallback now. The homepage's
  "Next free time" line is different: it asks the assessment booking diary (`start-box.js`).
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
- **Old homepage links such as `/#prices` are forwarded** by the small script at the top
  of `index.html` to the pages that replaced them. Keep it: old posts and Google use them.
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
  Plan §30). Over a dark header the menu must be light until `.stuck`.
- **Prices live in several places; change them together.** `prices.html`,
  `lesson-calc.js` (drives the block picker; run `node tools/test-lesson-calc.js`),
  `driving-lessons.html`, `questions.html`, the board and answers on `index.html`, and
  `tools/chrome/menus.json` (£45, £160, £840). `check-site.js` fails on an unknown price.
  The block picker reads the payment links from the table on `prices.html`.
  The sign beside every article (and `article-template.html`) also shows the £42,
  £37 and £45 prices; on the Grantham and Kettering articles and the test centre guide it
  shows £160 test preparation instead.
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
