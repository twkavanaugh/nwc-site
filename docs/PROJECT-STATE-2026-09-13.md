# North Wake Church Site — Project State (2026-09-13)

**Purpose of this file:** complete, current context so a fresh chat (Claude as SME/
prompt-writer) can resume at full speed without the prior conversation. Drop into
Project knowledge. **Supersedes `docs/PROJECT-STATE-2026-07-05.md`** — which predates the
**posts/resources/categories collections**, the **`/resources` index + `/resources/[slug]`
post template**, the **sanctioned YouTube embed transform**, the **Warm Band hero design
package**, and **shot list v2**.

> **⏸ DORMANCY NOTE.** The last commit landed **2026-07-12**. The repo sat untouched for
> roughly two months and work resumed **2026-09-13**. Nothing decayed — the build is green
> and the tree is clean — but see **★ CONTEXT GAP** below: several July decisions were never
> written down, and they need to be recovered from Todd before the church-facing work
> continues.

> **🟢 2026-12-17 — Old blog URL redirects.** All 721 old post URLs (`northwake.com/<slug>/`)
> now have a static redirect (Astro `redirects`, same meta-refresh pages as `/womensministry`),
> listed in `site/src/data/old-blog-redirects.json` and spread into `astro.config.mjs`: 439 go
> to the post's new `/blog/<slug>`, 4 go to Resources (Women Caring for Women → grieving-with-hope,
> Tips on Loving Our Neighbors → loving-our-neighbors, Testimony How-To and Domestic Abuse
> resources → /resources), the rest (left-out and draft posts) → `/blog`. **If staff publish a
> draft, point its old URL at the new page in that JSON.** No collisions with current routes.
> **🟢 2026-12-17 — `/contact` page.** Generic contact page (Todd's ask): CarePage layout,
> statement banner, facts (phone, email, address, worship — all from `business.ts`), "Looking
> for something specific?" cards pointing at existing pages (Visit, Care, HOPE, Mercy,
> Membership, Grow Groups), dark contact band with directions. Linked from the footer (was an inert
> "Contact") and the About menu ("Contact Us"). **Not on it (not provided):** office hours,
> a contact form, staff names/emails, a prayer-request route. Also: blog card excerpts no
> longer show Markdown escape backslashes ("Moses \doing\?").

> **🟢 2026-12-17 — Blog migration, batch 3: essays + Teaching articles.** 118 posts (2008–2026):
> 111 essays and the 7 Teaching articles (adult-discipleship lessons; author = the teacher named
> in the title/byline, e.g. Jason Burgess for the Romans intro). No series (adding one needs a
> `.pages.yml` edit), so they render text-only. **Left out:** Facet of Christ (102), posts under
> 120 words (101, links/notices), 3 announcements, 4 old Beliefs statements (now PDFs), 4 already
> on Resources (Loving Our Neighbors, Testimony How-To, Women Caring for Women, Domestic Abuse
> resources), 7 dated appeals (Harvey, Ukraine, Lottie Moon 2018, COVID notices, Living Room,
> social-media resources), and the 2 missions-held posts. 3 drafts (see UNVERIFIED). Every
> post word-diffed; rendered pages scanned. Full keep/leave list with reasons + URL map:
> project's `blog-migration/essays-and-teaching.csv`. **Next: old-URL redirects.**

> **🟢 2026-12-17 — Blog migration, batch 2: Meditations 2016–2025 (all the rest).** 293 posts
> (2025: 52, 2024: 51, 2023: 52, 2022: 52, 2021: 53, 2020: 31, 2016: 2), same rules as batch 1,
> plus: `<pre>` lyrics become line-broken paragraphs, pasted indents are dropped (they'd render
> as code), a repeated title in a different year gets `-<year>` on its slug. Every post was
> word-diffed against the original and the rendered HTML scanned for stray Markdown (one
> literal "*********" divider in `a-love-poem` is in the original). **13 held as drafts**
> (reproduced published text, see UNVERIFIED). The whole series is now 324 published posts.
> URL map: project's `blog-migration/meditations-2016-2025.csv`. Converter + checks:
> `blog-migration/tools/`.

> **🟢 2026-12-17 — Blog migration, batch 1: 2026 Meditations for Preparation.** 36 posts from
> northwake.com (the other 10 of 2026 were already here). Rules: the post's own headline becomes
> the title (ALL-CAPS → title case); posts without one are "Meditation for Preparation: <Sunday>"
> and keep the old slug; a leading "Read: <ref>" goes in the scripture box and the passage stays
> as a quote; verse numbers kept as superscripts; old photos dropped (series image used); links
> to the old site unlinked; YouTube iframes → bare URLs (embed transform). Word-diffed every post
> against the original: no text lost. **2 held as drafts** (mostly reproduced published text, see
> UNVERIFIED). Old→new URL map for the cutover redirects is in the project's
> `blog-migration/meditations-2026.csv`. Redirects are a later step, once all batches are in.

> **🟢 2026-12-17 — Blog archive by year + Pagefind (ADR 0003).** Ahead of moving ~470 old
> TwelveTwelve posts: `/blog/archive` is now the newest year, `/blog/archive/<year>` the rest,
> with year links. The search box there is Pagefind (first-party glue, our own result rows) and
> searches the full text of every post in every year. `postbuild` runs `pagefind --site dist`;
> only blog posts are indexed (`data-pagefind-body`). In `npm run dev` there's no index, so no
> search box; use `npm run build && npm run preview` to test search. ADR 0002's inline filter
> now runs on `/resources` only. **Blog migration itself not started; waiting on Todd's OK.**

