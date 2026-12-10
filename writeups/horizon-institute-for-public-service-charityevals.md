### Summary

The Horizon Institute for Public Service places people with expertise in AI and biotechnology in congressional offices, federal agencies and think tanks for one or two years, and pays them while they are there. Our model of all its work in 2024 comes to **{{result}} years of healthy life per $1,000**. That figure rests on forecasts of how likely an AI or pandemic catastrophe is, on an estimate of what a typical dollar of work against those risks does, on how many fellows go on to such work because of Horizon, and on how much of their policy work bears on a catastrophe at all. All of these are deeply uncertain: the plausible range runs from {{low}} to {{high}}.

### What the charity does

Horizon was founded in 2022, inspired by a fellowship Open Philanthropy had begun, and became its own US charity that year. It recruits mid-career and some early-career people with AI or biotechnology expertise, trains them in how policy is made and helps them find a placement: a senator's or representative's office or a committee, an executive agency (the White House pandemic office, the Defense Department, the State Department, the National Security Council), or a think tank (CSET, Brookings, RAND, the Johns Hopkins Center for Health Security). It pays their salary for the placement, so the host office gets an expert it does not pay for. It also writes career guides for people moving into AI and biosecurity policy.

Its 2024 tax return, the latest filed, shows {{row:program_spend}} of programme spending and {{row:total_expenses}} in all:

- **The fellowship: 93%.** Of it, $2.57 million went to 38 fellows as stipends and $147,000 to two host think tanks to employ fellows. About {{row:fb_people}} fellows began placements in 2024, half in AI and half in biosecurity on its public roster; of all the fellows working that year, whom 2024's spending paid for, about 55% were in AI.
- **Written content: 7%.** Career guides and an opportunity database on emergingtechpolicy.org.

In 2025 Horizon more than doubled its staff, placed its largest cohort (27 fellows) and began a career accelerator and a leadership network for senior policy staff; those come after the year modelled.

### How the impact would happen

Every way Horizon's work could do good or harm, and what the model does with each:

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Biosecurity alumni go on to pandemic policy careers they would not otherwise have had | modelled | 33% | the largest: a typical dollar of pandemic work cuts more of the expected deaths than one of AI work |
| Biosecurity fellows' work inside host offices during placements | modelled | 13% | the fellows' own work, net of what the office would have done |
| AI alumni go on to AI policy careers | modelled | 11% | most of it through work against misuse |
| AI fellows' work inside host offices during placements | modelled | 4.3% | as above |
| Career guides, advising and workshops move other people into the field | in other benefits | 5.8% | +10% of the modelled value |
| Better government handling of AI below catastrophe, ordinary outbreaks | in other benefits | 2.9% | +5% |
| Harm: backlash against a funder-created fellowship placing paid staff in Congress | own row | 4.3% | −7% |
| Harm: fellows push AI acceleration and race framing | own row | 2.9% | counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work |
| Staff who go on to other jobs in the field | modelled | 3.9% | only the career uplift the job causes, capped (the site's rule of 9 December 2026) |
| Fellows in other areas (space, nuclear), host capacity and copies | left out | 1.4% each | small in 2024 |
| Privately paid staff shaping policy in their funders' interest | left out | 0.96% | no unit prices it |
| Displacing whoever else would have filled the alumni's later roles | left out | 13% | about −21% of the result; not counted in any field-building model of the family until a proposal (2026-12-03, field-building displacement) adds it family-wide |
| Programmes begun in 2025 and 2026 | ruled out | | not in the year modelled |

The routes that end in the same change are counted once: a fellow's placement years and the years after it are different years of work, and AI and biosecurity fellows are different people. The model's version is the programme as run, with government and think-tank placements together.

The AI and pandemic risks are the site's shared ones: a 5% chance by 2100 that AI ends humanity's future (your slider) and three times that again for an AI catastrophe the world survives, the Existential Risk Persuasion Tournament's forecasts for pandemics, and a 2% yearly chance of a pandemic as deadly as COVID-19. A typical dollar of work in each area cuts that risk by a small share, from Rethink Priorities' cross-cause model, without its backfire step for AI (this model counts AI harms in healthy years) and with it for pandemics. A cut counts for the years such progress would otherwise have taken, each year discounted. Deaths averted are valued like every death on the site; a pandemic on COVID's scale at COVID-19's age mix. A catastrophe that ends humanity's future also takes the lives of everyone not yet born, counted only where you count lives that never start (0% by default).

### How the model works

The model has one branch, field-building, with two streams of work, each valued at a typical dollar of work in the fellows' areas ($250,000 a work-year, the site's shared figure):

