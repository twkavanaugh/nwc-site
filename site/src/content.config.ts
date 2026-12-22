import { defineCollection, z, reference } from "astro:content";
import { glob } from "astro/loaders";

// Pages CMS saves an emptied optional field as "" (or an all-blank object). Treat
// those as absent so a blank field never fails the build or renders an empty block.
const blank = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);

// Featured card on the /resources hero (brand/prototype/FEATURED-RESOURCE-PHOTO-SPEC.md).
// Shared by resources + posts. One switch per item; the card renders the first featured
// item by title (drafts and "Available soon" placeholders never feature). No
// show-until date — staff turn it off by hand (Todd, 2026-09-26).
const featuredFields = {
  featured: z.boolean().default(false),
  // Optional short version for the card, which clamps the description to 3 lines.
  featuredDescription: z.preprocess(blank, z.string().optional()),
};

// -----------------------------------------------------------------------------
// events — the site's first content collection (Astro 5 Content Layer API).
// Flat Markdown files in src/content/events/, one per event. Facts live in
// frontmatter; narrative (paragraphs, "who it's for", "what's included") lives in
// the Markdown BODY (Q1 decision — kept as prose, not modelled as arrays).
//
// The whole point: startDate is a real date, so /events and the homepage can
// FILTER out past events and SORT chronologically at build time — structurally
// fixing the live "past events shown as Upcoming, unsorted" bug. Month / day /
// long-form date strings are ALWAYS DERIVED from startDate (see src/lib/date.ts),
// never stored — no more hand-maintained, yearless "May 31" strings.
//
// Recurrence / calendar / iCal are intentionally OUT of v1 (per plan + the content
// model's open question). This schema does not preclude adding them later: a
// `recurrence` field is a non-breaking future addition.
// -----------------------------------------------------------------------------
const events = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
  schema: z.object({
    // --- Required ---
    title: z.string(),
    startDate: z.coerce.date(), // the sortable/filterable real date; drives all displayed date strings

    // --- Optional display fields (template omits the row/line when absent) ---
    subtitle: z.string().optional(), // shown under the title on detail + as a candidate homepage 2nd line
    endDate: z.coerce.date().optional(), // multi-day span (end of the event)
    // Visibility cutoff. An event is "upcoming" while (expirationDate ?? endDate ??
    // startDate) >= today. Lets an event linger past its startDate (e.g. an open
    // application window) or drop early. See src/lib/date.ts isUpcoming().
    expirationDate: z.coerce.date().optional(),
    time: z.string().optional(), // free-text clock range, e.g. "8:30 AM – 3:30 PM"; also the homepage 2nd line
    timeNote: z.string().optional(), // small note under the time, e.g. "Kickoff & orientation"
    // Q5: when absent, the detail template defaults the location to BUSINESS (church
    // name + address from src/data/business.ts). Only set this to override.
    location: z.string().optional(),
    // Q5: when absent, the detail template OMITS the cost row entirely (no "Free" assumed).
    cost: z.string().optional(),
    deadline: z.string().optional(), // display text, e.g. "Applications close April 30, 2026"
    // Registration/target link. Deliberately z.string() (NOT .url()): events may point
    // at an INTERNAL relative path (e.g. "/about/membership") or a placeholder "#",
    // which z.string().url() would reject and fail the build. Accepts internal paths,
    // absolute URLs, and mailto:.
    registrationUrl: z.string().optional(),
    // Unverified church emails are rendered INERT (plain text, no mailto) by the
    // template until confirmed — email discipline. Storing it here is fine.
    contactEmail: z.string().optional(),

    // Featured image (16:9; on the /events cards and, on the detail page, shown between the contact line and the body, variant D).
    // A path into public/ — convention: public/events/<slug>.jpg. Presence of this
    // field is what turns on the image slot AND the shaded --bg-2 rail behind the facts box.
    image: z.string().optional(),
    // Alt text for `image`. Office should write real, descriptive alt; when absent the
    // template falls back to the event title (a fallback, not a substitute for real alt).
    imageAlt: z.string().optional(),

    // --- Association / future-proofing (Q7 — included now, unused by v1 queries) ---
    ministryId: z.string().optional(), // links an event to a ministry (future filtering / eyebrow generation)
    featured: z.boolean().default(false), // leads /events, and fills the homepage top-3 first
  }),
});

// -----------------------------------------------------------------------------
// categories — flat taxonomy (Q: no parent field, deliberately). Data-only (just
// a label), so YAML data files rather than empty-bodied Markdown — the filename is
// the id (e.g. new-here.yaml → "new-here"), which posts/resources reference.
// SEED LABELS ARE PROVISIONAL — confirm the taxonomy with the church before launch.
// -----------------------------------------------------------------------------
const categories = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/categories" }),
  schema: z.object({
    label: z.string(),
    // Curated chip/tag order. Sort ascending where present, then alphabetical by
    // id for any without one. PROVISIONAL like the labels — one-line edits once the
    // church confirms the real taxonomy.
    order: z.number().optional(),
  }),
});

// -----------------------------------------------------------------------------
// posts — long-form content (narrative in the Markdown BODY, same prose-not-arrays
// convention as events). Cards/listings render title + description.
// -----------------------------------------------------------------------------
const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(), // the card / listing blurb
    // Validated against the categories collection via reference() (Astro 5 Content
    // Layer) — a bad id fails the build, not silently.
    categories: z.array(reference("categories")),
    // Downloadable files attached to the post. Capped at 5.
    attachments: z
      .array(z.object({ label: z.string(), file: z.string() }))
      .max(5)
      .optional(),
    draft: z.boolean().default(false), // hidden from listings while true
    ...featuredFields,
  }),
});

