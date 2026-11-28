# Audit: disabled-american-veterans-charityevals, round 3
Result: 7.226e-6 daly/$ = 0.007226 years of healthy life per 1,000 dollars (range -0.02379–0.07593, 23% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9521 (×0.0076). Verdict: pass (no open high or medium).
Model-sha: 15daf0625bf5b0b2abe42f6fc5402fc1cc13f8c7f807cfa1cb6f1d59cfcc7d16
Rules: 0.5.1
Scope: unchanged from round 1. This is a scoped verification of commit 08025d8d (`git diff cfd659e2 08025d8d`) against round 2's one medium, plus the shared-fact changes the same commit made for Wounded Warrior Project's round 8. It is not a full re-audit.
Preflight: pass. Five lows: three simulation "net near zero" notes (`@veterans_benefits.claimants_consumption_share`, `@public_funds.us_federal_payer_multiple`, `@public_funds.mcpf`), which are real for a transfer netted against its payers; and two stale generated files (`npx tsx scripts/summaries.ts`).
Previous round:
- M1 (WWP's benefits branch must count VA awards by the same shared facts and method): resolved.

How it was checked:
- **Same counting in both models.** I printed every benefits row of both models side by side. The two chains are now formula for formula the same:
  - `ben_never_share` reads `@veterans_benefits.never_share_of_changed_awards` and `ben_forward_years` reads `@veterans_benefits.forward_years` in both. These are new shared facts, with the values, ranges and anchor (Keiser and Miller p. 3) that DAV's typed rows had.
  - `ben_ln_gain_per_person`: never part × ln(1 + v/c) × PV(`ben_award_years`), plus forward part × ln(1 + v × `ben_delay_loss_share`/c) × PV(`ben_forward_years`). The expression is identical.
  - `ben_new_money_years` = never share × PV(award years) is identical. Taxpayers, lost taxes and VA care read only it in both models.
  - `ben_work_tax_uov` and `ben_va_care_uov` read the same shared `earnings_response_per_dollar`, `marginal_tax_rate_lost_earnings`, `va_care_per_dollar` and `@aid_value.inkind_services_vs_cash`. Both are in `ben_uov`.
  - The yearly payment base is ben_households × added per award × claims per veteran in DAV, and $263.7M / years in figure in WWP. Each is the same model's gross base.
- **Round 2's four steps.**
  1. Steps 1 to 3 are done as written.
  2. For the award years, WWP has its own `ben_award_years` 35 (25-42), against DAV's 20 (12-28). This is a cohort difference, explained in both explainers (post-9/11 claimants in their thirties and forties, against DAV's all-era mix with a typical age near 60). It is not a method difference.
  3. Step 4 took the second option. The fact is relabelled "veterans of all eras … (an older, PACT Act-heavy mix)", and its explainer says a post-9/11 model keeps its own figure. WWP's 0.8 explainer gives the reason.
- **This model's changes.**
  - `ben_care_new_share` is dropped, as round 2's low 3 asked. `ben_va_care_uov` goes from 49 to 110 uov at the current facts, which is +2.3% on the result (0.00706 → 0.00723).
  - Round 2's lows 2, 4 and 5 are fixed. The parenthesis is dropped and the later-new-claim sentence added. The fact now says "veterans rated 70% or more". The write-up uses `{{row:…}}` and "by more than half".
- **Shared cost per claim (from WWP's round 8).** `vba_cost_per_claim` goes from 1,350 to 3,300 (2,500-4,200). This takes DAV's `ben_attribution_share` to 0.235 and its result from 0.0117 to 0.0072. I checked the arithmetic:
  - Operating cost: (0.75 × 3,899 + 1,426) / 2,963,032 ≈ $1,468.
  - Exams: $5.08B / 2,679,327 FY2024 rating claims (2,400,085 + 279,242, Budget in Brief) ≈ $1,896.
  - Together: ≈ $3,364.
  - I re-fetched GAO-25-107483 and the 18 Sep 2024 testimony. Both quotes are there (see Sources).
- **New highs or mediums from these changes:** none found.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | facts/veterans_benefits.json `forward_years` | The new shared fact has no `url`. Its anchor (supplemental claims decided in four to five months, Board decisions in years) is named in the title but not linked. | The fact's `source` has only a title, a date and a note. | Add the VA's decision-time page as `url`, with a quote. VA's "Decision Review Timeframes" or the VBA monthly performance report both give the average days to complete a supplemental claim. | none |
| 2 | low | source | facts/veterans_benefits.json `vba_cost_per_claim` (explainer) | The explainer says contracted examiners "did about 3.1 million exams in fiscal 2024 at almost $5.08 billion (GAO)". The testimony of September 2024 calls this VBA's estimate for the year ("estimate that these examiners will conduct about 3.1 million … almost $5.08 billion"). GAO-25-107483 gives the actual figure as "over 3 million … over $5 billion". | Testimony text; GAO-25-107483. | Say "about 3.1 million exams at almost $5.08 billion (VBA's estimate for fiscal 2024; GAO-25-107483: over 3 million at over $5 billion)". | none |
| 3 | low | presentation | generated/distributions.json, generated/usage.json | Out of date (preflight). | Preflight lines. | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @veterans_benefits.vba_cost_per_claim (exams) | https://files.gao.gov/reports/GAO-25-107483/index.html | verified | "In fiscal year 2024, contracted examiners conducted over 3 million disability exams at a cost of over $5 billion, according to VBA officials." |
| @veterans_benefits.vba_cost_per_claim (exams) | https://docs.house.gov/meetings/VR/VR09/20240918/117645/HHRG-118-VR09-Bio-CurdaE-20240918.pdf | verified | "estimate that these examiners will conduct about 3.1 million disability exams in fiscal year 2024 at a cost of almost $5.08 billion" (a projection: low 2). |
| @veterans_benefits.vba_cost_per_claim (operating) | https://department.va.gov/wp-content/uploads/2025/06/2026-Budget-in-Brief.pdf | verified (WWP round 8, same day) | Discretionary GOE 3,899, TEF 1,426; rating claims 2,660,726 + 302,306 (2025), 2,400,085 + 279,242 (2024). |
| @veterans_benefits.never_share_of_changed_awards | https://mospace.umsystem.edu/server/api/core/bitstreams/f189b375-1727-41a1-82a2-1926315d08b8/content | verified (round 2) | Moved unchanged from DAV's row: p. 3, "would increase the claiming rate by 22.8 percent". |

## Drivers
1. `@veterans_benefits.claimants_consumption_share` (shared judgment, 0.6–1.2 → 0.027 to −0.003).
2. `@public_funds.us_federal_payer_multiple` (shared judgment).
3. `@public_funds.mcpf` (shared judgment).
4. `$missing_data_discount` (shared slider).
5. `uov_per_daly`, then `ben_added_per_award` (a judgment anchored on the Federal Register rates).

The cost per claim now sets DAV's share of the credit (0.235) but is outside the top 12. Peers, for the audit only: ×0.0076 of the global-health median. The gap has the same cause as in round 2: a US transfer netted against taxpayers, the thin-branch discount and shared credit.
