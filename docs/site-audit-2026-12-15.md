# Site audit and follow-up tasks

Date: 2026-12-15
Branch: `update/tinacms-modernization`

Scope: a pass over all built pages after the TinaCMS/Next upgrade, the
Location rebrand, and the media conversion. The list below separates work
completed on this branch from recommended follow-ups.

## Completed on this branch

- [x] Footer copyright uses the year the static site was built.
- [x] Convert existing uploads to WebP (57 images, 207 MB -> 34 MB).
- [x] Add `npm run optimize:images` for permanent in-repo conversion.
- [x] Add `npm run optimize:export` so newly uploaded images are optimized
      during deployment even before they are committed as WebP.
- [x] Lazy-load below-the-fold images and add descriptive alt text.
- [x] Rebrand "Branch" to "Location" in Tina labels and public copy.
- [x] Add an `active` flag to locations and mark Dillon inactive.
- [x] Do not list or build inactive locations, their job posts, or articles.
- [x] Only list and build published articles/newsletters.
- [x] Render newsletter articles correctly (subtitle, date, body).
- [x] Improve branch/location excerpt typography and the contact page layout.
- [x] Normalize content-authored relative links (`./about`, `team/partners`)
      so they work on nested pages.
- [x] Fix contact-form illustration paths and remove the stale hiring banner.
- [x] Remove Dillon contact details from the sponsor and donate pages.

## High priority

- [ ] **Jobs page is currently empty.** All three job posts reference the
      inactive Dillon location, so they are hidden and `/jobs/` shows the empty
      state. Decide whether to repost them as general/remote positions or leave
      careers offline until a location is active.
- [ ] **Project Coordinator page still mentions Dillon.**
      `content/page/Project-Coordinator.json` says the role is based in Dillon.
      Review whether this page should be updated, unpublished, or removed.
- [ ] **Team content/file mismatches.**
      `content/team/Jan-Adams.json` contains Ian Pasley's profile. Rename the
      file/slug (and add redirects if the old URL is indexed).
      `Blake-Sulivan.json` is also misspelled (bio says Sullivan).
- [ ] **Verify TinaCloud indexing after merge.** The new `active` field changes
      the GraphQL schema. Confirm master reindexes and `/admin/` can save
      location visibility changes.
- [ ] **Contact form is not a form.** It currently has a mailto CTA. Either
      connect a real form endpoint or make the section link to `/contacts/`
      explicitly.

## Content / editorial

- [ ] Publish a real newsletter. The only newsletter currently in the repo
      (`All-work-and-no-play-isnt-much-fun.json`) is a placeholder body and is
      intentionally unpublished.
- [ ] Add at least one published newsletter so the newsletter list/detail
      layouts can be reviewed with real content.
- [ ] Review remaining "branch" language in historical copy:
      `content/page/history.json` includes a timeline heading "Branching Out"
      and a Dillon mention. Decide whether historical references should stay.
- [ ] Review social handles (`yepdillonmt`) before changing branding; they may
      be the organization's existing accounts.
- [ ] Replace the sponsor/donate contact section's plain phone block with a
      reusable contact component or location reference.
- [ ] Review the `Project-Coordinator` and old seasonal job copy for accuracy
      after the location change.

## Performance / SEO

- [ ] Add `robots.txt` and a generated `sitemap.xml`.
- [ ] Add per-page Open Graph/Twitter metadata and canonical URLs.
- [ ] Give every page a specific `<title>` and meta description. Many content
      pages currently inherit the global title from `Layout`.
- [ ] Hero sections use CSS `background-image`; consider static image imports
      or a responsive `<picture>` so heroes can be preloaded and sized.
- [ ] Add explicit width/height (or aspect-ratio containers) where practical to
      reduce layout shift.
- [ ] Consider generating responsive image sizes (`srcset`) from the WebP
      sources for large hero/card images.
- [ ] Move `public/style.css` to `styles/global.css` and remove the stale
      precompiled `public/styles/global.css` once nothing links to it.
- [ ] Review unused page-object components/templates:
      `notification-banner`, `adornment`, and commented-out footer markup.

## Accessibility / cleanup

- [ ] Team/partner cards toggle images with clickable `<img>`/`<p>` elements.
      Convert these to buttons with keyboard focus and `aria-expanded`.
- [ ] Review color contrast, especially salmon text on light backgrounds and
      white text on salmon.
- [ ] Remove commented dead footer/nav code and unused imports in `YepFoot`.
- [ ] Decide whether internal schema names (`branchContact`, `branch`,
      `branchPhone`) should eventually be renamed to `location*`. Keeping them
      is intentional for now to avoid a content migration.
- [ ] Add a CI check for broken internal links/assets. A local crawl of the
      static export found zero real 404s after these fixes.

## Verification snapshot

- `npm run build:local` builds successfully.
- Built routes after filtering: `/contacts/Salmon` only (no Dillon), no job
  detail pages, `/articles/Welcome-Salmon-ID` only (no drafts), newsletter list
  empty and healthy.
- Local crawl: 25 pages checked, no real broken internal links or assets.
