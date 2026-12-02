# Audit: misleadingness-evaluations-charityevals, round 1
Result: 2.226e-5 daly/$ = 0.0223 years of healthy life per 1,000 dollars (range 0.000–0.211, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 1.897 (×0.0117).
Verdict: fix needed
Model-sha: 7f27b21c28eb801fd7022a2fba3881e7cb23e014857b6e6865bbe4a89e81450e
Rules: 0.5.11
Scope: an idea (theoretical, no runs). The programme is the source's own two examples together: expert ratings of frontier models' output on fuzzy AI-safety tasks at increasing review time, plus a public collection of real-world cases. It is placed in the US, and a dollar is a dollar of the first five years' budget (about $5.2M: year one $130k, then four years at about $1.27M). All of it is AI misalignment work. No other branch is used.
Preflight: pass (lows only: three lint ranges and an out-of-date simulation, below as L1 and L2)
Previous round: none (round 1)

Checks that passed (no finding):
- The idea matches the source (Coefficient Giving's Tailwind page, owner's copy, "Misleadingness evaluations"). Both forms are the source's own examples. No charity runs it.
- The structure matches the template. Diffed against .claude/skills/build-cea/templates/catastrophic-risk.json and idea-rows.json: the only removed row is marginal_vs_past_average, every shared row is still read, and the added rows feed canonical rows. The reach factor on ai_work_dollars and the wait (spend_mean_wait + lag) are wired the same way as the sibling ideas.
- Success uses the direct form of I4 correctly: survival_chance is the single event and scale_share_if_running is on reach. No second cut for the charity not getting going.
- The owner rule on misuse is met. ai_misuse_cost_share is 0, there is no power-concentration content, and nothing sits in the misuse share.
- No double counting with the AI character evaluator. Its model leaves truth-seeking out ("truth-seeking is the separate misleadingness-evaluations idea"), and this model's gaps say the overlap is counted here only. Independent AI auditors' model credits dangerous-capability (misuse) work, so it does not overlap.
- Founders' and funders' alternatives are not subtracted.
- leverage_funging_adj is 1.
- missing_data_adj is the shared slider.
- The waits are discounted. spend_mean_wait is 2.94 years: years 2–5 at 1.5–4.5 average 3. Adding the 1-year lag gives ai_discounted_years 3.967.
- The arithmetic checks out. ai_deaths_per_million = 7.712e-7·6.41e-4·8.141e9 + 2.742e-7·1.923e-3·2.035e9 = 5.098. ai_deaths_averted = 3.62M/1e6 · 5.098 · 3.967 = 73.3.
- The gap with peers has a known cause. The result is ×0.0117 of the cause median because ai_misuse_cost_share is 0: misalignment work takes Rethink's misalignment preset, whose survivable-catastrophe cut is 2.7e-7 per $1M against 1.2e-4 for misuse. Models with misuse share 0 (METR 0.0239, Redwood 0.0253, MIRI 0.0271) sit at the same level. The evidence and the owner rule support this, so it is a note, not a finding.
- The summary and write-up make no comparison with charities, a median or peers.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| H1 | high | normalization (credit, 2.24) | ai_attribution_share_shared | **Credit share puts the adopter's own staff in the denominator and isn't split by resources.** The 60% (35–85%) is "the charity's share among ... journalists and the companies' own alignment staff", alongside the evaluators. The companies are the adopter, already under mobiliser_share, so their staff here cut the adopter twice. The figure is also a free-hand 60%, not a split by resources among outside co-advocates. | Explainer of ai_attribution_share_shared. normalization.md 2.24: "a party is either in a pro-rata denominator or under s, never both", and "A credit share that already puts the adopter ... in its denominator ... is re-judged to count only those who campaigned or delivered alongside the organisation". The skill rates "cut twice with mobiliser_share: high". | Take the companies' alignment staff out of the share (they stay under mobiliser_share). Re-judge the share by resources: the charity's yearly budget (about $1.27M in each of years 2–5, $1.59M at full size) against the yearly spending of the outside co-advocates on the same behaviour, each organisation's budget times its share spent on honesty, deception or reward-hacking evaluation. Name them: Apollo Research's deception evaluations, METR's reward-hacking work, Transluce's truthfulness investigations, CAIS/Scale's MASK upkeep, Palisade Research (2024 Form 990: $1.51M total expenses), plus independent researchers at zero cost unless sized. Put each figure in the explainer. Count journalists only if their effort is sized. Keep a range that spans the split's uncertainty. | Linear in the share. A rough by-resources split of about 0.4 gives 0.0148 (−33%). At 0.75 it would be +25%. |
| M1 | medium | source / missing-adjustment (I8) | ai_counterfactual_adj | **The counterfactual's list of existing work leaves out the nearest work, so the claim that "none measures ..." is unsupported.** The source's own example of the time-vs-rating measurement is "as depicted by Megan Kinniment", a METR researcher, and METR-linked work on grading fuzzy tasks by human review exists ("Benchmarking Real Work", LessWrong). The row names METR only for reward hacking. It doesn't name the UK AI Security Institute (pre-deployment testing including deception and sandbagging) or Palisade Research (specification-gaming and reward-hacking demonstrations). It says flatly that "None measures how a model's rating falls as expert reviewers spend longer on conceptual AI-safety work". This is the 9th tornado input (0.0130–0.0315). | Source page copy, line 95 (Kinniment, x.com link). https://www.lesswrong.com/posts/NbDjD47u6WmthgiDC/benchmarking-real-work (search result: METR-adjacent fuzzy-task grading by human review, thanks Kinniment). Brief: name and net METR, AISI, Apollo, Palisade and others. | Add the named work to the explainer: METR's fuzzy-task and time-vs-rating work, the source's own depiction; UK AISI's deception and sandbagging testing; Palisade's reward-hacking demonstrations. Judge each one's overlap with the deep-scrutiny ratings in the years counted. Replace "None measures ..." with what each does and doesn't cover. Re-set the best guess from that list, likely about 0.5 (0.3–0.8) if METR runs a version of the measurement. | At 0.5: 0.0185 (−17%). With H1 at 0.4: 0.0124 (−44%, checked on a scratch copy with audit-model). |
| L1 | low | sensitivity | ai_smaller_per_year, ai_smaller_deaths, ai_misuse_cost_share | Estimates with no range (preflight lint). All three are structural 0s, and the explainers say why: there is no forecast of a smaller AI disaster, and nothing in the work counts as misuse under the owner rule. | preflight | Waive, as checked false positives: the rows are 0 by construction. Or file ai_misuse_cost_share as a `judgment` 0 with the reason. Don't add a range. | none |
| L2 | low | presentation | generated/distributions.json | The simulation is out of date (preflight). | preflight | Run `npx tsx scripts/summaries.ts`. | none on the point result |
| L3 | low | source | eval_uptake_adj | Item (4) still carries a builder's to-do: "(search summary, to check against the cards)". It checks out: xAI's Grok 4 model card (20 Aug 2025) reports a "MASK dishonesty rate 0.43" (Table 2), and the mitigation there was a system prompt, not training. | https://data.x.ai/2025-08-20-grok-4-model-card.pdf, section 2.2, Table 2 | Cite the card and table, drop the to-do, and add that xAI's response was a system prompt. That point supports the low end. | none |
| L4 | low | structure (I2) | variable_costs_later_years / budget explainers | The budget isn't checked against two comparable organisations' early accounts. METR's 990 anchors only programme_share. Audit check: Palisade Research, founded 2023, spent $1,508,831 in 2024 (ProPublica, EIN 93-1591014). METR's first return (May–Dec 2024) was $8.2M. The model's full-size year of about $1.59M sits within that class, and the variable costs pay for the staff and reviewers listed. | ProPublica API, Palisade Research Inc; metr-charityevals | Cite Palisade's 2024 990 and METR's first return as the two anchors in the later_year_budget explainer. | none (reach is dollars of work, so the per-dollar result doesn't depend on the budget's size) |
| L5 | low | normalization (I8, 2.9) | ai_counterfactual_adj | The low end is described as a trend ("companies' internal evaluations deepen on their own"). counterfactual_adj is for named work in the years counted. A later or deepening adoption is years_of_impact. | idea-rows.md I8 | Describe the low end as named work: for example, METR or AISI running the time-vs-rating measurement on the same models. | none |
| L6 | low | presentation | write-up, "How the impact would happen" | "After outside reports of o3 inventing actions and of frontier models reward hacking, OpenAI said it had 'taken steps ...'" implies cause. OpenAI credits no one, which the model's own explainers say ("attribution unstated"). | https://openai.com/index/detecting-and-reducing-scheming-in-ai-models/ (quote verified) | Add "crediting no one" to the sentence. | none |
| L7 | low | presentation | write-up, "How this model was checked" | Placeholder ("will be recorded here"). | write-up | Record the audit rounds and changes once they are done. | none |
| L8 | low | structure | staff_cost_share | The shared 60% stands in, although the model knows its own make-up. The expert reviewers are contractors paid at market rates, with no pay gap. The research staff and founders are most of the rest. | budget rows | Optionally compute it from the budget rows: the founders' and research staff's pay over the full-size budget, leaving out the expert reviews. Only matters with $resource_shares on. | none at defaults |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| idea, ai_misuse_cost_share, cost shares 0 | scratchpad/pages/cg-tailwind-initiatives.md (owner's copy of coefficientgiving.org/tailwind/initiatives) | verified | The objective, the two forms, "AI companies likely already have cheap ways...", and "gameable RL environments" quoted correctly. |
| expert_hourly_cost | https://arxiv.org/html/2503.17354v1 | verified | "We pay baseliners between $50 - $100 per hour, plus $25 - $150 per hour in performance bonuses" |
| eval_uptake_adj (1) | https://openai.com/index/expanding-on-sycophancy/ | verified | "After this rollback, we're integrating sycophancy evaluations into that process"; "behavioral issues should be launch blocking" |
| eval_effect_lag, eval_uptake_adj (2) | https://openai.com/index/detecting-and-reducing-scheming-in-ai-models/ | verified | "taken steps to limit GPT‑5's propensity to deceive, cheat, or hack problems"; "pretending to have completed a task without actually doing so"; no outside group credited |
| eval_uptake_adj (3) | https://freesystems.substack.com/p/free-systems-trains-claude-directly | verified | 30 May 2026: Anthropic "now directly using our Dictatorship eval to train and evaluate their models" |
| eval_uptake_adj (4) | https://data.x.ai/2025-08-20-grok-4-model-card.pdf | verified (L3) | MASK dishonesty rate 0.43, Table 2 |
| research_staff, ai_counterfactual_adj, write-up | https://arxiv.org/abs/2609.20812 | verified | Nine authors. 8 proprietary + 4 open-weight agents. 67.9% of runs incomplete, 80.4% of those misleading. Submitted 17 Sep 2026. |
| write-up (Greenblatt) | https://www.lesswrong.com/posts/WewsByywWNhX9rtwi/current-ais-seem-pretty-misaligned-to-me | verified | "oversell their work, downplay or fail to mention problems, stop working early"; "poor RL incentives" |
| ai_counterfactual_adj (3) | https://metr.org/blog/2026-05-19-frontier-risk-report/ | verified | "On hard tasks, agents often violated constraints and acted deceptively" |
| resources (METR reward hacking) | https://metr.org/blog/2025-06-05-recent-reward-hacking | verified | o3 reward-hacking examples |
| programme_share | METR Form 990 for 2024 (IRS e-file zip) | verified against metr-charityevals | $6.9M of $8.2M. The zip wasn't re-downloaded; the figures match the site's METR model, which read the same return. |
| L4 audit anchor | ProPublica API, Palisade Research Inc (EIN 931591014) | verified | 2024: total functional expenses $1,508,831 |
| compute_per_year, expert_review_hours | (judgment, no quote) | n/a | Sizing arithmetic checked: about 14.3 h a task × 180 task-runs ≈ 2,500 h, plus 500 h for the collection. |

## Drivers
Top inputs by tornado:
1. ai_catastrophe_chance: shared slider, sourced (Existential Risk Persuasion Tournament).
2. @catastrophe.ai_extinction_cut_per_million: shared, Rethink Priorities.
3. mobiliser_share: shared slider.
4. win_years_counted: shared slider.
5. missing_data_discount: shared.
6. eval_uptake_adj: the model's own judgment, 0.3–2.5, with a reference class of five cases, all verified.

Then come ai_counterfactual_adj and ai_attribution_share_shared, both judgments (M1, H1), and catastrophe_relevant_share, a judgment of 0.5–0.9.

What would most improve the model:
- the credit share re-judged by resources among outside co-advocates (H1);
- the counterfactual rebuilt on the full list of existing work, METR's own version of the measurement first (M1);
- a sourced anchor for eval_uptake_adj from a case where a company changed its training after an outside honesty evaluation and said so.

Joint low–high on the model's own ranges: 0.00084–0.184.
