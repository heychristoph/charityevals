# Audit: securebio-charityevals, round 9 (scoped verification)
Result: 2.181 years of healthy life per $1,000. Combined range not re-run (scoped round). Verdict: pass.
Model-sha: c46a9375f444d1ac400cadebc1a97257db54abe9974ad7d494b10ce2f99f47b6
Rules: 0.3.13
Scope: the previous round's findings only (rules never-started-weight, lives-added, never-started-prose and never-started-branches). No source or scope re-audit.
Preflight: passes (low lint range lines only)
Previous round: round 8, fix needed: survivable catastrophes' share typed as two-fifths, actually 37%.

## Checks
- Resolved: line 47 now says survivable catastrophes bring "a little over a third" (37% recomputed last round) and COVID-scale the rest (14%); no two-fifths remains. Same Model-sha as round 8.
- Spot-check: years counted 1 -> 0.4711 and 20 -> 6.658 (text 0.47 to 6.7); other typed figures (1.6 to 7.9, 0.76 to 3.8) held last round on an unchanged model.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | - | - | - | none | - | - | - |

Re-stamped (23 Nov 2026), rule input-domains: Every input states its kind of number (domain); the simulation draws each by its kind, so no draw is a number it can't be (normalization 2.18, INV-27). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (25 Nov 2026): the plain-words story (docs/story.md) added; no value changed.

Re-stamped 27 Nov 2026: source link points to the model's page (the old /<model-id> address was a 404); values unchanged.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
