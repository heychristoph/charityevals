# Audit: ai-adoption-benchmark-charityevals, round 5 (scoped verification of round 4)
Result: 3.124e-6 daly/$ = 0.0031 years of healthy life per 1,000 dollars (range 0.000–0.028, 19% of draws at or below zero, as audit-model prints them). Verdict: pass (no open high or medium).
Model-sha: 1f3c7960d203fbfe568712f51c75a941cb36ff12c9fdc3f352d009a8ffb4f55e
Rules: 0.9.0
Scope: unchanged. Idea model (theoretical); text-only changes this round.
Preflight: pass (one low: generated/distributions.json out of date; run `npx tsx scripts/summaries.ts`).
Previous round (audit-r4):
- 1 (medium, write-up still described the AI counterfactual by removed anchors): **resolved**. Adjustments bullet now reads "the share of what the index would tell AI-risk decision-makers that GDPval, the Remote Labor Index, APEX-Agents, TheAgentCompany, METR, Epoch AI and Anthropic's Economic Index, published now, do not". "What drives the result" says "how much of what it would tell decision-makers is already in benchmarks published now (…)". Biggest uncertainties opens "Much of the cross-tool, long-horizon coverage already exists (…); whether more appears later is counted by the site's shared years a result counts, not here". Searched the write-up for "commercial", "work-tracking companies would publish", "anyway": no remaining description of later or commercial publishing as part of the row; the one "would happen anyway" paragraph matches the row. Result unchanged (3.124e-6).
- 2 (low, "pending"): fixed; round 4 entry present. 3 (low, programme_share): still marked "to check against the page", disclosed in the write-up; no effect. 4 (low, AgentNet consent): fixed; verified in the paper's PDF (arXiv 2508.09123): "All annotators signed consent forms" and the consent-form passage in the appendix.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none open) | | | | No new high or medium from the text changes. | | | 0 |

## Sources checked

| Row | URL | Status | Note |
|---|---|---|---|
| write-up / resources (AgentNet consent) | arxiv.org/abs/2508.09123 | verified | "All annotators signed consent forms" (PDF text) |
| programme_share | ProPublica e-file XML | not re-checked | builder's low, no effect |

## Drivers
Unchanged from round 4; the number did not move.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
