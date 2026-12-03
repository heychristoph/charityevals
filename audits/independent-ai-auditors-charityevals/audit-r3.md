# Audit: independent-ai-auditors-charityevals, round 3
Result: 9.816e-4 daly/$ = 0.9816 years of healthy life per 1,000 dollars (range 0.000–10.16, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 1.468 (×0.6688). Verdict: pass.
Model-sha: 1816ac34428fb0b5614e61d4e0e7dbc7fa86854605205b488c7094418f2e03f0
Rules: 0.7.1
Scope: unchanged programme (Illinois compliance audits from 2028 and EU Code external evaluations; about 8 assessors at full size; $9.65M over five years). This round audits the route audit's changes (diff against HEAD): `unmodelled_benefits_adj` {0, 0.1, 0.3} → {0.05, 0.24, 0.6} (methodology reuse 4% → 21%; the 3% for assessors who move on taken out as staff alumni, left out pending the family proposal), `routes`, `gaps`, and the write-up. The source page (coefficientgiving.org/tailwind/initiatives/) returns 403 to scripts (checked today); read from the write-up's quotes and inventory/ideas-2026-11.md line 145.
Preflight: pass (no blocking line). Output:
```
low generated generated/distributions.json: independent-ai-auditors-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 2 passed with no open high or medium.

Result path: HEAD 0.895 (round 2) → 0.9816 (+9.7%), from the benefits share.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | sensitivity | unmodelled_benefits_adj (methodology reuse, +21%) | The arithmetic checks: $15M × 3 × 10% × 0.4 × 0.3 × 0.3 (mobiliser) × 0.9 = $0.146M against the AI branch's $6.72M × 0.9 × 0.45 × 0.255 = $0.694M, 21%. But both factors that set it ($15M a year of others' engagements, 10% better audits) have no anchor, and the share rose fivefold on them. Under a fifth of the total (0.14), so a catch-all is right. | Model rows evaluated with the engine. | Anchor the $15M: number of developers covered by the Illinois Act and EU systemic-risk models × a published fee for one external evaluation or SOC 2 / ISO 42001 assurance engagement, dated; keep 10% as the judgment it is. | within the row's range (5% to 50%) |
| 2 | low | routes | routes "False assurance" | The methodology route spreads the charity's method to others' audits, and so also spreads false assurance from them; the harm share (−4%) covers only the charity's own audits. | Route notes. | Add about −1% (the −4% × the reuse route's 0.146/0.694) to speedup_harm_share's explainer as "false assurance in audits that reuse the method", or say why it is inside the −4%. | about −1% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| unmodelled_benefits_adj (route quick estimate) | none | judgment, no anchor | Stated in the explainer and the gap. |
| idea source | https://coefficientgiving.org/tailwind/initiatives/ | unreachable | 403 to scripts; inventory line 145 and the write-up's quotes used. |

## Routes
My list, from the source (an independent professional audit service whose assessors do the external audits and evaluations that new AI laws require or invite) and the lenses, before reading `routes`:

| Route (my list) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Developers fix gaps the charity's audits and pre-release evaluations find (misuse and misalignment parts) | the AI branch | modelled | modelled |
| Regulators and other auditors reuse the method and reporting format (California registry, EU AI Office, Illinois GAAS audits) | +10% to +25% | catch-all +21% | catch-all, under a fifth (finding 1 on the anchor) |
| Capacity: without qualified auditors, laws' external-evaluation clauses go unused | same change as the main route | ruled-out (in the counterfactual) | reason holds |
| Staff and assessors who move to other auditors or AI security institutes | +15% to +30% | left-out, pending the family proposal | allowed by "one consistent way"; the 3% taken out avoids counting it in this model alone |
| Fees from developers | co-funding, ratio unchanged | ruled-out | reason holds |
| Smaller harms the audits prevent | a few percent | catch-all 3% | catch-all |
| Harms: false assurance and legitimacy for risky releases; breach of unreleased models and uplift results; auditor capture by fee-paying clients | −4% to −8% | −4% and −1% | catch-alls; capture is inside false assurance; finding 2 for the reuse route |
| Version: compliance-only auditor with an accounting firm | lower per dollar | ruled-out | reason holds |

Counted twice: the reuse route counts only audits the charity never does; the escape-clause route is ruled out as the same change. No double count found. Harms: one gap (finding 2).

## Drivers
ai_catastrophe_chance (slider), @catastrophe.ai_misuse_catastrophe_cut_per_million (shared), mobiliser_share (slider), win_years_counted (slider), missing_data_discount (slider); the first own judgments are ai_evidence_adj and ai_misuse_cost_share (29%, with the reference class round 2 checked). Unchanged from round 2 apart from the benefits share, now the #12 swing.

Re-stamped (3 Dec 2026): Value-preserving lows and route-note updates (staff-alumni sizes redone); headline unchanged. Mechanical: headline unchanged, against HEAD.
