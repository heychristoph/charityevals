### Summary

This is an idea, not a charity: no one runs it yet. The site's owner proposes it in his list of AI safety project ideas: "Steelman safety through open-source diversity: a society of many imperfect agents checking each other is more resilient than one misaligned monopoly. This is a rigorous, missing case for pluralism as a safety strategy, tested on correlated failures across models." This model takes it as one programme. A small US research group measures how far AI models from different developers fail together, tests whether checking one model with others catches what same-family checks miss, and publishes when pluralism helps and when it hurts. Counting a dollar as part of the new charity's first five years' budget, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per $1,000**, from {{low}} to {{high}} on the model's ranges. The result is near zero and could be negative. The good of better cross-checks is set against a harm: a case for open-source diversity would be cited for releasing ever more capable open models, whose safeguards anyone can remove, and that raises the risk of misuse. How much the research moves open-model policy decides the sign, and no study measures it.

### What the idea is

The pitch is one line, with no write-up behind it. Its premise is testable:

- **Failures are correlated.** Across more than 350 models, Kim, Garg, Peng and Garg ([ICML 2025](https://arxiv.org/abs/2506.07962)) found that when two models both err they agree about 60% of the time on one leaderboard, and that "larger and more accurate models have highly correlated errors, even with distinct architectures and providers". Model judges inflated the scores of models from their own provider. If failures are correlated, a society of models checking each other may catch less than it seems.
- **Monoculture can hurt.** When every decision-maker uses the same algorithm, shared errors can lower welfare even if the algorithm is more accurate ([Kleinberg and Raghavan, 2021](https://www.pnas.org/doi/10.1073/pnas.2018340118)).
- **Many agents bring their own risks.** The Cooperative AI Foundation's report ([Hammond et al., 2025](https://arxiv.org/abs/2502.14143)) maps miscoordination, conflict and collusion among many AI agents.
- **Open weights carry misuse risk.** Safeguards on a released model can be removed by anyone with its weights ([Seger et al., GovAI, 2023](https://arxiv.org/abs/2311.09227)); jailbreaks found on open models have transferred to closed ones ([Zou et al., 2023](https://arxiv.org/abs/2307.15043)).

**The programme modelled.** The pitch asks for a case "tested on correlated failures", so this model takes the tested research, not advocacy for open weights. A US research group of two founders and, at full size, about {{row:research_staff}} research staff:

1. extends measures of correlated errors from benchmark answers to safety failures: which jailbreaks transfer across developers, and whether models of different families misbehave on the same agent tasks;
2. runs experiments where models from other developers monitor or judge a model, against same-family checks;
3. writes the case, with when pluralism helps and when it hurts, the misuse cost of open weights included;
4. publishes rates rather than working jailbreaks.

**Is the case missing?** Mostly. No one was found making and testing a safety case for pluralism on correlated failures. Nearby work: Kim et al. measure correlated errors and may continue; the Cooperative AI Foundation maps multi-agent risks; AI control research (Redwood Research) studies checking an untrusted model with a trusted one; writing on monoculture and on open-source risk sets out parts of the argument. The model counts {{row:ai_counterfactual_adj}} of the work as the charity's own and shares the credit with these groups by what each spends on it (our estimates, about $1 million a year against the charity's {{row:later_year_budget}}), a share of {{row:ai_attribution_share_shared}}.

**Conflict of interest.** The idea comes from the site's owner, so it was modelled critically: the harm route was searched as hard as the good, and each figure is a best guess with its range.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Companies and deployers check models with models from other developers, catching what same-family checks miss | modelled | 5% | the pitch's "many imperfect agents checking each other"; misalignment cut |
| Safeguards built from several model families catch jailbreaks that transfer | modelled | 5% | a small share of the work at the misuse cut |
| A stronger case for releasing capable open models, raising the risk of misuse | modelled (harm) | 7% | its own harm row at the misuse cut; it takes back most of the good |
| A case against one developer dominating (power concentration short of catastrophe) | in a catch-all | under 1% | the pitch's "one misaligned monopoly"; small effect on market structure |
| Everyday shared failures found; learning when diversity does not help | in a catch-all | under 1% | in the benefits share |
| Multi-agent risks played down; transferable jailbreaks published | in a catch-all | under 1% | in the hazard share |
| Racing between more frontier developers | in a catch-all | under 1% | in the speed-up share |
| False comfort that many models checking each other are safe | in a catch-all | under 1% | netted in the benefits share |
| Version: a case for open-source as such | ruled out | — | negative by a quick estimate; the pitch asks for a tested case |
| Version: measurement only | ruled out | — | less harm and less uptake; academics already measure correlated errors |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | 80% | about +2,000% of the near-zero net result by a quick estimate, but no charity model of an AI-safety research organisation counts staff alumni, so it waits for a family rule (template proposal 2026-12-03-catastrophic-risk-staff-alumni) |

**The version modelled.** Tested research on pluralism, as the pitch asks. A plain case for open weights would carry the misuse harm with little of the oversight gain.

**Counting each change once, and the ceiling.** The oversight route takes the misalignment cut on most of the spending; the safeguard route is a share of the same spending at the misuse cut, not added on top; the harm is valued at the misuse cut through the same adjustments as the good. The sum is a vanishing share of the risk at stake.

**The harm, in plain words.** A typical dollar of work against misuse cuts far more of the risk of a survivable catastrophe than a typical dollar against misalignment. So if a small part of the research's influence, {{row:proliferation_push_share}}, works like misuse-prevention run in reverse, by strengthening the case for releasing the weights of ever more capable models, it takes back {{row:proliferation_harm_share}} of the modelled value. At {{high:proliferation_push_share}}, the high end, the result turns negative; at zero, it is a few times larger. The pitch is framed as a case for open-source diversity, and open-weight developers and their advocates would cite it in exactly that debate. Against that, a test that finds failures correlated across developers would weaken the case, and diversity need not mean open weights.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years, the site's shared span for ideas. Year one is {{row:budget_year_1}}: the shared first-year budget of a new charity plus part of a research work-year at the shared cost of such work. A full-size later year adds the research staff at that cost and about {{row:compute_per_year}} for model access and compute to the shared fixed costs. Years two to five grow into that size at the shared rate: about {{row:cost_total}} in all.
- **Reach**: the family's reach for field work is the money spent on it. A running new charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average: {{row:ai_work_dollars}}.
- **Effect**: each dollar is valued as a typical small AI safety project's cut in the risk of an AI catastrophe (Rethink Priorities' cross-cause model, its chance of backfiring included, on the shared forecasts): {{row:ai_misuse_cost_share}} of it at the misuse cut (jailbreak transfer and safeguards), the rest at the misalignment cut.
- **Years**: each cut counts for the site's standard years, starting about {{row:ai_years_until_effect}} years after the gift: the average wait until a dollar is spent plus about {{row:eval_effect_lag}} years from a finding to a change. Both waits are discounted.
- **Adjustments**: the share of the work that bears on catastrophes, {{row:catastrophe_relevant_share}}; uptake against a typical project, {{row:research_uptake_adj}}; the share no one else would do, {{row:ai_counterfactual_adj}}; the charity's share of the credit, {{row:ai_attribution_share_shared}}; the mobiliser's share; the site's missing-data discount.
- **Success**: the charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale; the success step is {{row:success_adj}}.
- **Side effects**: {{row:proliferation_harm_share}} for a stronger case for releasing capable open models (above); a net {{row:unmodelled_benefits_adj}} for everyday failures found, learning when diversity does not help and a case against one developer dominating, less false comfort; {{row:speedup_harm_share}} for racing; {{row:hazard_harm_share}} for multi-agent risks played down and transferable jailbreaks published.

### What drives the result

- the typical cuts in the risk per dollar, misalignment and misuse (shared): because the good and the harm sit at different cuts, a larger misuse cut makes the result more negative;
- how much the research is used to argue for releasing capable open models ({{row:proliferation_push_share}}, from {{low:proliferation_push_share}} to {{high:proliferation_push_share}}), which sets the sign;
- the share of the work aimed at jailbreaks and misuse safeguards ({{row:ai_misuse_cost_share}}, from {{low:ai_misuse_cost_share}} to {{high:ai_misuse_cost_share}});
- the chance of an AI catastrophe and the years a cut counts (shared);
- uptake against a typical project ({{row:research_uptake_adj}}, from {{low:research_uptake_adj}} to {{high:research_uptake_adj}}).

About one draw in five of the simulation is zero, where the new charity closes, and more are below zero, where the harm outweighs the good.

### Biggest uncertainties

- **The sign.** The good of better cross-checks and the harm of a stronger case for open weights are of similar size at the best guesses. No study measures how a paper moves open-model policy.
- **What the test finds.** If failures are highly correlated across developers, as Kim et al. found for the largest models, the research would show that pluralism buys less safety than hoped. That is useful, and it would shrink the harm, but it is not the case the pitch expects.
- **A conclusion stated first.** The pitch frames the answer ("is more resilient"). A case written to support it would be discounted by the companies and officials it hopes to move; a test that could come out either way is worth more.
- **Whether anyone acts on it.** Companies rarely use other developers' models to check their own.
- **The shared forecasts.** The chance of an AI catastrophe and a typical project's cuts span about a hundredfold, and move every catastrophic-risk model alike.

### What isn't modelled

- **Power concentration short of catastrophe** and **everyday shared failures**: in the benefits share.
- **Multi-agent risks, published jailbreaks, racing and false comfort**: in the harm and benefits shares.
- **Founders' and funders' alternatives**: not subtracted, as for every charity on the site.
- **Staff who go on to other AI-safety jobs** (about +2,000% of the near-zero result by a quick estimate): left out, because no charity model of an AI-safety research organisation counts them yet; a template proposal would count them in every model of the family at once.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template plus the idea rows, with one harm row added for the misuse risk of open weights. The builder did the research, without a separate research subagent, as this run could not start one. Preflight passes. The independent audit by a separate reviewer has not been run yet.

### Sources

- The owner's list of AI safety project ideas, on the [Ideas page](https://charityevals.org/ideas) (2026). The idea.
- Kim, Garg, Peng and Garg, [Correlated Errors in Large Language Models](https://arxiv.org/abs/2506.07962) (ICML 2025). The correlated failures the research would extend.
- Hammond et al., [Multi-Agent Risks from Advanced AI](https://arxiv.org/abs/2502.14143) (Cooperative AI Foundation, 2025). The risks many agents add.
- Kleinberg and Raghavan, [Algorithmic monoculture and social welfare](https://www.pnas.org/doi/10.1073/pnas.2018340118) (PNAS, 2021). The monoculture argument.
- Seger et al., [Open-Sourcing Highly Capable Foundation Models](https://arxiv.org/abs/2311.09227) (GovAI, 2023); Zou et al., [Universal and Transferable Adversarial Attacks on Aligned Language Models](https://arxiv.org/abs/2307.15043) (2023). The misuse side.
- Karger et al. (2023), [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf), and Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public/blob/main/ccm/interventions/intervention_definitions/xrisk_interventions.py). The shared forecasts and the typical cuts per dollar.
- Palisade Research's Form 990 for 2024 ([ProPublica](https://projects.propublica.org/nonprofits/organizations/931591014)). The size of young AI safety nonprofits.
