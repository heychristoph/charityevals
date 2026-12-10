# Audit: continual-learning-evals-charityevals, round 6
Result: 2.949e-5 daly/$ = 0.02949 years of healthy life per 1,000 dollars (range 0.000–0.3291, 20% of draws at or below zero, as audit-model prints them). Verdict: pass.
Verdict: pass
Model-sha: 907be365c96fc1336306c26589ed64f197f75bbdd0cfaf896faed0b6adcf00d6
Rules: 0.10.1
Scope: scoped verification of round 5's fixes (idea model; scope unchanged).
Preflight: pass (no blocking line); low: stale generated/distributions.json.
Previous round: r5 medium 1 (typed alumni result pair): resolved. The route note and write-up (line 92) say "several times" with no figures; typed 3.3 people equals live 3.26. r5 low 3 (drafting text, AISI URL): resolved (the explainer cites https://www.aisi.gov.uk/blog/how-were-working-with-frontier-ai-developers-to-improve-model-security, which returns 200).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | misuse route share 0.26 and note | r5 low 2 left open: the note says the misuse part is "about five sixths of the modelled value" while its share is 0.26 (the other routes sum well under 0.1); the two disagree. The fixer's rough check supports five sixths, so the share is the stale number. | routes | Set the share to about 0.8 (and the neighbours' shares scaled to the same total) or drop the "five sixths" phrase. | none |

## Sources checked
AISI blog URL fetched: HTTP 200 (page content not re-read against the claim).

## Drivers
As r5.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
