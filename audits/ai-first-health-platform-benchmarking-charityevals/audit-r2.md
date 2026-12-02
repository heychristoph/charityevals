# Audit: ai-first-health-platform-benchmarking-charityevals, round 2
Result: 0.003521 uov/$ = 1.531 years of healthy life per 1,000 dollars (range 0.000–13.10, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 1.128 (×1.36). Verdict: pass.
Model-sha: 154f9b90ccafc0226804b79432bd7cd8313d9a377119368b0d86796be0d39a32
Rules: 0.5.11
Scope: unchanged from round 1. An idea model (theoretical), with one programme: a yearly AI-first ranking of about twenty global health platforms and a reform list for each, run from London. It covers health spending only. The budget is the idea's own five-year plan ($2.96m).
Preflight: pass. One low remains: generated/distributions.json is out of date. summaries.ts was not run, at the caller's request.
Previous round (scoped verification of fix commit 222c2cbf):
- Finding 1 (high, `attribution_share_shared`): **resolved.** The share is now 0.10 (0.04–0.25), a split by money among outside co-advocates only. The explainer drops the platforms, secretariats, evaluation offices and board constituencies, and says they are credited through `mobiliser_share` (normalization.md 2.24). Arithmetic checked: `later_year_budget` = (6 × $105k + $120k + $50k) × 0.8 ≈ $0.64m. CGD at 15% of $23,948,115 is about $3.6m, plus $1–3m for the others (about $2m at the middle), so outside spending is about $5.6m. 0.64 / (0.64 + 5.6) = 0.103. The CGD figure matches the CGD model's `total_expenses` row (observed, p. 8 of the audited statements). The write-up's Adjustments bullet matches. The result moved from 3.80 to 1.53, as round 1 predicted.
- Finding 2 (medium, AI-first reach and quality claims): **resolved.**
  - (a) `fte_at_scale` is anchored on Publish What You Fund, which ranks 50 agencies every two years with about 9 staff and contractors. The AI saving is stated as a judgment. The range is now 5–9 and its high end is a conventional team's size. "Several times this size" and the MOPAN anchor are gone from the row and the write-up.
  - (b) `p_success`'s low end now names a publicised scoring error as one cause. A `gaps` entry "Errors in the AI-coded scores" (partial, lowers the result) is in the model and the write-up.
  - (c) CGD Working Paper 700 is named in "Who already works on it", in the explainer and in the resources. Verified by search: Fan, Webster, Subramanian, Grépin, Watkins and Dieleman, August 2024, matches OECD CRS projects for 2019–2021 to DCP3's cost-effective interventions. cgdev.org/node/3133988 is the working paper's PDF.
- Lows 3–9 were the builder's to fix and are not re-opened. Of those, 3–7 and 9 and 8(a) were addressed. 8(b), a second comparator's early accounts, is named but its accounts were not read.

No change made for these findings introduced a new high or medium.

## Findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `attribution_share_shared` | The range's ends do not follow from the scenarios the explainer gives for them. "CGD's share twice as large and the others at the top" gives 0.64 / (0.64 + 7.2 + 3.0) = 5.9%, not 4%. "Others' spending half as large" gives 0.64 / (0.64 + 2.8) = 18.6%, not 25%. | Explainer arithmetic, using the row's own figures. | Either set the range to 0.06–0.19 to match the stated scenarios, or keep 0.04–0.25 and rewrite each end's scenario so that its arithmetic reaches it. For example, 4% needs about $15m of outside spending, such as CGD's development-finance team on MDB reform added at a judged 25%. | none at the point; the range narrows slightly at 0.06–0.19 |
| 2 | low | source | `fte_at_scale` | The `quote` joins three facts from different parts of the PWYF accounts ("Staff costs £470,473; average employees 9 (2023 comparative); the Aid Transparency Index covers 50 donor agencies"). It is not a verbatim passage. Round 1 verified the numbers; the page did not load in this round (fetch returned 266 bytes). | Round 1's check of the accounts ("Covering 50 donor agencies ... released every two years"). | Quote one verbatim sentence, such as the Trustees' report line on the Index's 50 agencies. Move the staff figures to `note`. | none |

## Sources checked

| Row | URL | Status | Note |
|---|---|---|---|
| `attribution_share_shared` | cgdev.org/sites/default/files/CGD-2025-Consolidated-FS.pdf | consistent with the site's CGD model (`total_expenses` 23,948,115, p. 8, observed); cgdev.org refuses this environment | The 15% share and the others' $1–3m are labelled judgments. |
| resources: CGD WP 700 | cgdev.org/node/3133988 | verified through search (repec, CGD blog) | Authors, date and method as stated. |
| `fte_at_scale`, `office_travel_admin_per_year` | opencharities.uk/ew/1158362/files/2024-09-30-accounts.md | unreachable this round; verified in round 1 | £305,597 non-staff less £178,074 project delivery = £127,523, which matches the explainer's derivation. |
| `ranking_misuse_side_effect` | gov.uk statement, 1 March 2011 | not re-fetched (a low from round 1) | The quote now names the three funding stops, and the explainer the UNIDO exit. |

## Drivers

1. `mobiliser_share` (shared): 0.26–5.1 across its range.
2. `p_success`, 10% (2–30%), a judgment anchored on MAR 2013, Honig and Weaver, and CGD's account.
3. `$win_years_counted` (shared).
4. `improvement_per_reformed_dollar`, 10% (3–30%), a judgment below its modelling anchors.
5. `$missing_data_discount` (shared), then `attribution_share_shared`. The latter is now a split by money, 0.61–3.8 across its range.

What would most improve the model: a sourced count of outside reform proposals to the Global Fund, Gavi and IDA that their boards adopted, weighted by the spending they reach (for `p_success`); and CGD's own split of staff by programme (for the 15% in the credit share).

Re-stamped (2 Dec 2026), rule value-mix: Multiples of cash split by what they buy, 1 at the defaults (docs/normalization.md 2.27). Mechanical: headline unchanged, against 6b6868f4.
