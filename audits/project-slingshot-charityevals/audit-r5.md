# Audit: project-slingshot-charityevals, round 5
Result: 0.2037 ced/$ = 0.0005404 years of healthy life per 1,000 dollars (range 0.000–0.004755, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001173 (×0.46). Verdict: pass.
Model-sha: 7fdf132c56ab8a63cca9f79c488b4ef57319038f30ccd3afa99ccbcf0142e109
Rules: 0.8.1
Scope: unchanged from rounds 1 to 4. This is an idea-stage model (`theoretical`) of Slingshot's 2026–2030 plan: London drumbeats, then US cities from 2027. Round 5 is a scoped verification (skill "Rounds") of HEAD (f8884288) against HEAD~1 (`git diff HEAD~1 -- models writeups facts`). It covers round 4's medium and the changes made for it: the shared fact `sad_factors.sads_per_pig_co2_stunning_replaced_2026` (best 0.004 → 0.0034; low 0.0005 and high 0.008 unchanged), its note and explainer, and the model and write-up texts that quote it. Only this model reads the fact (`grep`: the model, facts/sad_factors.json, and the SAD-version map in src/engine/templates.ts).
Preflight: pass. Its one low is the stale generated/distributions.json, the known regeneration note. audit-model reports 0 findings. `npm run check` exits 1 on one line only: generated/browser-models.json is out of date, its first difference this model's pig route note (0.004 → 0.0034), the same regeneration (`npx tsx scripts/summaries.ts`); every model is valid.
Previous round: round 4's medium (finding 1, the pig CO2 figure counted from the start of the descent) is **resolved**: the best guess is now 0.0034, counting about 27 s from first sensing the gas, and every text that quoted the old figure has been updated (below). Round 4's two lows were also made: the checked section says "about 0.01%", and the Conservative Animal Welfare Foundation parenthesis is gone from the fact's note. (The Foundation is still named in a credit note in the model, as one of the co-advocates. That's a different use and it's fine.)

## The builder's numbers

I recomputed them in a scratch script: the repo's library, `assumptionValues` with each preset's `values`, then `compute` and `headline`, with the fact live and pinned at its ends.

| | Builder | Audit |
|---|---|---|
| Default headline (years per $1,000) | 0.000540 | 0.00054044 |
| Pig ban net at defaults: `ced_pig_2026 + ced_from_uov`, in years per $1,000 | −0.0000087 | −0.00000874. The gain is 0.0000659 ced/$ and the cost −0.003361 ced/$. |
| Animal-focused preset headline | 1.88 | 1.8752 |
| Pig ban net under Animal-focused | +0.0018 | +0.001777. The gain is 0.000458 ced/$ and the cost −0.0000196 ced/$. |

Checks against the texts:
- At defaults the cost is 51.0 times the gain, so "about fiftyfold" (ban-cost route note) and "about fifty times" (write-up) are right.
- At the fact's high end (0.008) the cost is 21.7 times the gain, so "about twenty at the gain's high end" is right.
- Under Animal-focused the gain is 23 times the cost. So "net positive" (route note, uncertainty bullet) and "the gain outweighs the cost" (summary) are right. The branch is net positive across the fact's whole range there: +0.00019 at 0.0005 and +0.0043 at 0.008.
- The checked section's "the result moves by about 0.01%": the gain is linear in the fact (0.01938 ced/$ per SAD), so 0.002 → 0.0034 adds 0.0000271 on 0.2037 = +0.013%. Right.
- Route table: the pig gain is 0.03% of the result and the ban's cost −1.65%. "Under 1%" and "−2%" (routes 0.001 and 0.017) still hold.

The fact's arithmetic as written:
- Best: 27 × 11.2 / 86,400 = 0.00350. Argon: 45 × 0.245 / 86,400 = 0.00013. The difference is 0.0034. Right.
- "About five minutes": 0.0034 × 1,440 = 4.9 minutes. Right.
- "About 26 to 29 seconds": 33 − 7 = 26 at 95% and 47 − 18 = 29 at 80%, from Table 3's sniffing latencies (verified below). Right.
- The high end (60 s, the Committee's upper end) and the low end are unchanged. The note still anchors the high end on the Committee's 21 to 60 s.

## Texts quoting the figure

A `grep` of the model, the write-up and the fact for "35 seconds", "six minutes", "forty", "fortyfold", "0.004" and "0.0045" finds none left. These were updated:
- fact note and explainer (27 s, 0.0035, 0.0034, about five minutes);
- `pig_sads_per_pig` explainer (about 27 seconds);
- pig route note (0.0034, about five minutes);
- ban-cost route note (about fiftyfold);
- write-up summary (about five minutes);
- Pigs bullet (27 s from first sensing the gas; EEG timing from the start of the descent);
- uncertainty bullet (27 s, about fifty times, about twenty at the high end);
- checked section (0.0034, about 0.01%, round 4 recorded).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/browser-models.json, generated/distributions.json | Both are stale after the change. `npm run check` exits 1 on browser-models.json (its first difference is this model's pig route note), and preflight's low is distributions.json. | `npm run check`; preflight. | Run `npx tsx scripts/summaries.ts` and commit the generated files. | none |
| 2 | low | presentation | fact explainer, first sentence | "the half minute or more of pain, air hunger and fear in CO2" now sits beside a best guess of about 27 seconds of it. | Fact explainer. | Write "the half minute or so of pain, air hunger and fear in CO2". | none |

New with these changes: no high and no medium.

## Routes
This is a scoped round, so I didn't rebuild the route list. The change only resizes the pigs' gain, which falls by 15%, and the net of the ban's cost against it. No route was added, dropped or merged, and the rough shares still hold.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| sad_factors.sads_per_pig_co2_stunning_replaced_2026 (note's timing) | https://doi.org/10.3389/fvets.2016.00038 (served from frontiersin.org) | verified | Table 3: "Sniffing (s) 24/24 18 ± 3 a 24/24 7 ± 2 b" (80% and 95% CO2), "T = 0 is start descending of the gondola into the well". Abstract: "Time to loss of consciousness was longer in 80C pigs (47 ± 6 s) than in 95C pigs (33 ± 7 s)". Table 1 calls sniffing the first sign of awareness of the CO2. The note's 7 s and 18 s and its 26 to 29 s match. |
| same, `source.url` | https://files.smartsurvey.io/3/0/K8FEN8OI/Consultation_on_phasing_out_carbon_dioxide_stunning_of_pigs.pdf | not re-fetched | Its URL, page and quote are unchanged since round 1. |

## Drivers
The top five are unchanged from rounds 1 to 4:
1. `$missing_data_discount` (shared);
2. `diet_changer_share` (judgment, anchored on Green, Smith and Mathur 2025);
3. `diet_meals_per_changer` (judgment, same anchor);
4. `@welfare_ranges.fish_vs_chicken` (shared);
5. `$daly_per_sad` (shared).

The pig figure isn't among the top 12 at defaults. Under the Animal-focused preset the pig branch is about 0.1% of the result.

What would most improve the model is unchanged:
- Slingshot's London-versus-rest-of-UK sales analysis;
- a repeat awareness survey after the US launch.
