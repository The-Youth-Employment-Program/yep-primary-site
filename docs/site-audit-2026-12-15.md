# Site audit and follow-up tasks

Date: 2026-12-15
Status: merged to `master` and deployed (`65e2fd7`)

Scope: a pass over all built pages after the TinaCMS/Next upgrade, the
Location rebrand, and the media conversion. The list below separates completed
work from recommended follow-ups.

## Completed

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
- [x] Fix contact-form illustration paths; remove the stale hiring banner.
- [x] Remove Dillon contact details from the sponsor and donate pages.
- [x] Publish jobs as general-location roles and show the hiring banner
      whenever at least one active job exists.
- [x] Drop the Dillon reference from the Project Coordinator page copy.
- [x] Rename team profiles to `Ian-Pasley` and `Blake-Sullivan`.
- [x] Add per-page titles/descriptions, canonical URLs, Open Graph/Twitter
      metadata, an OG image, `sitemap.xml`, and `robots.txt`.
- [x] Make team/partner photo-bio toggles keyboard-accessible buttons.
- [x] Verify TinaCloud indexing after merge. The production TinaCMS build
      succeeded and `/admin/` is loading with its current assets.
- [x] Deploy the branch to production through GitHub Pages.
- [x] Fix the CI step that runs `optimize:export` after the static build.
- [x] Verify live routes for jobs, locations, articles, team profiles,
      sitemap, robots.txt, OG image, and `/admin/`.

## High priority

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
- [ ] Add redirects from the old `/team/Jan-Adams/` and `/team/Blake-Sulivan/`
      URLs if those pages were indexed.

## Performance / SEO

- [ ] Review generated titles/descriptions for editorial quality; several
      content page titles still need copy edits (for example "About Page").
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

- [ ] Review color contrast, especially salmon text on light backgrounds and
      white text on salmon.
- [ ] Remove commented dead footer/nav code and unused imports in `YepFoot`.
- [ ] Decide whether internal schema names (`branchContact`, `branch`,
      `branchPhone`) should eventually be renamed to `location*`. Keeping them
      is intentional for now to avoid a content migration.
- [ ] Add a CI check for broken internal links/assets. A local crawl of the
      static export found zero real 404s after these fixes.

## Verification snapshot

- `npm run build:local` and `npm run build:next` build successfully.
- Built routes: `/contacts/Salmon` only (no Dillon), all three general-location
  job pages, `/articles/Welcome-Salmon-ID` only (no drafts), and the empty
  newsletter list.
- Generated sitemap contains 39 URLs, including active jobs and the renamed
  team profiles.
- Local crawl: no real broken internal links or assets.
- Production deploy succeeded:
  https://github.com/The-Youth-Employment-Program/yep-primary-site/actions/runs/49506519364
- Live checks returned `200` for the home page, jobs list/details, Salmon
  location, published article, renamed team profiles, sitemap, robots.txt,
  OG image, and `/admin/`.
- Live metadata includes `<html lang="en">`, canonical/OG tags, and the hiring
  banner; job details show `Location: General`.
