### Summary

This is an idea, not a charity: no one runs it yet. charityevals' owner proposes an "open AI grant evaluator": an open, stress-tested AI scorer that speeds up grantmakers across cause areas, with its failure modes published. This model fills it in, as our version, as the nonprofit programme a donor's dollar would pay for: a small team that runs an AI scorer giving reviewers a first read of the applications to high-impact grantmakers' open rounds, tests it in the open against reviewers' scores and planted applications, and publishes how it fails. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} in 90% of the simulation's draws, so the result is mostly uncertainty. About {{row:decisions_route_share}} of it comes from better grants chosen, and most of the rest from applicants' time saved. The money it would read is mostly catastrophic-risk grantmakers' (the Survival and Flourishing Fund, Coefficient Giving's AI-safety calls, the Long-Term Future Fund), so it is valued at that cause's charities on this site. Today's AI scores agree with individual reviewers less than reviewers agree with each other, so a changed decision gains little and may gain nothing; and grant-software companies and grantmakers' own AI (the largest fund is building its own) would do much of this anyway.

**A conflict of interest**: the idea is the owner's, the scorer it would build on is his own project (Autograntor), and it would run on his site, charityevals, which also publishes this model. The model is therefore built to be read critically: it counts only what an open, non-profit scorer adds beyond the commercial tools and grantmakers' own AI that would exist anyway, the owner's scorer as a product among them; it nets out the decisions it would change for the worse; it counts the harms (gaming, homogenised portfolios, over-reliance); and it reads the same shared figures as every model of money put to better use (the value of where the money goes, the mobiliser's share, the missing-data discount, the success chance of a new organisation). Its own judgments are charityevals' about an idea from the site's owner in a field of the owner's own project.

**Conditions of the modelled version.** The model describes a non-profit that is independent of the owner's product, and holds only on these conditions: the charity owns its scorer, code and test data and releases them under an open licence; it pays no licence fees and buys no data or services from the owner's company (or the owner); its donor-funded tests and planted applications reach Autograntor only as far as they are published to everyone; and the owner is not on its board. If these don't hold, the model overstates the charity: licence fees or purchases from the owner's company are a cost that buys nothing a free licence wouldn't, so the result falls by their share of the budget; tests paid for by donors that improve a commercial product are a private benefit to the owner, which the model counts as no good; and with the owner on the board the published failure modes, the part that justifies a non-profit at all, lose the independence that makes funders trust them. A donor should then treat this model as not describing that charity.

### What the idea is

The owner's pitch, on the [Ideas page](https://charityevals.org/ideas) (December 2026), is one sentence with no public write-up.

**The programme modelled (ours).**