// -----------------------------------------------------------------------------
// resources — pointer entries (a PDF, an external link, or an internal post).
// Staff (Karen, Devin) add these through Pages CMS (.pages.yml), so the destination
// is split by kind (2026-09-24): `file` = an uploaded PDF (/resources/<name>.pdf),
// `link` = an absolute URL or a post slug (post; developer use — posts already
// appear in the catalog on their own). A PDF may be EITHER uploaded (`file`) OR
// hosted elsewhere (`link`, e.g. the church Google Drive) — hosted CMS uploads fail
// above ~3MB (Vercel 4.5MB body limit → 413), and Drive keeps the document beyond
// the site. External/post need `link`. Exactly one of file/link must be set; a
// mismatch FAILS THE BUILD (so it never deploys) with a plain message.
// -----------------------------------------------------------------------------
const resources = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/resources" }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      categories: z.array(reference("categories")).min(1, "Pick at least one category."),
      type: z.enum(["pdf", "external", "post"]),
      file: z.string().optional(),
      // Deliberately z.string() (NOT .url()): a post slug isn't a URL — same
      // rationale as events.registrationUrl.
      link: z.string().optional(),
      ...featuredFields,
    })
    .superRefine((d, ctx) => {
      const hasFile = !!d.file?.trim();
      const hasLink = !!d.link?.trim();
      if (d.type === "pdf" && !hasFile && !hasLink)
        ctx.addIssue({ code: "custom", path: ["file"], message: "A PDF download needs either an uploaded PDF or a link to the PDF (e.g. Google Drive)." });
      if (d.type === "pdf" && hasFile && hasLink)
        ctx.addIssue({ code: "custom", path: ["link"], message: "A PDF download should have an uploaded file OR a link, not both — clear one." });
      if (d.type !== "pdf" && !hasLink)
        ctx.addIssue({ code: "custom", path: ["link"], message: "An external link needs the web address filled in." });
      if (d.type !== "pdf" && hasFile)
        ctx.addIssue({ code: "custom", path: ["file"], message: "An external link should not also have a PDF — remove the file." });
    }),
});

// -----------------------------------------------------------------------------
// blogSeries — developer-only taxonomy for the blog, same governance as
// `categories`: a new series = a YAML file here + a line in the SERIES-START/END
// pick-list in .pages.yml (check-content.mjs fails the build if they disagree).
// A pick-list, not free text, so a typo can't split a series in two.
// `image` = the series default photo, used by any post in the series without its own.
// -----------------------------------------------------------------------------
const blogSeries = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/blog-series" }),
  schema: ({ image }) =>
    z.object({
      label: z.string(),
      image: z.preprocess(blank, image().optional()),
      imageAlt: z.string().optional(),
    }),
});

// -----------------------------------------------------------------------------
// blog — "TwelveTwelve: The Leader Blog" (decided 2026-09-26: a SEPARATE blog, not
// resource text pages). Posts are dated and authored; they roll to /blog newest-first.
// Resource `posts` stay evergreen reference pages placed by category.
// Design source: brand/prototype/page-blog.jsx. Staff (Karen, Devin) write these in
// Pages CMS, so optional fields degrade gracefully:
// - no `excerpt`   → the card blurb is the body's first paragraph (src/lib/blog.ts)
// - no `image`     → the series default image, else text-only (no fake placeholder)
// - no `scripture` → no "Read" block
// Images live in src/assets/blog/ (NOT public/) and go through astro:assets, so the
// build resizes + compresses whatever staff upload. Paths are relative to the post
// file: ../../assets/blog/<name>.jpg. Bonus: an orphaned upload there is never
// published (Astro only emits images something uses).
// -----------------------------------------------------------------------------
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // the post's own headline, e.g. "Love Does No Harm"
      date: z.coerce.date(), // publish date; drives the newest-first order + date stamp
      author: z.string(), // free text for v1 (a pick-list later if spellings drift)
      // Shown as the eyebrow; the /blog filter bar is generated from the distinct
      // series and only appears once there are 2+.
      series: z.preprocess(blank, reference("blogSeries").optional()),
      excerpt: z.preprocess(blank, z.string().optional()),
      // The opening "Read:" passage the old blog leads with. Blank ref = no block.
      scripture: z
        .object({
          ref: z.preprocess(blank, z.string().optional()),
          text: z.preprocess(blank, z.string().optional()),
        })
        .optional(),
      image: z.preprocess(blank, image().optional()),
      imageAlt: z.preprocess(blank, z.string().optional()),
      featured: z.boolean().default(false), // pin to the /blog featured slot; else newest
      draft: z.boolean().default(false),
    }),
});

// -----------------------------------------------------------------------------
// growGroups — the /community/grow-groups directory (brand/prototype/GROW-GROUPS-SPEC.md).
// One file per group so staff (Karen, Devin) add/delete a group in Pages CMS. Day and
// time are pick-lists in the CMS, so a typo can't fail the build (which staff wouldn't
// see). DELIBERATELY NO PHONE/CONTACT FIELD: leaders' personal numbers must never be
// published or enter git history — every enquiry goes through the church office.
// -----------------------------------------------------------------------------
const growGroups = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/grow-groups" }),
  schema: z.object({
    name: z.string(), // e.g. "Eddy & Erica Wu" — no "GG" suffix
    day: z.enum(["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]),
    // 24-hour "HH:MM" (sorts correctly); rendered as "6:30 PM". Set by the CMS pick-list.
    time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Time must look like 18:30."),
    place: z.string(), // town only, e.g. "Wake Forest" — never an address
  }),
});

export const collections = { events, categories, posts, resources, blogSeries, blog, growGroups };
