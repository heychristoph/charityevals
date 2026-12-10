# Audit: center-for-ai-safety-charityevals, round 13 (scoped verification)
Result: 3.892 years of healthy life per $1,000. Combined range not re-run (scoped round). Verdict: pass.
Model-sha: a90b8f7728e1380da4c80eb07f461f83f18d04aa30ef6f3b61b9c36cbd93948c
Rules: 0.3.13
Scope: the previous round's findings only (rules never-started-weight, lives-added, never-started-prose and never-started-branches). No source or scope re-audit.
Preflight: passes (low lint range lines only)
Previous round: round 12, fix needed: slider default typed as 3% beside the shared 5%.

## Checks
- Resolved: writeups/center-for-ai-safety-charityevals.md line 19 now reads "You can move the 5% with a slider."; slider best is 0.05; no 3% remains. Same Model-sha as round 12.
- Spot-check: AI chance 50% -> 38.92 (text 39); the other typed figures (0.30, 0.53 to 37, 1.7 to 6.1, 1.3 to 10) held last round on an unchanged model.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | - | - | - | none | - | - | - |

Re-stamped (23 Nov 2026), rule input-domains: Every input states its kind of number (domain); the simulation draws each by its kind, so no draw is a number it can't be (normalization 2.18, INV-27). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (25 Nov 2026): the plain-words story (docs/story.md) added; no value changed.

Re-stamped 27 Nov 2026: source link points to the model's page (the old /<model-id> address was a 404); values unchanged.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
