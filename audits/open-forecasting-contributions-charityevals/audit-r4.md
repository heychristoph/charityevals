# Audit: open-forecasting-contributions-charityevals, round 4 (scoped verification of the fold-back of shared facts)
Result: 1.267e-4 daly/$ = 0.1267 years of healthy life per 1,000 dollars (range 0.000-1.614, 19% of draws at or below zero, as audit-model prints them); round 3 had 0.1264, unchanged within noise. Verdict: fail (one open medium).
Verdict: fail (one open medium)
Model-sha: 91ba4f9b311887b1d4586592832657d1d212a9e3a3785a84ca4ecc8cba360a22
Rules: 0.12.3
Scope: as round 3; only those changes.
Preflight: pass (no blocking line), but a medium shared-fact line (programme_share) and three stale-waiver lows; plus stale generated/distributions.json and typed-number prose lows.
Previous round: round 3 passed with no open high or medium; since then hosting_legal_admin was typed 20000 (10k-50k) and three forecasting_org facts folded back (commits 8344771f, 01466bcd).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | waiver | src/engine/normalization-waivers.json shared-fact-pair | The three pair waivers for the forecasting pair are keyed in the wrong order ("open-forecasting-contributions-charityevals X = ai-risk-forecasting-service-charityevals X"); preflight reads the pair as service = contributions, so it reports a medium shared-fact line for programme_share (both models) and catastrophe_relevant_share (service), and calls the three waivers stale. | preflight output of both models | Rename the keys to "ai-risk-forecasting-service-charityevals programme_share = open-forecasting-contributions-charityevals programme_share" and the same for catastrophe_relevant_share and hazard_harm_share (hazard is not flagged now, so that waiver may simply be removed), keeping the reason text. | none |

## Checks
- Folded rows (programme_share 0.76/0.87/0.91 with the CAS 990 source, catastrophe_relevant_share 0.55/0.75/0.90, hazard_harm_share -0.05/-0.01/0): values, ranges, kinds, sources identical to the deleted facts/forecasting_org rows (diff 01466bcd); explainers keep their content and now say the figure is the same in both models; no leftover "shared fact" wording (grep clean).
- No other row changed in either model in that commit (diff checked).
- Result unchanged within noise (see Result).
- MECE: the pair stays alternatives; the contributions' catastrophe_relevant_share explainer still says it is used only in weight-zero branches.
- hosting_legal_admin: typed 20000 (10000-50000, judgment, positive); explainer says $20,000 and the host's overhead rate is a separate row; consistent; the same range as the former benchmark admin fact; no other model reads it now.
