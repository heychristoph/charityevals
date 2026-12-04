# Audit: ai-first-animal-incubator-charityevals, round 8
Result: 2.421e-4 uov/$ = 0.004742 years of healthy life per 1,000 dollars (range 0.001046–0.02164, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001225 (×3.872).
Verdict: pass
Model-sha: fd81c290560d07c4443cd9eb0ab1853a9189404ea6326c78d98fa4f92e7c18e9
Rules: 0.9.0
Scope: A scoped verification (round 8, text only) of the uncommitted write-up change that answers round 7's finding 1 (two phrases failing the comparison lint). The model file is unchanged since round 7 (sha confirmed with `npx tsx scripts/audit-receipt.ts`), so the result, range and tornado are round 7's. Only the previous round's open high and the change's own effects were checked.
Preflight: not re-run (model unchanged). `npm run check`: passes (exit 0, "all models valid").
Previous round: r7 finding 1 resolved (high, `npm run check` failing on two write-up phrases); finding 2 (low) left to the builder.

## What was checked

1. **Line 34, route table, last cell.** Now reads "+9% in dollars, about +25% in value: it helps established charities (about 2.7 times higher per dollar at the defaults)". "times the founded charities" is gone; the sentence reads correctly and states the figure without naming another charity group as a comparison.
2. **Line 96, "How this model was checked".** Now reads "a run under each of the site's value presets put this model at 387 years per $1,000 under Animal-focused values". "a ranking of idea models under the site's value presets found this model" is gone; the sentence reads correctly and the figures (387, 75, 0.0116 to 0.0047) are unchanged.
3. **The check.** r7 named `npm run check`; it was run on the working tree and exited 0 with no problems on this write-up. A grep for the old phrases returns no hits.
4. **New problems from the change.** The diff is exactly these two phrase replacements, with no number, row reference or claim changed. No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up "How this model was checked" | Carried over from r7 finding 2: "precedent is left out with its size" in the steelman sentence is corrected by the paragraph's last sentence; a skimming reader may stop at the first. | line 96 | Optional: "(precedent was then left out with its size; see below)". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| none | | | No sourced number changed; earlier rounds' checks stand. |

## Drivers
Unchanged: `mobiliser_share`, `missing_data_discount`, `daly_per_sad`, `chicken_vs_person` (shared judgments), then `founding_counterfactual_share` (the model's own judgment, 0.25–0.8). Nothing in this round's scope remains open.

Re-stamped (4 Dec 2026): Merged main's name-only change (the model's name shortened to the words the Ideas page lists it by); values unchanged. Mechanical: headline unchanged, against 6f37ed66.
