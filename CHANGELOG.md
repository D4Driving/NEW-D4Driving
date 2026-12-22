# D4Driving — Work Changelog

This file is auto-maintained by a daily routine as a backstop to the main plan doc (`D4Driving_Franchise_Integration_Plan.md`). It exists so no day's real work goes undocumented if it's ever missed during a working session — not a replacement for the plan doc.

## 2026-12-21
- Added a mileage tab to the private "second brain" tool: business miles driven by each car (Aygo, C-HR+) shown as a stacked bar chart, viewable by day, week, month or year, with the yearly view switchable between UK tax year and calendar year. The figures come from the same private, access-code-protected area as before; no pupil or customer data is involved or stored in this public repo.
- Made prices, refund terms and the new-student assessment wording consistent across the site: all 73 article pages and the article template now show the same £42/hour, "blocks from £37/hour for 20 hours," and £45 assessment wording as the homepage. Refund terms were tightened up (full refund within 14 days minus lessons taken; after that, unused hours minus unavoidable costs) under a new Terms & Conditions v2.1, linked everywhere the old v2 was. Gift cards and the Christmas block offer now state that no separate assessment is needed. Site's offline cache bumped (service worker v55) so returning visitors see the changes.
- _Commits: 1632e89, f7a0aec_
- _Plan doc status: already documented — Integration Plan §51 (prices/refunds/assessment, added in f7a0aec) and the mileage-tab note under §45 (added in 1632e89) both cover today's work in full._
- _CLAUDE.md status: accurate — f7a0aec itself extended the prices gotcha to mention the article booking cards, homepage calendar badge and sticky phone button, which is correct and consistent with the existing entry. Nothing today lands on or contradicts the "In flight" table (no evidence `lesson-credit-ledger` or `new-learner-booking` reached main)._

## 2026-12-19
- Added a Gift Cards tab to the admin page so Robert can manage gift cards himself: the card list and the certificate design both live in admin-only database tables (not in this public repo), with the PDF built in the browser and nothing emailed automatically. Updated the Privacy Policy (now version 1.2, December 2026) to disclose gift card data — buyer/recipient names, the email a card is sent to, any message, and balance used — and added it to the Supabase section and the 6-year retention table. Bumped the site's offline cache (service worker v54) so returning visitors see the change.
- _Commits: bbe1af9_
- _Plan doc status: already documented — Integration Plan §50 (added in the same commit) covers the tables, functions, PDF generation and source location in full._
- _CLAUDE.md status: accurate — the same commit updated CLAUDE.md's gift-card gotcha itself, replacing the old "ops repo gift card maker" line with the new admin.html tab and `admin_templates` table. Nothing today lands on or contradicts the "In flight" table._

## 2026-12-16
- Added a second instructor to the site: Stuart Janiak, a trainee (PDI) that Robert sponsors. New page `stuart-janiak.html`, plus a new homepage section underneath Robert's, both laid out like Robert's existing instructor page. Stuart's bio is Robert's own text, used word for word; his page has no prices, and booking enquiries go through Robert's phone number rather than a separate contact route. The new page was added to the sitemap and the site's offline cache was bumped (service worker v53) so returning visitors see the update.
- _Commits: bfda248_
- _Plan doc status: ⚠ NOT yet in D4Driving_Franchise_Integration_Plan.md — the plan doc's last entry is §49 (mock theory test); this instructor-roster change needs its own numbered section._
- _CLAUDE.md status: accurate — the same commit updated CLAUDE.md's "Instructors" gotcha itself, replacing the old "Robert is the only instructor" line with the new Stuart Janiak entry. Nothing today lands on or contradicts the "In flight" table._

