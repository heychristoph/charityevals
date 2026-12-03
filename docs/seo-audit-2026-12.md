# SEO audit, December 2026

The live site (686 sitemap URLs, crawled 3 December 2026) checked with the claude-seo `/seo-audit` checklist
and DataForSEO (78 calls, $2.38: Google US/UK/DE rankings, keyword volumes and difficulty, live top-20
results for 10 searches, backlinks, Lighthouse on three pages, LLM mentions). The October audit
(docs/seo-audit.md) fixed the structure; this one adds what Google actually shows. No Search Console data:
the property isn't verified yet.

## What Google shows

- **The site doesn't rank yet.** DataForSEO finds no US keyword where charityevals.org is in the top 100,
  one in the UK ("the woodland trust", #88) and one in Germany (#33). It is not in the top 20 for any of
  the 10 searches checked, including its own name: "charityevals" returns charity-auction sites. The site
  is about five weeks old and has 11 referring domains, two of them real (effectivealtruism.org,
  heychristoph.com); the rest are link-farm and parked-domain sites that link to everything.
- **What people search for is not "cost-effectiveness".** "most cost effective charities" is searched 20
  times a month in the US, "givewell cost effectiveness analysis" 20, "effective charities" 50. What has
  volume and is winnable (keyword difficulty 0 to 100):

  | Search | US / month | Difficulty | Page that could answer it |
  |---|---|---|---|
  | givewell charities | 1,300 | 23 | /evaluators/givewell |
  | is aspca a good charity | 2,400 | 24 | /aspca |
  | aspca charity rating | 1,300 | 16 | /aspca |
  | wounded warrior project charity rating | 1,300 | 19 | /wounded-warrior-project |
  | is st jude a good charity | 2,400 | 28 | /st-jude |
  | is feeding america a good charity | 1,000 | 34 | /feeding-america |
  | doctors without borders charity rating | 720 | 10 | /doctors-without-borders |
  | best animal charities | 720 | 31 | /causes/animal-welfare |
  | top animal charities | 720 | 42 | /causes/animal-welfare |
  | is unicef a good charity | 590 | 2 | /unicef |
  | animal charity evaluators | 590 | 16 | /evaluators/ace |
  | salvation army charity rating | 390 | 6 | /salvation-army |

  "best charities to donate to" (4,400) has difficulty 100: not winnable now.
- **AI assistants don't cite it.** ChatGPT's search found charityevals pages for 7 questions but cited none.

## Fixed in this branch

| Finding | Fix |
|---|---|
| 23 internal links went to pages that don't exist (404), from 25 write-ups: a charity's main model linked as `/<charity>/<model>` (it lives at `/<charity>`), or a model linked without its charity (`/<model>`) | Links corrected. `npm run check` now fails on any hand-written link to a page the build doesn't make (src/engine/site-links.ts), in write-ups, models, charities and owners. |
| Nothing caught these automatically | `scripts/seo-check.ts` runs in CI after the build: broken internal links (including code-generated ones), sitemap URLs that 404 or are noindex, pages without a title, description, canonical or exactly one `<h1>`, duplicate titles; warns on shared descriptions and JavaScript chunks over 3 MB. |
| 75 model pages' titles didn't name the charity: an evaluator's sheet name alone ("Cost-effectiveness analysis of insecticide-treated net (ITN) distributions, Dec 2024") | A model page's title always names its charity (src/lib/seo.ts); "(CE)" is gone from our own models' titles. |
| Cause and evaluator hubs were titled "Global health · charityevals", "GiveWell · charityevals", with 41 to 69 character descriptions ("Climate charities, ranked on your values.") | Titled for what people search ("Animal welfare charities ranked by cost-effectiveness", "GiveWell charities: every model, ranked"); descriptions say how many charities, whose models and the unit. The headings are unchanged. |
| `/evaluators/leep` was in the sitemap while noindex, a meta-refresh page with no `<h1>` | Removed; `public/_redirects` answers it with a 301 to /evaluators. |

## Also fixed in this branch

| Finding | Fix |
|---|---|
| Lighthouse on mobile: 6.8 to 11.4 s of blocking time on every page. Profiling showed it was not the download but one task of about 6 s (at 4× CPU slowdown): building the model library at load, then the rankings at the default values, both at once | The browser builds the library one model at a time between frames (`buildLibrarySteps`, a top-level await in src/lib/data.ts), and the rankings at the defaults the same way before the islands that show them hydrate (`client:results`). Same total work, no long freeze: blocking time on the home, AMF and global-health pages went from 6,000 to 7,500 ms to 1,000 to 1,300 ms (longest task 6.4 s to 0.4 s; local build, 4× CPU slowdown, Playwright). The JavaScript is still 9.6 MB (1.6 MB compressed): shrinking it means shipping less model data to the browser, a larger change. |
| 178 of 324 model sub-pages had no write-up text | `scripts/subpage-writeups.ts` writes a short one from the data for every model page other than a charity's main one without its own: whose model and when, the result as a placeholder, why the rankings use it or not, how much of the source it reproduces. It marks its files, never overwrites a hand-written one, and removes its own when the page goes. |
| The writing skills didn't say how to link to a page, what a charity's summary is for, or that sub-pages need words | `.claude/skills/import-cea/references/pages.md`, pointed to from import-cea section 7 (read by build-cea and build-idea-cea) and build-cea's charity record. Rules 0.7.4 (patch). |

## Not fixed here, by impact

1. **Verify the site in Google Search Console and Bing Webmaster Tools** and submit the sitemap. Nothing
   else tells us what Google has indexed. (Needs the domain owner; a DNS TXT record on Cloudflare.)
2. **Links from real sites.** 11 referring domains is too few to rank for anything competitive. The
   evaluators, the EA Forum and newsletters that cover giving are the natural sources.
3. **A 9.6 MB JavaScript chunk on every page** (`use-results`, 1.6 MB compressed; 2.6 MB in October): the
   blocking time is fixed above, the download isn't. Ship less model data to the browser (precomputed
   default results, model text left out) or load it only on pages that recompute.
4. **436 pages share their `<h1>` with another page**: a sub-page's heading is the charity's name. The
   write-ups above give each its own text; a heading that names the model too is a design change.
5. **www and http aren't redirected** (`http://charityevals.org/`, `https://www.charityevals.org/` answer
   200, still, from October). Cloudflare: a Redirect Rule www → apex (301) and "Always Use HTTPS". Not code.
6. **The "is X a good charity" / "X charity rating" searches** (table above). The pages exist and the
   competition is weak, but the titles say "cost-effectiveness". A title like "ASPCA: how much good a
   donation does" or an answer-first sentence in those words would match; "rating" would imply a rating
   the site doesn't give. A wording decision, not made here.
7. **The animal welfare hub shows "<0.1" for every charity** on default values, so a visitor from "best
   animal charities" sees no differences. Showing the animal unit by default on that page would help.
8. **First visit opens a modal** (the values setup on the home page, the consent box elsewhere); Lighthouse
   measured the consent box as the mobile LCP element.
9. No visible "last updated" date or `dateModified` in the JSON-LD; no `/causes` index page (404).
