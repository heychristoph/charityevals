### Summary

The Future of Life Institute (FLI) works to steer AI, nuclear weapons and biotechnology away from catastrophe. It does this through grants, its own policy work and public outreach. Our model of everything it did in 2024 comes to **{{result}} years of healthy life per $1,000**. The figure rests on forecasts of how likely an AI catastrophe, a nuclear war or a pandemic is, and on an estimate of what a typical dollar of work against each does to that risk. Both are deeply uncertain, so the plausible range runs from {{low}} to {{high}}.

### What the charity does

FLI was founded in 2014. It is based in Campbell, California, with a policy team in Brussels. It is funded mainly from an endowment that Vitalik Buterin gave in 2021, and it takes no money from AI companies or governments. In 2024 it spent {{row:total_expenses}}, by its tax return:

- **Grants and prizes: $8.9 million.** This paid $7.5 million in grants:
  - research on what a nuclear war would do to the climate, crops, fisheries and the ozone layer (ten university teams, through CAF America and the Silicon Valley Community Foundation);
  - AI safety and governance groups: the International Association for Safe and Ethical AI ($1.5 million), the Center for Human-Compatible AI through the Berkeley Existential Risk Initiative, Encode, Tarbell, The Elders and the Collective Intelligence Project;
  - $750,000 to the Federation of American Scientists for work on AI and global risk, and $100,000 to Longview Philanthropy;
  - roundtables and education towards a treaty on autonomous weapons ($736,661);
  - prizes such as the Future of Life Award and the Superintelligence Imagined contest.

  The line also pays for the Vitalik Buterin Fellowships for PhD students and postdocs in AI existential safety.
- **Policy: $3.0 million** ($5.3 million in its annual report, which splits shared costs differently). In Europe it worked on the EU AI Act, which entered into force in August 2024, and runs the AI Act Explorer and the EU AI Act Newsletter. In the US it backed California's SB 1047, which was vetoed. It also launched the AI Safety Index, which grades AI companies' safety practices, took part in the autonomous-weapons conferences in Freetown and Vienna, and led the Campaign to Ban Deepfakes.
- **Education and outreach: $3.9 million** ($2.1 million in its annual report). This covers its podcast, videos, articles and a newsletter of 70,000+ subscribers.

In 2025 it spent $46.2 million, $26.7 million of it in grants. That year is not modelled, because its programme split and full grant list are not yet published.

### How the impact happens

Each risk has a yearly chance of catastrophe, taken from the domain experts' forecasts in the 2022 Existential Risk Persuasion Tournament and spread evenly to 2100. The chance for AI is a slider on the site. The superforecasters' lower figures are the low end of each range. A typical project cuts that risk by a share per dollar, taken from Rethink Priorities' cross-cause model. The cut counts for the years such progress would otherwise have taken to come, with each year discounted: the site's figure for research and people ({{row:years_of_impact}} years) for most of FLI's work, and its shorter figure for a won catastrophic-risk policy for the EU AI Act.

A catastrophe the world survives kills a share of everyone alive. Those deaths are valued across the world's age groups, like every death on the site. One that ends humanity's future also takes the lives of everyone not yet born. Those lives count only where you count lives that never start (0% by default).

### How the model works

Every dollar of 2024 is counted in exactly one branch:

- **Nuclear research grants and outreach on nuclear war.** These count as a typical dollar of nuclear work. Their multiplier is {{row:ng_evidence_adj}} for the research and {{row:out_evidence_adj}} for outreach. The research grants' multiplier is below the site's direct arms-control work, because FLI asked for research on what a nuclear war would do, not on how to prevent one. The Silicon Valley Community Foundation grant counts as nuclear research ({{row:svcf_nuclear_share}}) after the AI projects' published amounts and a judged amount for the Collective Intelligence Project; FLI's 2023 return paid none of the US nuclear teams, so 2024 holds at least their first year.
- **AI field work.** This covers the AI grants, the autonomous-weapons grants, FLI's policy work outside Europe and its outreach on AI. Each part has its own multiplier on a typical AI project:
  - the grants, {{row:aig_evidence_adj}};
  - autonomous weapons, {{row:aws_evidence_adj}}, because a treaty bears on catastrophic AI risk only indirectly;
  - FLI's own policy work, {{row:aip_evidence_adj}};
  - outreach, {{row:out_evidence_adj}}.

  Each part also has its own questions about whether others would have done the work, and its own share of the credit.