## 2026-12-10
- Added a Christmas driving-lesson deal page and a matching homepage banner, replacing the Black Friday one. Four block offers for new learners or as a gift — 5 hours £190, 10 hours £349, 15 hours £499, 20 hours £649, paid through Stripe — with 20 places in total, running until midnight on Boxing Day. The new page has its own product and FAQ schema, meta tags and a canonical link, and is in the sitemap. The site's offline cache was bumped (service worker v52) so returning visitors see the new banner.
- _Commits: d01c329_
- _Plan doc status: ⚠ NOT yet in D4Driving_Franchise_Integration_Plan.md — needs folding in (the plan doc's last numbered section is §49; this launch has none yet)._
- _CLAUDE.md status: accurate — nothing in CLAUDE.md is contradicted, and nothing lands on the "In flight" table today. One thing worth noting next session: the old `black-friday.html` page is still on disk and still in use as a template/precedent but is no longer linked from the homepage banner (which now points to `christmas.html`); it isn't flagged as a forwarding page or removed, so it's just an orphaned promo page for now, not a CLAUDE.md inaccuracy._

## 2026-12-06
- Turned the 20-question theory quiz into a full mock theory test, free with no sign-up: an official-format mock (50 questions, 57-minute timer, pass mark 43, flag and jump between questions, full review at the end), practice by topic with the answer explained after each question, and a "weak spots" mode that brings back every question answered wrong until it's answered right. The question bank grew to 701 of D4Driving's own questions across all 14 official topics, and 12 wrong or outdated answers in the old questions were fixed along the way.
- Added a hazard perception card: pupils are asked to WhatsApp Robert their name and email, and he sends them a Driving Test Success Anytime link with 3 months' free access, while a dedicated hazard perception player isn't built yet.
- Added official DfT sign images to 59 sign questions and pictures to all 7 road marking questions (box junction, double yellow lines, edge line, give way triangle, zebra zigzags, hazard line, deflection arrow), sourced from gov.uk under the Open Government Licence with credit in the page footer. Two existing questions were corrected while sourcing the images (the "car driving into water" sign is actually the quayside sign, not the ford sign; the headroom sign is a red triangle, not yellow and black).
- Updated the homepage promo for the new 700+ question, 57-minute mock test, and bumped the site's offline cache three times (service worker v48, v49, v51) so returning visitors see the new quiz instead of a cached old version.
- _Commits: d28c3e2, 4854b66, 082a24a, fcf3d8a, a270cc7, 9e6327f, d7e3d0f_
- _Plan doc status: already documented — Integration Plan §49, built up across the same commits, covers the modes, question bank, sign/marking images and licensing in full._
- _CLAUDE.md status: accurate as written, but worth a look next session — nothing in CLAUDE.md is contradicted, and nothing lands on the "In flight" table today. Today's work did introduce workflow details CLAUDE.md doesn't mention yet, close in spirit to its existing "Gotchas" entries: question IDs in the theory bank are positions in the build, so inserting new questions mid-file scrambles everyone's saved progress (new questions must go in a new file or at the end of the last one); the bank is edited as source `.txt` files and rebuilt with `node tools/build-theory-bank.js`, never by hand-editing `questions.json`; and sign/marking images are Crown-copyright DfT/Highway Code assets mapped by `tools/theory-bank/sign-images.json`, generated via `tools/make-sign-images.py`, with a full extra set kept on Robert's own PC (`D:\CLAUDE PROJECTS\ROAD MARKINGS`) rather than in this repo._

## 2026-11-30
- Added a "Play route" button to every test route on `routes.html`: the map draws the route turn by turn, zooms into each turn and names it in a live counter (e.g. "Turn 3 of 14: Queensgate Rdbt – straight, 2nd exit"), so pupils can watch a route rather than just see it drawn on the map. It only plays routes the visitor is actually allowed to see — a locked, paid route still shows no track and no Play button. Map tiles now come from MapTiler (with an automatic fallback to OpenStreetMap if the map key is ever refused), and the site's offline cache was bumped (v46) so returning visitors get the update.
- Removed "Hazard Perception (coming soon)" from the homepage's Extras menu — it's no longer listed as an upcoming feature. The offline cache was bumped again for this.
- _Commits: db8f84a, f57bc2b, f468afc_
- _Plan doc status: already documented — Integration Plan §48 (added in the same commits) covers the route playback feature in full, including the MapTiler key restriction and the locked-route protection. The Extras menu removal is a small content tidy with no section of its own, consistent with how similarly small removals have been handled before._
- _CLAUDE.md status: accurate as written, but worth a look next session — CLAUDE.md's "Gotchas" section documents one third-party integration that uses a locked/restricted API key (the Cal.com availability proxy via Cloudflare Worker); today's route-playback feature adds a second one, a MapTiler key restricted to d4driving.co.uk with an OpenStreetMap fallback, that isn't mentioned there yet. Nothing today lands or contradicts the "In flight" table: no positive evidence that `lesson-credit-ledger` or `new-learner-booking` reached main._

## 2026-11-29
- Added a private mock-test marking app for Robert's own use on his phone or tablet in the car, at a hidden address (`/dl25/`). It marks page 1 of the DVSA DL25 sheet — candidate and vehicle details, every fault row with driving/serious/dangerous marks and an undo button — and works out a pass or fail automatically (more than 15 driving faults, or any serious/dangerous mark, is a fail), which Robert can override. It can share a branded result image or a DL25-style PDF, both built in the browser with no outside libraries. It works without a signal (its own offline cache) and keeps tests only on the device itself, never sent to a server or stored in this repo.
- _Commits: d1aa6ef, 270cf87, 05d7b8e_
- _Plan doc status: already documented — Integration Plan §47, added in the same session, covers the app in full._
- _CLAUDE.md status: accurate — the same session added a gotcha under "Bump the service worker cache version" naming `dl25/sw.js` and its own `VERSION`. Nothing else in today's commits lands or contradicts the "In flight" table, "Where things live", "Standing rules" or "Gotchas" sections._

## 2026-11-26
- Launched a Black Friday offer for new learners: a new page (`black-friday.html`) with three block-lesson deals — 10 hours for £350, 15 hours for £500, 20 hours for £650, each with its own Stripe "buy now" link — limited to 10 places and running 27–30 November 2026. A banner on the homepage promotes the offer and both the banner and the page's buy buttons switch themselves on and off automatically by date, so no one needs to remember to remove them afterwards.
- Bumped the site's offline cache version (service worker v45) so returning visitors see the new banner instead of a cached copy of the old homepage.
- _Commits: 5725054_
- _Plan doc status: ⚠ NOT yet in D4Driving_Franchise_Integration_Plan.md — the plan doc's last entry is §46 (24 Nov 2026, homepage/Polish redesign); this Black Friday launch needs its own numbered section added._
- _CLAUDE.md status: accurate — nothing in today's commit lands or contradicts anything in the "In flight" table, "Where things live", "Standing rules" or "Gotchas"._

## 2026-11-25
- Redesigned the homepage and the Polish page (`nauka-jazdy-peterborough.html`) with a calmer, more premium look: a hero video of the C-HR+, a five-stage "your journey" section, an interactive car, a "test-ready?" quiz, two learning games (a road-signs memory game and Highway Code questions), a skippable 3-second intro shown once before booking, and a comfort panel (bigger text, higher contrast, calmer motion) that remembers the visitor's choice in their own browser. Brand colours and fonts are unchanged; nothing is stored about quiz or game answers.
- Added Boston as a fourth driving test centre: its own centre card, a £160 Boston Test Prep booking option, and matching updates to the homepage hero, page description, structured data, FAQ, every article's author bio, `article-template.html` and the starter pack. Article body text and the routes page were deliberately left alone — no Boston routes written yet.
- Bumped the site's offline cache version (service worker v44) so returning visitors get the new design instead of a cached copy of the old one.
- _Commits: 1f30d39, 88f96ec_
- _Plan doc status: already documented — Integration Plan §46, added in the same commit, covers all of the above in full._
- _CLAUDE.md status: accurate — no entry needed updating. This work isn't one of the branches tracked in the "In flight" table, and a spot-check of the headline stats (37,000+ subscribers, 440+ passes, 84% pass rate) shows they survived the redesign in the exact formats CLAUDE.md names._

## 2026-11-17
- Robert's personal task tool (`brain.html`, the "second brain" paired with his Telegram bot) gained three features in one evening: a microphone button that records what he says and sends it automatically once he stops talking, with spoken replies played back out loud (a speaker button lets him turn that off per device); an on-request news briefing — UK headlines, Peterborough/local news, and driving & DVSA news — when he asks for it by voice, text, the page, or `/news`; and, behind the scenes, per-pupil lesson notes (progress, next lesson plan, test date/centre), business expense tracking and daily mileage logging per car. None of this reaches the public site, and the pupil/expense/mileage data lives only in the tool's own private database, never in this repo.
- _Commits: 897733a, 653c197, c7ca0ac_
- _Plan doc status: already documented — Integration Plan §45 was updated in the same commits with all three additions._
- _CLAUDE.md status: accurate, but a gap flagged in last night's entry below is still open: CLAUDE.md's "Gotchas" section has no entry for the noindex/private utility pages (`admin.html`, `brain.html`). Tonight's commits only grew `brain.html`'s scope (voice, news, pupil/expense/mileage data) without touching CLAUDE.md, so that gap is now a day older — worth adding a short gotcha next session._

## 2026-11-16
- Added a new page, `brain.html`, for Robert's own personal task-and-notes tool ("second brain" — tasks, notes, repeating tasks, paired with a Telegram bot). It is not part of the public website: it's kept out of Google the same way as the existing `admin.html` (marked noindex, blocked in `robots.txt`, left out of the sitemap), it shows nothing without Robert's own access code, and nothing on the site links to it. Its data lives in its own Supabase project, reached only through a dedicated Edge Function; the page itself holds no key.
- _Commits: 55240cb_
- _Plan doc status: already documented — the same commit added Integration Plan §45, covering what it is, where its data lives, and the instruction not to restyle it or add it to any menu._
- _CLAUDE.md status: accurate, with one gap worth folding in next session: CLAUDE.md's "Gotchas" section documents `admin.html` nowhere, so there was already no entry to update — but there are now two noindex/robots-disallowed utility pages (`admin.html` and `brain.html`) that a future session could easily miss, restyle or link to by accident. Worth adding a short gotcha naming both, and confirming with Robert that housing his personal task tool in the public site repo (rather than the private ops repo) was the intended home for it._

## 2026-11-09
- Removed Rakesh from the public website after he ended his franchise agreement — the site now shows Robert as the only instructor. The homepage lost the instructor picker, the VW Golf fleet card and Rakesh's "Hi, I'm Rakesh" section, and both FAQs (plus their schema) now name Robert only. His page (`rakesh.d4driving.html`) now just forwards visitors to the homepage and is out of the sitemap. Gift card wording was updated to Robert only — no cards were ever sold for Rakesh. His two photos and the VW Golf photo were deleted, and he was removed from the availability-checking tool's source code (the live copy still needs the file re-pasted in by Robert, but this is harmless since the site never asks for him). The Terms and Privacy "Franchisee Instructor" clauses and all headline stats were left as they were, both by Robert's choice.
- _Commits: fdc0c0b_
- _Plan doc status: already documented — the same commit added Integration Plan §44, covering the change in full._
- _CLAUDE.md status: accurate — the same commit already updated the relevant gotcha (the case-sensitive filename example and the Cal.com note, both rewritten to describe Robert as sole instructor) and the file list it touched doesn't affect the "In flight" table. Nothing in today's work contradicts anything else in "Where things live" or "Standing rules"._

## 2026-11-07
- Launched online assessment booking on the website itself: new learners can now check availability, pick a time and pay the £45 assessment fee by card at a new page, `book-assessment.html`, instead of being sent to Cal.com. It went up unlinked first for a test run, then on 7 November was linked from the homepage and switched on for real — tested with Stripe's sandbox and then one real £45 booking, which was refunded. Cal.com's old assessment booking link stays live as a fallback until at least 21 November.
- _Commits: afebbf1, 237c818, 68b263f_
- _Plan doc status: already documented — the 68b263f commit added Integration Plan §43, covering the feature, Robert's booking rules, and the rollback plan._
- _CLAUDE.md status: accurate — the same commit updated the "In flight" table itself, both the new `new-learner-booking` row and the `lesson-credit-ledger` row. Nothing else in today's work touches "Where things live", "Standing rules" or "Gotchas"._

## 2026-11-01
- Launched a new page, `test-ready.html`, selling two printable PDF revision products through Payhip: the Test Ready Pack (£12) and a Complete Bundle (£24) that adds a supervisor's Practice at Home guide. It's linked from six related articles and an upsell on the starter pack page — a soft launch via Robert's YouTube poll, not yet on the homepage or in the menu.
- Added the Test Ready Pack to the homepage's Extras dropdown and mobile menu after all, at Robert's request the same day.
- Fixed the starter pack page, which said teaching started in 2009 — it now matches the footer, articles and Test Ready Pack at 2017.
- Made the homepage menu and logo readable over the dark hero before the nav turns white on scroll: menu links are now light instead of barely-visible dark text, and the logo sits on a small white card on the ten pages with a dark-hero nav (home, 404, gift cards, mock test, Polish page, Rakesh, privacy, terms, waiting list, test-ready).
- Fixed the Polish page's YouTube subscriber count, which still said "25 tys." — missed in the October stat sweeps because that page writes the number in a different form (the other two forms were already caught).
- _Commits: c20698a, 6550e17, 91d70ef, 729603e, dd5f879, 1d9205c_
- _Plan doc status: already documented — each commit added or updated its own section in D4Driving_Franchise_Integration_Plan.md (new §42 for the Test Ready Pack, with the menu addition, starter-pack date fix and nav/logo readability work folded into §42 and the existing readability-task Pending row as they landed)._
- _CLAUDE.md status: accurate — the 1d9205c commit already added the Polish page's "tys." form to the YouTube-subscriber gotcha itself, so nothing further needed changing there. The "In flight" table is unchanged and still correct: nothing in today's commits shows the `lesson-credit-ledger` branch or the ops-repo local SEO rewrite landing on main._

## 2026-10-25
- Finished local SEO batch 2: the test-preparation-session review page and the success-story page now carry Robert's own fact-checked detail (what his 4-hour test prep session covers, the two independent-driving routes, and a real anonymous pass story replacing the old invented one), with a couple of old broken links fixed along the way. That's 6 of 6 pages in this batch now live.
- Added last-modified dates to the sitemap, taken from each page's own "last changed" date rather than its git history, so a site-wide wording tweak (like today's stats update) doesn't make every page look freshly changed to Google.
- Merged 52 near-duplicate articles — ones answering the same question as a stronger page — into their strongest match, with old links and the blog page repointed so nothing breaks. This was aimed at the 111 pages Google had been choosing not to index.
- Refreshed the headline stats everywhere they appear on the site: YouTube subscribers to 37,000+, local passes to 440+, and the first-time pass rate to 84%.
- Updated the homepage to drop the "Peterborough's first electric car" wording (which overclaimed — Elliott's also runs an electric car) in favour of the approved phrasing, and trimmed the homepage's search-result description to around 150 characters so Google displays it in full rather than cutting it off.
- _Commits: 96f665c, a27652d, 3a3f971, 200472c, ac288ac, e618a48, f52852e, 065665b, c5c79d8_
- _Plan doc status: mostly already documented — local SEO batch 2 (§32), sitemap lastmod (§39), the article merge (§40) and the stats refresh (§41) were all added to D4Driving_Franchise_Integration_Plan.md in today's own commits. ⚠ The two homepage wording commits (96f665c, a27652d — dropping the "first electric" claim and trimming the meta description) are NOT yet in the plan doc — worth a short note, possibly folded into §23 (the C-HR+ launch section) rather than a new section._
- _CLAUDE.md status: accurate — today's commits (200472c, ac288ac, f52852e) already updated the relevant gotchas themselves (subscriber/pass-rate figures, the article-merge note, the sitemap lastmod note), and the homepage wording commits used the already-approved C-HR+ phrasing from the existing gotcha, so nothing there needed a change. The "In flight" table is unchanged and still correct: nothing in today's commits shows the `lesson-credit-ledger` branch or the ops-repo local SEO rewrite (still mid-batch, 7 of 23 pages so far) landing on main._

## 2026-10-23
- Published a new article, "Peterborough Driving Test Centre: A Test-Day Guide" — a test-day walkthrough covering getting there, parking, the waiting area, the eyesight check, the drive, the result, using your own car, what to bring, bad weather, and common myths about the Fengate test centre. Local detail (parking, directions, timing) comes only from Robert's own answers to the site's local-knowledge questionnaire, fact-checked by him on 23 Oct; rules and the DVSA pass rate (52.8% at Peterborough vs 50.0% across Great Britain, April 2025–March 2026) link straight to GOV.UK/DVSA. The page is listed on the blog, in the sitemap, and the site's offline cache was bumped so returning visitors see it.
- _Commits: d771f26_
- _Plan doc status: already documented — the same commit added Integration Plan section 38, covering the page, Robert's choices, sourcing and the pass-rate figure in full._
- _CLAUDE.md status: accurate — today's work doesn't contradict "Where things live", "Standing rules" or "Gotchas"; it follows the existing local-knowledge sourcing and fact-checking process (extended here to a new test-centre guide rather than one of the 23 location pages) and bumped the service worker cache version as the gotcha already instructs. The "In flight" table is unchanged and still correct: nothing in today's commit shows the `lesson-credit-ledger` branch or the ops-repo local SEO rewrite landing on main._

## 2026-10-19
- Launched a new driving lesson gift cards page: seven Stripe-powered cards (1-hour, 2-hour, each lesson block, and a "choose the amount" option from £42 to £1,000), with terms, how-it-works and FAQ agreed with Robert. It's linked from the Extras menu, the mobile menu and under the homepage lesson calculator, and added to the sitemap. The private gift card maker and the real code list stay off this public site, in the ops repo.
- Raised the YouTube subscriber count shown across the site from 32,000+ to 36,000+, in all 128 files that mention it (homepage, mock test page, and every article's author bio).
- Fixed the mobile menu on the new gift cards page and on the mock test page: the hover effect was animating the menu item's padding on every frame, causing it to visibly shift; it now only changes colour on hover, matching the rest of the site.
- _Commits: a3e423c, 5455d77, 84a2089_
- _Plan doc status: gift cards and the subscriber count update are already documented — the a3e423c commit added Integration Plan sections 35 and 36 in the same commit. The two mobile-menu hover fixes (5455d77, 84a2089) are ⚠ NOT yet in D4Driving_Franchise_Integration_Plan.md — small enough that they may not need their own section, but worth a one-line mention under §35 since they touch the page it just added._
- _CLAUDE.md status: accurate — the a3e423c commit already updated both the YouTube subscriber count gotcha and the "prices live in two places" gotcha (to mention gift-cards.html) in the same commit. The "In flight" table is unchanged and still correct: nothing in today's commits shows the `lesson-credit-ledger` branch or the ops-repo local SEO rewrite landing on main._

## 2026-10-09
- Fixed a bug on the interactive routes page: on 9 Oct the page showed no routes at all after one background data call came back with a temporary error, even though the route data itself had loaded fine. The page now keeps showing routes when that happens — at worst a pack price is briefly missing from one card — and it quietly retries once before giving up, so a brief blip no longer blanks the page. A new automated test file covers this and 11 other scenarios for that page.
- Wrote up the interactive routes page, its Supabase back end and the admin page into the main plan doc for the first time — this feature was built in July and extended through August and October without ever being recorded there. The write-up covers the data model, access control, the admin sign-in flow, and four bugs that have bitten in the past (including today's).
- _Commits: 67b72db, 75c7de5_
- _Plan doc status: already documented — the 75c7de5 commit added Integration Plan section 34 covering both the feature history and today's fix_
- _CLAUDE.md status: ⚠ stale — CLAUDE.md's "Where things live" and "Gotchas" sections still don't mention the routes page / Supabase / admin page feature at all, even though it's been live since July and is now documented at length in Integration Plan §34. Worth pulling into CLAUDE.md next session: (1) Supabase (`routes.html`, `admin.html`) as the site's only dynamic data source, with Row Level Security as the access control and the rule against adding paid columns to the publicly-readable `routes_public` view; (2) the service worker's cache-first default being a trap for any future dynamic endpoint — it must be added to the bypass list or the first response is cached forever; (3) today's lesson — a failed secondary API call must not be allowed to discard data that already arrived (now fixed with `Promise.allSettled` plus a single retry on transient errors). The "In flight" table is unchanged and still correct: nothing in today's commits shows the `lesson-credit-ledger` branch or the ops-repo local SEO rewrite landing on main._

## 2026-10-08
- Added a lesson cost calculator under the block-booking price cards on the homepage: learners drag a slider from 1 to 40 hours and see the cheapest combination of block and single lessons, the price per hour, and the saving against paying £42 an hour for single lessons one at a time. The Semi-Intensive package (which bundles in test prep) is deliberately left out of the calculation, and the £45 assessment fee is mentioned rather than added to the total. The button either buys the matching block directly or jumps to the booking section, depending on the hours chosen.
- _Commits: 1d55c3d_
- _Plan doc status: already documented — the same commit added Integration Plan section 33 recording the calculator_
- _CLAUDE.md status: accurate — the same commit added the gotcha that prices now live in two places (the homepage price cards and `lesson-calc.js`) and must be changed together, with `tools/test-lesson-calc.js` run afterwards. The "In flight" table is unchanged and still correct: nothing in today's commit shows the `lesson-credit-ledger` branch or the ops-repo local SEO rewrite landing on main._

## 2026-10-07
- Two more of the 23 location pages got Robert's own local knowledge added, continuing the local SEO rewrite: the roundabout-lessons page now has a new section on how he builds up roundabout practice in Peterborough (starting at Bretton or Ravensthorpe, then the City Hospital roundabout, then the Junction 20 Spiral and Eye Services roundabouts), and the test-warm-up page now explains his usual hour-long warm-up drive before a test, including where it starts and the car-park-timing rule. That's 4 of the planned 6 Peterborough route/test pages now live with Robert's own detail (2 more went live yesterday, 6 Oct); two pages — review-session and success-story — are still to come.
- _Commits: 47b5cab, be4036b, 6339136, ec2f8a9_
- _Plan doc status: already documented — each page's commit added its own dated entry under Integration Plan section 32, and the Pending Tasks row for local SEO already reflects "4 of 6 live"_
- _CLAUDE.md status: accurate — nothing in today's work contradicts "Where things live", "Standing rules" or "Gotchas". The "In flight" table is unchanged and still correct: the local SEO rewrite is still in progress (2 of 6 batch-2 pages remain), and the lesson-credit-ledger branch shows no evidence of landing on main_

## 2026-10-04
- Rewrote the first of the 23 location pages under the local SEO plan — the "driving lessons for anxious adults in Peterborough" page — with Robert's own local knowledge: a new section explaining that lessons start from the learner's address and nervous learners' first drives happen on quiet residential roads around Stanground or Gunthorpe, plus one sentence on the electric C-HR+ from his approved press quote. Also fixed three old broken links on that page and a capital-W homepage link, and removed a claim about Peterborough's roads that hadn't come from Robert.
- Recorded two lessons learned in the project's session-start notes: that Facebook keeps showing an old link preview for weeks after a photo changes until someone presses "Scrape Again" in its Sharing Debugger, and that local place names on the 23 location pages must come only from Robert's own questionnaire answers, checked with the ops repo's page checker before publishing.
- _Commits: 60c87b1, 1298e35, e8c67bb_
- _Plan doc status: already documented — the location-page commit added Integration Plan section 31 in the same batch of work, and the Pending Tasks row for local SEO already points to it_
- _CLAUDE.md status: accurate — the same commits added both new gotchas (Facebook preview caching, location-page sourcing) directly to CLAUDE.md. The "In flight" table is unchanged and still correct: only 1 of 23 location pages has landed, and the lesson-credit-ledger branch shows no evidence of landing on main_

## 2026-09-27
- Added a branded 404 page: dead links now get the site's own header, footer and a "Wrong turn?" message with quick links to prices, availability, driving tips and the mock test, instead of GitHub's bare error page. It also automatically forwards old Wix-site addresses to wherever that content lives now.
- Added redirect pages for 19 more old Wix addresses that Google's Search Console still had on file (about, contact, faq, testimonials, booking, pricing, lessons, news and others), so those stale search results now land visitors on the right page instead of a dead end.
- Removed two robots-blocked, no-index pages (the admin page and the mock-test consent page) from the sitemap, since listing them was inviting Google to crawl pages the site had told it to ignore.
- Replaced the Toyota C-HR+ launch photo with a new shot that actually shows the car's D4Driving roof sign, across all 22 places the image is used site-wide, including every page's social-share image.
- Fixed low-contrast text (menu links, red headline text, small labels and footer text) on the Privacy, Terms, Rakesh and mock-test pages so it meets accessibility contrast standards; the homepage and article pages still need the same pass and remain on the pending list.
- Corrected the last three leftover "21,000+ / 21K+" YouTube subscriber mentions on the mock-test page to the current 32,000+ figure.
- _Commits: 1778d19, 497e1df, 69e5d2e, 1ee3f16, 1968834, 381921a_
- _Plan doc status: already documented — each commit added its own numbered section (26–30) to D4Driving_Franchise_Integration_Plan.md in the same commit_
- _CLAUDE.md status: accurate — each commit updated CLAUDE.md's relevant gotcha in the same commit (404 page, redirect folders, roof-sign photo, subscriber count, contrast). The "In flight" table is unchanged: neither the lesson-credit-ledger branch nor the ops-repo local SEO rewrite shows any evidence of landing on main today._

## 2026-09-25
- Fixed 54 broken links left over from the old Wix site, spread across 19 article pages — old booking-page and blog-post addresses that no longer exist and were sending visitors to a 404. Each was pointed at wherever that content now lives: some to the same article under its new name, some to the pricing section, some to the closest current article on the same topic. The site's offline cache version was bumped so returning visitors pick up the fix. A follow-up check found no other broken internal links left, aside from the 27 already flagged inside the 23 location pages, which the ongoing local-SEO rewrite is fixing page by page.
- `CLAUDE.md`'s "In flight" table was updated the same evening: the now-finished broken-links item was folded into the local SEO row (since that project also covers the remaining 27 location-page links) rather than left as a separate line.
- _Commits: 58cd6fa, 572e2a3_
- _Plan doc status: already documented — the commit itself added Integration Plan section 25 and moved the item out of Pending_
- _CLAUDE.md status: accurate — updated in the same session as the commit above; nothing in today's work contradicts anything else in the file_

## 2026-09-24
- No website changes today — the only real (non-bot) commits were a documentation reconciliation pass on the project plan and the session-orientation file. The 12 September phone logo fix (previously shipped but never recorded) was added to the main plan doc as a new numbered section. The pending-tasks list was tidied: the electric car launch and the Rakesh iCal item were removed as done/superseded, and the local SEO project, the Wix-era broken-links clean-up, optional sitemap dates, and the retired old-car photo were added so nothing tracked is out of date.
- A second correction fixed the homepage reorder's recorded date (it actually shipped 1 September, not 29 August as the doc said) and noted that the two-row hero button layout issue, which the doc still listed as an open cosmetic issue, was actually fixed the same day.
- `CLAUDE.md`'s "In flight" table was updated in the same pass to warn other work away from editing the 23 location-page article bodies, which a planned local SEO rewrite will touch.
- _Commits: c19c35b, 8465412_
- _Plan doc status: already documented (these commits are themselves the plan-doc corrections)_
- _CLAUDE.md status: accurate — updated in the same batch as the commits above; nothing in today's work contradicts anything else in the file_

## 2026-09-20
- Robert's automatic car changed from the Toyota Yaris Cross to a fully electric Toyota C-HR+, collected today; the website switched over the same day. The new car's photo now replaces the old one everywhere it appeared — the homepage hero background, the fleet card, and the link-preview image on every page — across 22 references in 11 files, cropped and sized to match the old photo exactly, with a corner watermark from the phone that took it cropped out of frame. The offline cache version was bumped so returning visitors see the new photo rather than a cached one of the Yaris.
- Positioning is deliberately modest: the site says "one of very few electric tuition cars in Peterborough" and "the first C-HR+ teaching in Peterborough" — not "first electric car in Peterborough", since a competitor already runs one. The old Yaris photo file is kept in place (just no longer linked to) so existing social-media shares of old posts don't break.
- The temporary branch that had been holding this work (`chr-plus-launch`) was merged into the live site; its "do not merge yet" note was removed from `CLAUDE.md` now that it's shipped, and a new numbered section was added to the main plan doc recording the launch — all done in the same working session, so no reconciliation was needed here.
- _Commits: ac3f073, e714409, 71f3ed2, 5de821c_
- _Plan doc status: already documented (§23 "Electric Toyota C-HR+ Launch" was added in the same session, commit 5de821c)_
- _CLAUDE.md status: accurate — the `chr-plus-launch` in-flight row was removed in the same session since the branch landed on main, and a new gotcha about the electric-car claim's wording was added at the same time; nothing else in today's work contradicts the file_

## 2026-09-19
- Added a note to `CLAUDE.md`'s "In flight" section flagging the `chr-plus-launch` branch (Robert's Yaris Cross being replaced by an electric Toyota C-HR+, collected 20 Sep 2026), so future sessions know not to merge it yet. The branch already carries every text change needed (status bar, hero, fleet card, new EV FAQ and schema, vehicle selector, dropdown, meta tags); still outstanding is a wide hero/social photo and a fleet-card photo of the car, after which `yaris-cross.webp` needs swapping across 13 files before merging. Copy was approved by Robert on 18 Sep.
- _Commits: ed50038_
- _Plan doc status: ⚠ NOT yet in D4Driving_Franchise_Integration_Plan.md — the "Pending Tasks" table (§ Electric Toyota C-HR+ launch, around line 557) still says the car is "arriving early Sept 2026" and lists photos/fleet card/EV FAQ/schema/blog content as all still needed. In reality the car was collected 20 Sep and nearly all of that work (fleet card, EV FAQ, schema, selector, dropdown, meta) is already written on the `chr-plus-launch` branch — only the two photos and the file swap remain. The pending-tasks row needs rewriting to reflect that, and ideally cross-reference the branch._
- _CLAUDE.md status: accurate — today's only real commit was itself the maintenance edit to CLAUDE.md's "In flight" section, so it's already up to date; no branch is shown as landed on main, so no row was removed from the in-flight table._

## 2026-09-12
- Fixed the site logo overlapping the homepage tagline on phones: the hero section centres its content vertically, and on small screens (four stacked buttons plus two guide links) that content nearly filled the screen, pushing the tagline up underneath the fixed top menu bar where the logo sat on top of it — measured at 32px vertical / 54px horizontal overlap on a 375px-wide phone. Fixed by reserving space at the top of the hero equal to the menu bar's height, on phone/tablet widths only; desktop was already unaffected and is untouched. Service worker cache version bumped so returning visitors pick up the fix.
- _Commits: 859e167_
- _Plan doc status: ⚠ NOT yet in D4Driving_Franchise_Integration_Plan.md — needs folding in_
- _CLAUDE.md status: accurate — no contradictions found; the `lesson-credit-ledger` in-flight row was left as-is since nothing in today's commits shows that branch landing on main._

## 2026-09-01
- The homepage now leads with price and availability instead of introducing the school first: new order is hero, status bar, prices, next available slots, choose your instructor, reviews, vehicles, instructors, Rakesh, coverage, recent passes, YouTube, tips, theory promo, FAQ, contact. Both navigation menus were reordered to match.
- The hero's four buttons changed to Earliest Availability (now the main button), See Prices, Book Online and Call. The AI receptionist number — which only ever appeared in that one button — has been retired; the hero now calls Robert's mobile directly, same as everywhere else on the site.
- Fixed a layout snag from the reorder: on desktop the four hero buttons were just wide enough to force the Call button onto its own second row. Shortened its label from the full phone number to "Call Robert" (the number itself is unchanged, still one tap) so all four sit on one row again.
- _Commits: 4380b02, 9b81d00, 6a1afbc_
- _Plan doc status: ⚠ partially documented — the reorder itself is recorded in D4Driving_Franchise_Integration_Plan.md §22, but that section still lists the hero-button two-row layout as a "known cosmetic issue... left as-is" and suggests shortening the Call button as the fix. That fix shipped today (6a1afbc) after the plan doc entry was written, so §22 needs a line added noting it's resolved._
- _CLAUDE.md status: accurate — no contradictions found; the `lesson-credit-ledger` in-flight row was left as-is since nothing in today's commits shows that branch landing on main._

## 2026-08-29
- Fixed the availability generator computing "9am-5pm" style hours in UTC instead of UK time, and widened Robert's weekday hours to 9am-8pm to match his actual working day (the old hours were narrower than he really works).
- The homepage availability list no longer relies on the flaky hourly GitHub Action at all: it now pulls live straight from Robert's (and Rakesh's) Cal.com diary through a new Cloudflare Worker proxy, which applies the same buffers and minimum notice Cal.com itself uses — so it can no longer show a slot that would actually get refused. The old GitHub Action feed remains only as a fallback if the Worker is ever unreachable. Confirmed the cron-timing gotcha from yesterday could not be fixed by moving it off the hour, so this replaces the fix rather than patching it further.
- Clicking a slot card now books directly on Cal.com, with "message on WhatsApp" kept as a secondary option rather than the only one.
- Added a 1 hour / 1.5 hour duration toggle to the booking slots, and a new 2-hour lesson option; the availability Worker now serves either instructor's diary, not just Robert's.
- Rakesh's page now shows a one-line availability signal instead of a full slot grid (his diary looks near-empty of clashes, which would have rendered as 30 near-identical rows). This loads immediately rather than waiting for scroll. Later the same day, softened the wording after confirming with Robert that Rakesh also takes bookings through the Total Drive app, which never reaches Cal.com — so the line no longer names a specific date or a count of open days, only that he "usually has space," and always points to WhatsApp to confirm.
- Raised the YouTube subscriber count from 25,000+ to 32,000+ across all 128 files that reference it (every article's author bio and newsletter box, plus index.html and mock-test.html).
- _Commits: f5e2d76, 0f9476a, bda6d93, 4d57daf, e707976, 225547a, 23752ae, 6806bc9, 3412df1, 75182ca, 63d3ffc, a11c913, f77b4e1, 7757782, 5137cd0, 27afebf, 9e43dba, b99320b, 7e26412, fc94220_
- _Plan doc status: already documented (D4Driving_Franchise_Integration_Plan.md §17–21 cover the timezone/hours fix, the Cal.com Worker move, direct Cal.com booking, the duration toggle and 2-hour lesson, Rakesh's availability panel, and the subscriber count)_
- _CLAUDE.md status: accurate (its Gotchas section already reflects the Cal.com Worker as the authoritative availability source, the corrected cron-timing note, the Rakesh/Total Drive caveat, and the 32,000+ subscriber count)_

## 2026-08-28
- Fixed the availability feed silently going stale: the hourly sync job had decayed from ~23 runs a day to about 1 a day over 25–28 Aug because its schedule sat exactly on the hour, GitHub's busiest and least reliable slot for scheduled jobs — the job itself was healthy throughout, it just wasn't being triggered. Real cost: a manual run that morning removed three lesson slots (4, 11, 15 Sep) that were already booked but had been shown as free under a live-looking badge for 11.5 hours. Schedule moved off the hour (to `:23`).
- The homepage availability list now visibly warns when the feed is more than 3 hours old (timestamp turns red, a banner says slots may already be taken) instead of always looking live, so a future missed sync is visible to visitors rather than silently wrong.
- Fixed a display bug where a second occurrence of the same weekday (e.g. a later Friday) could get filed under an earlier date's heading, hiding it — slots are now grouped by actual calendar date.
- Fixed the site's offline caching layer never actually catching the live availability data: a mismatch meant every homepage visit wrote a new, permanently-kept cache entry instead of reusing one, building up clutter in visitors' browsers over time. Cache version bumped to clear what had already piled up.
- Removed a leftover default "Hello, world!" GitHub Actions starter workflow that had been quietly running on every single commit, including the ~23 daily automated ones.
- _Commits: 5ce007a_
- _Plan doc status: ⚠ NOT yet in D4Driving_Franchise_Integration_Plan.md — none of today's availability-feed fixes (stale badge, date-grouping bug, cache bug, cron timing, blank.yml removal) are reflected there_
- _CLAUDE.md status: ⚠ stale by omission — the Gotchas section doesn't yet capture what was learned today: a GitHub Actions `schedule` cron set to the top of the hour (`0 * * * *`) is unreliable and can silently decay to a fraction of its intended runs, with no error anywhere. Worth a line alongside the existing "48-hour booking notice lives in two systems" gotcha, since it's the same file (`blog-sync.yml`) and the same failure mode (goes wrong silently)._

## 2026-08-20
- Cut the blog free from Soro (the cancelled article service): the site's articles are now generated in-house from a plain data file (`articles.json`) using a small new tool (`tools/gen-articles.js`), rather than pulled from Soro's feed. The hourly background job that used to fetch from Soro was rewired to just keep availability and the sitemap in sync.
- Small usability fix across all six main pages: clicking an on-page "jump to" link now stops just below the sticky top menu instead of hiding the target heading behind it.
- Big tidy-up of the behind-the-scenes documentation: added a short `CLAUDE.md` orientation file (read at the start of every working session) and moved all internal/business documents into one private repository, so nothing important is left without a backup. The main plan doc was updated to record all of this (new §16) and to correct a note about the site's domain setup.
- _Commits: 8061494, 90428f6, 3bd2029, 89d6cf6, b17dde4, e0830ee, 6350957_
- _Plan doc status: already documented (§16 records the consolidation, Soro decommissioning and Action rewiring; the plan-doc commits are part of today's batch)_
- _CLAUDE.md status: accurate (created/updated today; its "Article pages are static… since Soro was cancelled" gotcha already reflects today's work)_

## 2026-08-18
- Fixed a bug in the admin route editor where a form left open while typing could get silently overwritten with blanks (the page was rebuilding the open form from the database on background events like token refreshes, not just real sign-ins), which could wipe a route's description, notes and waypoint names on the next save. Saving a route now also properly saves waypoint names, and a save that's silently blocked by a permissions rule is now reported instead of looking like it worked.
- Fixed the admin video field so pasting a full YouTube share link (not just the bare video id) works correctly — previously this could store a mangled id and produce a dead video embed with no warning.
- Reworked the Published/Free tickboxes in the admin editor so it's clear what each one actually does: Published alone only lists a route on the site, it does not unlock the map/waypoints/video — Free does that. A live status line now explains what the current combination means, including flagging when a route is listed but effectively locked because paid packs aren't on sale yet.
- Brought admin.html's styling back in line with the site's documented design system (corner rounding, shadows, and text size that had drifted from the standard), and removed a second accent colour (green) that had crept into the admin page's "saved" feedback and status dots, replacing it with the documented sage/slate palette.
- Fixed a bug where publishing a route in admin wouldn't show up on the live site even after a refresh: the site's offline/caching layer was serving stale cached copies of the Supabase data instead of fetching fresh data, and could also risk showing paid route data to a signed-out visitor. Supabase requests now always go to the network, and old cached data was purged.
- _Commits: 578a540, 7591899, 28361b7, 8466810, 0821d4f, 451ba93_
- _Plan doc status: ⚠ NOT yet in D4Driving_Franchise_Integration_Plan.md — none of today's admin editor fixes or the service worker caching fix are reflected there_

## 2026-08-09
- The main plan doc was formally updated: the Polish landing page is now marked live and approved (it previously said "awaiting Robert's proofread"), and a new section records the 48-hour minimum booking notice and the nav simplification (red "Book Online" button removed, Polish flag language switch added) that had already gone live.
- Nav polish: dropdown menu corners tightened from 9px to 8px to match the site's documented design scale, and the mobile burger menu icon now switches color correctly (white over the dark hero, slate once the nav bar turns light on scroll) across all six pages that have it.
- _Commits: 372af52, ca19b00, 88a1445_
- _Plan doc status: ⚠ NOT yet in D4Driving_Franchise_Integration_Plan.md — the dropdown border-radius fix and the burger-icon color-state fix aren't reflected there; everything else in this batch is (the plan doc update itself)_

## 2026-08-08
- Polish-language landing page (`nauka-jazdy-peterborough.html`) got a round of fixes and polish: corrected a layout overflow in the pricing block grid on mid-size screens, applied Robert's copy corrections (new opening line "Mam na imię Robert", tighter headline, resized hero portrait), and rounded font sizes onto consistent steps.
- Removed the red "Book Online" button from the site navigation on every page (English and Polish) and tidied up the resulting nav bar spacing and Polish flag switcher position.
- Fixed a mobile navigation glitch where hovering over menu items caused visible jank (was resizing padding on hover, now animates smoothly instead).
- Added a housekeeping `.gitignore` file so internal strategy documents stay private and the `node_modules` folder stops getting committed by mistake.
- Polish flag language switch now displays correctly on mobile with a proper thumb-sized tap target, and the site now only advertises lesson availability slots that are at least 48 hours away, so last-minute slots that can't realistically be booked no longer show.
- _Commits: 30c58a2, e02871a, f9a7915, 4bdbd47, 77e8a2e, c0470f6, 654db0e, f5a74d1_
- _Plan doc status: ⚠ NOT yet in D4Driving_Franchise_Integration_Plan.md — the Polish Landing Page section still says "awaiting Robert's proofread"; the proofread/copy-correction commits, nav cleanup, and the mobile flag/48h-notice work aren't reflected there yet_

## 2026-08-04
- Added a short note to the main project plan explaining the new nightly Daily Doc Catch-up routine (what it does, that it's a backstop only, and that it never touches the plan doc or site files) — this was the only piece of real work logged today, and it's a documentation change about documentation, so nothing further was needed.
- _Commits: a4036c3_
- _Plan doc status: already documented_

## 2026-08-03
- Added cookieless Cloudflare Web Analytics tracking to all 132 site pages (so visits can be measured without needing a cookie consent banner), and updated the privacy policy to explain this. Also bumped the site's offline cache version so returning visitors get the latest files, and made sure a promotional page is excluded from the sitemap/robots file.
- Updated the main project plan with the latest status on pricing rollout, the installable app (PWA), analytics, and competitor monitoring, and refreshed the outstanding to-do list.
- Corrected Rakesh's (franchisee) Cal.com booking links and prices in the project plan, and flagged sections of the plan that are now out of date.
- _Commits: e13a6f7, ced31bf, f8fc0fe_
- _Plan doc status: already documented_
