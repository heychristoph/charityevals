# Audit: china-animal-welfare-charityevals, round 6
Result: 0.1160 ced/$ = 3.077e-4 years of healthy life per 1,000 dollars (unchanged from round 5). Verdict: **pass** (no high or medium open; four lows).
Model-sha: dafb3634c788814a10b9c0b4b980c52fdbc09f71a3cdcc20107ab03f218a79ef
Rules: 0.11.3
Scope: this round checks round 5's only medium (two stale write-up figures), whether any other write-up number contradicts the model, and whether anything in the model changed since round 5 (commit f9fb8f7c). It covers commits 79a6ae6a (the write-up wording) and 64662cf7 (the site data regenerated after a merge).
Preflight: pass. Two lows, both known: generated/distributions.json is stale, and the prose types "$60,000". `npx tsx scripts/headlines.ts china-animal-welfare-charityevals` prints 0.000307652.

## What changed since round 5
- **The model.** The fingerprint is the same as round 5's (42562a03…). The file's only diff is `beneficiaries` folded onto one line. That field is written by a tool and left out of the fingerprint.
- **Facts the model reads.** facts/sad_factors.json and facts/meta.json only gained keys. None of the five `@sad_factors.*` keys the model reads changed, and neither did `@meta.success_chance_new_org`. The other facts changes are new files (catastrophe, compliance_costs, next_dollar), which the model does not read.
- **Waivers.** src/engine/normalization-waivers.json only gained entries for other models.
- **The engine.** It gained a guard that marks a simulation unstable when its mean is over 10⁴× the best guess. Round 5's mean was 4.3×, so the guard does not affect this model.

## Previous round
- **#1 (medium, stale write-up figures): resolved.**
  - **(a) The draw shares.** The "The pick" paragraph now reads "the carp candidate and in-ovo sexing each come first in about a third of the draws, sow housing in a little under a third". A fresh `sampleDraws` run (2,000 draws, each draw's three `ced_*_if_picked` recomputed with `compute`) gives carp **35.9%**, in-ovo **35.4%** and sows **28.8%**, which matches. The optional clause round 5 suggested, that the carp candidate is net negative in about one draw in six (17.9% here), was not added. That is fine, because nothing in the write-up says otherwise.
  - **(b) The farmers' share.** `farmers_share_of_result` = 0.0471 / 0.1160 = **0.406**. Line 64 now says "about two fifths of the result at the best guesses ({{row:farmers_share_of_result}})", which renders the row live. The routes table now says "about 40%", and the round-4 history paragraph says "about two fifths". All three are correct.
- **Lows #2–#4 (power-price source 404, the air-pollution quote, the summary and story step omitting the electricity harm): open, unchanged.** The model did not change. They are carried below.

## Other write-up figures checked against the model
These are all consistent with the model:
- the result (0.116 ced/$, 0.00031)
- the order at the best guesses: carp 0.1165, sows 0.1148, in-ovo 0.0883
- the electricity harm, 0.0379 ced/$, about a quarter of the carp candidate's 0.1544 before the harm
- about 2 t of CO2 a farm-year (2.39 t)
- the grid factor of 0.5306
- "about one draw in five is zero" (21.5% in round 5's fresh simulation)
- the sow side-effect range of −5% to +10%
- the history paragraphs' past figures

The one loose figure is the routes table's shares (low #1 below).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up routes table | **The routes table now mixes two ways of counting shares.** The farmers' "about 40%" is a share of the net result. The producers' row still says "about 60%", but the animals' part is 0.0954 ced/$ (0.7 × 0.0871 for carp + 0.3 × 0.1148 for sows). That is **82%** of the net result. Measured instead by size, with harms counted by their size (the convention other write-ups state), the routes are 56% animals, 28% farmers and 16% the electricity harm. Neither "60% + 40%" reading fits both rows. | `compute`: fish animals = 0.1165 − 0.0673 + 0.0379 = 0.0871; result 0.1160; farmers 0.0471; harm 0.0265 | Pick one convention and say which. By size: about 55%, about 30% and, in the harm row, "about 15% of all routes (a quarter of the carp candidate's value)". By net result: "about 80%", "about 40%", and the harm at about −25%. Line 64's "two fifths of the result" is right on the net reading and can stay. | none |
| 2 | low | source | `fish_power_price_cny_per_kwh` | This is round 5's #2, still open. The cited Shanghai .doc returns 404. Henan's 2023 table (0.4842 yuan/kWh) supports the 0.5. | Round 5 | Re-source the row on http://fgw.smx.gov.cn/10273/616739328/1539619.html | none at the best guess |
| 3 | low | source | `air_pollution_weight` | This is round 5's #3, still open. The MEE quote is about coal's carbon per unit of heat, not about the grid's coal share. | Round 5 | Quote "火力发电比重不断下降" together with a coal-share figure, or cite MEE on 超低排放 | none |
| 4 | low | presentation | `summary`, `story.steps[1]`, write-up Summary | This is round 5's #4, still open. These describe the carp candidate as "the farmers' income … as well as the fish" and leave out the electricity harm. The write-up's own Summary paragraph repeats the omission. | Model and write-up text | Add "less the aerators' added electricity" in all three places | none |

## Drivers
The drivers are unchanged from rounds 4 and 5, because the model did not change.

What would most improve the model: make the routes table's shares one convention (#1), then work through the three carried lows.

Re-stamped (4 Dec 2026): Species shares keep the sign of a net harm (outcome_total <> 0 instead of > 0, I11), from the Codex review of PR 106; values at the defaults unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (4 Dec 2026): Pick weights of three candidates from a unique rank, ties to the first listed (Codex review of PR 106); values at the defaults unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (4 Dec 2026): Name-only change: the short name the Ideas page lists the idea by (at most 45 characters, main's rule), chosen to cover every version the model explores; no formula, value or other text changed. Mechanical: headline unchanged, against HEAD.
