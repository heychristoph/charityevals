# Audit: continual-learning-evals-charityevals, round 4

Result: 5.340e-5 daly/$ = 0.05340 years of healthy life per 1,000 dollars (range 0.000–0.5797, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.4038 (×0.13). Verdict: pass.
Model-sha: dd22acff59215e7a556f8d0cdc4b6fb6627b1da4c2b2d174d3291290abef8d15
Rules: 0.10.1
Scope: a full round of the reworked idea model (`theoretical`, the owner's pitch): a small US team (lead, one build engineer in year 1, about 3 people at full size plus agents), five-year budget $2.83M (year 1 $475k, later years about $588k). No accounts exist; the programme is the source's own example. The staff-alumni family rule of 9 December 2026 is now in the model (result 0.0411 → 0.0534). I checked that the budget rebuilds from its rows (year 1: 2 × $175k + $45k + 0.5 × $160k = $475k; later years: ($220k fixed + $515k variable) × the shared 0.8 scale).
Preflight: pass (no blocking line). Two lows: generated/distributions.json out of date; a prose line types fb_staff_years_per_person as "2.5".
Previous round: round 3 had no open high or medium. Its lows: the "seven times" ratios (now about 7.3 on audit-model's results, 0.3919 against 0.0534, so the text holds again), the stray "memory" in the write-up (gone) and the stale simulation (still stale, finding 4).

## Routes (my own list, from the source's one-line pitch and impact-routes.md lenses)
| Route | Quick estimate | Status |
|---|---|---|
| Companies re-evaluate, roll back, write triggers into frameworks | about 4% of value | modelled |
| Misuse safeguards re-checked on hosted systems (fine-tunes, updates) | about 26% of value, at the misuse cut | modelled, own counterfactual 0.25 |
| Security institutes add post-release testing | under 1% | modelled inside uptake |
| Regulation requires re-testing after learning | about +5% | left out, under 10%, reason given |
| Everyday regressions, others reuse suites, information value | +5%, +4%, +3% | catch-all in `unmodelled_benefits_adj`, each under 10% |
| False assurance, Goodhart on suites | -3%, -1% | catch-all, netted |
| Speed-up of learning-in-weights; attack recipes | -4%, -2.5% | own harm rows |
| Misuse-only monitor version | about 7× | modelled as its own alternative idea, not added |
| Weight-level-only version, methods-only version, hub screening | each lower | ruled out with reasons that hold |
| Staff alumni | +30% (cap binds) | modelled by the family rule |
| Founders' and funders' alternatives | not subtracted | left out by rule (I5) |
No route of a fifth or more is in a catch-all or left out. No two routes count the same change twice: the company, institute and safeguard routes are one spending, one uptake judgment. The misuse-only version is the "easy version" and is modelled in full, with the conflict-of-interest paragraph in the write-up.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | comparability | `ai_misalignment_counterfactual_adj`, `ai_attribution_share_shared`, write-up "Is it true that nobody measures that drift?" | Competitor scan (Sep–Dec 2026): I found nothing launched in the window that does this work as a service or product. Closest items, all older or not services: Oxford Martin AIGI's blog "When AI Systems Learn During Deployment, Our Safety Evaluations Break" (Jan 2026) proposes the same measures (drift bounds with automatic re-evaluation triggers); arXiv 2606.15980 (Jun 2026) benchmarks how model updates make activation monitors stale; arXiv 2607.22157 (Jul 2026) studies learning from deployment feedback in frozen-weights agents; a Zenodo preprint on drift in continually learning systems. None is named in the counterfactual or credit rows. They are proposals and papers, which the 0.5 counterfactual and the 50% credit already stand for ("a framework, not a standing measurement"). | WebSearch, four queries, 9 Dec 2026 | Add the AIGI blog and 2606.15980 to the named work in the misalignment counterfactual's explainer and write-up item list; no value change. | none (about -3% if the counterfactual fell 0.5 → 0.45) |
| 2 | low | source | `eval_uptake_adj` | The AISI comparable has no URL in the source row, carries unfinished drafting text ("to check against the pages the two companies' posts"), and the title is not the page's (AISI's post is "How we're working with frontier AI developers to improve model security", aisi.gov.uk/blog/how-were-working-with-frontier-ai-developers-to-improve-model-security). The claim holds by the search summary (deep access, vulnerabilities found and fixed with Anthropic and OpenAI). The Anthropic postmortem quote is paraphrased inside quotation marks: the page says "These initial reports were difficult to distinguish from normal variation in user feedback". The postmortem also concerns infrastructure bugs, not learning drift. | fetch of the postmortem; search | Delete the unfinished clause, add the AISI URL as a second source, quote the postmortem exactly and say it is an analogy. | none |
| 3 | low | double-counting | `salary_sacrifice`, `donor_cost_share` | Staff are priced at the full fair rate (`salary_fair`), yet with the `$resource_shares` slider on, `salary_sacrifice` adds forgone pay (60% × 30%/70% of the whole budget, GPUs and agents included) on top. That charges the same pay twice. Default off, so the page's number is unaffected. | rows `staff_cost_share`, `salary_gap`; donor_cost_share 1.000 at defaults | Make `salary_sacrifice` 0 here (pay is already at the fair rate) or apply it to the salary part only. | none at defaults; about -17% with the slider on |
| 4 | low | presentation | generated/distributions.json; prose | Preflight: simulation out of date; `{{row:fb_staff_years_per_person}}` typed as "2.5" in prose. | preflight | Run `npx tsx scripts/summaries.ts` after the last edit; use the row token for 2.5. | none |
| 5 | low | presentation | `ai_attribution_share_shared` | Its explainer counts about $0.6M a year for the security institutes' "post-release testing" as a co-worker, while the counterfactual row says the institutes "test before release, not after". The two should agree: either the institutes do some post-release work (then a part of the counterfactual is lower) or the $0.6M is for their wider evaluation work. | explainers of the two rows | Reword the attribution row: "evaluation work that would extend to post-release testing". | within the row's 0.3–0.7 range (±15%) |

## Checks that came out clean
- **Success** (I4): one shared chance, direct form: `organisation_success` is the single event, `scale_share_if_running` the rest, `failure_money_share` 0; no second "may stay small" cut in reach or evidence. About a fifth of draws are zero, as the form requires.
- **Budget** (I2): rebuilds from typed rows. Salary $175k = BLS median $140,300 (May 2025, verified by search; the BLS page itself returned Access Denied to the fetch script) × 1.25. Range 2–6 work-plan people against Palisade's $1.5M and Redwood's $2.9M (2024 990s, verified in round 1). Agents at $2/$10 per million tokens (Claude Sonnet 5.5 pricing page, verified), GPU $4.69 (Lambda on-demand H100 SXM, verified in the page's table).
- **Owner's conflict of interest**: the planning assumptions (automated harness, agent share) are in ranges (0.3–0.9; review 0.1–0.6) with the role-by-role arithmetic shown; no favourable point value found. Founder time is counted at fair pay, agent runs at list price (no donated credits assumed), review and a graded sample are costs. The write-up tabulates owner assumptions against evidenced ones, and the model's own alternative (the monitor, 7.3×) is shown rather than hidden. Uptake 0.9 is a stated judgment with two named comparables and a range 0.25–2.5. Because the result is a value per dollar of work, the budget assumptions barely move it (they change the wait, the closing-cost share and the donor share).
- **Staff alumni**: rule applied as adopted. Counterfactual uplift only (`fb_staff_share_working` 0.10, 0.03–0.25); the later work itself is the next employer's; valued at this model's own mix (`ai_deaths_per_million`, not the field's); capped at `alumni_cap_share` 0.3 of the other routes' value (`alumni_cap_k` scales its credit); only the mobiliser share, the missing-data step and the success step apply (`fb_evidence_adj` 1, `fb_counterfactual_adj` 1 with the uplift already the counterfactual, `fb_attribution_share_shared` 1): no double cut. People are counted from the model's team (human FTE, years in job 2.5, running scale), not from `cost_per_work_year`, as the rule asks for models that type their own pay. The cap binds (alumni value 3.2× the other routes), so the route adds exactly 30%: 0.0411 → 0.0534, the alumni 23% of the new result, matching the route's note. The route's size is set by the cap, which the write-up says.
- **Double counting**: misuse share is a share of the same spending at its own cut, its counterfactual and deployment share weighted by value (`ai_counterfactual_adj`); open-weight refusal drift and per-user memory are at the misalignment cut, not both. The crowding sits in the counterfactual only, not again in credit. Side-effect rows are tagged `side_effect` with ranges.
- **MECE with neighbours**: the monitor idea names this one as an alternative (not additive) in routes and gaps on both sides; other drift-related idea models (agent-reputation-layer, ai-worm-monitoring, social-manipulation-evals) measure different things.
- **Units and signs**: deaths by age band × `$life_value_multiplier`, future years at the shared discounted count, every wait discounted at `$discount_rate`; harms negative.
- **Plausibility**: 0.053 is 0.13 of the cause median, inside 10×; the range 0–0.58 and 20% zero are as the form predicts; the spread over a thousandfold on its own ranges is stated in the summary.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `salary_fair` | https://www.bls.gov/ooh/computer-and-information-technology/computer-and-information-research-scientists.htm | verified (by search; fetch denied) | $140,300 May 2025; May 2024 was $140,910. |
| `gpu_price` | https://lambda.com/pricing | verified | $4.69 per GPU-hour in the H100 on-demand table. |
| `agent_cost_per_agent_year`, `queries_per_year` | https://platform.claude.com/docs/en/about-claude/pricing | verified | Sonnet 5.5 $2 / $10 per MTok. |
| `eval_uptake_adj` (2) | https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues | partly | Same facts, quote not verbatim (finding 2). |
| `eval_uptake_adj` (1) | AISI blog (URL not in the row) | verified by search summary | Finding 2. |
| `work_plan_fte` | Palisade, Redwood Form 990s | verified in round 1 | Not re-fetched. |

## Drivers
1. `ai_catastrophe_chance` (shared slider): 0.0041–0.534.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared, Rethink placeholder): 0.0126–0.462.
3. `mobiliser_share` (shared): 0.0089–0.178.
4. `win_years_counted` (shared judgment): 0.0115–0.163.
5. `eval_uptake_adj` (judgment, 0.25–2.5): 0.0148–0.148, no counted reference class.
What would most improve the model: a counted reference class for uptake (how often outside evaluations have entered companies' frameworks), and the two shared cuts on better anchors than a placeholder.