- **The fellows' work during placements.** About {{row:fb_placement_years}} years each, at {{row:fb_placement_value_share}} of a typical work-year. The anchor is the independent evaluation of the AAAS Science & Technology Policy Fellowship (Goodman Research Group, 2020): 88% of 235 host mentors said fellows took on work that would not otherwise have been done, and 95% said it had a meaningful impact. Most fellows are new to policy, and some would have done policy work anyway.
- **The alumni's later careers.** {{row:fb_share_working}} of fellows go on to {{row:fb_work_years}} years of work in AI or biosecurity policy because of the fellowship. Horizon counts that 91% of its 72 alumni stayed in policy, 38% going straight into government; the AAAS evaluation found 42% of its alumni take government jobs straight after. Many of Horizon's fellows applied because they wanted to move into policy and would have got there another way; others would have stayed out, kept by federal hiring, clearances and the pay cut. There is no comparison group. Other programmes that helped the same people get a small share ({{row:fb_credit_share}} is Horizon's).

That work is valued by area. AI fellows' work counts at a typical dollar of AI work, but only {{row:fb_ai_relevant_share}} of it bears on a catastrophe: Horizon's AI fellows work on AI policy broadly (literacy, innovation, national security, consumer harms, government use of AI) and are not chosen for their views on risk. Of that part, {{row:ai_misuse_cost_share}} is work against misuse (AI-enabled cyber and weapons uplift, securing models from theft). Biosecurity fellows' work counts at a typical dollar of pandemic work, {{row:fb_bio_relevant_share}} of it bearing on a pandemic catastrophe: most 2024 biosecurity hosts were pandemic-preparedness and biodefence offices. In the shared figures a dollar of pandemic work cuts far more of the expected deaths than a dollar of AI work, so the biosecurity fellows give {{row:fb_bio_death_share}} of the deaths averted.

The adjustments:

| Adjustment | Value | Why |
|---|---|---|
| How far a typical project's effect applies | {{row:fb_evidence_adj}} | valued at a typical dollar, as the family does; higher for fellows inside Congress and agencies, whose work needs no one to take it up, lower because most are new to policy and nearly half the alumni go to think tanks |
| Work no one else would have done now | {{row:fb_counterfactual_adj}} | those who would have reached the field through another fellowship or a direct hire are already out of the alumni share; the low end allows for another fellowship placing these same people now |
| Horizon's share of the programme's resources | {{row:fb_attribution_share_shared}} | it pays the fellows; the host offices and later employers are credited through the site's mobiliser setting, {{row:mobiliser_share}} by default |
| Missing data | {{row:missing_data_adj}} | nothing about the fellows' effect on the risk is measured |

Funging by large funders is 1, counted once in the next-dollar figure. Side effects: other benefits {{row:unmodelled_benefits_adj}} (the career guides, and government handling of AI and outbreaks below catastrophe), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years for speeding up AI (above plain policy research, because fellows placed in agencies can push racing frames) and {{row:backlash_harm_share}} for the backlash below.

Horizon ended 2024 with net assets of $19.9 million, about 3.8 years of that year's spending, after a $7.8 million surplus. It grew fast in 2025, so the reserve is perhaps two years of its new spending, but money is not its main constraint. The next dollar counts at {{row:marginal_vs_past_average}} of the past average.

**Staff alumni.** Staff who later do field work elsewhere count, by the site's rule of 9 December 2026, as a counterfactual career uplift only, at a small cap. About {{row:fb_staff_people}} people work for Horizon over the span; the job adds {{row:fb_staff_share_working}} of their later work-years (the rest is their next employer's and is counted there), after a wait of {{row:fb_years_until_effect}} years, valued at the same mix of AI and pandemic work as its fellows, and credited at the charity's share of work others pay for ({{row:mobiliser_share}}), since their later employers pay for it. The route can add at most {{row:alumni_cap_share}} of the result without it; at the default settings it adds {{row:alumni_share}} of the result.

