# Performance and size baseline — 2026-12-15

This document captures the size/performance baseline after the TinaCMS/Next
upgrade, WebP conversion, and page fixes.

## What was compared

| | Before | After |
|---|---|---|
| Source commit | `2a07e7c` (last `master` before today's work) | `9768db7` |
| Node | 18.20.8 | 22.23.2 |
| Next.js | 12 | 14.2.35 |
| TinaCMS | 1.5.x | 3.15.2 |
| React | 17 | 18.3.1 |
| Images | 38 JPG, 3 JPEG, 16 PNG, 7 SVG | 57 WebP, 7 SVG |

Both sides were built as static exports. The old version was reconstructed
from git in a temporary worktree. Its empty
`content/page/Career-Positions/.gitkeep.json` was removed only from the
throwaway build because the old Tina version exposed it as a null page title.

## Overall size

| Artifact | Before | After | Change |
|---|---:|---:|---:|
| Deployed static export (`out/`) | 215.66 MiB | 46.74 MiB | **−168.93 MiB (−78.3%)** |
| `public/uploads` | 207.35 MiB | 33.74 MiB | **−173.61 MiB (−83.7%)** |
| Visitor Next.js assets (`out/_next`) | 1.50 MiB | 1.55 MiB | +0.05 MiB (+3.3%) |
| Tina admin assets (`out/admin`) | 5.00 MiB | 9.33 MiB | +4.33 MiB (not visitor-facing) |

The deployed export is now roughly **one fifth** of its previous size.

## Estimated initial page weight

"Initial" here means HTML + CSS + JS + eager images. Eager images are `<img>`
tags without `loading="lazy"` plus inline background images. Lazy images are
excluded from the initial number and load later as the visitor scrolls.

| Page | Before | After | Reduction |
|---|---:|---:|---:|
| Home | 33.13 MB | 3.87 MB | **−88.3%** |
| About | 41.90 MB | 1.43 MB | **−96.6%** |
| Work | 12.30 MB | 2.77 MB | **−77.5%** |
| Join / Partner | 13.70 MB | 1.45 MB | **−89.4%** |
| Support | 30.34 MB | 1.26 MB | **−95.8%** |
| Donate | 12.97 MB | 1.54 MB | **−88.1%** |
| Articles | 12.24 MB | 0.47 MB | **−96.2%** |
| Job detail (Crew Lead) | 7.77 MB | 1.73 MB | **−77.7%** |
| Team / Partners | 1.59 MB | 0.47 MB | **−70.4%** |

Before, every image was eager because the old templates did not use lazy
loading. The new pages defer below-the-fold images — for example, the home
page now has 4 lazy images, About has 5, and Support has 4.

## Code tradeoff

The larger framework/admin versions do add some code weight, but it is small
relative to the image savings.

| Asset | Before | After | Change |
|---|---:|---:|---:|
| Home HTML (gzip) | 7.6 kB | 8.0 kB | +0.4 kB |
| Home JS (gzip) | 128.5 kB | 138.1 kB | +9.6 kB |
| Home CSS (gzip) | 7.4 kB | 5.5 kB | −1.9 kB |
| Home code total (gzip) | 143.6 kB | 151.7 kB | +8.1 kB (+5.6%) |
| First-load shared JS | 78.4 kB | 85.6 kB | +7.2 kB |

The admin bundle grew from 5.00 MiB to 9.33 MiB, but editors load that only
when they open `/admin/`; it is not part of the public page load.

## Largest image reductions

| Image | Before | After | Saved |
|---|---:|---:|---:|
| `arica-crootof` | 9.15 MB | 0.10 MB | 9.04 MB |
| `PXL_20230801_194455032` | 7.98 MB | 1.36 MB | 6.63 MB |
| `PXL_20230718_163722766` | 7.87 MB | 1.34 MB | 6.53 MB |
| `PXL_20230621_195831721` | 7.65 MB | 1.30 MB | 6.34 MB |
| `PXL_20230718_211536714` | 7.47 MB | 1.19 MB | 6.27 MB |
| `PXL_20230620_222001240` | 7.51 MB | 1.24 MB | 6.27 MB |
| `PXL_20230620_221956250` | 7.26 MB | 1.19 MB | 6.07 MB |
| `PXL_20230720_170352420` | 7.32 MB | 1.26 MB | 6.06 MB |

## Caveats

- These are static-asset estimates, not Lighthouse or real-user monitoring
  data. LCP, CLS, and TBT still need a browser-based audit.
- "Initial page weight" is an approximation. It assumes eager images load and
  lazy images do not.
- Per-page rows are not additive; the same shared images appear on multiple
  pages.
- HTML/JS/CSS transfer sizes are lower with GitHub Pages gzip/brotli
  compression. The gzip numbers above are representative.
- The old build was reconstructed locally from `2a07e7c`, which was the
  `master` commit deployed before today's changes.
- The old site did not use lazy loading, so all images counted as eager.

## Suggested next benchmark

1. Run Lighthouse against the live production site for Home, About, Work, and
   an article page.
2. Record LCP, CLS, Total Blocking Time, and total transferred bytes.
3. Add a repeatable `npm run build:next` artifact-size check to CI so future
   changes cannot silently regress the 46.74 MiB export baseline.
4. Re-run this comparison after adding width/height attributes and responsive
   `srcset` images.
