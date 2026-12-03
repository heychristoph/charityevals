# Audit: oxfam-charityevals-campaigns, round 2
Result: 1.546e-5 uov/$ = 0.00672 years of healthy life per 1,000 dollars (range 0.00090–0.0456, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.911 (×0.0074). Verdict: pass.
Model-sha: a1abaa4471b63a7f45a10fb41e263f4ebdcad7f6107b9c16b8a4fde58f0228ba
Rules: 0.5.1
Scope: unchanged. This is Oxfam GB's campaigning and advocacy line, £4.4m (campaigns `dollars` 5,618,800), for the year to 31 March 2025. It has two modelled wins (the NGOs' joint humanitarian funding advocacy and the private-jet Air Passenger Duty rise) and a ratio for the other campaigns.
Preflight: pass (one low: generated/distributions.json out of date). audit-model: one lint line, the MEDIUM far-below line (×0.0074). Its cause is traced below, so it is noted, not a finding.
Previous round: #1 high resolved; #2 high resolved; #3 medium resolved. The round-1 lows were also acted on:
- #4: the story has its own `+` for the tax;
- #5: summary wording;
- #6: the climate side effect is explained in a sentence with its size;
- #7: `salary_gap` was simplified.

Scoped verification of each change:

- **#1 (period of the funding win)**: resolved.
  - `aid_received_usd = fy_share_2024 × @humanitarian_response.appeals_funding_received_2024_usd + (1 − fy_share_2024) × …_2025_usd`, with `fy_share_2024` 0.75 (nine of the financial year's twelve months). That is 0.75 × $23.27bn + 0.25 × $16.6bn = $21.6bn.
  - The new shared fact is verified: OCHA's GHO January update says "Funding for the 2024 GHO reached $23.27 billion, or 47 per cent of the $49.59 billion required", and the "$9.79 billion ... other humanitarian activities" in its explainer is also on the page.
  - Both years count UN-coordinated appeals funding, so they are on the same basis.
- **#2 (Oxfam GB's share among co-advocates)**: resolved.
  - `fund_attribution_share_shared` is 1% (0.4–2.5%), re-anchored on humanitarian spending: $158m (£124.0m × 1.277) ≈ 0.73% of `aid_received_usd`, "a little larger" for its UK voice. That matches the sibling advocacy models' anchors.
  - Using the line including the donated food is right for a measure of weight in the appeals, since WFP's food is itself appeals funding.
- **#3 (other campaigns)**: resolved.
  - `cam_other_wins_ratio = cam_other_spend_ratio × cam_other_value_vs_modelled`. The spending part is 1.5 (0.7–3), anchored on the report's campaigns: the modelled two of five or so. The value part is 0.3 (0–1), anchored on a year's asks mostly not won (the aid cut and the Gaza ceasefire), with the arms-licence suspension and Zambia's time-use survey as the partial wins.
  - Both parts are rows (Convention 7). The product is 0.45, down from 0.5.

Branch shares at the defaults (my computation):
- funding: 57,890 UoV × `fund_total_adj` 0.0015 = 86.8 (80%);
- private-jet tax: 2,272 × 0.00956 = 21.7 (20%);
- the two summed and × 1.45 = 157.4 UoV, over a cost of $6.4m.

The fall from 0.0122 to 0.0067 matches round 1's prediction for #1 and #2 together (0.0082 at 1.2%; 0.0068 at 1%), with a further −3% from the other-wins ratio.

No new high or medium.

Far-below line: the gap's row is found and the evidence supports it. Oxfam GB's 1% share of the NGOs' joint advocacy is applied to the shared 1% of appeals funding the advocacy moves, which is:
- net of the shared 60% displaced;
- valued at the shared 0.2× cash for humanitarian aid;
- × `$mobiliser_share` 0.3 × the missing-data slider 0.5.

Every step but Oxfam's share is a shared figure. The sibling funding-advocacy models built the same way sit in the same place (JRS advocacy 0.0035, NRC advocacy 0.0043). Scope, period and counting rule are now the site's.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | `fy_share_2024` | A month count filed as `observed` with the accounts as its source. It is a calendar fact, not a published number. | Row. | Make it a formula, `9 / 12`, with the explainer as it stands. | none |
| 2 | low | presentation | generated/distributions.json | The simulation is out of date (preflight). | Preflight low line. | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @humanitarian_response.appeals_funding_received_2024_usd (new fact) | https://humanitarianaction.info/article/inter-agency-coordinated-appeals-january-update-0 | verified | "Funding for the 2024 GHO reached $23.27 billion, or 47 per cent of the $49.59 billion required." "An additional $9.79 billion was reported for other humanitarian activities" |
| @humanitarian_response.appeals_funding_received_2025_usd | facts/humanitarian_response.json (ALNAP SOHS 2026) | shared | $16.6bn, the 2025 appeals |
| fund_attribution_share_shared anchor | https://www.oxfam.org.uk/documents/1077/Oxfam__GB_Annual_Report_2024-2025.pdf | verified | humanitarian £124.0m (p. 64, note 3b); × 1.277 = $158.3m; ÷ $21.6bn = 0.73% |
| cam_other_* anchors | same, pp. 11–12, 19, 24 | verified (round 1) | campaigns listed; 340,000 Gaza actions; Zambia time-use survey |

## Drivers
1. `$mobiliser_share` (slider).
2. `$missing_data_discount` (slider).
3. `@humanitarian_response.ngo_funding_advocacy_aid_share` (shared judgment).
4. `@aid_value.humanitarian_vs_cash` (shared judgment).
5. `fund_attribution_share_shared`: the model's own judgment, now anchored on a count.

The model would improve most with a record of what the joint funding advocacy kept in 2024 (the UK's UNRWA decision) and with Oxfam GB's split of the £4.4m by campaign.

Sanity check: the page shows 0.0067 (0.0009–0.046), with no draws at or below zero. The story holds (`scripts/story.ts --check`).

Re-stamped (2 Dec 2026), rule value-mix: Multiples of cash split by what they buy, 1 at the defaults (docs/normalization.md 2.27). Mechanical: headline 0.00672 → 0.00672 (−1.1e-14%), against 6b6868f4.
