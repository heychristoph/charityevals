# Audit: farmkind-charityevals, round 7 (re-verification of rule lead-figure-refs)
Result: 0.001637 years of healthy life per 1,000 dollars (range not recomputed). Unchanged from round 6: The Humane League at charityevals' own models, the Good Food Institute at Giving Green's figure, the other three at ACE.
Verdict: pass (no open high or medium; round 6's medium is resolved)
Model-sha: c923dbccf1b7dcf1a0c4d86c3da36d46741c46ed983cb66d78641fc5cb22a014
Rules: 0.19.8
Scope: `git diff HEAD~1 -- models/animal-welfare/farmkind-charityevals.json` (commit e3c52e4): one string, the `value_destinations` explainer. No formula, number, fact or other row changed.
Checked: (1) Round 6 medium resolved. The two stale sentences ("every recipient with an evaluator's estimate is read at that evaluator's own figure, The Humane League at ACE's ... a known disagreement we show rather than override") are gone. The explainer now says each recipient is read at the figure its page leads with (INV-29), that The Humane League's lead figure, our own models, is far below ACE's (which credits it with most of every pledge while other charities' models claim shares of the same hens), and that the Good Food Institute's, Giving Green's, is a climate figure. No remaining "at ACE's" for The Humane League anywhere in the model (grep of the model file). (2) Explainer, `summary` (line 12) and writeups/farmkind-charityevals.md (line 32) agree with the formula, which reads `#charityevals:the-humane-league`, `#giving-green:good-food-institute` and `#ace:` for Sinergia Animal, Dansk Vegetarisk Forening and Shrimp Welfare Project. (3) Headline: `npx tsx scripts/headlines.ts farmkind-charityevals` gives 0.00163711, unchanged from round 6. (4) The fix is text only, so it cannot have introduced a calculation finding; the new sentences read correctly against the formula and INV-29.
Preflight: not run in this round.
Previous round: round 6 failed (one open medium, now resolved; rules 0.19.8).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | text consistency | write-up line 32 | The write-up says ACE's Humane League figure "credits it with every cage-free pledge it holds companies to"; the explainer says "most of every pledge it works on". Same point, different strength. | writeups/farmkind-charityevals.md line 32; model line 415. | Use one wording ("most of every pledge it works on") in both. Builder's to fix; does not reopen the round. | None |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source changed. |

## Drivers
Unchanged: `mobiliser_share`, `@next_dollar.farmkind`, `missing_data_discount`, `daly_per_sad`, `win_years_counted`, `chicken_vs_person`; destination mix as in round 6.

Sanity check: 0.0016 is unchanged from round 6 (about the ranked animal-welfare median, about 0.0015); the fix moved no number.

Re-stamped (15 Dec 2026), rule INV-29: GFI read at its lead figure (charityevals), which leads now that Giving Green's covers 61% of GFI's spending (normalization 2.17). Mechanical: headline 0.001637 → 0.0013 (−21%), 9 rows changed, against origin/main.

Re-stamped (15 Dec 2026), rule INV-29: GFI read at its lead figure (charityevals) after Giving Green's GFI covers 61% (normalization 2.17); texts say so. Mechanical: headline 0.001638 → 0.001301 (−21%), 9 rows changed, against origin/main.