> **🟢 2026-12-17 — Care & outreach, batch 4.** New posts: `key-scriptures-oppression-and-abuse`
> (Care, verbatim incl. the source's duplicated Ps 10:17-18), `grieving-with-hope` (Care; Liz
> Williams's notes + Grief Resources re-hosted; the talk audio waits on the audio home — see punch
> list), `loving-our-neighbors` (George Robinson's 2016 post; 10 PDFs re-hosted; dropped "Talk to me,
> Rob Craig, Greg Mathias or Noah Joyner" as likely out of date), `epaphras-prayer-cards`
> (sign-up form dropped), `advent-resources` (Families; Amazon links trimmed). **Held:** Identifying
> Oppression in Marriage (Darby Strickland/CCEF) and The Promised One (Christianity Today) for a
> copyright check; Prayers at the Start of a New School Year (2021 anonymous student requests incl.
> mental-health/self-harm items, Covid-era); Prayers for a Meeting (page is broken builder fragments).

> **🟢 2026-12-17 — Prayer & devotional guides, batch 3.** Eight Discipleship catalog entries
> (`type: pdf`, re-hosted): Passion Week Devotional Guide (Apr 2026, 3.7MB, over the CMS cap
> like the marriage guide), Lectio Divina (full guide), Prayers of Confession & Repentance,
> Praying for Unity, Bible Reading Plan Bookmark, Personal Bible Study Sheet, Transformation
> Guide, Personal Testimony How-To. Skipped as duplicates of files already here: the Examen
> bookmark, the 2025 Beloved Charter, the "couples" Half Day of Prayer Guide (word-identical).
> **Held for a missions security check:** 30 Days of Prayer for Ramadan and the Lunar New Year
> Prayer Guide ("provided by one of our FFFs"), same concern as the Far Flung Family blog post.

> **🟢 2026-12-17 — Course pages, batch 1.** Same one-post-per-course pattern as DCG: new posts
> `isaiah-god-welcomes-the-world`, `i-am-how-god-shows-himself`, `one-next-step` (ebook re-hosted,
> 1.5MB), `bible-teaching-resources` (from `/2tim22/`; Teaching with Q&A PDF re-hosted); the
> `fall-in-love-with-the-family-of-god` stub now has its 6 TOOL Google Docs (Noah named, no mailto).
> Lesson outlines/handouts/audio stay on Google Docs/Drive (they survive cutover). Dropped: past
> class dates, sign-up iframes, photos. **Held for staff:** Parenting + Marriage (existing
> approvals), Tech-Wise (part of the Parenting questions; its filter-test links go to explicit
> sites' legal pages), Being Christian in an Election Year (politically sensitive; AI-style notes
> with several wrong references), Welcome (outline only, "under development"), Special Seminars
> (empty page), the 2Tim2.2 forum sign-up (dated, unverified emails).
> **🟢 2026-12-17 — Beliefs-page PDFs re-hosted (the queued "Gate 3").** All five supporting
> documents now live in `public/resources/` and each has a Resources entry (Beliefs & Policies):
> Roles of Men and Women, Marriage/Divorce/Remarriage (Aug 2023), Church Discipline (was
> Rackspace), Constitution & Bylaws (01-2-24), Domestic Abuse (was Mailchimp). `beliefs.ts` now
> points at them. First step of moving all old-site resources over (inventory in the project's
> `resource-audit/northwake-resource-inventory.xlsx`). Card descriptions are Claude's wording.

> **🟢 2026-09-23 UPDATE — `/visit`, `/mission/church-planting`, `/help/care`, `/help/mercy-clinic`,
> `/community/women`, `/community/lily-moms` SHIPPED; homepage ticker removed; first redirect
> (`/womensministry`).** See the ★ LILY MOMS, ★ WOMEN'S MINISTRY, ★ MERCY HEALTH, ★ CARE MINISTRY, ★ CHURCH PLANTING and ★ COME VISIT sections. Read that section first; the rest of this doc is as of 09-13 except where marked.

> **🟢 2026-09-26 UPDATE — `/blog` SHIPPED: "TwelveTwelve: The Leader Blog" (2 gates, LIVE).**
> Separate dated/authored `blog` collection + Pages CMS "Blog" section. See ★ BLOG. Also
> decided: the ADC page's class roll + "Current until" mechanics (★ BLOG → Decided next), and a
> **★ DOMAIN CUTOVER PUNCH LIST** now exists. Gate 3 (Todd's live CMS test) passed the same day.
>
> **🟢 2026-09-26 (later) — `/resources` SEARCH SHIPPED (`45dacd7`, ADR 0002).** The site's third
> script exception, first-party and inline. **Featured resource photo card SHIPPED (`1e54590`)**
> (Pastor Carson Cobb's ask), and it also shows in the Resources mega-menu rail (`da6ef91`).
> All three gates are done. See ★ RESOURCES SEARCH + FEATURED RESOURCE.
>
> **🟢 2026-09-26 (evening) — `/about/membership` SHIPPED (`43c4fe6`), plus the New Members
> Course text page migrated from the old site (`cacd991`).** This fixes the nav/footer
> Membership dead link. See ★ MEMBERSHIP.
>
> **🟢 2026-09-26 (late) — `/community/grow-groups` SHIPPED (`8f2e907`)** with a staff-editable
> directory in Pages CMS. This fixes 8 dead links. See ★ GROW GROUPS. Also: the logo mark +
> caps wordmark (★ BRAND).
>
> **🟢 2026-12-22 — `/events` highlights reworked + the old site's events recreated.** Highlighted
> events now sit ABOVE the weekly calendar in three tiers: one large lead event (the soonest with
> "Feature this event" checked, else the next event), "Coming up" artwork cards, and "Going on now"
> rows for series/open windows already underway. Event artwork is 16:9 everywhere (was 21:8 on the
> detail page, which cropped slides with titles on them). Eight events copied from
> northwake.com/events (the two Christmas Eve entries are one event). **UNVERIFIED / to confirm:**
> - Event wording is condensed from the old site's descriptions; staff should read each one.
> - Women's Lunch deadline: the old page says "Sunday, January 22nd", but Jan 22, 2027 is a Friday.
> - Generations' contact on the old page is a personal email + phone, so it was left off.
> - The artwork prints short links (northwake.com/christmas, /christmasop, /fffcalendars,
>   /mensministry, /prayer, /womenslunch). They need redirects before the domain switches.

> **🟢 2026-09-26 (night) — `/events` WEEKLY CHURCH CALENDAR from Google (`79485dd`) + DAILY
> REBUILD (`1671475`).** See ★ CHURCH CALENDAR.
>
> **🟢 2026-10-10 — `/what-we-believe` SHIPPED (2 gates).** Statement of faith, documents,
> safety/APOC, SBC footnote. Top-level route on purpose (old WordPress URL). See ★ WHAT WE
> BELIEVE — two follow-on gates queued (PDF re-hosting, baptism post).
> **Same day — APOC page + Sexual Misconduct Policy migrated** as Resources text pages
> (`/resources/apoc`, `/resources/sexual-misconduct-policy`). ★ **STAFF REVIEW — MONDAY
> 2026-10-12** lists what Todd is taking to the staff meeting.

> **🟢 2026-10-12 — homepage featured events (`2232f82`), real photos (`6c2a2ab`), resource
> placeholder cleanup.** Events: the CMS checkbox is now **"Feature on homepage"**. Checked
> upcoming events take the homepage Events slots first (date-sorted), and the soonest
> others fill the rest, up to 3. Photos: real church photos replaced the stock welcome image
> (homepage "What to expect" band and `/visit` hero) and the stock Know card. The `/visit` Arrive
> step shows a real photo; Welcome and Worship are still `.ph`. `welcome-STOCK-PLACEHOLDER.jpg`
> deleted. Resources: the **marriage guide** was found on the old site
> (`/adc/marriagecfaf/` → `Participant-Leader-Guide-MarriageCFAF-2023-…pdf`, 5.2MB, committed
> directly as `/resources/marriage-guide.pdf`, which is over the CMS cap). The **membership-packet** and
> **photo-media-release** placeholder entries were DELETED: neither exists on the old site.
> The kids-page dead "Photo release form →" line was removed. `/resources` now hides
> zero-count filter chips (Forms, Missions); they return when a category gets an item.
> **Later 2026-10-12 — Current Sermon Series is now staff-editable.** It's a Pages CMS *single form*
> (`type: file`, "Current Sermon Series") → `site/src/data/current-series.json` → the homepage
> "Our Current Study Series" card, which still always links to `/sermons`. Its artwork goes in the new `public/series/`
> media folder. The card now shows the 16:9 title slide whole: no square crop, and the art
> column is wider. `check-content.mjs` check 4 fails the build if the title or artwork is missing. The invented
> "Be Different — Romans · Spring 2026" placeholder is GONE. It was seeded with the real Luke title slide,
> found on the old site (`LukeGeneral_ProPresenter_Title.jpg`, uploaded 2024-02). Also: all three `/visit` "flow"
> steps now have real photos (Welcome = photo 35, Worship = photo 14).
> ⚠ Luke is a 2024 series; the church is currently in Proverbs. It's kept as a demo until staff upload
> the Proverbs slide (see UNVERIFIED).

> **🟡 2026-12-16 — REDESIGN STEP 1 (on branch `claude/project-thread-uhlwpr`, awaiting Todd's
> review; NOT live until merged).** Headlines are now Besley 600 (Todd picked it
> after rejecting Newsreader) with an italic accent phrase; the monospace font, most section eyebrows and the 01/02 counters are gone.
> Rules are in `brand/design-tokens.md` §3 (this reverses the Inter Tight 700 decision).
> `.mono` is now `.meta`; new `.step-num` for ordered steps. No CMS, schema or content changes.
> Plan: (2) shared hero / facts strip / contact band + three page templates, (3) migrate pages a
> few at a time, (4) homepage per the approved mockup, (5) sermon list from the podcast feed
> replacing BranchCast. Pause for Todd's feedback between steps.
> **STEP 2 (2026-12-16, same branch):** shared pieces `PageHero` (split / statement),
> `FactsStrip`, `ContactBand`, `SectionIntro`, `StepList`, `Cta` in `src/components/`; layouts
> `MinistryPage`, `CarePage`, `StatementPage` in `src/layouts/` (each file's header says when to
> use it). First page on each: Grow Groups, HOPE Counseling, Mission & Vision. Breadcrumbs are
> plain text on every page (parents without a page no longer look clickable). The other pages
> keep `WarmBandHero` or their own hero until step 3; delete `WarmBandHero` when its last page
> moves. Grow Groups uses `/mission-grow.jpg` as a **STAND-IN (Todd: "that is not a grow group
> photo … keep it for now")**: REPLACE with a real group in a home; HOPE still needs a photo. New headings from the
> approved mockup, UNVERIFIED with the church: "We'll help you find your people.", "Find a
> group.", "Ready to talk? We're here.", "The heartbeat of North Wake". 
> **STEP 3 (started 2026-12-16):** pages move over in small batches. Batch 1 = the rest of
> Help: Care, Mercy Clinic, Feed (all `CarePage`; Mercy and Feed have no numbered steps because
> the church has given none). Feed: the Hours section became the facts strip, its inert buttons
> now go to directions or the "Three ways in" section, and "Building 2" is still UNVERIFIED.
> Photos still needed: Care Team (never a recipient), Feed pantry, HOPE counseling room.
> Batch 2 = Women, LILY Moms, Mature Adults (all `MinistryPage`). New shared pieces: `SplitText`
> (headline left, text right) and `PhotoBand` (flower photo + cards; text contrast measured at
> 5.1:1 or better, 320–1600px). LILY Moms: still no registration link and the two Gmails are still
> gated, so the inert Register/Email buttons are gone and questions go to the church office
> (UNVERIFIED that the office wants them); set `REGISTER_URL` / `EMAILS_APPROVED` and the real
> buttons return. Mature Adults: the past "Tuesday, May 5" gathering and its inert RSVP/email
> buttons were removed; questions go to the church office (UNVERIFIED, same). Photos needed for all
> three.
> Batch 3 = Students, Kids, Membership (all `MinistryPage`). Todd OK'd sending ministry questions
> to the church office where no ministry email is confirmed ("yeah, lets keep moving",
> 2026-12-16), so Students and Kids do that too; their inert email/parent-info/Instagram buttons
> and the unverified children@ address are gone. Kids: the past May 10, 2026 child dedication
> date was removed (add the next one when known); "Roamin' Through Romans … this season" is
> UNVERIFIED as current; the banner is still the STOCK photo; three empty photo boxes removed.
> Breadcrumb lost its unused `action` link.
> Batch 4 = Church Planting, International, Training (all `MinistryPage`). Church copy unchanged;
> only repeated design labels went (the Church Planting "what we do / how we do it" grid, the
> Training "Prepare / Assess / Deploy" strip, the second SEBTS badge). Each page now closes with
> a church-office contact band; a missions / training contact is still an open item.
> `PageHero` photo takes a `caption`; `SplitText` has a "side" slot (details under the headline).
> `#personal-ministry`, `#elder-preparation`, `#missionary-sending` are unchanged.
> Batch 5 = What We Believe, Who Is Jesus (both `StatementPage`), Come Visit (`MinistryPage`).
> Words unchanged. `StatementPage` photo takes `caption` and `focus`. `WarmBandHero` is DELETED.
> The inert buttons now email the church office: Visit "Tell us you're coming" (one `COMING`
> constant; swap in a form when there is one), Who Is Jesus "Tell us" and "Coffee or tea, on us"
> (`TALK`). Todd was told; confirm the office expects these. Visit's empty map box is gone (a map
> embed still needs a written decision); `#find-us` is the contact band. The Polenov file was
> trimmed 14px on the right (frame edge in the scan).
> Todd approved batch 5 ("ok go"). **Step 3 is complete.**
> **STEP 4 (2026-12-16, approved by Todd 12-17): the homepage**, from the approved mockup. Order:
> photo hero with times/address/directions, Know-Grow-Go, first Sunday, quote band, community
> list, current series (CMS), events (CMS), care, Who Is Jesus. The events section is LEFT OUT
> when nothing is upcoming and returns with the next event (tested with temporary events).
> "Get directions" now works. Corrected to match each ministry's own page: Students (was
> "Wednesdays 6:30 PM"), Mercy (free, not "low-cost"), Care Ministry (housing/utility help, not
> "meals, visits"). Men and Adult Discipleship left the homepage list because they have no page;
> the footer linked to both, and both were 404s (Men fixed 12-17, see below). The mockup's "since
> [YEAR]" line is out until the church gives a founding year. The mockup's sermon list waits for
> step 5. Hero text contrast measured 320-1920px, AA everywhere. No longer used on any page:
> `home-downtown-mural.jpg` (stock), `who-is-jesus-polenov.webp`, `home-hero.jpg`.
> **Men's Ministry page built 2026-12-17** (`/community/men`, `MinistryPage`) from copy Todd sent;
> now linked in the menu, the homepage list and the (formerly dead) footer link. Photo is the real
> `home-welcome.jpg`. No leader, dates or ministry email given, so questions go to the office.
> The footer's Adult Discipleship link is still a 404. Menu text for Students now says "on Sundays"
> to match its page.
> **STEP 5 (2026-12-17, awaiting Todd's review): sermons.** Todd chose to KEEP the Branchcast box
> (the feed has no Bible book/passage, so a full replacement would lose filters). `/sermons` now
> opens with the latest 5 from the podcast feed; the homepage shows the latest 3 beside the CMS
> series card. Read at build time by `src/lib/sermons.ts`, drawn by `SermonList` with the
> browser's own audio player, so NO new script. New sermons appear at the daily rebuild (the
> box updates at once). Feed unreachable → both lists are left out, build still passes (tested).
> The stock flag photo is gone from `/sermons` (`sermons-hero-STOCK-PLACEHOLDER.jpg` is unused).
> The CMS series card still says Luke, now right beside the real latest sermons: needs updating.
> **Set aside until after launch (Todd, 2026-12-17):** Local Outreach, Serve the Church,
> Leadership, Adult Discipleship and Young Adults are off the menu (and the dead Adult
> Discipleship footer link is gone). Wording and how to restore them: `docs/AFTER-LAUNCH.md`.
> Older sections below that
> mention mono labels, eyebrows or 700-weight headlines describe the site before this.

---

## TL;DR — where things stand
A static Astro 5 marketing site for North Wake Church (Wake Forest, NC), **LIVE on Render**,
auto-deploying from GitHub `main`. **20 routes build** (was 14 at the last state doc).

Since 07-05, two bodies of work landed:
1. **The resources/posts/categories system shipped** (07-07, a 4-gate sequence) — three new
   collections, five real Adult Discipleship seed posts, a zero-JS `:target`-filtered
   `/resources` index, a `/resources/[slug]` post template with an attachments block, the
   inert-placeholder-download convention, and a **remark transform** that turns bare YouTube
   URLs into lazy nocookie embeds (the site's second sanctioned third-party exception).
2. **Two design/docs packages landed** (07-12) — the **Warm Band photo hero** kit and
   **shot list v2**. Both are *specs only*. Neither has been built or acted on.

**Build status verified 2026-09-13:** `npm run build` green, 20 pages, 1.3s, working tree clean.

**Two commits are local-only and unpushed** (`1e2dc9b`, `40062f9`). Both touch `docs/` and
`brand/` ONLY — zero `site/` changes, so nothing is waiting to deploy and the live site
matches `origin/main`.

**Live URL:** https://nwc-site.onrender.com  ·  **Repo:** https://github.com/twkavanaugh/nwc-site (public)

---

## ★ CONTEXT GAP — recover these from Todd before church-facing work
The 07-05 doc set four next-tasks. Commits show **task 3 (collections) was done**. There is
**no written record** of the others, and the state doc was never updated. Open questions:

1. **The Tuesday 2026-07-07 pastor meeting — what happened?** The 07-05 doc made this the
   critical path (name a CMS test employee; schedule the content-verification meeting).
   Commits resumed the morning of 07-07, so the freeze lifted, but the outcomes were never
   recorded. **Was a CMS test employee named? Was the content meeting scheduled or held?**
2. **The Pages CMS employee vertical-slice test** — never recorded as run. Still open?
3. **What happened in the July 12 → September 13 gap?** Any church-side movement (photos
   shot, content returned, documents provided, decisions made) that the repo doesn't know about?
4. **Accessibility review of record** — Todd's wife's verdict on live-site type sizes. Was
   carried as "status unknown" on 07-05 and is still unknown.

Everything in the UNVERIFIED section below is stated as of 07-05 plus what the code shows.
If any of it was settled in July or during the gap, this doc does not know it.

---

## Roles & workflow (how we work — keep doing this)
- **Claude (chat)** = SME, prompt-writer, reviewer. Writes CC instructions as ONE
  self-contained inline code block. Explains the *why*, pushes back honestly, flags ONE
  next action. Recommends rather than bouncing decisions back when Todd has no preference.
- **Claude Code (CC)** = build agent on Todd's **personal MacBook Air**.
- **User (Todd)** = directs strategy, runs commands, reviews each step in the browser.
  Brings in Claude-Design exports mid-stream — treat each as a system-integration moment
  (extract chosen direction → commit to `brand/prototype/` → translate to tokens).
- **Cadence:** ONE gated task at a time; browser review before the next. Multi-part
  infrastructure runs as an explicit gate sequence (events 4 gates; mobile nav 2;
  **resources 4: collections → list design package → index → post template**).
- **Command labeling:** **[Terminal]** = Todd runs it; **[CC]** = prompt for Claude Code.
  The label is human-facing — never typed into the terminal.
- **`pwd` discipline:** CC confirms it's in the NWC Site repo before acting (a separate
  `Heritage-Metal-Site` project exists on the machine — they collided once).
- **COMMIT DISCIPLINE:** "approved" = "commit now," same turn. The `git status` STOP-gate at
  the top of each task keeps catching drift — keep it.
- **PUSH-BEFORE-REVIEW GATE (standing rule):** because a push deploys, the browser review
  that gates a change happens BEFORE the push.
- **DESIGN-IMPORT GATE:** new Claude-Design export → READ-AND-PLAN first (no build): locate
  assets, read the page, decide inline→token translation, flag literal exceptions, sequence.

## Environment
- Repo root: `/Users/toddkavanaugh/Documents/NWC Site`
- **Git identity:** Todd Kavanaugh (`263997182+twkavanaugh@users.noreply.github.com`).
- Build agent: Claude Code on the **personal MacBook Air** (the work machine's ThreatLocker
  SIGKILLs esbuild on npm install).
- Dev server: `[Terminal]` `cd "…/NWC Site/site" && npm run dev` → localhost:4321.
- **DEV-SERVER LESSON (burned twice):** RESTART the dev server after any `npm install` or
  change to global.css/tokens. A stale long-running server can't resolve a newly added
  package → global.css breaks at request time → since it @imports tokens.css, ALL tokens go
  undefined → page looks catastrophically broken. NOT a code bug. Fix = Ctrl+C, `npm run
  dev`, hard-refresh. Production build is the source of truth and is unaffected.
- **Image processing:** `sips` (built-in macOS). Resize `sips --resampleWidth N` (or `-Z N`
  for long-edge), quality `-s formatOptions 80`.

## Stack
- **Astro 5.x** (pinned `^5.0.0`, 5.18.2 installed — deliberately NOT 7.x).
- Static output, **near-zero client JS**. CSS-only interactivity (mega-menu, mobile
  hamburger, dropdowns, fade-up, details/summary accordions, **`:target` resource
  filtering**). The ONLY `<script>`s in `dist/` are the BranchCast embed resizer on `/sermons`
  and the first-party inline search on `/resources` (ADR 0002).
- **Content Layer API** (Astro 5): FOUR collections — `events`, `categories`, `posts`,
  `resources` (see Content model below).
- **Markdown pipeline:** one remark plugin, `src/lib/remark-youtube.mjs`, wired in
  `astro.config.mjs`.
- Fonts self-hosted via `@fontsource-variable` + explicit `@font-face`. THREE families:
  Inter Tight (display/sans), JetBrains Mono, Newsreader (serif).
- Design source: committed prototypes in `brand/prototype/` (read by CC).

## Deploy (LIVE — proven, auto-deploy working)
- **GitHub:** `twkavanaugh/nwc-site`, branch `main`. Fine-grained PAT. Future pushes = `git push`.
- **Render:** Static Site `nwc-site` under the North Wake Church workspace (Todd's Yahoo
  email, for later transfer). Root `site` · Build `npm install && npm run build` · Publish
  `dist` · Auto-Deploy On Commit. `git push` → Render builds `main` → live.
- **The push IS the deploy gate** — review before pushing.
- **CMS commits + CC commits coexist:** Pages CMS pushes commits directly to `main`. When CC
  has local commits and a CMS push landed first, `git pull --rebase` replays CC's commits
  cleanly on top (PROVEN at `3ee46c5`).
- **Nightly rebuild cron STILL PENDING** (hardening): build-time date filtering won't roll a
  now-past event off "Events" until the next deploy. Accepted v1 tradeoff.

## ⚠️ OWNERSHIP / HANDOFF OBLIGATION (do not lose this)
Built under **Todd's personal accounts** (GitHub `twkavanaugh`, Render under a Yahoo email),
**plus** the **Pages CMS GitHub App** (installed by Todd, scoped to `nwc-site` only).
Decision: build now, **transfer to church-owned accounts at handoff**. REQUIRED at handoff:
transfer the GitHub repo to a church org; reassign Render (swap account email, remove Todd);
**re-install / re-authorize the Pages CMS GitHub App under the church-owned repo.**

---

## Pages — current state (20 routes build)
| Route | Status |
|---|---|
| `/` (homepage) | ✅ Rebuilt 2026-12-16 (redesign step 4, on branch) — all photos are real church photos |
| `/community/students` | ✅ COMPLETE |
| `/about/mission` | ✅ COMPLETE — Devotional redesign |
| `/community/grow-groups` | ✅ **COMPLETE (2026-09-26)** — Warm Band hero, facts (computed), heartbeat, 4 rhythms, day-grouped directory from the CMS, dark contact band (mailto + tel). 8 inbound links were 404s |
| `/what-we-believe` | ✅ **COMPLETE (2026-10-10)** — dark photo hero, dark sticky index + 7 verbatim articles, documents grid, safety/APOC, SBC footnote. Nav "Our Beliefs" points here (was a 404 at `/about/beliefs`) |
| `/resources/apoc`, `/resources/sexual-misconduct-policy` | ✅ **NEW (2026-10-10)** — verbatim migrations (text posts). Beliefs page's APOC button → `/resources/apoc`. Staff review Monday |
| `/about/membership` | ✅ **COMPLETE (2026-09-26)** — Warm Band hero, facts strip, sticky intro + 5-step timeline, dark contact band (mailto office@). Nav/footer link was a 404 before |
| `/who-is-jesus` | ✅ COMPLETE |
| `/community/kids` | ✅ COMPLETE — serif-on-image photo hero (stock) |
| `/help/feed` | ✅ COMPLETE |
| `/community/mature-adults` | ✅ COMPLETE |
| `/sermons` | ✅ Latest sermons from the podcast feed + BranchCast embed + podcast links |
| `/community/lily-moms` | ✅ **COMPLETE (2026-09-24)** — Community split hero + ministry logo, warm heartbeat band, facts, lily photo band with 4 steps + 2 notes, fees, dark LILY Kids band. Emails + Register gated (see ★ LILY MOMS). Nav wired; footer has no LILY entry |
| `/community/women` | ✅ **COMPLETE (2026-09-23)** — Community split hero, "Know. Grow. Go." serif motto, floral photo band with 6 gathering cards, dark contact band. `/womensministry` redirects here (postcard URL). Nav + footer resolve |
| `/help/mercy-clinic` | ✅ **COMPLETE (2026-09-23)** — condensed from mercyhealthnw.org; Help-group hero, facts, scope panels, Luke 10:37, values, 2 get-involved cards, dark contact band. Footer link (was a 404) now resolves; nav wired |
| `/help/care` | ✅ **COMPLETE (2026-09-23)** — Help-group split hero (mirrors Feed), facts strip, Our heart, 3 steps + reapply note, dark "where to apply" band. Nav Help→Care Ministry now a real link |
| `/help/hope-counseling` | ✅ **COMPLETE (2026-09-24)** — distilled from thehopecounselingcenter.org; Help-group hero, facts, testimony over sunburst photo, who we are + licensing note, 4 expectations, services + scope, 4 steps, dark contact band. Nav, nav featured card, footer all resolve (were 404) |
| `/mission/international` | ✅ **COMPLETE (2026-09-24)** — Warm Band hero, Rev 7:9 statement over a road photo, near-and-far, four ways (Pray/Give/Focus/Equip), dark Entermission band, Break Bread → Training#missionary-sending. Nav wired |
| `/mission/training` | ✅ **COMPLETE (2026-09-24)** — Warm Band hero, approach + 3-pathway anchor strip, Personal / Elder / Missionary sections (light → warm → dark) with sticky sidebars. Nav wired |
| `/mission/church-planting` | ✅ **COMPLETE (2026-09-23)** — first `/mission/*` route; Warm Band hero (display-m, no CTAs, .ph photo), two realities + inverse bridge band, church lists, serif statement, engage grid. Nav Mission→Church Planting now a real link |
| `/visit` | ✅ **COMPLETE (2026-09-23)** — Warm Band hero, facts strip, flow of a Sunday, FAQ, find us. Every "Plan a Visit" CTA now resolves (was a 404) |
| `/events` | ✅ COMPLETE — weekly church calendar (Google feed, rebuilt daily) at top, then the date-filtered CMS events |
| `/events/[slug]` | ✅ COMPLETE — continuous-column detail (5 entries; `family-table` is CMS-created) |
| `/resources` | ✅ **COMPLETE** — merged catalog, zero-JS `:target` category filter + inline search (2026-09-26, ADR 0002) |
| `/resources/[slug]` | ✅ **COMPLETE (NEW)** — post template + attachments (5 post routes) |
| `/blog` | ✅ **COMPLETE (2026-09-26)** — TwelveTwelve index: featured (newest or pinned) + date-stamped rows; series filter auto-appears at 2+ series. Nav + footer live |
| `/blog/[slug]` | ✅ **COMPLETE (2026-09-26)** — post: series tag, By/Published, "Read" scripture box, serif prose, boxed quotes, author footer (3 real seed posts) |
| All other nav routes | ❌ 404 — not built yet (expected; nav links are real) |

**Route map (canonical, encoded in the nav — nested):** Top: `/`, `/visit`, `/who-is-jesus`,
`/blog`, Give=EXTERNAL onRealm. About: beliefs/leadership/mission/membership. Mission:
international/church-planting/local-outreach/training/serve. Help:
hope-counseling/mercy-clinic/feed/care. Community: grow-groups/adult-discipleship/kids/
students/women/men/lily-moms/young-adults/mature-adults. Resources: `/events` (+`[slug]`),
`/sermons`, `/blog` (+`[slug]`), `/resources` (+`[slug]`, labeled "Other Resources").

---

## ★ WHAT WE BELIEVE — SHIPPED (2026-10-10, 2 gates)
Design: `brand/prototype/WHAT-WE-BELIEVE-SPEC.md` + `what-we-believe.html` + `assets/beliefs-worship.jpg`
(`8d70745`). Page: `site/src/pages/what-we-believe.astro`; content: `site/src/data/beliefs.ts`.
- **Route decision (Todd):** `/what-we-believe`, NOT `/about/beliefs`. It's the old WordPress
  URL, so old links keep working with no redirect. Nav label stays "Our Beliefs"; breadcrumb
  still files it under About. Don't "fix" it into `/about/*`.
- **Statement text is VERBATIM** in `beliefs.ts` (developer-owned, not CMS). Verified by a
  word-by-word diff of the rendered page against the prototype. Trinity reference is inline
  (`refInline`), as the source punctuates it. Anchor ids are stable deep links.
- **Translation:** kit `[data-theme="dim"]` → inverse tokens (index panel) + on-image tokens
  (hero). The hero scrim is the spec's own 0.90/0.78/0.62 (90°): it PASSED the worst-pixel AA
  check at 1440/1024/768/375 (tightest: lede at 1440, 4.85:1). The projector lyrics are faintly
  readable behind "Believe" on phones — accepted; deepen the scrim's middle if it distracts.
- **Not done (deliberately):** the kit's 5 suggested shared components (prove-twice rule);
  global smooth scroll.
- **Inert row:** "Listen: The Ordinance of Baptism" — supplied URL
  (`northwake.com/sermons/category/baptism/`) was already a 404 (checked 2026-10-10).
- **Queued — Gate 3: re-host the PDFs as `resources` entries** (Karen/Devin can replace a
  revised policy). All are small (60–360KB, under the 3MB CMS cap): Roles of Men and Women,
  Marriage/Divorce/Remarriage (Aug 2023), Church Discipline (Rackspace), Constitution &
  Bylaws (01-2-24), Domestic Abuse statement (Mailchimp). Then point `beliefs.ts` at them.
- **Queued — Gate 4: baptism.** The old site has TWO pages: `/baptism/` (current: next service
  + info sheet + teaching) and `/north-wake-church-baptism-information/` (older copy of the
  same teaching). Plan (Todd agreed): teaching → a `posts` text page (verbatim, info sheet as
  attachment); "Our next baptism service" (Sun Nov 1, 2026, after the 2nd service) → an
  EVENT, not the post. Point "Our Perspective on Baptism" at the post; both old URLs →
  redirects (punch list). Until then it links to the live `northwake.com/baptism/`.

## ★ STAFF REVIEW — MONDAY 2026-10-12 (Todd's staff meeting)
Pages LIVE but whose content needs a staff look. Todd: "the names look right to me" — built as is.
- **`/resources/apoc` — review the WHOLE page.** Verbatim from `northwake.com/apoc-2/` (2021).
  (1) **Team roster** (8 names) — still current? This is where people report abuse; an
  outdated name is a real harm. (2) "These women and men have already begun to train and pray
  together over the last several months" reads as 2021 — refresh? (3) `APOC@northwake.com`
  CONFIRMED real by Todd 2026-10-10 → mailto wired.
- **`/resources/sexual-misconduct-policy`** — verbatim from the old page ("Approved May 17,
  2021"). Is May 2021 still the current adopted version? Source quirks kept as-is: section
  numbering skips **2.2**; 3.6 says changes are posted within 7 days (any unposted
  amendments?). The 3 flowcharts were re-hosted from the old site.
- **New category "Beliefs & Policies"** (Todd, 2026-10-10; `beliefs-policies`, order 6 —
  Forms moved to 7). Both pages are in it; the re-hosted beliefs-page PDFs (Gate 3) and likely
  the baptism post join it. Name OK with staff? Also: the descriptions (card blurbs) are
  Claude's wording.
- **What We Believe** flags (see UNVERIFIED): Rom. 8:9 duplicate, 1 Cor. 15:3-8, photo consent.
- **Baptism:** confirm the Nov 1 service details for the event (Gate 4).
- **Blog:** OK to republish "What I’ve Learned From My Muslim Neighbors" (Rachel Conley, Far
  Flung Family)? Security/identification check with missions first (see ★ BLOG).
- **ADC course pages (2026-10-10 review of the old pages):**
  - **Parenting (`/adc/parenting/`) — WHOLE PAGE needs staff review BEFORE it's built**
    (Todd). It names ~20 people: 6 "Led by" couples (Savage, McDaniel, Garrett, Joyner,
    Derstine, Thigpen) + 4 "Special Guests" couples (Grubb, Lindsey, Creswell, McCabe), incl.
    spouses who may not have taught. Chip McDaniel's notes are titled "Interpreting Proverbs
    for Parenting and **Corporal Punishment**" (Google Doc) — Todd agrees that needs a staff
    look on its own. Also: Kelly Cissell's Ages & Stages handout(s), Mark Lindsey's "Fighting
    Pornography in Your Home" workbook PDF, 2 Amazon books, a link to a **6th ADC course,
    "Tech-Wise Christian" (`/techwise`)** — does it belong in the ADC set?
  - **Marriage (`/adc/marriagecfaf`) — needs APPROVAL before building** (Todd). 12 YouTube
    videos (per chapter: a Scripture teaching video + a couples' testimonies video, plus a
    welcome from Sam & Mindy Williams). Do the testimony couples know the videos move to the
    new site? Chapter 6 has only 6.2 — is a **6.1 teaching video** missing? The 104-page
    Participant & Leader Guide is **5.2MB** (over the ~3MB CMS cap) — commit to the site, or
    host in the church Drive so staff can replace it?
  - **Fall in Love (`/adc/fallinlove`)** — OK to publish `noahj@northwake.com`? Its 6 "TOOL"
    worksheets are published Google Docs (survive cutover) — plan: link as-is.
  - **The live stubs stay as they are** (titles only, no names) until approved.

**Mechanics (developer notes):** both are `posts` (`src/content/posts/apoc.md`,
`sexual-misconduct-policy.md`), staff-editable in Pages CMS. The post template gained h3,
blockquote, nested-list and image styles (additive). Bible-reference links were unwrapped from
Google Docs redirect URLs to their real targets (wording unchanged). Text verified by a word
diff against the old pages. **CMS risk:** the policy's 3 diagram images are in the Markdown
body, but the CMS body field has `media: false` — after the first staff save, check the
diagrams survive (`/resources/misconduct-policy-*.png`). The APOC "defined here" link
deep-links to `#21-sexual-misconduct` — renaming heading 2.1 breaks it.

## ★ ADC COURSE PAGES — the pattern (Delighting in the Company of God, 2026-10-10)
Source: `northwake.com/adc/dcg/`. **Shape decision (Todd agreed): ONE text post per course,
NOT a catalog entry per resource.** Larry's ~35-item list is his annotated, first-person
reading list for the class; split apart it loses its context and swamps `/resources`.
- `posts/delighting-in-the-company-of-god.md` (still `featured: true`). Verbatim. Structure:
  intro → `## Sessions` (h3 per session; the 3 teaching videos embed via the sanctioned YouTube
  transform — link alone on its own line) → `## Resources` (Larry's note, then h3 groups in
  the SOURCE order: Sustaining, Ceaseless, Deepening, Other) → closing ADC line. The two
  headings "Sessions"/"Resources" are added labels; session titles split at the colon.
- **Paul's references list uses `*` bullets** so it doesn't merge with the `-` list right after
  it (adjacent same-marker lists merge in Markdown). Check it survives a CMS save.
- **13 PDFs re-hosted** in `public/resources/` (slugged names). Todd: church HAS PERMISSION for
  the published excerpts (Whitney ch. 3–4, Hudson's Beloved Charter, My Heart Christ's Home,
  Stott). `LarryT@NorthWake.com` VERIFIED → mailto. Amazon links trimmed to `/dp/<id>`; Sing
  Devotional referral id removed. **Both sermon links → `/sermons`** for now (old per-sermon
  pages die at cutover; revisit if BranchCast exposes per-sermon URLs).
- **4 also promoted to catalog entries** (Discipleship, `type: pdf`): Half Day of Prayer
  Guide, Short Prayers from Scripture, The Examen, Transforming. Descriptions = Larry's notes
  (The Examen's "handed out at the retreat" clause dropped — course-specific).
- The closing line still links `northwake.com/adc/` (works today) → needs the `/adc` redirect.
- **Next in sequence:** the other ADC course posts the same way, then the **ADC landing page**
  (current classes w/ dates/rooms/teachers + "Current until" → Previous; see ★ BLOG → Decided next).

## ★ DARK PHOTO FOOTER — SHIPPED (2026-10-10)
`Footer.astro` (every page): Walnut Ave / Wake Forest Historic District photo
(`public/footer-walnut.jpg`, supplied by Todd) under a dark ink scrim (0.86/0.84/0.90, 180°);
text on inverse/on-image tokens; buttons → `.btn-on-image-*`. Worst-pixel contrast 7.4:1
(1440) / 7.6:1 (375) — headroom to lighten the scrim if more photo is wanted. Photo credit /
rights: confirm (UNVERIFIED, same as other supplied photos).

## ★ /who-is-jesus HERO — Polenov painting (2026-10-10)
Full-width version of the same painting → `public/who-is-jesus-hero-polenov.jpg` (1920×966).
- **>1100px:** hero background under a cream wash (color-mix over `--bg`, 90°: 88% → 86% at 66%
  → 0 at 84%); the reading column ends ~72–79% across, the figure stands ~83% — keep it unwashed.
  Lede 300 → 400 weight over the image. Credit bottom-left (absolute, 40px inset).
  Contrast: h1 9.8–12.3, lede 6.0–7.7, eyebrow 5.0, credit 8.7; the clay "Jesus" 4.46 at 1280
  (large text, AA 3:1).
- **≤1100px:** plain hero; the whole painting is a masked full-bleed band below the text, with
  the credit as a caption under it.

## ★ HOMEPAGE "WHO IS JESUS?" CARD — painting (2026-10-10, Todd's mockup)
Polenov, *On the Lake of Tiberias* (1888, public domain) → `public/who-is-jesus-polenov.webp`.
Live credit line under the button. Eyebrow "For the seeker" → **"Curious about faith?"** (Todd).
- **>1200px:** painting is the card background; cream wash (color-mix over `--bg`, no literal)
  fades in from the left behind dark type; button `.btn-accent`. Worst-pixel contrast: body
  7.3:1, credit 8.1:1. Body max-width 30ch keeps the text inside the strong-wash zone.
- **≤1200px** (card is 276–393px in the 2-col grid, full width on phones): type on `--bg-2`;
  the WHOLE painting sits below as an `<img class="jesus-art">` bleeding to the card edges,
  faded in by a mask. Negative margins pair with the card's side padding (commented).
- **Sideways-scroll fix (same day):** the 768px overflow was NOT the mobile nav — it was the
  homepage sermon card (`1fr 1.6fr` grid couldn't shrink → `minmax(0, …)` + wrapping foot)
  and event detail pages (fixed 420px rail; now single-column at ≤880, was 720). Also: the
  closed mobile nav panel is `display:none` (Chrome laid it out inside the collapsed
  `<details>`). Verified: 39 pages × 11 widths (1440→375), zero horizontal overflow.
  **Lesson:** a bare `fr` track has an auto (min-content) minimum — use `minmax(0, …fr)`.
- **Know / Grow / Go cards below desktop (same day):** the 4:5 portrait photos ran full-width
  on tablets/phones (up to 845px tall, 3.3 screens at 720; "Go" orphaned in the 2-col grid).
  Now: 561–880 = one row per card (square photo 2fr | text 3fr); ≤560 = stacked with a 3:2
  photo; ≥881 unchanged. Section height: 0.75–1.0 screens on tablets, 1.5 on a 375 phone.

## ★ BLOG HEADER + MERCY PHOTOS (2026-10-11)
- **/blog header:** one column (label → h1 → lede) over John Singer Sargent, *From Jerusalem*
  (1905–06, The Met, public domain; Todd OK'd the scan + wants attribution) →
  `public/blog-sargent-from-jerusalem.jpg`. Painting on `.bhero::before` (inset −6% hides the
  scan's paper edge), cream wash on `::after` (color-mix over --bg; 90° on desktop/tablet,
  180° ≤560). Credit bottom-left: "From Jerusalem · John Singer Sargent, 1905–06 / The
  Metropolitan Museum of Art · Public domain." Contrast: h1 7.7–14.6, lede 7.1–9.6, credit
  6.1–9.8, eyebrow 4.6–4.8.
- **/blog featured image fix:** the `<Image>` height attribute (864) overrode `aspect-ratio`, so
  the featured image rendered 620×864 and clipped the lettered series art. Now `height: auto` +
  16:9 (matches the post page). Featured title `clamp(30px, 3.4vw, 52px)` (was up to 72px).
  **Lesson:** any `<Image>` with a CSS aspect-ratio needs `height: auto`.
- **/blog pagination + archive search (Todd, 2026-10-11):** `blog/index.astro` →
  `blog/[...page].astro` (one file builds `/blog` + `/blog/page/N`; two-segment URLs can't
  collide with `[slug]`). `BLOG_PAGE_SIZE = 12` in `src/lib/blog.ts` (rows after the featured
  post). Page 1 = Sargent header + featured + 12; later pages = quiet "Older posts" header.
  Pager: ← Newer · Page X of N · Older →, plus "Browse and search all posts →" to the new
  **`/blog/archive`** (every post, compact rows, + the ADR 0002 inline search — **ADR 0002
  amended**: `/resources` + `/blog/archive` only; CLAUDE.md #1 updated). Archive script 1.3KB.
  Series :target filter now renders on page 1 only (it can only filter its own page) —
  revisit when a 2nd series exists. Tested with page size 3: 3 pages, no dupes/gaps, page 4
  → 404. **Pagefind** stays the revisit path if the old TwelveTwelve archive is migrated.
- **Community hero headlines −10% (Todd, 2026-10-11):** new global `.display-l.display-l--step`
  (clamp(40px, 5.76vw, 94px); phones clamp(36px, …)) on Students, Women, Lily Moms, Mature
  Adults, and Grow Groups via a new opt-in `WarmBandHero` prop `headlineStep` (other Warm Band
  pages unchanged). Kids' own serif title → clamp(38px, 5.4vw, 79px). One knob to step again.
- **/community/students (2026-10-12):** hero switched to the shared `WarmBandHero` (same as
  Grow Groups; same copy/photo, `headlineStep`, "Parent info" still inert); old page hero CSS
  removed. Image strip: 3 real photos (camp group wide 4:3; map-wall gathering + small-group
  talk as tall crops sharing the row height; stacked 4:3 ≤880); inline `style=` removed.
  Minor-consent check → UNVERIFIED.
- **/help/mercy-clinic:** clinic-dates note gets bottom padding (72/56px). **Who we are** —
  white ripple texture behind the section (`public/mercy-ripple.jpg`), normal spacing, opaque
  panels; the intro paragraph moved INTO the first panel above a hairline (Todd); eyebrow
  → --ink-2 there. **Get involved** — eucalyptus-in-a-vase photo (`public/mercy-eucalyptus.jpg`),
  plant left / content right ≥1081px, light cream wash over the right wall (links 5.0+:1);
  ≤1080 the photo is a band above the content. (Tried + rejected: a eucalyptus branch and a
  gypsophila vase behind Who we are — the boxes hid the subject.) Photo credits/rights for the
  supplied Mercy photos: confirm (UNVERIFIED, like other supplied photos).

## ★ CHURCH CALENDAR — SHIPPED (2026-09-26, `79485dd` + `1671475`)
The church keeps maintaining its shared Google Calendar ("Church" — "Church-wide events and
activities"; Todd confirmed it's the one on the old homepage). The site shows it at the TOP
of /events. NOT on the homepage (Todd).
- **Data:** `src/lib/church-calendar.ts` fetches the PUBLIC iCal feed at BUILD time
  (`src/data/calendar.ts` holds the calendar ID, which was already public). It uses `node-ical`
  (a build-only dependency; nothing ships to the browser) to expand recurring events, including
  EXDATEs and overrides, and bucket them into Sunday-start weeks in America/New_York, 13 weeks
  from the current one. **Filter:** hides "Busy" and CLASS:PRIVATE/CONFIDENTIAL items (events
  marked private in Google) and CANCELLED items. Everything else shows as written in Google.
  **The rule for the church: mark it private in Google to keep it off the website.**
  Descriptions become plain text (Google's `<ol><li>` turns into • lines). **A feed failure never
  fails the build**: the page shows a "calendar unavailable, view it on Google" link.
- **UI:** `src/components/ChurchCalendar.astro`. A 7-column week row with minimal entries
  (start time + title). Clicking an entry opens a **native HTML popover** card (date, When, Where,
  description; light-dismiss/Esc built in). Previous/Next week uses **CSS :target** (all weeks are
  pre-rendered; the first/current week shows by default). **Zero client JS**, so no ADR needed.
  Hover-to-open was ruled out (it needs CSS anchor positioning, not yet universal; phones have no
  hover). At ≤900 the week becomes a day list. Today is highlighted. There's an "Open in Google
  Calendar ↗" link. Todd first saw the unstyled gate-1 data check and rejected it as the design.
  The redesign (horizontal week + click cards) got "this is perfect".
- **Daily rebuild:** `.github/workflows/daily-rebuild.yml` runs at 09:00 UTC (5 AM EDT) plus a
  manual "Run workflow" button. It POSTs the Render deploy hook from the repo secret
  **`RENDER_DEPLOY_HOOK`** (Todd added it; the value is never in the repo) and skips with a warning
  if the secret is missing. This also covers date-rollover freshness for the CMS events.
  **VERIFIED END TO END 2026-09-26 (9:48 PM EDT):** a manual "Run workflow" produced a Render
  deploy with source "Deploy Hook". /events built in 1.77s with the feed read (no fallback
  warning). 38 pages built. GitHub
  pauses schedules after 60 days with no commits (CMS saves count). If it stops, re-enable it
  under Actions.
- **Church-side data notes:** descriptions link to OLD-site URLs (`northwake.com/nwkids`,
  `/adc`; see the cutover punch list). Room numbers and a coordinator's name show publicly,
  exactly as they already do on the public Google calendar. Locations are inconsistent ("Bldg 1"
  vs "Bldg. 1").

## ★ GROW GROUPS — SHIPPED (2026-09-26, `8f2e907`)
Design: `brand/prototype/GROW-GROUPS-SPEC.md` + `grow-groups.html` (`3c2c36b`). Copy = the
church's Grow Groups text (Todd), verbatim; "love - developing" set as an em dash.
- **Directory = the `growGroups` collection** (`src/content/grow-groups/*.md`, one file per
  group: name, day, time "HH:MM", place). **Staff-edited in Pages CMS** ("Grow Groups": day +
  time are pick-lists, 6:00 AM–9:30 PM in 15-min steps, so a typo can't fail the build; town is
  free text). **NO phone/contact field, BY DESIGN.** Leaders' personal numbers (in Todd's
  source list) were never committed; grep-verified that none of the 17 are in the repo. All
  enquiries go through the office.
- `src/lib/grow-groups.ts` = the one source: day order (Sun→Sat, empty days hidden), sort by
  time then name (so same-time groups list alphabetically, not in the source order), "6:30 PM"
  formatting, counts. The facts strip ("17 groups across Wake Forest & nearby", days list), the
  day jump counts, and the **homepage's "N active groups" (was hardcoded 12)** all compute from it.
- Site translation: shared WarmBandHero, site Breadcrumb ("Community" non-clickable),
  inverse-token dark band (`.btn-accent`), the kit's inline `style=` → classes, the ≤680
  stacked-row table as the kit specifies (thead visually hidden). The 4th rhythm label is
  "Regularly" (the copy's word), not the kit's "Always".
- **Office phone `(919) 556-1546` CONFIRMED** by Todd ("the only published number") → tel:
  wired here. Email + phone marked confirmed in `business.ts`.
- Cross-links added: Membership step 2a → "See the Grow Groups"; the New Members Course page
  regained its "Resources" → Grow Groups link. The kids breadcrumb / homepage "See all
  ministries" stand-ins deliberately still point here (Todd).
- QA 1440/1024/768/375: no overflow; day jumps land below the sticky nav (desktop + phone);
  two-couple names wrap; time·town stays on one line on phones.

## ★ BRAND — logo mark + wordmark (2026-09-26, `8ab9a24`)
- The real logo mark replaces the CSS placeholder in the **Nav (26px)** and **Footer (30px)**
  via astro:assets (1x/2x/3x, ≤2kB each). Wordmark is **all caps, "NORTH WAKE CHURCH"**, with
  CHURCH in ink like NORTH and WAKE in clay (Todd).
- **Nav:** "CHURCH" only at **≥1260px** (the one-line bar with it needs ~1244px), else
  "NORTH WAKE" (Todd picked this over a 2-line lockup or a nav rework). The link's
  aria-label says "North Wake Church" everywhere. ≤360px wordmark 15px.
- **Nav hamburger switch 980 → 1180px** (coupled comment in Nav.astro). The desktop bar needs
  ~1168px for one line. Below that it was ALREADY wrapping "Come Visit" / "Who is Jesus" / "Plan
  a Visit" (pre-existing) and scrolled sideways at 981–993px (the caps wordmark widened that to
  ~1017). Small laptops and iPad-landscape (981–1180) now get the hamburger. At 320px, "Plan a
  Visit" still wraps to 2 lines (pre-existing).
- **Footer:** wordmark 20px (was 24px mixed case). The halves never break, so a wrap is at most
  the 2-line lockup NORTH WAKE / CHURCH (seen at ~1181–1350px). The brand block gets its own
  full row at ≤1180px and spans both columns at ≤880px (it was half-width on phones).

## ★ MEMBERSHIP — SHIPPED (2026-09-26, 2 gates)
Design: `brand/prototype/MEMBERSHIP-SPEC.md` + `membership.html` (`1b0a601`). Content = the
church office's process notes (Todd, 2026-09-26).
- **Gate 1 `cacd991` — New Members Course text page** (`/resources/new-members-course`,
  `posts`, tagged new-here). Migrated VERBATIM from `northwake.com/new-member-course/` so the
  membership page doesn't link to a URL that dies at cutover: weeks 1–5 (title, speaker,
  YouTube via the sanctioned transform) and the 3 class handouts, downloaded with Todd's OK
  into `public/resources/` (30–82KB). Staff-editable in Pages CMS (e.g. to post course dates).
- **Gate 2 `43c4fe6` — `/about/membership`.** The shared `WarmBandHero` gained an optional
  `headlineTail` prop for a mid-sentence accent; the 4 other consumers are unchanged
  (verified). Site Breadcrumb. Dark contact band on inverse tokens (`.btn-accent` +
  `--border-on-inverse` ghost). Timeline/serif/sr-only are page-scoped
  (prove-twice-then-extract: Care's steps differ). The connector is coupled to the circle
  size (commented). Facts live in **`src/data/membership.ts`** (30 min, 6 classes, 4-of-6, course
  page, packet id). Step 4B: the placeholder entry was DELETED 2026-10-12, so the step shows
  plain text. If staff create a resource titled exactly "Membership Packet" (id `membership-packet`), it
  links automatically. **`office@northwake.com`
  CONFIRMED by Todd → mailto wired** (subject "Membership"); the phone isn't confirmed, so
  it's not shown. Todd's calls: hold to the notes' **6 classes**; the kit's "Required" tag
  **dropped**; the "required documents" = the Membership Packet. Internal notes ("Karen
  sends…", "Jake manages") deliberately not published. QA at 1440/1024/768/375: connector
  centred ±0.5px, sticky intro releases ≤980, no overflow, no readable text <16px.

## ★ RESOURCES SEARCH + FEATURED RESOURCE (started 2026-09-26)

- **Search — SHIPPED `45dacd7`** (decision `992f175`, `docs/adr-0002-resources-search.md`). A
  search row above the category chips filters the catalog already in the HTML by each row's
  text (title, description, type kicker, category tags). Case/accent-insensitive; every word
  must match; words of 5+ letters drop a trailing -ies/-es/-s/-y so singular and plural meet
  (added after "family" missed the Families items). Composes with the CSS `:target` filter.
  Ships `hidden`, revealed by the script, so no-JS visitors get the old page. Result count in
  a polite live region; empty state with Clear search / Search all categories. Todd's styling
  calls: chips band shaded `--bg-2` with chips kept on `--bg`; "Search" label in `--accent`.
  Chrome's native ✕ in the box is unstyled (left as-is).
- **Why now:** a LARGE batch of resources curated from the old site lands the week of
  2026-09-28. **Categories stay PROVISIONAL until that curation is done** (Todd). Renaming or
  removing a category later fails the build for anything still tagged with it (`reference()`);
  retag in bulk in the same pass.
- **Featured resource — SHIPPED `1e54590`** (design kit `d2cb1ec`,
  `brand/prototype/FEATURED-RESOURCE-PHOTO-SPEC.md`). The design changed from the planned
  "featured SET" to ONE photo card in the hero's right column, filled from the item:
  title, `featuredDescription` (optional, else the description clamped to 3 lines), the type
  kicker, a button worded by type ("Read the post" / "Download PDF" / "Visit site ↗"), and the
  link. **Staff overhead is one switch** ("Feature at the top of the Resources page") on
  resources AND text pages. The first featured item by title wins; drafts and "Available soon"
  placeholders never feature. None featured → no card, hero single-column. For a season
  (Advent, Lent): write one hub text page linking everything, and feature it.
- **Todd's calls (2026-09-26):** static background photo (not per item); **no "Show until"
  date** (staff turn it off by hand, so NO daily rebuild needed); the kit's Format / Led by /
  Category row NOT built (no such fields); the card stays visible during search and filtering
  (it sits above the search box).
- **Kit → site translation:** the kit's `[data-theme="dim"]` NOT used (dropped site-wide). The
  card uses `--on-image-fg` / `--on-image-accent` / `--ink-on-inverse-2` / the inverse line
  tokens, `.btn-on-image-primary`, and an astro:assets `<Image>` (eager; 1200w cap, 39–269kB).
  Documented scrim exception, **darkened to 0.75 at the label row** (the kit's 35% top left the
  11px labels at ~1.5:1 over cloud). The labels wrap whole at the 14px phone mono bump. The kit's
  "−48/−28px filter-bar fix" is prototype-gutter-specific and doesn't apply here.
- **Seed:** *Delighting in the Company of God* is featured, with a featuredDescription taken from
  its own description. Staff will change it.
- **Gate 3 — SHIPPED `da6ef91`:** the Resources mega-menu rail shows the featured item
  (kicker "Featured resource", title, blurb clamped to 4 lines, typed button; external items
  open in a new tab ↗). None featured → the default "This Sunday → /sermons" rail. Desktop
  only: the mobile nav has never had rails. **Selection, link targets and the PLACEHOLDER
  convention now live in `src/lib/resources.ts`**, shared by the page and the Nav, so the
  card and the rail can't disagree. The search placeholder is now "Search resources" (fits
  at 375px).
- **Two items featured at once (Todd asked):** the alphabetical first wins silently, and the
  other only shows in the list. Chosen fix: tell staff "turn the old one off first" (the CMS
  help text already says so). Not a build warning (staff can't see the log), and not two cards
  (that would need a design pass).
- **Staff handoff → the STAFF HOW-TO DOC (planned; Todd writing it with Claude's help).**
  A Pages CMS how-to for Karen & Devin. Collect items for it here. **Featured resource
  section:** (1) the "Feature at the top of the Resources page" switch exists on resources
  AND text pages; (2) feature ONE thing at a time, and turn the old one off BEFORE featuring
  the new one (otherwise the alphabetical first wins); (3) for a season (Advent, Lent), write
  one hub text page linking everything and feature that; (4) if the description runs past
  about 3 lines, fill in "Short description for the featured card"; (5) the card and the
  Resources menu update together a couple of minutes after saving. Brief them before next
  week's resource load.
  **Grow Groups section:** (1) one entry per group; add or delete a group to change the
  directory; (2) the name as it should appear, with no "GG" suffix; (3) day + start time from
  the menus; (4) the town only (e.g. "Wake Forest", spelled out), never an address; (5) NEVER
  add phone numbers or emails; people contact the office; (6) counts on the page and the
  homepage update themselves.

## ★ BLOG — "TwelveTwelve: The Leader Blog" — SHIPPED (2026-09-26, 3 gates, COMPLETE)
Commits: `c0ee04a` (Gate 1: collection + `/blog` + `/blog/[slug]`) → `8083aa1` (Gate 2: CMS,
series, image pipeline, nav/footer links). Design source: `brand/prototype/page-blog.jsx`.
- **★ Decision (Todd, 2026-09-26): a SEPARATE blog.** Rule of thumb, printed in CMS help text on
  both sections: **Blog** = dated writing with an author (the weekly meditation). **Resources:
  text pages** = lasting reference material placed by category (class outlines, guides).
- **The real blog exists on the old site:** "TwelveTwelve: The Leader Blog of North Wake
  Church" (northwake.com/leader-blog/) — a WEEKLY "Meditation for Preparation" (Sunday prep) by
  Mary Kathryn Lassetter, Michael Hensel, Daniel Creswell, Jett Wrenn. Old titles are
  "Meditation for Preparation – Sept. 27th"; the real headline is an h2 inside the post →
  our model: `title` = headline, `series` = Meditation for Preparation.
- **Seeds = 3 real posts, word for word:** Love Does No Harm (04-14, Lassetter — the prototype's
  post), You Hate What You Fear. But What About God? (09-16, Hensel), The Heart is Like a Ship
  (09-23, Lassetter). Source quirk kept verbatim (Todd OK'd): "-Jesus, Matthew 6:43-45" is Luke.
  Not carried over: old Unsplash photos, bold on Romans 13:12–13, the "for Sunday X" date.
- **Schema (`blog`):** title, date, author (free text v1), series → `reference("blogSeries")`,
  excerpt (blank → first body paragraph, `src/lib/blog.ts`), scripture {ref, text} (blank ref →
  no box), image/imageAlt (`image()` — astro:assets), featured (pin), draft. **Blank CMS values
  ("") are treated as absent** (`blank` preprocess) so emptied fields never break the build.
- **`blogSeries` collection = developer-only, like categories:** YAML in
  `site/src/content/blog-series/` + a line in the `SERIES-START/END` pick-list in `.pages.yml`;
  `check-content.mjs` fails the build if they disagree (failure path tested). A pick-list, not
  free text, so a typo can't split a series. **Each series can carry a default `image`** used by
  any post without its own (Todd approved). **Meditation for Preparation default SET
  (2026-09-26, `b10cf91`):** `series-meditation-for-preparation-titled.webp`, a photo with the
  series name lettered IN, so the alt carries the title. **Pre-cropped to 16:9** (sky trimmed):
  the post page cover-crops to 16:9 and clipped the "p" descender at the source's 3:2. A future
  lettered image needs the same pre-crop, since the template can't know where the text sits.
- **★ Images go through astro:assets (first use on the site).** Blog photos upload to
  `site/src/assets/blog/` (media `blogimages`), stored as `../../assets/blog/<file>` relative to
  the post; the build emits resized WebP (tested: 515KB → 35–255KB). An unused upload there is
  NEVER published (Astro only emits used images) — audit-media reports it as clutter only.
  Covered by the 15MB guard. **PROVEN in Gate 3:** hosted Pages CMS writes the relative
  `../../assets/blog/<file>` value and the build resizes it.
- **Zero client JS** — the series filter is generated `:target` CSS (as `/resources`), rendered
  only at 2+ series; while filtered, the featured slot hides and its duplicate row shows.
- **✅ Gate 3 COMPLETE (2026-09-26, Todd live in Pages CMS):** added a photo to The Heart is Like
  a Ship (`e0a48ad` upload + `dbda83f` edit) → deployed; shows in the /blog featured slot and on
  the post. CMS round-trip added `featured: false` / `draft: false` (harmless). Notes: the upload
  was Unsplash's SMALL size (640px, soft at 800px) — guide staff to "Download → Large"; alt text
  was left blank (falls back to the title). A stale browser cache hid the post image at first —
  hard-refresh (Cmd+Shift+R) after a deploy.
- **Decided next (Todd, 2026-09-26) — ADC page:** a high-level ADC overview (SEED CONTENT
  PENDING from the church), then **"Current classes"** = resource text pages tagged a new ADC
  category (Karen writes a class description post, tags it, it appears). Mechanic: an optional
  **"Current until" date** on posts — past it, the class moves automatically to a **"Previous
  classes"** section (classes usually return yearly; Karen just sets a new date). No page or
  design exists yet. Also queued: a **homepage "latest from the blog"** strip (1–3 newest).
- **Order agreed:** blog (done) → homepage blog strip → ADC page.
- **7 more posts migrated (2026-10-11)** — every Meditation for Preparation from Aug 12 → Oct 7
  not already moved (blog now 10 posts). Word-diffed against the old pages: identical. Rules
  used (same as the seeds): `title` = the post's own h2 headline; **ALL-CAPS headlines set in
  title case** (Oct 7 "Conflict: Wisdom’s Great Testing Ground", Sep 30 "The Power of Our
  Words"); **two posts have no headline** (Sep 2, Aug 19) → titled "Meditation for
  Preparation: Sept. 6" / "…: Aug. 23" (old title, colon not dash — nothing invented); a
  leading "**Read**: ref + passage" → the `scripture` box; line breaks kept (poem, verse lines);
  old Unsplash photos not carried (series default image). Source quirks kept verbatim
  ("refelect"; uneven bold on "The Wise Response").
- **HELD — "What I’ve Learned From My Muslim Neighbors" (Sep 27, author "North Wake",
  "Written By: Rachel Conley (North Wake Far Flung Family)").** Not a meditation. Describes a
  mosque attack "down the street from us" — a named member abroad + local detail. Same
  security rule as `/mission/international` (never identify workers in sensitive places):
  **staff/missions must OK republishing it** before it moves. Monday list.

## ★ HOPE COUNSELING — SHIPPED (2026-09-24, 1 gate)
Commits: `5427bf1` (package; photo in `site/public`) → this commit (page + `src/data/hope.ts` +
`/give` redirect + guard).
- **No church seed** — the ministry lead's direction was to distill thehopecounselingcenter.org
  to one page. Every line checked against HOPE's live site (Home/About/Services/FAQ/Contact/
  Donate) 2026-09-24; facts in `src/data/hope.ts` (LAST VERIFIED stamp).
- **Package errors fixed:** 2 Tim 3:16–17 was on "Real work" (belongs to Scripture); added
  "Expect to pray" (Col 1:9–11); "Three things you can count on" → "What to expect."; testimony
  un-trimmed (full quote verbatim); steps 3 → 4 (forms to the church office); "typically"
  restored; HOPE email `hopecounseling@northwake.com` added; Donations → HOPE's Donate page.
- **★ `/give` redirect (first EXTERNAL redirect):** → `BUSINESS.givingUrl`. HOPE's Donate button
  links to `northwake.com/give/` (old site). `check-content.mjs` check #3 fails the build if
  the redirect and `business.ts` disagree (tested).
- **Sunburst band:** token scrim held at 86% across all small text (AA over ≈0.95-luminance
  sky); phone variant holds to 80% of the ellipse (small lines reach ~0.67 there). Measured.
- **Footer finding (pre-existing, site-wide):** footer link lists render at 14px on phones —
  below the 16px content floor. Separate small fix to `Footer.astro`.
- **Serif heading helper now on 5 pages** → promote to a global class (overdue).

## ★ INTERNATIONAL MISSIONS — SHIPPED (2026-09-24, 1 gate)
Commits: `38fc8c9` (package) → this commit (page + photo + nav).
- **Route `/mission/international`** (route map), not the package's `/international-missions`.
- **Copy:** every seed sentence exactly once, in seed order (script-verified, 13/13). Changes
  from the package: Pray figure "Sunday gatherings" (package's "Every Sunday" overstated the
  copy); "Furthermore," restored on the Focus card; the Break Bread lead sentence shown once
  (Equip card), the section opens with the next seed sentence; "Entermission." plain (the
  package's italic split was invented). Labels approved by Todd.
- **Photo band:** the package's flags photo (identifiable national flags incl. Russia/Belarus
  — a sensitivity risk for workers) was REPLACED with Todd's Unsplash aerial crossroads photo
  (`public/missions-road.jpg`; source URL in a code comment; no on-page credit per Todd —
  not required). Token-based radial scrim; positioned `50% 100%` so the fork sits above the
  quote at desktop (behind it on tall phone bands — accepted).
- **Cross-links:** `/mission/church-planting` and `/mission/training#missionary-sending`.
- **Serif heading helper now on 4 pages** → the shared-global-class gate is overdue.

## ★ MINISTRY TRAINING — SHIPPED (2026-09-24, 1 gate)
Commits: `010a103` (package) → this commit (page + nav).
- **Route `/mission/training`** (route map), not the package's `/ministry-training`.
- **Copy = church's verified seed, as close to verbatim as possible** (Todd). Only five
  grammar fixes: "called into"→"called" ("called to" would double the "to" in "to which"),
  "it come"→"it comes", "9 months period"→"9-month period", "Including;"→"Including:",
  "9 month elder"→"9-month elder". A script confirmed all 25 seed sentences in `dist/`.
  Questions + missionary values shown as lists, same words. SEBTS kept as written, wrapped
  in `<abbr title>` + sr-only full name.
- **Stable anchors** for deep links: `#personal-ministry`, `#elder-preparation`,
  `#missionary-sending` (land below the sticky nav — verified desktop + phone).
- Sticky sidebars (desktop only; static ≤880). Dark band on inverse tokens; value cards on
  `color-mix(--ink-on-inverse 6%, --bg-inverse)` (same recipe as `.ph-dark`).
- **Serif heading/paragraph helpers now on 3 pages** (women, lily-moms, training) → promote
  to a shared global class in its own global.css gate.

## ★ STAFF CMS FOR RESOURCES + TEXT POSTS — SHIPPED (2026-09-24, 2 gates)
**Editors: Karen and Devin** (church staff) — events, resources AND posts. Todd may add names.
- **Pages CMS now has three sections:** Events · **Resources: links & PDFs** · **Resources: text
  pages** (the `posts` collection). Post bodies `format: markdown` (YouTube transform needs it);
  rich-text image uploads disabled (no size-guarded folder); Draft switch; up to 5 PDF downloads.
- **Schema change:** resource `target` → **`file`** (PDF upload, `site/public/resources/`) OR
  **`link`** (URL; post slug for dev use). `superRefine` fails the build with plain messages
  on a type/field mismatch. Staff Type choices: PDF download / External link only (posts
  appear in the catalog on their own).
- **Media is now two named sources:** `images` (events) and `docs` (resource PDFs, `rename: safe`).
- **★ Build guard `site/scripts/check-content.mjs` (`prebuild`)** — runs on Render's
  `npm run build`. Fails (nothing deploys) if any file in `public/resources|events` > **15MB**
  (resolves the "CMS media has NO size guard" debt) or if the category files disagree with
  EITHER `CATEGORIES-START/END` pick-list in `.pages.yml`. All failure paths tested.
- **Categories are developer-only:** new one = YAML file + a line in both pick-lists.
- **★ Upload ceiling ~3MB (2026-09-24):** hosted Pages CMS runs on **Vercel** (4.5MB request
  body limit → `413 FUNCTION_PAYLOAD_TOO_LARGE`; a 4.4MB PDF failed). Exact ceiling unpinned.
  **Policy (Todd):** bigger documents live in the **church Google Drive** ("Anyone with the
  link can view") — keeps them alive beyond the site. A "PDF download" now takes an upload
  OR a link (exactly one, build-enforced); linked PDFs render "Download PDF ↗", new tab.
  The 15MB prebuild guard stays as a backstop for developer-committed files.
  **Needs:** a church-OWNED Drive / shared drive (not a staff member's personal Drive — a
  departed editor would break every link). Share docs as **Viewer**, never Editor.
- **✅ Gate 2 COMPLETE (2026-09-24, Todd live in Pages CMS):** text page + YouTube embed
  (editor saves a pasted URL as a Markdown link — the transform handles it; a trailing empty
  line saves as `&nbsp;`, harmless) · PDF upload of 3.16MB ✅ (4.4MB ✗ → ceiling ≈3.2–4.4MB,
  consistent with 4.5MB ÷ base64 overhead ≈ 3.4MB; "about 3MB" guidance is right) · external
  link (Google Doc) · edit + delete · **existing-post round-trip**: body Markdown survived
  intact (numbered bold list unchanged); front matter restyled (quotes dropped, folded lines,
  `draft: false` added) — semantically identical; renaming the title KEPT the URL. Test edits
  to `delighting-in-the-company-of-god.md` reverted to the pre-test version; test entries and
  the test PDF deleted (the PDF via CMS Media — staff CAN delete files there).
- **★ CMS delete does NOT remove the uploaded file** (resolves the open "orphaned media on
  event deletion" item — CONFIRMED). The file stays in the repo AND publicly reachable at its
  URL. Mitigation: helper text on every upload field tells staff to also delete it in Media;
  **`npm run audit-media`** (site/scripts/audit-media.mjs, read-only) lists unreferenced
  uploads — run QUARTERLY (see ★ QUARTERLY MAINTENANCE).
- **★ Keep "needs verification" notes in THIS doc, not inside content files.** A CMS save
  rewrites front matter (YAML `#` comments won't survive) and may drop HTML `<!-- -->`
  comments. (The Delighting LarryT@ note is resolved — email verified by Todd 2026-10-10.)
- **Gate 2 (after push — Pages CMS reads config from GitHub):** Todd adds a PDF resource, an
  external link, replaces the membership-packet placeholder, deletes a test entry; creates a
  draft text page (confirm hidden), publishes it with a bare YouTube line + a PDF download;
  opens an EXISTING post, changes a word, saves — inspect that commit's diff for rich-text
  round-trip reformatting of the old Markdown.

## ★ LILY MOMS — SHIPPED (2026-09-24, 1 gate)
Commits: `5c4afa4` (package; assets in `site/public`) → this commit (page + nav).
- **Route `/community/lily-moms`** (route map), not the package's `/lilymoms`.
- **Copy verified** line by line against the ministry's "Updated text" — all FACTs match
  (1st & 3rd Weds, Oct–May, 9:00–11:30; fees $20/$60/$100; teachers 8:30–11:45, $35,
  babies–age five). Design labels approved by Todd.
- **★ EMAILS GATED:** `NWlilymoms@gmail.com` + `NWLilyKids@gmail.com` are Gmail accounts →
  `EMAILS_APPROVED = false` at the top of `lily-moms.astro`: email buttons inert, addresses NOT
  printed anywhere in `dist/`. Flip to `true` once the church approves (restores the questions
  line, Contact row and real `mailto:`s). Consider asking for church-owned addresses.
- **Register inert** until `REGISTER_URL` is set (the page's primary action — used twice).
- **Logo** (`public/lily-moms-logo.png`, downscaled 448px for 112px display): ministry teal/
  orchid kept as a flat image, never recolored, light backgrounds only. Not tokenized.
- **Lily photo band** (`public/lily-flowers-dark.jpg`, Unsplash — Benson John): token scrim,
  74% held to 44% (intro ends ~43% at 1440 with the 3-line h2).
- **Serif heading now used on 2 pages** (`.wm-serif-h2`, `.lily-serif-h`) → promote to a global
  class in its own global.css gate (prove-twice met).
- **Seasonal:** fees + Oct–May season — re-confirm each August.

## ★ WOMEN'S MINISTRY — SHIPPED (2026-09-23, 1 gate)
Commits: `babfdc3` (package) → `058a05b` (page + floral image + redirect + nav) → `0da9532`
(Women's Day event email).
- **Route `/community/women`** (footer already linked it). **First redirect on the site:**
  `astro.config.mjs` `redirects` `'/womensministry' → '/community/women'` — the ministry postcard
  prints `northwake.com/womensministry`. Static meta-refresh page, no JS. **Same mechanism is
  now ready for the queued `/familytable` legacy redirect.**
- **Copy verified** against the seed text AND the postcard PDF (both pages; page 2 = seed
  verbatim; no dates anywhere). PDF had no text layer at page 1 → rendered via a PDFKit swift
  script (poppler isn't installed).
- **Motto = "Know. Grow. Go."** — the postcard emphasizes exactly those verbs (the church-wide
  motto); the package invented a 4th "Glorify" pillar. Glorify clause stays verbatim in the
  statement. Purpose breakdown is 3 items.
- **Card kickers:** only sourced timings (Twice a year / Around April / October); the other
  three come from each card's own text. The package's "Ongoing"/"Throughout the year" were
  invented.
- **Floral band** (`public/women-flowers.jpg`, Unsplash — Dallas Reedy): scrim is `color-mix` of
  `--bg-inverse` (no literal exception) and **holds 72% to 38%** so the on-photo intro stays AA
  (package gradient ≈ 4:1 over the brightest petals). Retune if the heading block grows.
- **Email** `womensministry@northwake.com` is postcard-verified → real `mailto:` links. Women's
  Day event `contactEmail` corrected from the unverified `women@` (event template still renders
  all event emails inert — site-wide question, untouched).

## ★ MERCY HEALTH CLINIC — SHIPPED (2026-09-23, 1 gate)
Commits: `06d23d8` (package → `brand/prototype/MERCY-HEALTH-SPEC.md` + `mercy-health.html`) →
this commit (page + `src/data/mercy.ts` + nav).
- **Route `/help/mercy-clinic`** (the footer already linked it). Hero mirrors Feed/Care.
- **Clinic facts live in `src/data/mercy.ts`** (hours, closures, eligibility, phone/fax, URLs),
  stamped LAST VERIFIED 2026-09-23 against the live clinic site (Home/About/Volunteer/Partner/
  Contact — all matched). Address comes from `business.ts` (clinic meets at the church).
- **The package's Partner card was invented AND wrong** — the clinic's Partner page is financial
  partnership only. Get involved = 2 cards: Volunteer + Give (clinic wording; Donate + Partner
  links). Lesson: Claude Design writes filler when it hasn't read a source page — check.
- **Nav description corrected:** "Care for the uninsured…" → "Free medical and dental care for
  neighbors in need." (eligibility is income-based, not insurance-based).
- **Deliberately omitted:** provider/leadership/board names; personal emails (incl. a Gmail).
- Dark band: inverse tokens + `.btn-accent`. `.text-link` kept page-scoped (`.mh-text-link`).

## ★ CARE MINISTRY — SHIPPED (2026-09-23, 1 gate)
Commits: `7fef38e` (package → `brand/prototype/CARE-MINISTRY-SPEC.md` + `care-ministry.html`)
→ `3d72fc4` (page + nav href).
- **Route `/help/care`**; site `Breadcrumb` (Home › Help › Care Ministry), not the package's
  plain `.crumbs`. Hero copies **Feed's real hero** values (stacks at 720 like Feed, not 880).
- **Dark band** on inverse tokens; CTA is **`.btn-accent`** — the package's `.btn-primary` is
  ink-on-ink on this site. Dark-band CTA precedent: who-is-jesus, mature-adults.
- **"How to apply"** is a plain `#how-to-apply` jump with `scroll-margin-top: 80px` (verified
  clears the sticky nav desktop + mobile). Smooth scroll skipped — needs a global `html` rule.
- **Copy:** Claude Design's step splits/recasts + labels + distilled h1 approved by Todd.
  "dispersed" → "disbursed"; duplicate "Funds are released quarterly." intro removed.
- **Mobile type:** page text respects global.css §j (`.body` → 18px at ≤720). **Known gap:**
  `/mission/church-planting` drops 3 body styles to 17px on phones (undercuts §j) — one-line fix
  offered, not yet made.
- **Photo privacy:** hero `.ph` carries an in-code rule — never an identifiable recipient.

## ★ CHURCH PLANTING — SHIPPED (2026-09-23, 1 gate)
Commits: `f0587df` (package → `brand/prototype/CHURCH-PLANTING-SPEC.md` + `church-planting.html`)
→ `b6ffa78` (page + WarmBandHero options + nav href).
- **Route is `/mission/church-planting`** (package said `/church-planting`; route map nests it).
  Breadcrumb Home › Mission (non-link chip — no `/mission` index) › Church Planting.
- **WarmBandHero gained opt-in props:** `headlineSize="m"`, optional `primary`/`ghost`, and
  `photoPlaceholder` (no `photo` → square-cornered `.ph`). `/visit` verified unchanged
  (identical body markup; every hero rule still present).
- **Dark bridge band** uses `--bg-inverse`/`--ink-on-inverse`/`--accent-on-inverse`, NOT the
  package's `[data-theme="dim"]` (which the site doesn't have). Accent is clay-300, not the
  package's `#d49271`.
- **Churches are a data array in the page** (`category: self-sustaining | partner`, optional
  `url`). Names are plain text — no URLs provided. No CTA on the page (none in approved copy).
- **Copy:** approved text; typos fixed per Todd ("places", "ongoing", "early ’90s"). Design-added
  labels (Our heritage / Our conviction / Heritage + conviction / The churches / Kingdom work /
  How we engage / What we do / How we do it) approved by Todd.
- **Homepage ticker removed (2026-09-23)** — church didn't like the marquee strip; markup,
  CSS and its compact-times helpers deleted from `index.astro`. Hero now meets the Service
  Times band directly. Follow-up: homepage "Get directions" is still inert — `mapsUrl` now
  exists, so it can be wired.
- **Only photo slot** is the hero `.ph` — shot description in the spec §9 (add to shot list).

## ★ COME VISIT — SHIPPED (2026-09-23, 2 gates)
Commits: `1792fe8` (design package → `brand/prototype/COME-VISIT-SPEC.md` + `come-visit.html`;
also committed `CLAUDE.md` + this doc) → `f773172` (Gate 1: `WarmBandHero.astro` + hero) →
`df57050` (Gate 2: rest of page + `mapsUrl`). Pushed/deployed 2026-09-23.
- **`WarmBandHero.astro` is now BUILT** (was queued since 07-12). Props: eyebrow,
  headlineLead/Accent, lede, photo, primary/ghost CTA — a CTA with no `href` renders an inert
  `<button>`. First consumer `/visit`; Mission/Help pages can adopt it next.
- **Page-scoped by design:** facts strip, FAQ accordion, find-us split live in
  `visit.astro` only (prove-twice-then-extract). Zero changes to global.css/Nav/Footer/other
  pages — Todd's explicit constraint. `.sr-only` is page-scoped (no global exists).
- **Facts from `business.ts`:** service times, address, and the 10:45 "students" time.
  **`mapsUrl` is now filled** (Google Maps search URL built from the address; no API).
- **Content corrections (Todd, 2026-09-23)** — Claude Design mistranslated the source copy:
  removed the "Stay / Next Step lunch" step (not a real program → flow is 3 steps, 3-up);
  removed orange-vest greeters; removed the communion line (schedule varies); removed service
  length everywhere (facts cell, Worship step, FAQ item → 5 FAQs). Added **Students
  (6th–12th) meet during the second service (10:45)** — facts strip + kids FAQ answer.
- **Inert:** both "Tell us you're coming" CTAs — will likely go to a hosted form (TBD). Wire
  by adding `href` to the hero prop + the Find-us button.
- **Map slot = `.ph` placeholder.** Todd wants a **Google Maps embed** eventually → that is a
  **third third-party exception** and needs a written decision (non-negotiable #1) first.
- **Photos:** hero reuses `welcome-STOCK-PLACEHOLDER.jpg` (same as homepage band); 3 step
  photos + map are labeled `.ph`. Shot descriptions: `COME-VISIT-SPEC.md` §9 (add to shot list).
- **FAQ "link below"** for livestream → a **Sermons →** ghost button to `/sermons`.
- **Dev-server staleness bit again:** after an edit, the dev server kept serving old scoped
  CSS (4-col flow) until restarted. Production build was correct. Same lesson as before.

## ★ RESOURCES / POSTS / CATEGORIES — SHIPPED (2026-07-07, 4 gates)
Commits: `4c065b5` (Gate 1 collections) → `a42b9a7` (seed content) → `979d5b4` (YouTube
transform) → `ff6920e` (list-view design package) → `2bdc160` (Gate 3a index) → `4ab7c10`
(Gate 3b post template). Design sources: `brand/prototype/RESOURCES-LIST-SPEC.md` +
`RESOURCES-LIST.html`.

### Content model (`site/src/content.config.ts`)
- **`categories`** — flat taxonomy, **YAML data files** (not empty-bodied Markdown) because
  they're data-only. Filename = id. Fields: `label`, optional `order` (curated sort;
  ascending where present, then alphabetical by id for the rest). Seed set (ALL PROVISIONAL,
  each file carries an UNVERIFIED comment): New Here (1), Families (2), Discipleship (3),
  Care (4), Missions (5), Forms (6).
- **`posts`** — long-form staff-written pages. `title`, `description` (the card blurb),
  `categories: z.array(reference("categories"))` — **validated by reference(), so a bad
  category id fails the BUILD rather than silently rendering wrong** — optional
  `attachments` (array of `{label, file}`, **capped at 5**), `draft` (default false, hidden
  from listings). Narrative lives in the Markdown BODY (same prose-not-arrays convention as
  events).
- **`resources`** — pointer entries. `title`, `description`, `categories`,
  `type: z.enum(["pdf","external","post"])`, `target`. **`target` is deliberately
  `z.string()` NOT `.url()`** — it holds a `/public` path (pdf), an absolute URL (external),
  or a post slug (post); `.url()` would reject the internal forms and fail the build. Same
  rationale as `events.registrationUrl`.

### `/resources` index (`2bdc160`)
- **The catalog MERGES two collections:** every `resources` entry (rendered per its type)
  plus every non-draft `posts` entry (rendered as a "Read on site" card → `/resources/<id>`).
- **Filtering is 100% CSS via `:target`** — zero JS, the page's non-negotiable. The
  per-category filter rules are **GENERATED from the categories collection**, so adding a
  category needs **zero CSS edits**. One sorted array drives anchors, chips, tags, counts,
  and the generated CSS in lockstep.
- `TYPE_META` maps the schema enum → glyph / kicker / action label:
  `pdf` = `↓` / "Download · PDF" / "Download PDF →"; `external` = `↗` / "External link" /
  "Visit site ↗"; `post` = `→` / "Read on site" / "Read post →".
- Catalog order is alphabetical by title (no curated sort field yet).
- Nav wiring: the Resources group's "Other Resources" item is a real link.

### ★ INERT-PLACEHOLDER-DOWNLOAD CONVENTION (important, easy to lose)
A download target whose path begins with **`/resources/PLACEHOLDER-`** renders **INERT** —
glyph and label kept, action replaced with a muted "Available soon", no link. **Swap the
placeholder path for the real file and the row goes live automatically.** Enforced in BOTH
`resources/index.astro` and `resources/[slug].astro` (attachments). This is the mechanism
for every church document that doesn't exist yet — nothing dead-links.

### `/resources/[slug]` post template (`4ab7c10`)
Adapts the event-detail "continuous column" typography
(`brand/prototype/EVENT-DETAIL-CONTINUOUS-SPEC.md`) as a **single reading column**
(`.wrap-reading`) — posts have no facts rail. Breadcrumb → eyebrow → title → lede → category
tag chips (each links to `/resources#<id>`, landing on the index **pre-filtered** via the
same `:target` mechanism) → prose → optional Downloads block. One route per NON-DRAFT post;
the two `pdf` resources entries are index-only and generate no route here.

### Blog dimmed (`4ab7c10`) — SUPERSEDED 2026-09-26 (see ★ BLOG)
`/blog` was a real link in Nav and Footer but the route doesn't exist. Both are now dimmed
static text with paired comments. **The blog-vs-resources question is OPEN** — do posts live
under `/resources`, under `/blog`, or both? Decide before building `/blog`.

### ★ SANCTIONED YOUTUBE EMBED EXCEPTION (`979d5b4`)
`site/src/lib/remark-youtube.mjs` — a paragraph whose **sole** content is a bare YouTube URL
becomes a lazy, privacy-mode `youtube-nocookie.com` 16:9 iframe. URLs inside a sentence, or
written as a Markdown link, are **left untouched**. Accepts `youtube.com/watch?v=` and
`youtu.be/` (11-char id, optional trailing query/hash). Plain `.mjs`, no external deps
(walks top-level mdast children rather than pulling in `unist-util-visit`).
**Why it was allowed:** the migrated Adult Discipleship course pages are video-heavy and
embed parity is a content requirement. It is the **second and last** sanctioned third-party
embed alongside the BranchCast widget. The decision comment lives in `astro.config.mjs`.
**No other third-party embeds without a documented decision.**

### Seed content (`a42b9a7`) — REAL migrated content, partially stubbed
Five Adult Discipleship posts, each currently an outline + an explicit
**`## TODO — full content migration pending`** heading (full bodies migrate from the old site):
- `fall-in-love-with-the-family-of-god` — 6-week ADC course (discipleship)
- `delighting-in-the-company-of-god` — Larry Trotter, 6-week training (discipleship)
- `parenting-six-lessons` (families, discipleship) — **leader/guest names on the old page
  need church sign-off before migrating** (noted in an HTML comment in the file)
- `marriage-cultivating-friendship` (discipleship, families) — carries the one **attachment**:
  `/resources/marriage-guide.pdf`, LIVE 2026-10-12 (the real guide from the old site)
- `when-i-demand-what-i-want` — James 4 / HOPE Counseling teaching article (care, discipleship)

~~Two `resources` pdf placeholders (`membership-packet`, `photo-media-release`)~~ **DELETED
2026-10-12.** Neither document was found on the old site. See UNVERIFIED.

---

## ★ WARM BAND HERO — DESIGN PACKAGE COMMITTED, NOT BUILT (2026-07-12, `1e2dc9b`)
`brand/prototype/HERO-WARM-BAND.md` + `hero-warm-band.html` (standalone, runnable — treat
the HTML as source of truth). Variant **F**: split hero on a `--bg-2` band, text left,
**full-height photo flush right**, hairline bottom border.

**The two moves that ARE the effect** (don't lose them in translation):
1. `align-items: stretch` on a `1.15fr 1fr` grid — the photo column stretches to the text
   column's natural height. No fixed hero height, no letterboxing.
2. Gutter-aware left padding `max(40px, calc((100vw - 1320px) / 2 + 40px))` — aligns text to
   the site's 1320px centered container while the band runs full-bleed.

Text column padding `80px 64px 80px <that>`; the 64px right padding IS the gap (grid gap
none) so the photo stays flush right. Photo column `min-height:520px`, no radius. Newsreader
is deliberately NOT used here (serif is reserved for devotional heroes). §10 of the spec is a
build checklist addressed to CC: make it `WarmBandHero.astro` with props (`eyebrow`,
`headlineLead`, `headlineAccent`, `lede`, `photo`, `primaryLabel`/`Href`,
`ghostLabel`/`Href`), inline styles → classes, tokens not hexes, add ONE breakpoint at 880px
(stack; text padding `56px 24px`; photo `min-height:320px`, optional `order:-1`).
**Intended consumers: the Mission and Help pages.** Ship photos ≥1600px wide.

**NOT STARTED.** `site/src/components/` still holds only Nav, Footer, Breadcrumb.

## ★ SHOT LIST v2 — COMMITTED, NOT ACTED ON (2026-07-12, `40062f9`)
`docs/PHOTOGRAPHER-SHOT-LIST.md`. v2 changes: framing split into two **recipes**, Help pages
moved to Column, 5 Mission entries added, about pages excluded.
- **RECIPE 1 — OVERLAY** (text sits on the photo): landscape; subject in the upper two-thirds;
  quiet lower third; horizontally center-weighted (phones crop to roughly the middle third);
  no blown-out white dead center.
- **RECIPE 2 — COLUMN** (photo fills a side column, no overlay): subject centered; must
  survive any crop from 4:5 through square; no legibility constraints. **This is the Warm
  Band recipe** — the two 07-12 commits are one idea.
- Totals: **18 ministry heroes** (Community 1–9 OVERLAY, Help 10–13 COLUMN, Mission 14–18
  COLUMN), **4 homepage** shots (hero is an ultra-wide 21:9 crop — compose very horizontal),
  **1 wide environmental splash** (shoot both interior and exterior), plus a B-roll wishlist.
- **Mission 14–16 (Local Outreach, Serve, Training) have TBD subjects — Todd to confirm.**
  **17–18 (International, Church Planting) are SOURCED, NOT SHOT** — partner missionaries /
  sending orgs, and each needs **explicit usage permission** (a verification item).
- Global: **min 2000px wide**, candid > posed, warm natural light, full-res originals.
- **Consent:** several shots involve congregation faces and minors (flagged
  CONSENT-SENSITIVE). The church must settle its announcement / release / opt-out approach
  BEFORE the session — content-meeting agenda item. The kids photo-release form is itself
  still an unverified placeholder.

---

## Foundation (done, proven)
- `brand/design-tokens.md` — HUMAN SOURCE OF TRUTH (raw palette → semantic aliases; also the
  16px type-floor policy). `site/src/styles/tokens.css` — generated ONE-WAY; NEVER hand-edit.
- **Inverse tokens** for dark bands: `--bg-inverse`, `--ink-on-inverse[-2]`,
  `--line-on-inverse[-strong]`, `--border-on-inverse`, **`--accent-on-inverse`** (`e8643c7`
  a11y fix — clay-600 text on dark failed WCAG at 2.69:1; clay-300 = 9.54:1 AAA). Accent TEXT
  on dark bands MUST use `--accent-on-inverse`; decorative accent (dots/borders) exempt.
- **On-image tokens** `--on-image-fg` (#f6f3ed) / `--on-image-accent` (#e8b394) — image-only.
- **Type:** Inter Tight / JetBrains Mono / Newsreader (`--serif`). **16px content floor at all
  viewports** (mono/eyebrow/caption micro-type exempt but never the sole carrier of meaning).
  **`:where()` scoping lesson:** Astro scopes component styles at zero specificity, so a
  global override of a page-scoped class needs added specificity (the `.wrap`-prefixed mobile
  rules) to win — first suspect when a global rule silently no-ops.
- **`site/src/data/business.ts`** — SSOT for church facts (NAP, `serviceTimes: ['9:00 AM',
  '10:45 AM']` confirmed, `givingUrl`, `mapsUrl` empty-TODO). Never hardcode NAP/times/give
  URL in a page.
- **Events:** `site/src/lib/date.ts` (isUpcoming = `(expirationDate ?? endDate ?? startDate)
  >= today`; all displayed date strings DERIVED from startDate). Facts in frontmatter,
  narrative in the Markdown body.

## Shared globals (consume, don't recreate)
`.btn*` (incl. on-image variants), `.arr`, `.section-head`, `.row-arr`, `.row-link`, `.ph*`,
`.eyebrow`+`.dot`, `.mono`/`.body`/`.lede`/`.small`/`.display-*`/`.title`, `.fade-up`;
containers `.wrap` (1320) / `.wrap-narrow` (920) / `.wrap-reading` (720); serif idioms
`.serif`/`.em-accent`/`.pull-quote`; `.hairline-grid` (5 consumers, columns stay per-page).

## Components
- `Layout.astro` — shell; props `title`/`description` only. **No social/OG meta, no
  canonicals, no analytics yet** (hardening step).
- **`Nav.astro`** — sticky full-width MEGA-MENU (desktop, zero-JS `:hover`/`:focus-within`) +
  a **CSS-only `<details>`/`<summary>` hamburger at ≤1180px** (was 980px until 2026-09-26, see ★ BRAND). Both render from one `GROUPS`
  array. Panel `max-height: calc(100vh - 72px)`; **COUPLED value:** 72px = 14px×2 `.nav-inner`
  padding + 44px `.mnav-toggle` — commented in both places; change one → change the other.
  Featured-rail + item descriptions are UNVERIFIED copy.
- `Footer.astro` — 5-col; NAP from business.ts; brand-mark CSS duplicated from Nav.
- **`Breadcrumb.astro`** — full-bleed chip bar; `trail` (last = current filled chip; href-less
  = placeholder chip) + optional `action` (hidden <720px). Must be FIRST in page body.

## Token/architecture rules (keep enforcing)
- Components consume SEMANTIC tokens only — no raw hex, no `var(--raw-*)`, no inline
  `rgba()`/`#fff`, no inline styles. Dark bands → inverse tokens; accent text on dark →
  `--accent-on-inverse`.
- DOCUMENTED literal EXCEPTIONS (real-image scrims / non-theme values): home hero scrims +
  `#f3ecdf` watercolor fallback; kids serif-on-image charcoal scrim; `--shadow-dropdown`;
  Feed donation swatch `var(--raw-teal)` (the ONE sanctioned raw token). Each commented.
- **THE THREE SANCTIONED SCRIPT EXCEPTIONS — and only these three:** the `/sermons`
  BranchCast resizer, the remark YouTube nocookie embed, and the first-party inline search on
  `/resources` (`docs/adr-0002-resources-search.md`). A fourth needs a new ADR.
- Build against REAL committed prototype source. Prove-twice-then-extract for shared patterns.
- Honest placeholders only; nothing invented; grow the UNVERIFIED list. Never publish a
  personal email / never wire a `mailto:` to an unverified address (rendered inert).

## ★ QUARTERLY MAINTENANCE (developer — Todd or backup; started 2026-09-24)
Run once a quarter (Jan / Apr / Jul / Oct), in `site/`, after `git pull --rebase`:
1. **`npm run audit-media`** — lists uploaded PDFs/photos nothing uses (CMS deletes leave them
   behind, publicly reachable). Confirm each is unneeded, delete in Pages CMS → Media.
2. **`npm audit`** — expect the 3 Astro-7-only advisories until the Astro 7 upgrade; anything
   NEW → look at it.
3. **Mercy clinic facts** (`src/data/mercy.ts`) — re-check hours/closures/phone against
   mercyhealthnw.org; update the LAST VERIFIED date. **Same for HOPE** (`src/data/hope.ts`)
   against thehopecounselingcenter.org (deposit, hours, age, phone/email, links).
4. **Dead links** — spot-check External-link / Drive resources still open (and Drive files are
   shared "Anyone with the link can view", NOT Editor).
5. **August only:** LILY Moms fees + Oct–May season; LILY Kids pay.

## KNOWN DEBT / HARDENING (address before launch; no current risk)
- **Normalize placeholder image filenames** — `mission-{know,grow,go}.jpg` lack the
  `-STOCK-PLACEHOLDER` suffix the others use. Rename in a sweep.
- **Dead CSS sweep** — `.shero-people-pending`, `.sermon-art-tl`/`-title`/`-bl` orphaned; the
  stale `who-is-jesus.astro` `.crumb*` comment; `brand/prototype/.gitkeep`. One cleanup commit.
- ~~**`/blog` decision**~~ **DECIDED + SHIPPED 2026-09-26** — separate blog (see ★ BLOG).
- ~~CMS has no `posts`/`resources` collections~~ **DONE 2026-09-24** (see ★ STAFF CMS) —
  pending Todd's live Gate 2 test.
- ~~CMS media has NO size guard~~ **DONE 2026-09-24** — 15MB prebuild guard (check-content.mjs).
- ~~Orphaned CMS media on event deletion UNTESTED~~ **CONFIRMED 2026-09-24** — files are left behind; see ★ STAFF CMS + ★ QUARTERLY MAINTENANCE.
- ~~**Nightly Render deploy-hook cron**~~ **DONE 2026-09-26 (`1671475`)** — see ★ CHURCH CALENDAR.
- **`/familytable` legacy redirect** — decision logged; implement in hardening.
- **Watercolor 1.2MB PNG** (`wake-forest-bcg.png`) — compress/WebP.
- **tel:/mailto:** on footer + verified contacts (after verification).
- **Inert buttons / unwired placeholders** — `/visit` "Tell us you're coming" (form TBD), various
  ministry emails (several inert unverified, incl. personal Gmails), photo-release form,
  mega-menu rail copy, the two PDF resources + the marriage guide attachment.
- ~~**Brand mark** — CSS placeholder~~ **DONE 2026-09-26 (`8ab9a24`)** — the real mark
  (`src/assets/brand/nw-mark.webp`, transparent, 1254px raster) in Nav + Footer. Still: swap
  in an SVG / full lockup if the church has one; Nav/Footer brand markup is duplicated
  (extract a Brand component if a third consumer appears).
- **npm audit** — 2026-09-24: `npm audit fix` (non-breaking, lockfile only; `dist/` byte-identical)
  took 9 → **3**. Remaining 3 (astro critical, sharp high, esbuild low) need **Astro 5 → 7**
  (major, against the pin). None reachable here: no `define:vars`, no server islands, spread
  props use code-defined attribute names only, ~~no `sharp`/astro:assets use~~ (**astro:assets
  + sharp ARE used since 2026-09-26 — blog images; re-check the sharp advisory**), esbuild issue is
  Windows dev-server only. → **Plan the Astro 7 upgrade as its own read-and-plan project**
  (branch + full-site QA). Optional: Render build command → `npm run build` (Render already
  runs `npm install`; the log shows it 3×).
- **Repo PUBLIC** — consider private. **`/community` index** stand-in. **`mapsUrl` empty.**
- **Pre-launch hardening pass** (after content): schema/structured data, robots, sitemap,
  custom 404, canonicals + unique titles/descriptions, og/twitter, Lighthouse, image opt.

## OPEN ITEMS / UNDER CONSIDERATION
- **Logo red vs the clay accent (2026-09-26):** the mark is a true red (~#b71b20); the
  site's `--accent` is clay-600, so "WAKE" beside the mark is a different red. Not a token
  violation (the red is inside an image). A brand question for the church: move the accent
  toward the logo red, or leave it?
- **White-canvas trial** — near-white `--bg`/`--bg-2` under consideration. Needs its own
  branch + read-and-plan gate. Risks: watercolor-hero scrim interaction; site-wide `--bg-2`
  separation quieting (many bands/cards rely on the sand-50/100 tonal step).
- **`/events` eyebrow + h1 redundancy** ("Events" / "Events.") — Todd aware; low priority.

## ★ DOMAIN CUTOVER PUNCH LIST (started 2026-09-26 — work before northwake.com points here)
The old WordPress site lives at `northwake.com`; `astro.config.mjs` `site` already says
`https://northwake.com`. When the domain moves to Render, every old URL not rebuilt here breaks.
- **Old TwelveTwelve blog posts** — years of weekly posts at `northwake.com/<slug>/` (e.g.
  `/meditation-for-preparation-sept-27th/`) plus `/leader-blog/` (paginated). Decide: migrate
  (all? last N?) and/or redirect old slugs → `/blog/<slug>` or `/blog`. At minimum redirect
  `/leader-blog/` → `/blog`.
- **`/familytable`** legacy redirect (already logged under hardening).
- **`/new-member-course/`** → `/resources/new-members-course` (content migrated 2026-09-26).
- **Google Calendar event descriptions** (church-edited, shown on /events) point at old-site
  URLs: `northwake.com/nwkids`, `northwake.com/adc`. Ask the office to update them in Google
  (→ `/community/kids`; ADC has no page yet) or redirect those paths.
- **Inventory the rest of the old site's URLs** (sitemap) and map each to a new route or a
  redirect; old printed materials (postcards) carry URLs — `/womensministry` already handled.
- **`/give`** redirect already exists (HOPE's Donate button links to it).
- **ADC:** `/adc/dcg/` → `/resources/delighting-in-the-company-of-god`; `/adc` → the ADC landing
  page once built (the Delighting post's closing line links `northwake.com/adc/`).
- **`/what-we-believe`** — legacy links (all break at cutover; see ★ WHAT WE BELIEVE gates 3–4):
  `/baptism/` + `/north-wake-church-baptism-information/` → the baptism post (redirects);
  `/apoc-2/` + `/apoc` → `/resources/apoc`; `/north-wake-church-sexual-misconduct-policy/`
  → `/resources/sexual-misconduct-policy` (both migrated 2026-10-10 — redirects still needed);
  `wp-content/uploads/…` PDFs (×3) → re-hosted resources. Rackspace + Mailchimp PDFs survive
  cutover but are legacy hosting — re-host too.

- **AUDIO HOME — church staff set it up, not Todd (Todd, 2026-12-17).** The old site's audio is
  uploaded to WordPress and dies at cutover: ~60 Women's Retreat talks (2012–2026, 23–43MB each,
  ~2GB; `/nwwomens-retreat-talks/` + `/womensministry/`), Women Caring for Women ("Grieving with
  Hope", AD Miles "Walking Through Suffering"), and 7 pageant sing-along tracks (keep only if
  reused). Too big for the repo (15MB cap). Plan: staff create a **church-owned podcast channel**
  (e.g. Spotify for Creators, free) under a church email, so the church owns and can reach it;
  then the talks are uploaded there and the site links each episode (a Resources "external link",
  or a Retreat Talks post). Must be done **before cutover**. Rule for staff going forward:
  sermons → as now; other talks → the podcast channel; PDFs ≤3MB → Pages CMS; bigger PDFs →
  church Google Drive. Inventory: project file `resource-audit/northwake-resource-inventory.xlsx`.
- **Redirects for the migrated resource pages (2026-12-17):** `/adc/isaiah/`, `/adc/iam/`,
  `/adc/fallinlove/`, `/onenextstep/`, `/2tim22/`, `/resources/scriptures-oppression/`,
  `/epaphras/`, `/adventresources/`, `/women-caring-for-women/`, `/tips-on-loving-our-neighbors/`
  → their new `/resources/<slug>` posts.
  *(Blog part done 2026-12-17: every old blog post URL redirects — incl. `/women-caring-for-women/`
  and `/tips-on-loving-our-neighbors/`, which were blog posts. The other 8 above are old PAGES,
  not posts: still to add.)*
## UNVERIFIED CONTENT — confirm with church (the real launch gate)
- **/contact (2026-12-17):** office hours aren't on the page because we don't have them. Add them (and a prayer-request route) if the church wants.
- **Blog drafts (reproduced published text), 2026-12-17:** `meditation-for-preparation-oct-18th`
  (Karen Grubb, Oct 2026) is a full entry from Tim and Kathy Keller's *God's Wisdom for Navigating
  Life*; `gods-chosen-remnant` (Jan 2026) is "Taken from" a Tabletalk daily study. Both are
  `draft: true`. Staff decide: publish with permission, or leave out.
  **Batch 2 adds 13 more** (all `draft: true`, each says "Adapted/Taken from" a published
  source): `sowing-to-the-spirit` (Foster), `god-feeds-his-people-again` (ESV Gospel
  Transformation Bible), `keeping-the-cross-at-the-center` (Gilbert), `o-come-o-come-emmanuel`
  (Third Church sermon), `strength-and-contentment-in-all-things` (Every Moment Holy),
  `take-up-your-cross` (Nasser), `mercy-the-theme-of-our-song-daniel-9` (Tripp),
  `the-genius-of-the-wrong-people` (Platt), `advent-anticipation-expectation-and-awe` (Tripp),
  `why-do-good-things-happen-to-bad-people` (GotQuestions), `3-confessed-1-persevered`
  (Ligonier), `gen12-blessed-to-be-a-blessing` (2023, Dayton), `united-to-christ-in-death-…`
  (Sproul/Ligonier). `generational-disciple-making` is adapted from George Robinson's own book
  (he's a North Wake author), so it's published.
- **Blog batch 3 (essays), 2026-12-17:** drafts `4-reasons-to-wear-a-mask-even-if-you-hate-it`
  (2020 COVID stance; still wanted?), `our-africa-mission-trip` (missions security check),
  `8-ideas-for-a-meaningful-thanksgiving` ("Adapted from" a published source). Author names
  derived from old-site usernames, confirm spelling: Greg Mathias, Jake Mason, Ryan Wood, Shanna
  Heath (Stephanie Jackson matches her other account). The 2008 marriage statement's author was a
  web-admin account, shown as "North Wake". `recommended-reading-on-heaven` had no title on the
  old site; the title is Claude's (it's Stu Bulman's reading list).
- **Course posts (2026-12-17):** card descriptions are Claude's wording. Isaiah 61's "Listen" link on the old page pointed at the Isaiah 56 recording, so it was left out: is there a 61 recording? Fall in Love: OK to publish `noahj@northwake.com`? (rendered as plain name for now). One Next Step: chapter 4 has a heading only on the old page too.
- **Beliefs & Policies PDF cards (2026-12-17):** the five descriptions are Claude's wording; the Church Discipline policy PDF is undated — still the current version?
- **★ `/community/students` image strip (2026-10-12):** three real student-ministry photos
  supplied by Todd (camp group on steps, students seated by the map wall, a small group
  talking) — **minors are identifiable: confirm photo/media consent** (same as the Kids page).
- **★ `/what-we-believe` (2026-10-10):** source text left VERBATIM, flag to the church:
  (1) The Holy Spirit references list **"Rom. 8:9" twice**; (2) they cite **1 Cor. 15:3-8**
  (resurrection — likely carried over from Jesus Christ). Also: a working URL for the baptism
  sermons; an APOC page/contact for after cutover; **worship-team consent** for the hero photo
  (identifiable faces); LABEL copy needing sign-off — the eyebrow "About · Statement of faith",
  "APOC · Abuse Point of Contact", the Page/Sermons/PDF tags.
- **★ /events calendar (2026-09-26):** the section heading "What's happening this week." is
  Claude's wording. So are the list heading "Plan ahead / Highlighted events." and its subtitle
  ("Special gatherings, classes, and events, each with its own page for the details. Listed
  soonest first."), added `0d913b4` at Todd's request. "one-day" was dropped site-wide on
  /events (events can span days). The hero lede now overlaps the subtitle; Todd is keeping it
  for now.
- **★ `/community/grow-groups` (2026-09-26):** LABEL copy needing church sign-off: the hero h1
  "Ordinary people, growing into wholehearted followers of Jesus.", "Shaped not just in what
  we know, but in what we love.", "Life together, week by week.", the 4 rhythm titles and
  frequency labels, the trimmed rhythm bodies, the directory intro, and the contact h2/lede.
  The directory is the list as of 2026-09-26 (staff maintain it in Pages CMS). Hero photo =
  placeholder. The hero h1 runs to 6 lines on desktop at display-l (display-m is an option).
- **★ `/about/membership` (2026-09-26):** the course is **6 classes** per the office notes, but
  the old course page has only **5 recorded weeks**. Is there a 6th session? The hero h1/lede,
  "Five steps, walked together" and "We'd love to walk with you" are REUSED prototype copy.
  The process intro, the step-2 card bodies, the step titles and "Step one" are the design's
  LABEL wording (needs church sign-off). Are there "required documents" beyond the Membership
  Packet? Hero photo = placeholder (shot list: new members welcomed).
- **★ New Members Course page (2026-09-26):** the one-line intro ("one step on the path to
  membership…") is Claude's wording. The old page listed a **week 5 handout** ("Loving the
  Neighbors through Personal Evangelism") but never linked a file, so it's omitted. The old page's
  Leadership / Beliefs / Grow Groups links are omitted (no such pages yet). Add them when
  those pages exist. Course dates aren't on the page.
- **★ `/resources` featured-card photo (2026-09-26):** a PLACEHOLDER Unsplash landscape (Marlon
  Reyes; the Unsplash licence was confirmed by Todd) at `site/src/assets/resources/featured-landscape.jpg`.
  Swap it for a photographer's image when those arrive (one file, same name).
- **★ `/blog` (2026-09-26):** the h1 "Words from our pastors and leaders." and the lede
  ("Weekly meditations to help you prepare for Sunday…") are Claude placeholder copy — **Todd is
  rewriting**. Blog name (TwelveTwelve) is real. Seed posts are verbatim from the old site.
- **CMS test entries now in the repo (LIVE since 2026-09-26 push):** `events/this-is-a-test-event.md`
  (expired 09-24 so it's off the Events list, but its detail page may be reachable) and
  `events/family-table-1.md` — confirm/delete in Pages CMS (and the test event's photo in Media).
- **★ `/visit` (2026-09-23):** copy is church-approved, but Claude Design mistranslated some of
  it (see ★ COME VISIT). Still unconfirmed: Welcome Wall / coffee / campus maps; kids check-in
  "opens 30 minutes early"; "every Sunday is livestreamed and archived"; reserved first-time
  guest parking; "15 minutes north of Raleigh, just off Capital Blvd"; songs "modern and
  traditional". `/community/students` says "Sunday AM" but not the 10:45 service — align.
- **★ `/help/hope-counseling`:** HOPE sign-off on the licensing note ("Please know" — legal
  weight), the distilled lines, and the **minimum age** (their site says 16 in two places,
  13 in one; page uses 16). Hero photo — never counselees; the empty room.
- **★ `/mission/international`:** a missions contact (who to talk to about Break Bread /
  going); optional next Entermission dates; hero photo — SECURITY: never identifiable faces,
  names or locations of workers in restricted-access countries.
- **★ `/mission/training`:** no next step on the page — WHO do people contact about each
  pathway (Personal / Elder / Missionary)? Hero photo (mentorship).
- **★ `/community/lily-moms`:** church sign-off to publish the two Gmails (or church-owned
  replacements); the registration URL; hero photo (child-photo consent). Optional: "bi-monthly"
  → "twice-monthly" wording (ministry's call).
- **★ `/community/women`:** Facebook page URL for "North Wake-Women" (renders as plain text
  until provided); a one-line Spring Retreat description (card currently repeats "Annually
  around April"); hero photo. Women's Day event date/time still UNVERIFIED in its event file.
- **★ `/help/mercy-clinic`:** (1) **patient-portal URL** — the clinic's own site doesn't link it;
  once provided, set `MERCY.portalUrl` + add a "Book an appointment ↗" hero button. (2) **Update
  owner** — who re-checks `mercy.ts` when the clinic changes hours/closures? Undecided.
  (3) Clinic sign-off on the distilled lines (optional courtesy).
- **★ `/help/care`:** NOT PROVIDED — office hours for the reception desk (in-person only, so
  this matters most), a contact for questions, Building Five wayfinding. Facts VERIFIED
  2026-09-23 against the church's source copy (Todd); prayer meeting = interview (confirmed).
- **★ `/mission/church-planting`:** Todd to diff against source copy — the six church names +
  cities, "early ’90s", "Providence Church (Raleigh NC)" (Claude Design mistranslated `/visit`).
  Partner-church websites PROVIDED by Todd 2026-10-10 → names now link out, each with a 22px logo icon taken from the church's own site (`public/church-planting/`). Any CTA destination (giving/contact) not yet provided.
- ~~CMS "New Event Test"~~ **DELETED 2026-09-24** by Todd in Pages CMS; its orphaned photo removed
  (first real catch by `npm run audit-media`).
> As of 07-05 + what the code shows. See ★ CONTEXT GAP — some of this may have moved in July.
- **★ CMS test employee** + **content-verification meeting** — status unknown (see gap).
- **Category taxonomy** — all six labels PROVISIONAL; each YAML carries an UNVERIFIED comment.
- **The five ADC posts** — real migrated outlines; bodies still to migrate (the visible "TODO"
  heading was replaced with "Full content coming soon." on all five, 2026-09-24 — Karen/Devin
  can finish them in the CMS). **Delighting — DONE 2026-10-10** (see ★ ADC COURSE PAGES).
  Still to migrate/verify: Fall in Love — noahj@ email (sign-off); Marriage — full
  chapter body, the North Wake couples' video testimonies, inline links; Parenting — leader/
  guest names need sign-off; When I Demand — the full edited transcript.
- **★ Current sermon series is OUT OF DATE (on purpose, for demonstration).** The church is in
  **Proverbs**. Todd chose to launch the form showing the old Luke slide (the 2024 old-site asset) as a demo.
  There's no Proverbs artwork on the old site. Swap it in Pages CMS once staff provide the Proverbs title slide,
  season and description. Then delete `series/gospel-of-luke.jpg` in Media → Series artwork.
- **Membership Packet + Photo & Media Release** — placeholder entries deleted 2026-10-12;
  nothing matching exists on the old site. Ask the church: does a packet or a release form
  exist offline? Is the old `northwake.com/wp-content/uploads/2020/09/membership-covenant.pdf`
  (2020) still current? If yes, it could be the packet, or part of it.
- **Events:** tell the church the recurring-calendar feature is NOT returning in v1 (date-range
  model). All five seed events UNVERIFIED.
- **All placeholder photos** — stock, pending real photography per the shot list. Real as of
  2026-10-12: homepage welcome band + Know, `/visit` hero + Arrive. Still stock: kids hero,
  sermons hero; `/visit` Welcome/Worship steps are `.ph`.
- **Sermons:** hero headline is Todd's copy, not church-confirmed. Podcast links verified.
- **NAP / service times** (9:00 & 10:45 confirmed) / `url` northwake.com unconfirmed / mapsUrl.
- **Copy across mission/jesus/kids/students/feed/mature** + nav mega-menu rail/descriptions +
  — all prototype-sourced, confirm. (Homepage marquee/ticker REMOVED 2026-09-23 — church
  did not like it.)
- **Content sign-offs:** Lily Moms personal Gmails + named individuals; `noahj@northwake.com`.
- **★ Accessibility review of record** — Todd's wife's verdict on live-site type sizes; unknown.

## NEXT TASKS (as of resumption)
0. **Recover the context gap** (above) — especially the July 7 pastor-meeting outcomes.
1. **Push the two local docs/brand commits** (`1e2dc9b`, `40062f9`) — no deploy impact.
2. ~~Build `WarmBandHero.astro`~~ **DONE 2026-09-23 (on `/visit`)** — and on `/mission/church-planting`.
   Next: apply to a Help page or remaining Mission pages. The design package has been sitting committed and unbuilt since 07-12; it is
   the clearest queued build.
3. **Pages CMS employee vertical-slice test** (still unrecorded) — dated event w/ poster,
   link-heavy page, undated post, PDF upload/replace, edit-and-republish; **rebuild the REAL
   Family Table** as the link-heavy-page test; verify orphaned media on delete.
4. ~~Extend `.pages.yml` to posts + resources~~ **Gate 1 done 2026-09-24** — Gate 2 = Todd's live CMS test.
5. **Hardening pass** — its own pass after content lands.
6. ~~Blog Gate 3~~ **DONE 2026-09-26.** Todd: rewrite the `/blog` h1 + lede. (Meditation for
   Preparation default image DONE 2026-09-26, `b10cf91`.)
7. ~~Resources search + featured card + mega-menu rail~~ **DONE 2026-09-26** (`45dacd7`,
   `1e54590`, `da6ef91`). Remaining: the feature switch goes in the planned **staff how-to doc** (Todd +
   Claude; items collected in ★ RESOURCES SEARCH + FEATURED RESOURCE); categories stay
   provisional until next week's curation.
7b. **Homepage "latest from the blog" strip** — one gate.
7c. **What We Believe gate 3 (PDFs → resources) + gate 4 (baptism post + Nov 1 event)** —
    see ★ WHAT WE BELIEVE. Gate 4 is time-sensitive: the Nov 1 service.
8. **ADC page** — overview (seed content pending) + "Current classes" / "Previous classes" via an
   ADC category + "Current until" date on posts. Needs a design decision first.

## LESSONS (workflow — keep sharp)
- **Stale scoped CSS in dev (2026-09-26, happened 3×):** after editing an `.astro` `<style>`,
  the dev server kept serving the OLD scoped CSS, and a hard refresh didn't fix it. Check
  `getComputedStyle` or `npm run build` output; if they disagree, restart the dev server. Not
  a code bug. A new file under `src/assets/` also needs a restart ("ImageNotFound").
- **Workflow files need a token permission (2026-09-26):** pushing `.github/workflows/*` was
  REJECTED until the fine-grained PAT got **Workflows: Read and write**
  (github.com/settings/personal-access-tokens → the token → Edit). The token value is unchanged.
- **Git push auth (2026-09-26):** the Keychain token had expired. Fix = a fine-grained PAT
  (twkavanaugh/nwc-site, **Contents: Read and write**) pasted at git's "Password" prompt —
  the prompt wants the TOKEN, never the GitHub password. 401-style "Invalid username or token"
  = wrong string; 403 "Permission denied" = token lacks Contents write.
- **A state doc that isn't updated is worse than none** — two months of decisions (the pastor
  meeting, whatever moved over the summer) are now unrecoverable from the repo. Write the
  state doc at the END of a work block, not just when one starts.
- **Push-before-review is the gate.** A push deploys.
- **CMS + CC commits coexist via rebase** — `git pull --rebase` replays CC's commits cleanly.
- **Astro `:where()` = zero specificity** — first suspect for a no-op global override.
- **Multi-part work as gate sequences** (events 4, mobile-nav 2, resources 4) works well.
- **Coupled CSS values get paired comments** (the mobile-nav 72px = 14×2 + 44).
- **Generate CSS from content, don't hand-maintain it** — the `/resources` `:target` filter
  rules come from the categories collection, so a new category costs zero CSS.
- **Conventions beat one-off flags** — the `/resources/PLACEHOLDER-` prefix means "not
  provided yet" everywhere, and swapping the path is the entire go-live action.
- **Commit discipline** ("approved" = commit now) + the `git status` STOP-gate; **dev-server
  staleness**; the **[CC]/[Terminal] label-not-a-command** trap — all still live.

## Commit history (high level — chronological)
[through 07-04: scaffold → tokens → global+fonts → chrome → homepage → students → deploy →
mission redesign → Newsreader → who-is-jesus → Breadcrumb → kids → feed → hairline-grid →
mature → watercolor home hero → mega-menu → siteSettings → serif-on-image → hero pilot +
shot list + type standards → **events build (4 gates)** → `e8643c7` a11y → state 07-04]
**[2026-09-23]** `1792fe8` Come Visit package + CLAUDE.md → `f773172` WarmBandHero + hero → `df57050` /visit complete → `f0587df` Church Planting package → `b6ffa78` /mission/church-planting → `f2a5e00` ticker removed → `7fef38e` Care package → `3d72fc4` /help/care → `06d23d8` Mercy package → `8c4f3cb` /help/mercy-clinic → `babfdc3` Women package → `058a05b` /community/women → `0da9532` Women's Day email → **[2026-09-24]** `5c4afa4` LILY package → /community/lily-moms → staff CMS (`9c67132`…`993eda3`) → `010a103` Training package → /mission/training → `38fc8c9` Missions package → /mission/international → `5427bf1` HOPE package → /help/hope-counseling.
**[2026-07-05]** mobile nav (`47d11e9`/`6533063`) → `5b34285` eyebrow fix → `7402b1b`
/sermons (+`705e551`) → `fd27f93` Pages CMS config → Family Table via CMS (smoke test) →
`3ee46c5` event-label softening → `75f1974`/`69548c5` placeholder photos → state 07-05 +
freeze.
**[2026-07-07]** `55685c4`/`df159d3` copy for pastor review → `4c065b5` collections (Gate 1)
→ `a42b9a7` seed content → `2bdc160` /resources index (Gate 3a) → `ff6920e` list design
package → `979d5b4` YouTube remark transform → `4ab7c10` /resources/[slug] + blog dimming
(Gate 3b).
**[2026-07-12]** `1e2dc9b` Warm Band hero package → `40062f9` shot list v2. *(both unpushed)*
**[2026-07-13 → 2026-09-12]** dormant.
**[2026-09-13]** work resumes; this doc + `CLAUDE.md`.
