# ADR 0003: Blog archive by year, searched with Pagefind

- **Status:** Accepted (Todd, 2026-12-17)
- **Date:** 2026-12-17
- **Amends:** ADR 0002 (its Amendment 1, `/blog/archive`, is replaced by this ADR)

## Decision

1. **`/blog/archive` becomes one static page per year.** `/blog/archive` shows the newest
   year; `/blog/archive/<year>` shows each older year. A row of year links sits above the
   list. Plain HTML, zero JS: without JavaScript you browse by year and see everything.
2. **Search on that page moves to Pagefind**, so one box searches the text of every post
   in every year, not just the rows on the current page. This is not a fourth exception:
   it replaces the `/blog/archive` half of exception #3 (ADR 0002). `/resources` keeps
   ADR 0002's inline filter unchanged.

## Context

The old TwelveTwelve blog on northwake.com has about 470 posts worth keeping (339
Meditation for Preparation posts from 2020 to 2026, plus essays back to 2008). ADR 0002
said to revisit Pagefind once a list passed about 300 items or the old archive was
migrated. A single page of 470 rows is a long scroll, and once the list is split into
years an on-page filter could only search the year you're looking at.

## Limits (these are the decision, not details)

1. **Index blog posts only.** Only the post template carries `data-pagefind-body`, so
   Pagefind indexes posts and ignores every other page. Byline, series chip, author box and
   back link are `data-pagefind-ignore`.
2. **The search UI is ours.** A few dozen lines of first-party glue on the archive page
   call Pagefind's JS API and render rows in the site's own design with semantic tokens.
   Not Pagefind's default UI (its CSS and markup are a second design system).
3. **First-party and private.** Everything is served from this site (`/pagefind/…`,
   generated at build time). No third-party host, no analytics, nothing in the URL or
   storage.
4. **Progressive enhancement.** The search box ships `hidden` and appears only after the
   index loads. In `npm run dev` there is no index, so the page is just the year list.
5. **Build step.** `postbuild` runs `pagefind --site dist` after `astro build`. Render's
   build command (`npm install && npm run build`) runs it automatically. `pagefind` is a
   regular dependency so it is installed on Render.
6. **Results are rendered safely.** Titles, dates and authors are set with `textContent`.
   Only Pagefind's excerpt is HTML (Pagefind escapes the page text and wraps matches in
   `<mark>`).

## Alternatives considered

- **One long list, numbered pages (`/blog/archive/page/N`).** Numbered pages are
  meaningless for an archive; years are how people remember posts.
- **Keep the ADR 0002 inline filter per year page.** Only searches one year, and only
  titles, authors and series.
- **Pagefind default UI.** Faster to add, but brings its own styling and markup.

## Consequences

- `CLAUDE.md` non-negotiable #1 now describes exception #3 as the inline search on
  `/resources` (ADR 0002) and Pagefind search on `/blog/archive` (this ADR). Still three
  exceptions; **no fourth without another ADR.**
- Site-wide search (sermons, pages, resources) would be a new decision. Pagefind could do
  it by adding `data-pagefind-body` to other templates, but that is out of scope here.