- **The scorer.** Applications to a grantmaker's open round are read by several AI models against the funder's own criteria; reviewers get a ranked first read, a summary and the reasons, and decide as before. Nothing is decided by the scorer alone.
- **The tests, in the open.** Experienced reviewers grade samples blind, so the scorer's ranks can be compared with theirs; planted and adversarial applications probe gaming; funded grants' outcomes are followed up. Each failure found is published with the code.
- **Who it serves.** High-impact grantmakers' open rounds, about {{row:open_round_grants_per_year}} a year, the sum of the named funds: the [Survival and Flourishing Fund](https://survivalandflourishing.fund/) (about $50M a year: $34.92M in 2025, $63.64M expected in its 2026 main round), Coefficient Giving's requests for proposals (its 2025 technical AI-safety call planned about [$40M](https://www.lesswrong.com/posts/wbJxRNxuezvsGFEWv/open-philanthropy-technical-ai-safety-rfp-usd40m-available)), the Long-Term Future Fund (about $10M a year, [about 70 to 90 applications a month](https://www.lesswrong.com/posts/JjLExgd7YKEFf4M4D/long-term-future-fund-april-2023-grant-recommendations) in 2022 and 2023), the [EA Animal Welfare Fund](https://funds.effectivealtruism.org/payouts/april-to-june-2025-animal-welfare-fund-grants) (about $1.35M approved a quarter), Animal Charity Evaluators' Movement Grants, the [EA Infrastructure Fund](https://funds.effectivealtruism.org/payouts/march-2024-ea-infrastructure-fund-grant-recommendations) (about $2M a year: $1.39M paid out in 9.5 months to March 2024) and [Manifund](https://manifund.org/about) (about $4M a year, mostly AI safety: $18.2M to projects since early 2023). About nine tenths of it is catastrophic-risk money. About {{row:adoption_share}} of it passes through the scorer at full size: one or two mid-sized funds is the likely case.
- **Team.** Two founders build and test the scorer in the first year; later years add the shared fixed costs, AI compute, the stress tests and the work of fitting it into grantmakers' systems under data-sharing agreements.

**What the evidence says.** In the largest test so far, the best model's ranks agreed with the average reviewer's at a rank correlation of 0.26 and with panels at 0.17, and its scores correlated 0.19 with individual reviewers, below the 0.24 between reviewers themselves ([Thelwall et al., 2026](https://arxiv.org/abs/2609.25327)): a first read slightly weaker than one more reviewer. Reviewers themselves agree little: 43 reviewers scoring the same 25 funded NIH applications showed no agreement on their quality ([Pier et al., 2018](https://www.pnas.org/doi/10.1073/pnas.1714379115)). One large research funder, the "la Caixa" Foundation, now uses AI to screen out the least mature proposals in one call of its biomedical programme, about three years after a pilot, with two people reading each rejection; extending it to other programmes is "an ongoing effort" ([Carbonell Cortés et al., 2024](https://www.cambridge.org/core/product/D17CC86C884D4F9E3A6DD9ABF3F4605E/core-reader)). Applying and reviewing research grants cost about 13% of a grant's value, 89% of it borne by applicants ([Pollitt et al., 2026](https://f1000research.com/articles/15-534)); high-impact funds' shorter applications cost less.

**Where the work would happen anyway.** Much of it:

1. grant platforms already sell AI scoring of applications against a funder's criteria ([Karma](https://www.karmahq.org/blog/karma-ships-may-edition), for one);
2. a grantmaker can prompt a frontier model with its criteria itself;
3. the largest fund in the market builds its own: the Survival and Flourishing Fund's organiser is "growing their team to support the continued development and scaling of the grant evaluation software";
4. the owner's own scorer would exist as a product with or without a charity.

What only an open, non-profit scorer adds is the public testing and published failure modes that would let a careful funder trust a first read, and use by funds too small to buy or build one. The model counts that share separately at funds that build their own tooling and at smaller ones, weighted by the money it would score (mostly smaller funds'): {{row:scorer_counterfactual_adj}} in all, the steepest discount in it.

Two nearby ideas on this site are counted separately and not repeated here: [faster grant review by AI-first rule reform](/ai-first-faster-grant-review) counts federal research grants (NIH) through changes to the rules on applying, other money by another mechanism; and [charityevals](/charityevals) itself counts donors, founders and charities it informs, with no route through grantmakers' scoring.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates):

| Route | Decision | Share of the total | Why |
|---|---|---|---|
| Grantmakers fund a better set of applications after the scorer's first read | modelled | 39% | the pitch's aim, net of changes for the worse |
| Applicants waste less time on applications that would fail | modelled | 28% | applicants bear most of a round's cost |
| Reviewers' time freed goes into better grantmaking | modelled | 4% | the funders' share of the cost is small |
| Other funders use its code and published tests | in a catch-all | 8.5% | +12%; their grants count for less per dollar |
| Faster decisions: grantees get their money sooner | left out | 3.5% | about +5% (0 to +20%) by a quick estimate; no source sizes what waiting costs a grantee |
| Applicants improve their projects from the scorer's feedback | left out | 2% | about +3% (0 to +10%) by a quick estimate; partly offsets gaming |
| Harm: unusual proposals scored down, funders converge on one view | in a catch-all | 6.4% | −9% |
| Harm: applicants write for the scorer | in a catch-all | 5% | −7% |
| Harm: reviewers trust the scorer too much | in a catch-all | 2.8% | −4% |
| Harm: confidential applications exposed to AI providers or leaked | in a catch-all | 1.1% | −1.5%; hazardous rounds kept off the scorer |
| Funders move money between causes by its scores | ruled out | 0 | a scorer within a round's criteria doesn't set cause budgets |
| Version: sell the owner's scorer to grantmakers | ruled out | — | a company's business that would happen anyway, and a conflict |
| Version: a scorer for all philanthropy and public research funding | ruled out | — | mainstream grants count for far less per dollar, commercial tools serve them, and the homogenisation harm grows |
| Version: the scorer decides without people | ruled out | — | with agreement this weak it would gain nothing and do the harms in full |
| Version: an applicant-facing feedback tool only | ruled out | — | changes no funder's decisions; about half the result per dollar by a quick estimate |

Shares are each route's absolute size over the sum of all routes' absolute sizes, from the model's own figures at their best guesses; the harms together are about a sixth of the total.

**The version modelled.** An open scorer for high-impact grantmakers' open rounds, used as a first read beside human review: the part of the pitch a donation can pay for, without paying for the owner's product.

**Counting each change once.** A changed decision and better grantmaking with the time freed are different parts of the same money: the first counts only decisions the first read changes outright, the second only the time it frees. A changed decision swaps one applicant to a high-impact fund for another near the same bar, so it counts as a small part, {{row:decision_gain_share}}, of the gap between a top charity's dollar and an ordinary one, net of the changes that go the wrong way: a first read slightly weaker than one reviewer, added to a panel near the bar, picks the better application only about 55% of the time.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of a new charity; later years the shared fixed costs plus about {{row:compute_per_year}} of AI compute, {{row:stress_tests_per_year}} of stress tests and {{row:partnerships_per_year}} of work with grantmakers a year, growing into full size at the shared rate. That is about {{row:cost_total}} in all.
- **Money scored**: {{row:open_round_grants_per_year}} a year in open rounds × {{row:adoption_share}} passing through the scorer, over years two to five: about {{row:grants_scored}}.
- **Better grants**: {{row:decision_changed_share}} of that money goes to a different application, each change worth {{row:decision_gain_share}} of the gap: {{row:decisions_informed_money}} counted as fully shifted, after the counterfactual and the wait.
- **Reviewers' time**: the funders' share of a round's cost ({{row:application_cost_share}} of the grants, {{row:applicant_cost_share}} of it borne by applicants), times {{row:review_time_saved_share}} saved and {{row:freed_to_grants_share}} of that becoming better grantmaking: {{row:review_time_informed_money}}.
- **Applicants' time**: the applicants' share of the cost times {{row:applicant_time_saved_share}} saved: {{row:applicant_time_informed_money}}.
- **Effect**: money put to better use is valued through the site's shared rows, at the gain of a high-impact dollar over an ordinary donor's ({{row:shifted_dollar_value}} units of value a dollar, at the mobiliser's share), with the scored money at its market's own split by cause (about nine tenths catastrophic risk, a twentieth animal welfare, each at the charities the site ranks; a fiftieth meta rounds at Giving What We Can donors' high-impact mix), live.
- **Adjustments**: the counterfactual ({{row:scorer_counterfactual_adj}}) inside each route; the site's missing-data discount, since nothing is measured yet.
- **Success**: the shared chance that a new organisation succeeds ({{row:organisation_success}}), with the meta models' success step ({{row:success_adj}}): one that fails still scores some rounds before it stops.
- **Harms and other good**: other funders' use of its tests {{row:failure_modes_side_effect}}; applicants writing for the scorer {{row:gaming_harm_side_effect}}; unusual proposals scored down and funders converging {{row:homogenisation_harm_side_effect}}; over-reliance {{row:reliance_harm_side_effect}}; confidential applications exposed {{row:confidentiality_harm_side_effect}}.

### What drives the result

- how much open-round money passes through it (its uptake);
- the value of a catastrophic-risk dollar on this site, since about nine tenths of the market is catastrophic-risk money and that slice carries most of the value (the small meta slice, valued at Giving What We Can donors' mix, adds about a fifth by a quick estimate), and the mobiliser's share (shared);
- how much of the work commercial tools and grantmakers' own AI would do anyway;
- how much a changed decision gains, net of the wrong-way changes.

### Biggest uncertainties

- **Whether its picks are better at all.** Its ranks agree weakly with reviewers', and reviewers disagree with each other; no study follows AI-favoured grants to their outcomes. A scorer no better than chance gains nothing from changed decisions, and the harms remain.
- **Uptake.** Grantmakers guard confidential applications and their own judgment; one or two mid-sized funds adopting it is the likely case.
- **The commercial counterfactual.** AI scoring is a product category already; what an open version adds may shrink as funders build their own.
- **The owner's conflict of interest**, above: the scorer is the owner's project and runs on the owner's site; this model counts the product's own sales as work that would happen anyway, and holds only if the charity pays the owner's company nothing and the owner is off its board.

### What isn't modelled

- Faster decisions as calendar time (about +5% by a quick estimate): no source sizes what a grantee loses by waiting.
- Applicants improving their projects from the scorer's feedback (about +3% by a quick estimate).
- Use beyond high-impact funds, and the harms: judged shares of the value, not modelled chains.
- Grants and time changed after the five years counted: left out, by the shared rule for ideas.
- Where grantmakers' money goes: the market's split by cause is a judgment from the funds' own giving; the meta rounds (the EA Infrastructure Fund) are valued at Giving What We Can donors' high-impact mix as a stand-in for where meta money ends up, Manifund's mostly AI-safety rounds count as catastrophic-risk money, and there is no global-health slice because no global-health open round with a sourced size was found.
- The owner's scorer already built: spent before the gift, and free to the charity on the conditions above.

### How this model was checked

Built with the site's idea recipe on the policy-research-meta template (its shared rows for money put to better use) and checked by the mechanical preflight, then audited: two rounds by the building agent in separate passes, then a first independent audit (round 3).

- **Round 1** (0 high, 2 medium, 2 low). Medium: a missed harm (confidential applications, some with hazardous ideas, sent to AI providers), now a side-effect row; the cost of applying taken at a research-council survey's 13% though high-impact funds' applications are shorter, now 8% (3% to 15%). Lows: a fund's application count cited from a summary rather than its own post, now its post's figure; the commercial tool's page moved and is now quoted.
- **Round 2** (pass): each medium resolved; nothing new.
- **Round 3, the first independent audit** (1 high, 8 medium, 4 low). High: the scored money was valued at Giving What We Can donors' split (two thirds global health), though the scorer's market is almost all catastrophic-risk rounds; it is now valued at the market's own split, from the funds' giving (about five sixths catastrophic risk). Mediums: the decision gain re-derived from the scorer's 0.19 correlation with reviewers against reviewers' 0.24 with each other (0.10 to 0.05, from 0); the market summed from the named funds (about $120M a year, not $200M); the counterfactual split between funds that build their own tooling (the Survival and Flourishing Fund) and smaller funds; the conditions under which the conflict of interest leaves the model standing (no licence fees or purchases from the owner's company, the owner off the board) stated; route shares recomputed from the model's own figures (the harms are about a sixth of the total, not a twentieth); explainers copied from another model rewritten; the story's figure no longer claims the missing-data step; the "la Caixa" reference corrected to one call. Lows: the nearby ideas named, a missed route (applicants improving projects) added as left out, this section, and the simulation rerun. Together these moved the result from about 0.11 to under a tenth of that, mostly from the cause split.
- **Round 4, the second independent audit** (1 medium, 3 low). Medium: the "other" tenth of the market (meta and mixed rounds) was valued at GiveWell's Top Charities, the highest-valued cause, and carried about two thirds of the result, with an unsourced size. It is now split by what its funds give to: the EA Infrastructure Fund's rounds (about $2M a year, from its payout report) at Giving What We Can donors' high-impact mix, as other meta money on the site; Manifund's mostly AI-safety rounds (about $4M a year, from its own totals) moved into the catastrophic-risk slice; no global-health slice, since no global-health open round with a sourced size was found. The money's value and the displaced grants use the same weights. The result fell by about three fifths. Lows: the animal-welfare rounds' unverified ACE total dropped (the grant count is kept), the own-tooling share now said to be an expectation across adoption cases, and whether the model belongs under catastrophic risk (about nine tenths of the money it reads is catastrophic-risk money) was left to the owner, who on 9 December 2026 moved it there (no change to the result).

### Sources

- charityevals, [Ideas page](https://charityevals.org/ideas): the owner's pitch (December 2026).
- Thelwall et al., [Scoring Grant Applications with Large Language Models](https://arxiv.org/abs/2609.25327) (arXiv, 2026).
- Pier et al., [Low agreement among reviewers evaluating the same NIH grant applications](https://www.pnas.org/doi/10.1073/pnas.1714379115) (PNAS, 2018).
- Carbonell Cortés et al., [AI-assisted prescreening of biomedical research proposals: the pilot case of "la Caixa" Foundation](https://www.cambridge.org/core/product/D17CC86C884D4F9E3A6DD9ABF3F4605E/core-reader) (Data & Policy, 2024); [news report on its use](https://completeaitraining.com/news/spanish-research-fund-uses-ai-to-screen-out-grant-proposals/) (2025).
- Pollitt, Taylor, Sreenan and Grant, [The costs and benefits of research grant funding peer review](https://f1000research.com/articles/15-534) (F1000Research, 2026).
- [Survival and Flourishing Fund](https://survivalandflourishing.fund/); EA Funds, [Animal Welfare Fund grants, April to June 2025](https://funds.effectivealtruism.org/payouts/april-to-june-2025-animal-welfare-fund-grants); Animal Charity Evaluators, [2025 Year in Review](https://animalcharityevaluators.org/blog/2025-ace-year-in-review); Open Philanthropy (now Coefficient Giving), [Technical AI safety RFP](https://www.lesswrong.com/posts/wbJxRNxuezvsGFEWv/open-philanthropy-technical-ai-safety-rfp-usd40m-available) (2025); Long-Term Future Fund, [April 2023 grant recommendations](https://www.lesswrong.com/posts/JjLExgd7YKEFf4M4D/long-term-future-fund-april-2023-grant-recommendations); EA Funds, [EA Infrastructure Fund grant recommendations, March 2024](https://funds.effectivealtruism.org/payouts/march-2024-ea-infrastructure-fund-grant-recommendations); [Manifund, about](https://manifund.org/about).
- Karma, [Karma ships: May edition](https://www.karmahq.org/blog/karma-ships-may-edition).
