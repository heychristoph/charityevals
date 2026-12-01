# Audit: one-acre-fund-charityevals, round 3
Result: 0.01601 uov/$ = 6.961 years of healthy life per 1,000 dollars (range 4.128–13.18, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3232 (×21.54). Verdict: pass (no open high or medium).
Model-sha: 0e886dac2d6ea0edbeec8d992dde0274c1c3a903ad6d1c70da8d14ebc7075bab
Re-stamped by the builder (by hand: scripts/restamp.ts needs git, which the sandbox lacks): L10 and L11 fixed in explainer wording only and L12 in the write-up; the headline is unchanged at 6.961 (audited sha 674b8e10b5f36fcf580f8e324a578162a69ed77cbbfc0923579791e48a59215b).
Rules: 0.5.9
Scope: unchanged from rounds 1–2 (all 2025 programme spending net of farmers' and agro-dealers' repayments, $119.67M; full-service crops and trees in five countries, partnerships in nine). Round 3 is a scoped verification: round 2's findings (N1, L8, L9), the changes listed in changes-r2.md, and anything new those changes brought in.
Preflight: pass (preflight-r3.txt, re-run for this round with the same output: no blocking line; the one low line, "simulation out of date", is round 1's L7, generated on merge).
Previous round: N1 (medium) resolved; L8 resolved; L9 resolved. Round 1's H1, H2, M1, M2 were resolved in round 2 and no round-3 change reopens them.

Scratch: row values at the defaults are in audits/scratch-r3/values.txt (from `npx tsx scripts/_dump-rows.ts one-acre-fund-charityevals`).

## Round-2 findings: verification

- **N1 (partnership-tree carry cut for a transfer already priced in, on a contradicted "nursery sales" premise): resolved**, with the auditor's second option. `partner_tree_carry` is now a judgment of 0.95 (0.85–1.0) that names only the partnerships' larger share of farmers outside Rwanda. I checked the 69% against the model's reach rows: partnership farmers outside Rwanda are 2,704k of 3,909k (69.2%), against 925k of 2,021k (45.8%) for the full-service programme. The magnitude is reasonable. If trees outside Rwanda are worth about 0.8 of the trial's Rwandan value, the full-service mix implies 0.54 + 0.46 × 0.8 = 0.908 and the partnership mix 0.31 + 0.69 × 0.8 = 0.862, a ratio of 0.95. So the row is the difference between the two mixes, not a second cut for the same question. The "nursery sales / bought anyway" reasoning is gone from `partner_tree_carry`, `partner_tree_evidence_adj` and `partner_tree_missing_data_adj`. Its quotes check out: memo p.1 ("distributes free tree seedlings to African farm families via a network of tree nursery operators we supply with seed and training"), and management accounts p.2 ("Trees, extension & other Revenue … $479,776" for 2025). The write-up now says "free tree seedlings handed out through the community nurseries it supports", the carry sentence names the trial as testing "this same nursery distribution", and the "would have planted anyway" uncertainty is replaced by the trees' transfer outside Rwanda. The result moved 6.109 → 6.961 (+14.0%), as round 2 predicted for 0.95 (about 6.96). Two parts of the proposed fix were not carried out. Both are text only (L10, L11).
- **L8 (unit of the $91): resolved.** `partner_tree_share` states the present-value reading and why ($30 × 2.04M + 0.9 × $354.6M ≈ $379M), what "annualized" in note 6 may mean, and the effect if it were a yearly flow ("about a tenth lower", consistent with round 2's −9.3%). `partner_impact` points to it.
- **L9 (story asks about a removed row): resolved.** `story.questions` no longer has `partner_evidence_adj` and has questions for `tree_evidence_adj` and `partner_tree_share`. `npx tsx scripts/check.ts one-acre-fund-charityevals` passes ("all models valid"; warnings only on range width and judgment share).

## Other changes checked

- **Beneficiaries:** recomputed by hand from the row values at the defaults (each branch after its own adjustments): Rwanda 0.3521, Malawi 0.2043, Burundi 0.1407, Nigeria 0.1375, Kenya 0.1264, Tanzania 0.0156, Ethiopia 0.0147, Uganda 0.0054, Zambia 0.0032. This matches the model's `beneficiaries` and its note to the fourth decimal.
- **Branch shares:** crops 33.0%, full-service trees 18.2%, partnerships 48.8% (partnership trees 46.5%). This matches the gaps entry's 0.49 and the write-up's "about two-thirds of the result is the value of trees" (64.7%). My recomputed `measured_ln_gain_per_person` (0.060313) equals the engine's.
- **Write-up:** it uses live `{{result}}` and row tokens, makes no comparison with other charities or peers, and states no result as a multiple of GiveDirectly.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L10 | low | presentation | `tree_evidence_adj` explainer | **A leftover of N1's premise.** The explainer still lists "other countries and nursery-bought trees may do worse" among the reasons for the halving. Round 2's fix asked for "nursery-bought trees" to be taken out, so that this row and `partner_tree_carry` don't answer the same question. The seedlings are free (memo p.1), and `partner_tree_carry` now says the halving covers "transfer to other countries and species". | Model JSON; interpretation memo p.1. | Replace "and other countries and nursery-bought trees may do worse" with "and trees in other countries and of other species may do worse (the full-service mix, 46% of farmers outside Rwanda; the partnerships' larger share is in partner_tree_carry)". | None (text). |
| L11 | low | presentation | `partner_others_usd` explainer | **It doesn't say who pays the nursery operators.** The explainer now says operators "raise the seedlings One Acre Fund distributes free". That is accurate, but it doesn't say they are paid by One Acre Fund, so their cost is already in `cost_total` and they are not a co-funder in the $40M. Round 2's fix asked for this. | Interpretation memo p.1: an operator "who is paid to produce 10,000+ seedlings per year". | Add "paid by One Acre Fund to produce them (interpretation memo p.1), so their cost is in cost_total, not here". | None (text). |
| L12 | low | presentation | Write-up, "How this model was checked" | **It describes round 1's partnership-tree step two different ways.** The first sentence says that after round 1 "we made those changes, with a small step for the partnerships' larger share of trees outside Rwanda". The next says the same step was a cut "for farmers who might have bought them anyway", later "reduced … to the share outside Rwanda". The round-1 step (0.7) was not small, and it was the bought-anyway cut. | Write-up; changes-r1.md and changes-r2.md; audit-r2 N1. | Replace "with a small step for the partnerships' larger share of trees outside Rwanda" with "with an extra cut on the partnerships' trees". | None (text). |

Lows don't reopen a round. They are the builder's to fix.

Peers (a note, not a finding): audit-model flags the result at ×21.5 the global-health median (0.323), which mixes mostly non-income models. The cause is the one traced in round 2: a low donor cost per person reached ($119.7M ÷ 25.6M people, $4.68) and tree present values (now 65% of the result). Within the cash-income template the result (0.0160 uov/$) sits beside bandhan (0.0120), learning-alliance (0.0388) and ubongo (0.0554), and its canonical rows are in line (`total_adj` 0.83, `evidence_adj` 0.86). No site text compares with peers.

Blind-rule incidents: none. This round made no web searches and fetched no new pages. It used only sources already downloaded under audits/dl/ and audits/r2txt/. It read no evaluator page.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| partner_tree_carry | https://oneacrefund.org/sites/default/files/2026-09/2023-2024%20Rwanda%20Tree%20RCT%20Interpretation%20Memo%20.pdf (audits/r2txt/p4j.txt) | verified | p.1: "distributes free tree seedlings to African farm families via a network of tree nursery operators we supply with seed and training"; operator "paid to produce 10,000+ seedlings per year". |
| partner_tree_carry | https://oneacrefund.org/sites/default/files/2026-06/2025%20Financial%20Perfomance.pdf (audits/r2txt/p2w.txt) | verified | p.2, Systems Change 2025 column: "Trees, extension & other Revenue $479,776"; systems-change farmers 3,889,408. |
| partner_tree_carry (69%) | model rows `partner_farmers_*` | verified | 2,704k of 3,909k outside Rwanda = 69.2%; full-service 45.8%. |
| partner_tree_share | annual report p.3, management accounts p.2 (as verified in round 2) | verified | The explainer's reconciliation ($30 × 2.04M + 0.9 × $354.6M ≈ $61M + $319M ≈ $380M against "more than $379 million") holds. |

## Drivers
1. `uov_per_daly` (shared slider, 1–4): 16.01–4.00. Not the model's to change.
2. `client_consumption_ratio` (judgment 0.55, 0.4–0.8): 9.44–4.84. Anchored on One Acre Fund's Kenyan and Rwandan baselines.
3. `tree_evidence_adj` (judgment 1.0, 0.6–1.5): 5.16–9.21. Anchored on Laterite's randomised trial (ratio about 2, halved).
4. `uov_per_ln_consumption` (shared estimate): 5.22–8.70.
5. `$discount_rate` (shared, 0.1–8%): 9.02–5.59. It acts mainly through `tree_rate_rebase`.

Next in the tornado: `partner_others_usd` (judgment, unpublished), `partner_tree_share` (judgment, annual-report anchor), `leverage_funging_adj`, `core_evidence_adj` (judgment, NBER w26054), `counterfactual_adj`. `partner_tree_carry` has dropped out of the top 10 (6.6–7.1).

What would most improve the model is unchanged from round 2. First, One Acre Fund's per-country partnership impact and its note on the "annualized" partnership method, to pin `partner_tree_share` and the unit of the $91. Second, Laterite's full trial report, so that `tree_evidence_adj` rests on the trial's own harvest-sampling bias rather than a halving. Third, any published figure for governments' and partners' spending on the partnership farmers, for `partner_others_usd`.
