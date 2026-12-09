### Summary

This is an idea, not a charity: no one runs it yet. charityevals' owner proposes a free, mostly automated AI coach for AI-safety organisations' staff, built on his company's product, DoneThat (a work-tracking app with an AI coach called Don), with light human support. He builds it in about {{row:build_months}} months, then it is field-tested with fractional uplift consultants. Measurement is internal automated feedback only: there is no measurement researcher and no published trial. This model fills the plan in as the nonprofit programme a donor's dollar would pay for. Counting a dollar as part of the new charity's first five years, about {{row:cost_total}} in all, it comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} in 90% of the simulation's draws, so the result is mostly uncertainty. Nearly all of the value is the extra safety work the coaching causes, valued as typical AI-safety work at the field's mix, after steep discounts for self-reported speed-ups that trials don't bear out, for the adoption people would reach on their own and for the coach's dropout.

**A conflict of interest, and the safeguards the model holds under.** The idea is the owner's and the tool is his company's product. The model is built to be read critically and holds only if all five safeguards do:

1. **No fees.** The charity pays nothing to the owner's company, and no revenue from the organisations it serves (subscriptions, later conversions to paid plans, data) goes to it. The licences are donated, counted as an in-kind cost at list price, so the figure is not flattered by a free input.
2. **An independent board majority**, with the owner a minority member or an adviser, not the chair.
3. **Third-party evaluation**: the field test is run and read by fractional consultants who are not employed by his company, and any figure about the coach's effect comes from them.
4. **Organisations' data stays with the organisation**: DoneThat processes activity on the person's own computer and only a structured result leaves it; the charity keeps no pooled store of time-use records.
5. **The figures here are ours, not his**: the owner's planning assumptions are labelled below, and each has the evidence we found beside it, with his figure inside the range.

If these don't hold, the model overstates the charity: licences become revenue to his company, evidence about a product its maker built is worth less, and published figures become marketing. A donor should then treat this model as not describing that charity.

### What the idea is

The owner's pitch, on the [Ideas page](https://charityevals.org/ideas) (changed on 8 December 2026 and again on 9 December 2026), is that the same consented work data can both measure how much AI speeds up safety researchers and drive that speed-up by finding opportunities and guiding people through them. The 9 December plan keeps the second part and drops the first as a research programme.

