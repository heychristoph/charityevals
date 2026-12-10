# Audit: pauseai-global-charityevals, round 2
Result: 3.690e-5 daly/$ = 0.0369 years of healthy life per 1,000 dollars (range 0.0028–0.258, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.666 (×0.055). Verdict: pass.
Model-sha: 1f48afb616fdff7347d7b675c0e3b0e8828410d61c23c6418cdc58c012714c8a
Rules: 0.8.0
Scope: unchanged from round 1. Every programme of Stichting PauseAI in calendar 2025, the UK department included: field work (protests and public campaigns 65%, lawmaker outreach 35%) and chapter-building (35% of cost), now on an estimated €190,000 (€130,000–280,000) = $214,447. charities/pauseai-global.json `spending.programme` and its one `lines` entry (214,447) equal `cost_total` (214,446.92). PauseCon Brussels is no longer in 2025 (it sits in the first-half-2026 gap).
Preflight: pass (preflight4, run after the last model edit): no blocking line. Lows: the four point zeros the family keeps (`ai_smaller_*`, `nuclear_smaller_*`) and generated/distributions.json stale. audit-model: "far-below" medium (traced below to rows the evidence supports: a note, no finding) and the "spread" medium (1,017× on the model's own ranges; met, the summary says the range is wide because almost every step is a judgment).
Previous round:
- 1 (high, volunteer trainers missing from chapter-building's co-funders): **resolved**. `fb_volunteer_hours` (5,500; 2,500–10,000) and `fb_trainer_share` (0.95; 0.85–1) added; `fb_attribution_share_shared` is now the formula proposed (0.347 at the defaults); the same hours left `volunteer_hours` (20,000 → 12,000, also dropping the trainees' own PauseCon hours), which cancels by design. Proposal item 2 carries the sentence and the formula.
- 2 (high, `fb_share_working` counting moved posts, no anchor): **resolved**. 0.02 (0.005–0.06), anchored on BlueDot Impact's 2022 course (verified, below), halved for a less career-directed pool; the explainer excludes Global's own posts moved to the chapters' payrolls and people already doing the work, citing the roadmap and the prospectus. The UK model's anchor was changed the same way. Proposal item 4 adds the rule.
- 3 (medium, spending basis): **resolved**. `spend_eur_2025` 190,000 (130,000–280,000), 1.5 FTE, events without Brussels; runway cross-check kept; charity record updated. The FLI amount is now verified (below).
- 4 (medium, two layers each crediting 80%): **resolved**. Global `fb_credit_share` 0.6 (0.4–0.8), UK 0.65 (0.45–0.85): 0.2 to other trainers, then 0.4 per layer for a shared person (sum 0.8 ≤ 1). Both explainers name the other layer and state the split. Proposal item 5 adds it.
- 5 (medium, no wait on the alumni's work): **resolved**. `fb_years_until_work` (1; 0.5–2, anchored on the course's 18-month follow-up) and `fb_wait_discount = (1 + $discount_rate) ^ -(fb_years_until_work + ai_years_until_effect)` (0.889) multiply `fb_deaths_averted`, `fb_future_dalys` and the fb term of `future_animal_harm`. Proposal item 6 puts the rows in the template.
- 6 (medium, spending sensitivity stated backwards): **resolved**. The volunteer co-funders now make spending move both the reach per dollar and the credit share, so the result barely moves. The write-up and the gap say +6% at €130,000 and −7% at €280,000. Scratch runs: 0.0391 (+6.0%) and 0.0344 (−6.8%). Verified.
- 7 (medium, PauseCon Brussels dated 2025): **resolved**. Removed from the write-up's 2025 work, `fb_cost_share`, `fb_people` (high 90 → 80) and the spending estimate; added to the first-half-2026 gap in the model and the write-up. No other mention remains.

Effect of the fixes together: 0.156 → 0.0369 (−76%). That is close to round 1's all-fixes scratch run (0.0383); the differences are `fb_credit_share` 0.6 instead of 0.65 and the volunteer hours sized against the lower spending. Chapter-building is now 46% of the adjusted value (scratch run with `fb_share_working` = 0: 0.0199), field work 54%.

Far below the cause median (×0.055): the reasons are rows the evidence supports. A dollar of field work is a typical small AI project's cut, scaled by:
- the advocacy multiplier, 0.605 (the shared protest figure 0.5, verified against Dickens; lobbying 0.8);
- the counterfactual, 0.7;
- the co-organiser share, 0.9;
- the mobiliser's share, 0.3 (a slider);
- the missing-data discount, 0.5 (a slider);
- a two-year wait.

Volunteers cancel by design: `resources_per_dollar` 3.04 against `volunteer_credit_share` 0.33. Chapter-building adds about 0.85 times as much again. It rests on 50 people × 2% (anchor verified) × the shared organiser cost, credited 0.6 × 0.35. The cause median is mostly biosecurity, nuclear and policy models, whose shared cut per dollar is larger. The AI models of the same chain sit at 0.024–0.029 (METR, Redwood, MIRI, Epoch) and PauseAI UK at 0.055, so the gap comes from the AI area's shared figures and the sliders, not a wrong row. This note stays in the audit, not in site text.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `fb_share_working` | The new anchor (BlueDot Impact's 2022 course) is cited in the explainer and listed in the write-up's sources by title, but the row has no `source`. It is a top-10 driver (0.024–0.071 across its range). The numbers check out. | blog.bluedot.org/p/2022-ai-alignment-course-impact: "made 342 offers", "Of the 105, 20 expressed no interest in pursuing a career in AI safety", "we believe most of the 20 would not be working in AI safety today had they not participated in the course", "alumni survey in January 2024". | Add `source`: title "BlueDot Impact, 2022 AI Alignment Course Impact", url https://blog.bluedot.org/p/2022-ai-alignment-course-impact, quote "we believe most of the 20 would not be working in AI safety today had they not participated in the course", retrieved 2026-12-03. Do the same on the UK model's row. | none |
| 2 | low | source | `spend_eur_2025` | The quote "422,961 (Future of Life Institute, 2025)" is not in the page's HTML. The donor list loads from a prerendered endpoint, which does carry it. | https://pauseai.info/_app/remote/1g00wnw/getTopPublicDonors returns `amountEur` 422961, source "Future of Life Institute", notes "2025" (fetched 2026-12-03). | Name that endpoint in the source's `note` ("the donor list loads from https://pauseai.info/_app/remote/1g00wnw/getTopPublicDonors"), so the next check can find it. | none |
| 3 | low | presentation | template proposal 2026-12-03-catastrophic-risk-grassroots-advocacy.md, "Why" (6) | "in the PauseAI builds it is about −10%" was round 1's figure, when chapter-building was 87% of the value. After the other fixes the wait costs Global −5.4%. | Scratch run with `fb_wait_discount` = 1: 0.0390 against 0.0369. | Write "about −5% in the PauseAI Global build (−10% before the other fixes)", or give the UK figure alongside. | none |
| 4 | low | source | facts/catastrophe.json `grassroots_protest_evidence_adj` source note | The rewritten note says Dickens pools "three natural experiments that use rainfall on the day". The Women's March study used weather shocks, not rainfall. The rest of the note is right: Tea Party, Women's March and Earth Day pooled to 1.59, with Earth Day's favourability as a proxy; Klein Teeselink and Melios "did not establish causality"; Wasow's rainfall result is the violent-protest backfire. | Dickens, Table 3 note: "Vote Share (Rain Only) … excluding the Women's March outcome because it used weather shocks rather than rainfall". | Write "three natural experiments that use the weather on the day (rainfall; weather shocks for the Women's March)". | none (note only; value unchanged) |

Not re-opened: round 1's lows that remain. The write-up's "How this model was checked" is still a placeholder; fill it in after this round. generated/distributions.json is stale; run `npx tsx scripts/summaries.ts`. The route shares (0.4 for chapter-building) are shares of gross value including the catch-alls, so they sit a little below the modelled branches' 46%, which is acceptable. `ai_misuse_cost_share` now runs 0–0.05 (×5.8 at the high end) on a 2026 amendment, with the explainer saying why the family rule doesn't bar it, as round 1 offered.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `fb_share_working`, `fb_years_until_work` | https://blog.bluedot.org/p/2022-ai-alignment-course-impact | verified | 342 offers; 20 who "expressed no interest in pursuing a career in AI safety" now ~full-time; "most of the 20 would not be working in AI safety today had they not participated"; 2022 course, survey January 2024. 20/342 = 5.8%, "most" → about 4–6%, as the explainer says. |
| `spend_eur_2025` | https://pauseai.info/funding; https://pauseai.info/_app/remote/1g00wnw/getTopPublicDonors | verified | Page: "Since its launch in 2023, PauseAI has received €715k in donations", last update 2025-12-02. Endpoint: Future of Life Institute €422,961, "2025" (finding 2). |
| `@catastrophe.grassroots_protest_evidence_adj` (note rewritten) | https://buttondown.com/mdickens/archive/do-protests-work-a-critical-review/ | verified, one wording slip | Pooled vote share 1.59 from Tea Party, Women's March and Earth Day (favourability proxy); BLM "did not establish causality". Women's March used weather shocks (finding 4). |
| `@catastrophe.organiser_cost_per_work_year` (note rewritten) | https://manifund.org/projects/core-funding-for-pauseai-uk | verified | "bring salaries to £45k/month", "about £10k - £20k/month … on other expenditures": about £60k a month in all, ratio ≈ 1.33 as stated. Value unchanged ($90,000). |
| `fb_credit_share` (both models) | — | consistent | Global 0.6 (half its 2025 organisers shared); UK 0.65 (a third of its organiser-years shared); a shared person gets 0.4 + 0.4 = 0.8. |

## Drivers
Top inputs (tornado):
- `$ai_catastrophe_chance` (slider, shared);
- `@catastrophe.ai_extinction_cut_per_million` (shared estimate, ×10 either way);
- `$mobiliser_share` (slider);
- `$win_years_counted` (slider);
- `$missing_data_discount` (slider);
- then `ai_misuse_cost_share` (model judgment, 0, high end 0.05);
- `@catastrophe.grassroots_protest_evidence_adj` (shared judgment, sourced);
- `fb_share_working` (model judgment, now anchored on a verified course follow-up);
- `lobbying_evidence_adj` (model judgment).

Among the model's own rows, chapter-building (46%) rests on `fb_share_working`, `fb_volunteer_hours` (0.031–0.046 across its range) and `fb_credit_share`.

What would most improve the model:
1. A count of 2025's organisers who took new paid or full-time AI-risk roles, excluding Global's moved posts.
2. PauseAI Global's 2024–2025 annual report, to replace the spending estimate.
3. A log of volunteer leaders' training hours, to replace `fb_volunteer_hours`.

Re-stamped (3 Dec 2026): Round-2 lows fixed after this audit, value-preserving: BlueDot source object on fb_share_working, donor-list endpoint in the spend_eur_2025 note, fb_years_until_work wording (survey within about two years, an upper bound), Dickens note says weather shocks for the Women's March (facts/catastrophe.json, value unchanged), proposal's wait figure now about -5%. Headline unchanged at 0.0369. Mechanical: headline unchanged, against b3e254fc.

Re-stamped (3 Dec 2026): Round-3 lows fixed after this audit, value-preserving: UK write-up names the route table's base, adds fb_misuse_share's high end to Biggest uncertainties and uses {{row:ai_misuse_cost_share}}; PauseAI Global gains the same fb_misuse_share row (0, 0-3%) read by its fb per-million rows; @catastrophe.grassroots_protest_evidence_adj label and explainer broadened to public pressure campaigns (value and id unchanged). Headlines unchanged. Mechanical: headline unchanged, 1 row changed, against e384fac6.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
