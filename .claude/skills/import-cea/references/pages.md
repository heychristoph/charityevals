# Pages: links, charity summaries, sub-page write-ups

What search engines and readers see of a model's text. `npm run check` and `scripts/seo-check.ts` (CI)
fail on the first point; the rest is for the writer.

## Links to the site's own pages

Root-relative, and to a page that exists:

- a charity's main model: `/<charity>`, never `/<charity>/<its model id>`;
- any other model: `/<charity>/<model id>`, never `/<model id>` alone;
- hubs: `/causes/<cause>`, `/evaluators/<owner>`; the Ideas page `/ideas`, the method `/method#<anchor>`.

`npm run check` fails on any other (src/engine/site-links.ts). A renamed model, or one that becomes or
stops being a charity's main model, moves its page: fix the links that pointed at it.

## The charity's `summary`

`charities/<id>.json` `summary` opens the page's search description and the charity's schema.org record,
so it must stand alone: one plain sentence, under 150 characters, on what the charity does and where,
under the name people search for (its common name or acronym: "ASPCA", "MSF"). Never a model's import
notes ("GiveWell's spreadsheet …"), never a result or a comparison.

## Model pages other than the charity's main one

A page needs words of its own, or it repeats the charity's heading over an empty write-up. After an import
or a build that adds or replaces models, run `npx tsx scripts/subpage-writeups.ts`: it writes a short,
data-built write-up (whose model, when, the result as a placeholder, why the rankings use it or not) for
every such page without one, and removes those whose page is gone. A hand-written `writeups/<model id>.md`
replaces it (delete the marker line).

The model's `name` is the page's title after the charity's name: say what it is (programme, place, year,
grant), not the evaluator's file name alone.
