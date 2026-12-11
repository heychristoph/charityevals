# Audit: americans-for-responsible-innovation-charityevals, round 6

Result: 5.388e-5 daly/$ = 0.0539 years of healthy life per 1,000 dollars at the best guess (range −0.225 to 1.535, 21% of draws at or below zero, as audit-model prints them: the page's); the headline at the default long-shot setting is −0.0129, about zero. Unchanged from round 5 (model unchanged). Cause median 0.418 (×0.129). Verdict: pass.
Model-sha: b5e549f7505bf9f3a059f942d3e06fd2c992afce9fa30f06f6b0e05f84039f89
Rules: 0.19.0
Scope: unchanged and still right (CRI alone, calendar 2024, $954,332 total, $935,000 grant). This round is a scoped text verification of round 5's one open medium; the model is byte-identical to round 5's (same Model-sha), so no number, source or range was re-checked.
Preflight: passes, 0 blocking. One low: generated/distributions.json "out of date" (as in round 5, not a finding; run `npx tsx scripts/summaries.ts` before merging).
Previous round: round 5's medium 1 (write-up said education is "brought forward like the policy itself") is resolved. Its lows 2 to 4 are the builder's and stay open or not as they were; none re-opens the round.

**Change checked.** The "How the impact happens" paragraph no longer contains "Educating members serves the policy they make, so it is brought forward like the policy itself" (no match for "like the policy itself" or "brought forward" in the write-up). In its place: "CRI won no policy in the year, so its education counts the years for other work, not those for a won AI policy." This agrees with the model (`years_of_impact` reads `@reform_speedup.other`, 5 years, 1 to 12; no policy won, `pol_wins` 0) and with the sentence before it ("the site's figure for work that is not a won policy, such as education (1 to 12 years)"). The page now says one thing. Nothing else in the paragraph changed, and the edit adds no number, comparison or claim about other charities.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| none | | | | No open high or medium; no new finding from the change. | Write-up text, model-sha unchanged | | None |

## Sources checked
| Row | URL | Status | Note |
| `years_of_impact` | facts/reform_speedup.json; docs/normalization.md 2.9 | verified (round 5) | Unchanged; the text change touches no source. |

## Drivers
Unchanged from round 5: `$ai_catastrophe_chance`, `$mobiliser_share`, `@catastrophe.ai_misuse_catastrophe_cut_per_million`, `$missing_data_discount`, `@reform_speedup.other` (all judgments or estimates, as there). Round 5's lows 2 to 4 (the "three-fifths" sentence, the bare "5", the doubled "Only the missing-data step applies:") are the builder's to fix.