**The programme modelled (ours, from the owner's plan).**

- **The product and the build.** The owner builds the coaching product in about {{row:build_months}} months (his own time, counted at fair value, about {{row:build_in_kind}}); the coach is DoneThat's, which already exists as a commercial product at $8 a month a seat for the plan with the coach ([pricing page](https://donethat.ai/pricing); it lists no nonprofit price).
- **Delivery.** Mostly automated: the coach nudges people toward where their time should go and where AI could help. Light human support (about {{row:support_fte_per_user}} of a person for each user) answers questions and checks in with organisations that stall.
- **Reach.** Limited by take-up, not cost. The field is about {{row:field_people}} full-time people in about 120 organisations ([McAleese, 2025](https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025)); {{row:uptake_share}} of them try the coach within the five years and {{row:sustained_share}} of those keep using it, so about {{row:fb_people}} people change how they work. Adding an organisation costs about {{row:cost_per_added_org}} a year (licences and support for its users), so the earlier cap of about 12 organisations a year is gone.
- **Field test.** Fractional uplift consultants (about {{row:field_test_cost_year}} a year) run the coaching with the first organisations and report what works. This and the build are the validation step: the coach's effect and the lead it gives (below) are priors that they would narrow, and a poor field result would end the programme early, which the shared closing step of the success factor already counts.
- **Measurement.** Internal automated feedback only, inside the product and the field test. No measurement researcher (29% of the earlier budget), no pre-registered trial, no published uplift figures.

**What changed from the earlier version** (a team of two advisers and a measurement researcher coaching about 12 organisations a year, a result of 0.169 years per $1,000): the advisers and the measurement are gone, the budget falls from about $3.8 million to about {{row:cost_total}}, reach is set by take-up, and the coach's effect and lead are re-set for an automated coach. The result moves from 0.169 to {{result}}.

**The owner's planning assumptions, against the evidence.**

| Owner's assumption | What we use | Evidence |
|---|---|---|
| Built in about 3 months | {{row:build_months}} months, range 2 to 8 | Planning assumption; no external anchor; his time is counted at fair value either way |
| Near-zero cost per added organisation | about {{row:cost_per_added_org}} a year, from near zero to a few thousand | Licence list price ($96 a seat a year, the coach's compute and hosting included) plus light support; both counted in full |
| No reach cap | Take-up limits it: {{row:uptake_share}} try it, {{row:sustained_share}} stay | A short training raised AI-tool adoption from 26% to 41% in a randomised experiment ([Chen and Bao, 2026](https://arxiv.org/abs/2603.04982)); app-based interventions lose a pooled 43% of users (95% interval 29% to 57%) ([Meyerowitz-Katz et al., 2020](https://www.jmir.org/2020/9/e20283)) |
| Coaching adds 5% | {{row:fb_share_working}} for an automated coach, range {{range:fb_share_working}}; his 5% is inside it | One randomised trial found a chatbot coach as effective as human coaches on goal attainment ([Terblanche et al., 2022](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0270255)); a fully automated programme was noninferior to a human-led one in prediabetes ([JAMA, 2025](https://doi.org/10.1001/jama.2025.19563)); but a 2026 randomised comparison found gains from human coaches only ([de Haan et al.](https://doi.org/10.1080/13678868.2026.2633990), abstract read through an index: to check against the page); and an AI business mentor had no average effect for Kenyan entrepreneurs ([Otis et al.](https://doi.org/10.1287/mnsc.2024.06909)) |
| A 1.5-year lead over people's own adoption | {{row:fb_work_years}} years, range {{range:fb_work_years}} | Judgment: an always-on coach keeps nudging while used, but leaves less organisation-level tooling than an adviser, and AI tools change every few months; the field test is its validation |
| Licences donated, free | in kind at list price, in the cost | His company's price list; the donor's dollar does not pay them, but the work is real |

**Is it the field's first real-world uplift evidence?** It no longer claims to be. [Arcadia Impact](https://lesswrong.com/posts/ea9fGFKxJhh2bF9rp/ai-speeds-up-3rd-party-safety-researchers-by-1-6x-via-self) surveyed 52 safety professionals at 20+ organisations in October 2026 (a median self-reported 1.58x); METR ran a randomised trial of experienced developers in 2025 (19% slower, [Becker et al.](https://arxiv.org/abs/2507.09089)) and dropped that design in February 2026 ([METR](https://metr.org/blog/2026-02-24-uplift-update/)); Anthropic and METR have reported on the labs' own researchers.

**Where the work would happen anyway.** A good deal of it: AI-safety staff are adopting AI fast on their own; the AI companies offer nonprofits discounts and courses ([Anthropic](https://www.anthropic.com/news/claude-for-nonprofits), [OpenAI](https://help.openai.com/en/articles/9359041-openai-for-nonprofits)); commercial tools and consultants sell the same help, and DoneThat sells this very product at $8 a month a seat. What a free tool adds is reach among people and organisations that would not pay, and the model counts only that: people's own adoption is taken out of the work added, and other providers' help in a separate counterfactual.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| AI-safety staff do more safety work in the same time after automated AI coaching | modelled | 72% | the plan's main aim |
| Staff of the site's other causes' recommended charities (global health, animal welfare and others) take up the free coach | left out | 7% (1% to above half) | the owner's "all mission-driven nonprofits" reconsidered: see below |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | 2% | about +10% by the usual quick estimate, now small with no advisers; template proposal 2026-12-03-catastrophic-risk-staff-alumni |
| Managers freed from routine work manage better | in a catch-all | 3% | beyond their own added output |
| Information value: the field test shows whether automated coaching works | in a catch-all | 1% | either way |
| Methods spread to other nonprofits | in a catch-all | 1% | small on the site's scale |
| Published uplift evidence from time-use records and a staggered trial | left out | 1% | removed on the owner's instruction (29% of the earlier budget for about 2% of the value) |
| Funders' money goes further in a faster field | ruled out | 0 | the same change as the first route |
| Harm: coaching lowers output | modelled | 3% | the range of what coaching adds goes below zero (METR's trial; the Kenyan entrepreneurs' low performers) |
| Harm: money, data and dependence flow to frontier AI companies | in a catch-all | 2% | -2% |
| Harm: tracking and AI tools inside sensitive safety organisations leak what they know | in a catch-all | 5% | -5% |
| Harm: staff time and trust lost | in a catch-all | 2% | -2% |
| The owner's company gains users and later customers | ruled out | 1% | not a change the model values; the safeguards stop it driving choices |
| Version: human advisers, a capped number of organisations a year (the earlier model) | ruled out | | replaced on the owner's instruction; costs about twice as much, with a larger effect per person and fewer people |
| Version: all mission-driven nonprofits | ruled out | | see below |
| Version: subsidise software with donors' money | ruled out | | the licences are donated; paying the owner's company is excluded by the no-fees safeguard |
| Version: embed AI engineers in a few large organisations | ruled out | | the human-led cost structure the owner dropped |

**"All mission-driven nonprofits": reconsidered.** Adding another organisation costs almost nothing, so the question is only whether value follows. We keep the model to AI safety and treat the rest as a left-out route sized in the gaps, for three reasons from the evidence. First, no site figure values ordinary nonprofits' work at anything like a recommended cause's portfolio: the site's figures for ordinary nonprofits' work are one to two orders of magnitude below a recommended cause's portfolio, so adding them changes the result by under 1%. Second, for the recommended charities of other causes (valued at their cause's portfolio, `#cause:x`, the site's shared way of valuing money in other causes) the quick estimate is about 7% of the AI-safety route, from 1% to above half of it. Nothing sets the share of the cause's value that a dollar of staff work carries: it is near 1 in a research charity and near 0.1 in one that buys nets. Third, the field test is in AI safety only, so the effect of an automated coach in other staff's work is unvalidated. The best guess is under a fifth, so the route is left out with its size; it would be modelled once a field test outside the field shows an effect.

**The version modelled and the ceiling.** Free, mostly automated coaching for AI-safety organisations, the owner's plan. The work added is only the lead over what people would reach on their own, for {{row:fb_work_years}} years, at {{row:fb_share_working}} of each engaged person's output; against the field's roughly 1,100 people it is a small share of a year of the field's work. More work per person and funders' money going further are one change, counted once.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one is the shared first-year budget plus the owner's build at fair value (about {{row:build_in_kind}}). Later years are the shared fixed costs plus the donated licences (about {{row:licence_cost_year}} a year), light human support (about {{row:support_cost_year}}) and the field-test consultants (about {{row:field_test_cost_year}}), growing into full size at the shared rate. That is about {{row:cost_total}} in all, of which the licences and the build are in kind.
- **Work added**: about {{row:fb_people}} people whose work changes × {{row:fb_share_working}} of their output added beyond what they would reach on their own × {{row:fb_work_years}} years before they would have caught up × the shared cost of a year of AI-safety work, at the share of the hoped-for reach a running new charity gets and discounted for the wait: about {{row:fb_work_dollars}} of typical AI-safety work.
- **Effect**: the work is valued at a typical AI-safety project's cut in the forecast risk of an AI catastrophe per dollar (Rethink Priorities' cross-cause model, the field's mix: {{row:field_misuse_share}} against misuse at its misuse preset, the rest at its misalignment preset; the chances from the Existential Risk Persuasion Tournament's experts, the AI one your slider). A catastrophe the world survives counts as deaths, valued like every death; the future lost counts only with the setting for lives that never start (0% by default).
- **Adjustments**: {{row:fb_evidence_adj}} for named validity questions (self-reported speed-ups that a randomised trial didn't bear out, time saved that may not become better safety work); {{row:fb_counterfactual_adj}} for the gain no other provider would bring; the charity's share among those who do the same work ({{row:fb_attribution_share_shared}}), times the mobiliser's share; the site's missing-data discount, since nothing is measured yet.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running one reaches {{row:scale_share_if_running}} of the hoped-for reach on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}. About one draw in five of the simulation is zero (the new charity closes), and some more fall below zero, where coaching lowers output.
- **Harms and other good**: coaching that lowers output is in the range of what it adds; dependence on the AI companies {{row:speedup_harm_share}}, the security exposure of tracking inside sensitive organisations {{row:hazard_harm_share}}, staff time and trust {{row:staff_harm_side_effect}}; other good, including the field test's information value, {{row:other_uses_side_effect}}.

### What drives the result

- the chance of an AI catastrophe, the typical cuts per dollar, the mobiliser's share and the years a cut counts (shared);
- the share of the field's work against misuse, because Rethink Priorities' typical misuse project cuts survivable catastrophes far more per dollar than its misalignment one;
- how much an automated coach adds beyond what people reach on their own ({{range:fb_share_working}}), and for how long;
- take-up and staying: {{row:uptake_share}} try it and {{row:sustained_share}} stay, set by evidence on self-serve tools rather than by cost;
- how much of a reported speed-up becomes more or better safety work.

### Biggest uncertainties

- **What an automated coach adds, and for how long.** Trials of AI against human coaching disagree (one found parity on goal attainment, another gains from humans only), and an AI mentor helped initial high performers and hurt low ones; coaching could even lower output. No study measures an automated coach in research organisations. The build and field test are the validation step.
- **Take-up and staying.** A free tool's reach is its biggest lever once cost is not a limit, and self-serve tools lose a large share of users; the owner's plan sets no figure, and ours rests on adoption and dropout evidence from other settings.
- **Whether time saved becomes safety.** The survey's gains were largest for coding and running experiments and smallest for choosing research directions and analysing results, which matter most.
- **The value of a typical AI-safety dollar** (shared), above all the misuse share of the field's work.
- **The owner's conflict of interest**, above: the product is his company's, and the effect of a product its maker built is the figure most open to flattery. The model counts the licences and his time as costs at fair value, sets the effect from other products' trials, and holds only under the five safeguards.

### What isn't modelled

- Staff and organisations outside AI safety on the site's other causes' recommended lists (a quick estimate of about 7% of the AI-safety route, from 1% to above half): left out, because nothing sets the value of their staff work and the field test is in AI safety only. Ordinary nonprofits beyond them: under 1%.
- Staff who go on to other AI-safety jobs (about +10% by a quick estimate): left out, because no charity model of an AI-safety research organisation counts them yet; a template proposal would count them in every model of the family at once.
- Published uplift evidence: removed with the measurement researcher; sharing the field test's results would bring back a small part (about 1%).
- Biosecurity and other catastrophic-risk organisations served: valued at the AI-safety field's mix, a small simplification that lowers the result slightly.
- Better management beyond managers' own added output, the field test's information value and methods spread to other nonprofits: in a 5% share for other good.
- Gains after the lead fades and after the years counted: left out, by the shared rule for ideas.
- The harms (dependence, security exposure, staff trust): judged shares of the value, not modelled chains.

### How this model was checked

Built with the site's idea recipe on the catastrophic-risk template (its field-building rows carry the work added). The earlier version, of the owner's 8 December plan, was audited in six rounds (three by the building agent, three independent), which among other things took people's own adoption out of the counterfactual where it had been counted twice, and moved the misuse share to the shared figure. Reworked on 9 December 2026 to the owner's new plan: the two advisers and the measurement researcher dropped, free donated licences counted in kind at list price, the owner's build and the field-test consultants added as costs, reach set by take-up instead of a cap of 12 organisations a year, the coaching effect and lead re-set for an automated coach from trials of automated against human coaching and from app dropout, the other-causes extension decided (left out, sized above), and the conflict-of-interest safeguards written in; the result moved from 0.169 to {{result}}. Independent audit pending.

### Sources

- charityevals, [Ideas page](https://charityevals.org/ideas): the owner's pitch (December 2026).
- DoneThat, [product page](https://donethat.ai) and [pricing](https://donethat.ai/pricing): the owner's company (the conflict of interest); the in-kind licence price.
- Terblanche, Molyn, de Haan and Nilsson, [Comparing artificial intelligence and human coaching goal attainment efficacy](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0270255) (PLOS ONE, 2022).
- Mathioudakis et al., [An AI-Powered Lifestyle Intervention vs Human Coaching in the Diabetes Prevention Program](https://doi.org/10.1001/jama.2025.19563) (JAMA, 2025).
- de Haan, Terblanche and Nowack, [A randomised controlled comparison of the effectiveness of human and AI chatbot coaching](https://doi.org/10.1080/13678868.2026.2633990) (2026).
- Otis et al., [The Uneven Impact of Generative AI on Entrepreneurial Performance](https://doi.org/10.1287/mnsc.2024.06909) (Management Science).
- Meyerowitz-Katz et al., [Rates of Attrition and Dropout in App-Based Interventions for Chronic Disease](https://www.jmir.org/2020/9/e20283) (JMIR, 2020); Linardon and Fuller-Tyszkiewicz, [Attrition and adherence in smartphone-delivered interventions for mental health problems](https://doi.org/10.1037/ccp0000459) (2020); Eysenbach, [The Law of Attrition](https://doi.org/10.2196/jmir.7.1.e11) (2005).
- Chen and Bao, [Training for Technology](https://arxiv.org/abs/2603.04982) (arXiv, 2026).
- Go Fractional, [fractional consultant rate benchmark](https://www.gofractional.com/insights/rates/consultant) (page not reached by our fetch: to check against the page).
- Arcadia Impact, [AI speeds up third-party safety researchers by 1.6x via self-report](https://lesswrong.com/posts/ea9fGFKxJhh2bF9rp/ai-speeds-up-3rd-party-safety-researchers-by-1-6x-via-self) (October 2026).
- METR, [We are changing our developer productivity experiment design](https://metr.org/blog/2026-02-24-uplift-update/) (February 2026); Becker et al. (METR), [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089) (2025).
- Brynjolfsson, Li and Raymond, [Generative AI at Work](https://www.nber.org/papers/w31161) (NBER Working Paper 31161).
- Bloom, Mahajan, McKenzie and Roberts, [Do Management Interventions Last? Evidence from India](https://www.nber.org/papers/w24249) (NBER Working Paper 24249).
- Stephen McAleese, [AI safety field growth analysis 2025](https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025).
- Anthropic, [Claude for Nonprofits](https://www.anthropic.com/news/claude-for-nonprofits) (December 2025); OpenAI, [OpenAI for Nonprofits](https://help.openai.com/en/articles/9359041-openai-for-nonprofits).
- The field's mix of misuse and misalignment work: our coding of Coefficient Giving's [2025 Navigating Transformative AI grants](https://www.longtermwiki.com/organizations/coefficient-giving/divisions/navigating-transformative-ai) and the Survival and Flourishing Fund's 2025 recommendations (the site's shared figure).
- METR, [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864).
- Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public), x-risk presets; Karger et al., [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf) (2023).