### What drives the result

The biosecurity fellows give most of the result, both their placements and their later careers. The AI fellows' part rests mostly on how much of their work is against misuse, which Rethink Priorities' figures value far above other AI work.

Staff alumni add {{row:alumni_share}} of the result. The uplift share and the cap are judgments, and most staff are hired from the field and would work in it anyway, so this part has the least evidence behind it.

### Biggest uncertainties

- **The site's settings.** The mobiliser setting, the years a cut counts and the missing-data discount each move the result several-fold.
- **How much fellows' work inside government does.** No outcome of it is measured; the evidence multiplier runs {{range:fb_evidence_adj}}, and whether whoever else would have filled the alumni's later roles would have done as much is not counted.
- **How likely an AI or pandemic catastrophe is, and how much a typical dollar cuts it.** Rethink's figures run ten times either way.
- **How many fellows Horizon adds to the field, and how much of their work bears on a catastrophe.** Horizon's alumni counts are its own and have no comparison group; a reviewer on Manifund who would not fund Horizon argues most of its fellows' highlighted work does not bear on catastrophic risk.

### Criticism

Politico reported in 2023 that a network "backed by Silicon Valley billionaires and tied to leading artificial intelligence firms" was paying fellows in congressional offices, agencies and think tanks, and called Horizon a nonprofit Open Philanthropy "effectively created". The Project On Government Oversight said such fellows should not draft legislation where their backers stand to gain. Horizon answers that it does not screen fellows for their views, and says it takes no government or corporate funds and that no foundation or donor provides a majority of its funding; about 60% of its congressional fellows have been in Republican offices. We count the backlash as a harm of {{row:backlash_harm_share}} ({{range:backlash_harm_share}}): it can make offices wary of fellows and of safety measures linked to them. The cost to democratic accountability itself is not priced.

Founders Pledge (2024) and Coefficient Giving's AI policy team (2026), which funds Horizon, recommend it. A Manifund reviewer (2024) would not fund it.

### What isn't modelled

- Programmes begun in 2025 and 2026 (the career accelerator, the leadership network, rapid-response and AI-for-science fellowships): a model of a later year would add them.
- The three fellows in other areas (space, general emerging technology, nuclear) count nothing.
- Whether whoever else would have filled the alumni's later roles would have done as much (about −21% of the result if they would have done 70% of the work). No field-building model of the family counts it yet; a template proposal (2026-12-03, field-building displacement) would add it to all of them at once.
- Smaller AI disasters have no shared forecast; losses beyond deaths are a shared figure set to 0.

### How this model was checked

The model was built from the catastrophic-risk template from Horizon's Form 990 for 2024, its fellows roster and its own outcome counts. Round 1 of the independent audit found two high issues. The counterfactual step had been used for a second question, whether someone else would have filled the fellows' roles, which no other model of the family asks and which the placement value already nets out; it was set back to the template's meaning, and displacement is now listed as left out, pending a proposal to add it to every field-building model at once. The fellows' later careers had been counted from the year of the spending; they are now discounted for the placement they follow. The round also narrowed how far the fellows' work may beat or trail a typical project to 1 (0.6 to 1.6), since it had no reference class, and corrected the story sentence, which had shown deaths before any adjustment. Together these raised the result by about a sixth. Round 2 found that the proposal the displacement route pointed to didn't cover this family; a new one now does, and some stale text was corrected. Round 3 passed, with three low findings fixed without changing the result. Independent audits are in audits/horizon-institute-for-public-service-charityevals/.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); the 9 December 2026 staff-alumni verification round was done.

### Sources

- Horizon Institute for Public Service, Form 990 for 2024 (IRS e-file).
- Horizon, Building government capacity for the AI era (2026); its 2025 year in review; its fellows' roster; its about-us and support pages.
- AAAS, independent evaluation of the Science & Technology Policy Fellowships (Goodman Research Group, 2020).
- Politico, How a billionaire-backed network of AI advisers took over Washington (2023).
- Coefficient Giving, suggestions for individual donors (2026); Founders Pledge, Horizon Institute for Public Service (2024); Manifund Trace review (2024).
- Karger et al., Forecasting Existential Risks (Forecasting Research Institute, 2023).
- Rethink Priorities, Cross-Cause Cost-Effectiveness Model.
