# Audit: state-of-ai-risk-report-charityevals, round 2
Result: 0.002050 daly/$ = 2.050 years of healthy life per 1,000 dollars (range 0.000–20.55, 21% of draws at or below zero, as audit-model prints them from the model's own compute; the stored simulation is stale, per the preflight); cause median 1.897 (×1.08). Verdict: pass.
Model-sha: 56b5a221a0befa5ff3645dd71677842fb9b30c848026f2b1eaee01b2a87de0ed
Rules: 0.5.11
Scope: a scoped verification of fix commit 116428a8 (round 2, audit-cea "Rounds"). It covers round 1's high and three mediums, the rows changed for them, and anything those changes broke. Lows are not re-opened. The programme is unchanged from round 1: two living reviews, of AI-enabled cyber misuse and of AI-enabled bio/chem misuse, with briefings, run from Washington DC over the shared five years. It is our version of Coefficient Giving's "State of AI risk" Tailwind entry (owner's copy, /tmp/claude-0/-home-user/73b3f29f-1a95-5c7f-8716-8c254a45a79b/scratchpad/pages/cg-tailwind-initiatives.md). Owner rule of 2026-12-02: no power-concentration work is in the misuse share. The only work outside misuse is the cyber review's part on rogue agents (cyber_rogue_share), and it sits in the misalignment share, as the rule requires.
Preflight: pass. The only line is a low one: generated/distributions.json is stale. summaries.ts was not run, because memory is tight.
Previous round: 1 (high, research_uptake_adj): resolved. 2 (medium, AI-bio split): resolved. 3 (medium, counterfactual with no US substitutes, one share for two reviews): resolved. 4 (medium, attribution not split by resources): resolved.

## Round-1 findings, checked

- **1 (high), research_uptake_adj: resolved.** It is now 1 (0.3–1.2), a typical project, as the template defines 1 ("1 = a typical project") and as both nearest siblings do: threat-modeling-institute 1 (0.4–1.2) and frontier-capabilities-observatory 1 (0.4–1.2). The explainer cites I6 (thin evidence goes in the missing-data step and the range, not a lower best guess). The four anchors now set the ends, not the best guess, and anchor 3 (Perrier) is worded as round 1 asked. The same multiplier feeds the new pandemic branch through bio_evidence_adj = bio_relevant_share × research_uptake_adj = 0.85. That is inside the biosecurity peers' range for policy research (template 0.7; SecureBio 0.75; Sentinel 0.8; Johns Hopkins CHS policy 0.9), so no new issue.
- **2 (medium), the bio/chem review split by the site's AI-bio line: resolved.**
  - bio_policy_share 0.5 (0.3–0.7) puts half of the bio review in bio_cost_share = 0.25. The explainer quotes SecureBio's line.
  - The pandemic branch reads every shared bio fact exactly as the template and the biosecurity peers (SecureBio, Johns Hopkins CHS, Sentinel Bio) do. bio_extinction_per_year, bio_catastrophe_per_year, bio_smaller_per_year/deaths, bio_deaths_if_catastrophe, bio_deaths_per_million, bio_future_per_million, bio_covid_scale_share, bio_discounted_years and w_bio (with the COVID-scale age mix) are the same formulas, character for character, and covid_scale_deaths_averted feeds uov_bridged as in the template. No figure is retyped.
  - The only departures are the idea rows round 1 asked for. scale_share_if_running is applied once, on bio_deaths_averted, bio_future_dalys and the bio term of future_animal_harm, the same as in the AI branch. bio_years_until_effect = ai_years_until_effect (3.65 years, with the spending midpoint). bio_counterfactual_adj and bio_attribution_share_shared read the review's own rows.
  - ai_misuse_cost_share (0.824) and catastrophe_relevant_share (0.683 of the 0.75 AI share) are rebuilt from the parts.
  - The chemical tenth now sits outside bio_relevant_share 0.85, which also closes round 1's low 10.
- **3 (medium), counterfactual: resolved.** It is judged per review: cyber 0.6 (0.35–0.85), bio 0.4 (0.2–0.65).
  - The explainers name CAISI, UK AISI, the labs' system cards and threat reports, the Frontier Model Forum, CSET/RAND, NTI's six-monthly AIxBio Horizon Scan, RAND Europe's Risk Index Observatory and CLTR, and say the bio side is more crowded.
  - The AI branch's combined share is 0.517, the pandemic branch's 0.40, and the overall counterfactual_adj is 0.491. That is round 1's suggested "about 0.5 (0.3–0.75)".
  - The weighting is by catastrophe-relevant spending, not by value (low finding 1, −3%).
- **4 (medium), attribution by resources: resolved.** ai_attribution_share_shared = later-year programme spending ($960,000 × 0.87) ÷ (that + reviewers' unpaid time, 400 h × $150) = 0.933.
  - The evidence's authors are out of the share; their substitutes stay in the counterfactual, as the explainer says.
  - Adopters (governments, institutes, labs) are only in mobiliser_share, and they are cut once.
  - The pandemic branch reuses the share, since the same people stand behind it.
  - The reviewers' time is valued at the model's own Washington DC pay for senior researchers, which is the local wage under 2.24.
- **Boundary with threat-modeling-institute (round 1 low 11): done.** A gaps entry ("partial", down for each if both run) and a write-up paragraph both say the two clearing houses' bio/cyber syntheses would overlap if both ran, that each would then share credit through its counterfactual and attribution, and that neither is netted while neither runs (I8). The sibling's model lists the same overlap. The boundary with frontier-capabilities-observatory (review of published evidence, against new demonstrations) is unchanged and explicit.

**Is the rise from 1.18 to 2.05 earned?** Yes. It is the product of round 1's own fixes, and it matches round 1's forecast of "about 2.1". One-at-a-time runs on the model as it stands:

- uptake from 0.5 to 1: ×2.00 (at 0.5 the result is 1.025);
- attribution from 0.75 to 0.933: ×1.24;
- counterfactual from 0.6 to per-review shares: ×0.82 (both reviews at 0.6 give 2.504);
- the AI-bio split, the chemical tenth taken out, and the rogue-agent share (0.3 of relevant cyber work, against 15% of all work before): about ×0.85 together (the rogue share at 0.15 alone gives 2.227).

Nothing is counted twice:

- The cost shares sum to 1: cyber 0.5, the bio review's technical half 0.25 at the AI misuse preset, its policy half 0.25 at the pandemic cut.
- Each branch takes its relevant share once: in ai_evidence_adj through catastrophe_relevant_share ÷ ai_cost_share, and in bio_evidence_adj through bio_relevant_share. The AI misuse weight is 0.75 × 0.683 × 0.824 = 0.4225, which equals 0.5 × 0.6 × 0.7 + 0.25 × 0.85, as it should.
- scale_share_if_running, success_adj and mobiliser_share are each applied once.
- The authors who left the attribution share were never in the counterfactual as co-advocates, so moving them removes a double cut rather than adding credit.

At the best guesses, the pandemic branch is about 18% of the adjusted value.

Plausibility: 2.05 is ×1.08 the cause median. It sits between IAPS (1.84) and GovAI (2.32), and above the other Tailwind siblings (threat-modeling-institute 0.43 in round 1, frontier-capabilities-observatory 0.60). The main reason is that about 82% of its catastrophe-relevant AI work is aimed at misuse and takes Rethink Priorities' misuse preset, which cuts far more deaths per dollar than the misalignment preset. That follows the family's rule (round 1 checked it, and the owner rule keeps power concentration out of it). The idea discounts are all present: the missing-data discount, a success_adj of 0.94 and a scale_share_if_running of 0.70.

## Findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | comparability | ai_counterfactual_adj; write-up "Adjustments" | The write-up says the counterfactual is "judged for each review and weighted by value". The formula weights the two reviews by catastrophe-relevant spending. The cyber review's rogue-agent part (cyber_rogue_share 0.3) takes the misalignment preset, which cuts far fewer deaths per dollar than the misuse preset, so the cyber review's value per relevant dollar is about 0.7 times the bio half's. The siblings weight by value (frontier-capabilities-observatory: ai_misuse_value_share; threat-modeling-institute: inhouse_value_share and ai_misuse_value_share). | Model formula; sibling formulas; scratch run. | Weight the cyber term by its misuse part: replace `cyber_review_share * cyber_relevant_share` with `cyber_review_share * cyber_relevant_share * (1 - cyber_rogue_share)` in both the numerator and the denominator of ai_counterfactual_adj. Or keep the formula and change "by value" to "by catastrophe-relevant spending" in the write-up. | 0.517 → 0.499: 2.050 → 1.993 (−2.8%). |
| 2 | low | source | cyber_counterfactual_adj | A new supporting quote, "the National Academies' 2026 rapid consultation found capability development 'beginning to outstrip existing evaluation frameworks'", has no entry in resources, and its exact wording could not be confirmed. The report exists: *Implications of AI for Cybersecurity: A Rapid Expert Consultation* (National Academies, June 2026, nationalacademies.org/read/29493). Search summaries of it say AI cyber capabilities are "outstripping current measurement and evaluation approaches". | WebSearch (National Academies pages 29493). | Add the report to resources (URL above) and paraphrase without quotation marks ("found AI cyber capabilities advancing faster than the means to evaluate them"), unless the exact sentence is checked against the text. | None. |
| 3 | low | presentation | gaps (stand-in entry) | The stand-in entry still reads "a share of a typical AI-misuse project's cut in the risk per dollar (research_uptake_adj)". The multiplier now also scales the pandemic branch and a misalignment slice. | gaps[1].what. | Reword it as "a share of a typical project's cut in the risk per dollar (AI misuse and misalignment presets, and the pandemic cut for the policy half of the bio review)". | None. |

No new high or medium. Round 1's lows 5–12 were mostly addressed in the same commit; under the Rounds rule they are not re-checked as blocking.

## Sources checked

| Row | URL | Status | Note |
|---|---|---|---|
| cyber_counterfactual_adj | https://www.nationalacademies.org/read/29493 | exists; quote unconfirmed | Implications of AI for Cybersecurity: A Rapid Expert Consultation (June 2026). Finding 2. |
| bio_* shared rows | facts/catastrophe (via @ references) | read, not retyped | The formulas are the same as the template's and SecureBio's, Johns Hopkins CHS's and Sentinel Bio's. |
| other counterfactual and uptake anchors | as in round 1 | verified in round 1 | Unchanged apart from the rewording round 1 asked for. |

## Drivers

1. `ai_catastrophe_chance` (shared slider): 0.50–17.2.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate, Rethink Priorities' misuse preset): 0.56–17.0.
3. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (shared settings).
4. `research_uptake_adj` (judgment, 0.62–2.46): the model's largest own swing, now at the family's typical project.
5. `bio_review_counterfactual_adj` (1.60–2.62) and `cyber_counterfactual_adj` (1.57–2.53): judgments that name their substitutes.

The joint low–high of the model's own ranges is 0.096–7.58.

What would most improve the model: one AI-bio rule applied across the Tailwind siblings. This model splits its bio review by SecureBio's line. threat-modeling-institute keeps bio_cost_share at 0 and counts its clearing house's bio misuse synthesis wholly as AI misuse. That is a note for the sibling, not a finding here.

Re-stamped (2 Dec 2026): Round 2's three lows fixed: counterfactual weighted by value (cyber's misuse part), the National Academies source added and paraphrased, the gaps stand-in reworded; headline 2.050 -> 1.993 (-2.8%), the effect round 2 measured for its low 1. Mechanical: headline 2.05 → 1.993 (−2.8%), 6 rows changed, against 116428a8.

Re-stamped (3 Dec 2026): Steelman route audit (2026-12-03): routes list added from an independent route audit; missed routes sized in gaps; values unchanged. Mechanical: headline 1.993 → 1.993 (+4.4e-14%), 5 rows changed, against 41c916c1.

Re-stamped (3 Dec 2026): Value-preserving lows and route-note updates (staff-alumni sizes redone); headline unchanged. Mechanical: headline unchanged, against origin/main.