- **The EU AI Act.** FLI's policy work in Europe is valued as one win: the Act's binding rules for general-purpose AI models with systemic risk. It counts at 2024's share of FLI's spending on the campaign since 2021 ({{row:pol_year_share}}), times a judged cut in AI risk while the rules are in force ({{row:pol_relative_cut}}). That is multiplied by FLI's share among everyone who campaigned for the rules ({{row:pol_attribution_share_shared}}) and the chance the rules would not have come without the advocates ({{row:pol_counterfactual_adj}}). No one has measured FLI's share of the credit; Politico called it a "force of influence" on the Act's most contested parts.
- **The fellowships.** A year's spending adds about {{row:fb_people}} fellows to the field. The fellowship adds {{row:fb_share_working}} of their later work on AI risk, which is valued at what a year of such work costs.
- **Grants to the Federation of American Scientists and Longview Philanthropy.** These are valued at each grantee's own figure on the rankings, live, which already holds that grantee's adjustments.
- **Two grants outside catastrophic risk** (biodiversity, and AI's effect on poverty and health) are not valued.

Every branch takes the missing-data discount, because no outcome of the work on the risk is measured.

The model also counts FLI's own harms. Policy work, grants and outreach that tell investors AI will be powerful can push capabilities investment. This brings transformative AI earlier and costs the world's safety work time. That push is {{row:capabilities_dollars_per_dollar}} of investment per dollar, and it includes fellows who move into capabilities work. The AI Safety Index could lend a better-graded company credibility it hasn't earned ({{row:safety_washing_share}}). Side effects add {{row:unmodelled_benefits_adj}}: AI harms short of a catastrophe, deaths in ordinary wars a weapons treaty would avert, and the AI Act Explorer as a resource for implementing the Act.

FLI's work is paid for from its endowment, and outside gifts were about $85,000 in 2024. A donor's dollar therefore mostly lets the endowment last longer. The Nuclear War Research programme behind most of the past average has also allocated its funds, and FLI's published 2025 grants are all AI and outreach. So the next dollar counts at {{row:marginal_vs_past_average}} of the past average.

### What drives the result

Over four fifths of the result comes from the grants for research on the consequences of nuclear war, which are about a seventh of the spending. This is not because FLI spends most on it: a typical dollar against nuclear war cuts far more forecast deaths in the shared figures than a typical dollar of AI work. Outreach on nuclear war brings most of the rest, and the EU AI Act a few per cent. FLI's AI work (its AI grants, autonomous-weapons grants, policy work outside Europe and AI outreach) is most of its spending but gives under a twentieth of the result. The fellowships, the grants valued at their grantees' figures and the pandemic outreach each add little. The speed-up harm takes away a little.

Because the nuclear research programme has allocated its funds, the next dollar buys mostly AI work, which is why the next-dollar factor is low.

### Biggest uncertainties

- **How much a dollar of nuclear work cuts the risk.** Rethink's figures are placeholders, and the range runs ten times either way. This is the largest swing.
- **How much of the credit for resources others commit FLI's donor gets.** This is the mobiliser's share slider.
- **How many years a cut counts, and the missing-data discount.** Both are shared sliders.
- **What the next dollar does.** An endowment, not donors, pays for FLI's work, and whether FLI funds more nuclear research decides whether the next dollar buys the work behind most of the past average.
- **FLI's share of the EU AI Act's rules, and how much they cut the risk.** Both are judgments with wide ranges. No study of the Act's effect on catastrophic risk exists.
- **The research grants' and outreach's multipliers.** Nothing about their effect is measured.

### What isn't modelled

- The later careers of the charity's own staff (not counted for any charity).
- Two grants outside catastrophic risk ($304,000).
- The compliance costs of the AI Act's rules for general-purpose AI.
- The work of FLI's related foundations, and its much larger 2025 programme.
- Encode, Tarbell, The Elders and the Collective Intelligence Project are valued as typical AI work, not at their own figures.
- Losses beyond deaths are a shared figure set to 0.

### How this model was checked

Built from the catastrophic-risk template, with each part's adjustments applied to its own value and FLI's AI harms counted as rows.

Round 1 (independent audit): 3 high, 3 medium and 3 low findings, all fixed:

- The range wasn't shown, because the simulation hadn't been run.
- Every branch had read the won-policy years. Research, outreach and people now read the site's figure for them; only the EU AI Act reads the won-policy figure.
- The next dollar now counts the closing of the nuclear research programme. Its "use" factor fell to the band's floor.
- The nuclear share of the Silicon Valley Community Foundation grant is now worked out from the published grants and FLI's 2023 return, not judged.
- The research grants' multiplier was cut to that of nuclear communications work.
- Only 2024's spending before the Act's adoption counts toward the win.
- The account of what drives the result was corrected, and the Politico source now points to a copy that can be read.

Together they lowered the result by about a tenth. The audit is in audits/future-of-life-institute-charityevals/.

### Sources

- Future of Life Institute, Form 990 for 2024 (IRS e-file XML, object 202523119349303667): Part III, Part IX, Schedules C, F, I, O and R.
- [Future of Life Institute, Annual Report 2024](https://futureoflife.org/wp-content/uploads/2026/05/FLI-2024-Annual-Report.pdf)
- [Future of Life Institute, Finances](https://futureoflife.org/about-us/finances/)
- Future of Life Institute, Form 990 for 2023 (IRS e-file XML, object 202521139349301937): Schedule I.
- [Future of Life Institute, 2024 Grants](https://futureoflife.org/grant-program/2024-grants/), [2025 Grants](https://futureoflife.org/grant-program/2025-grants/), [Nuclear War Research](https://futureoflife.org/grant-program/nuclear-war-research/) and [Vitalik Buterin PhD Fellowship](https://futureoflife.org/grant-program/phd-fellowships/)
- [Politico Europe, "Meet the Musk-backed NGOs trying to save Europe from bad AI" (29 November 2022), as mirrored by AITopics](https://aitopics.org/doc/news:249BB6E9) (original: politico.eu, paywalled)
- [Corporate Europe Observatory, The lobbying ghost in the machine (2023)](https://corporateeurope.org/en/2023/02/lobbying-ghost-machine)
- [Forecasting Existential Risks: Existential Risk Persuasion Tournament (2023)](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament)
