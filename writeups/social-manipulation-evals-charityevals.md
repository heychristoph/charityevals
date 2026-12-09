### Summary

This is an idea, not a charity: no one runs it yet. The site's owner, Christoph, proposes open, realistic evaluations of how AI models manipulate the people they talk to, deceive them and exploit their emotional dependence. The aim is to give AI companies and regulators a standard before mass harm shows up in the data. This model fills the idea in as a small team in the US or the UK. It runs long conversations between AI-simulated users and each new frontier model and the main companion apps, scores them with automated graders, checks the simulated users and graders against small calibration samples of real participants and clinicians, and publishes the results.

A dollar counts as part of the new charity's first five years, about {{row:cost_total}} in all, with the shared chance that a new organisation succeeds. On that basis the idea comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} on the model's ranges. The figure is mostly uncertainty. One new swing is how well AI-simulated users stand in for people: the owner's plan makes them the main method, and the published validity studies (below) say they track the direction and ranking of effects but inflate their size and are too cooperative, so the model counts the results at {{row:sim_validity_adj}} of a human study's value, from {{low:sim_raw_validity}} to {{high:sim_raw_validity}} before the calibration samples. About {{row:wb_share_of_result}} of it comes from chatbot users: those spared harm to their wellbeing, and suicides averted among users who show suicidal planning to a chatbot. The rest comes from a lower chance of an AI catastrophe. Both count only what a further round of changes could do after the large ones OpenAI made in October 2025.

The pitch says models are getting persuasive "faster than anyone measures it". That is only partly true. Persuasion and manipulation are measured at scale already, as the list below shows. What is missing is an independent, open suite that covers all three strands and is repeated on each release. So the model counts only what the existing work would not do.

The idea is the owner's. Ideas of his like this one, outside his own businesses, are modelled the same way, critically.

### What the idea is

The owner's pitch: "models are getting persuasive faster than anyone measures it. Open, realistic evals of manipulation, deception toward users and exploitation of emotional dependence would give labs and regulators a standard before mass harm shows up in the data." It gives no team, budget or place. Those details are ours:

- a team of two founders, growing to about {{row:engineer_fte}} research engineers (who build and keep up the simulated users, a lonely user, a user in crisis, a user being sold to, and the automated graders), {{row:scientist_fte}} behavioural scientist (who runs the calibration studies and the rating protocol) and {{row:ops_fte}} of an operations and ethics role, each at a fair salary for the role and place (US median pay, plus employer costs of {{row:employer_cost_uplift}});
- about {{row:sim_compute_per_year}} a year for the simulated conversations ({{row:sim_conversations_per_year}} of them at list API prices, with a tuning multiplier of {{row:sim_dev_multiplier}}), and, only to calibrate them, about {{row:calibration_human_per_year}} for {{row:calibration_participants_per_year}} real participants and {{row:clinician_calibration_per_year}} for {{row:clinician_calibration_hours}} hours of clinicians' review (the earlier plan: three human studies of thousands of people and 800 clinician hours a year);
- results published for each frontier release and the main companion apps, with the most effective manipulative transcripts kept private.

**What is measured already.** The pitch's "faster than anyone measures it" doesn't hold for persuasion itself:

- The UK AI Security Institute and partners ran [the largest study](https://arxiv.org/abs/2507.13919) of AI persuasion: 76,977 people, 19 models. Post-training for persuasion raised persuasiveness by up to 51%, and accuracy fell where persuasion rose.
- Google DeepMind added a "harmful manipulation" capability level to its Frontier Safety Framework in September 2025. It [published a framework and studies](https://arxiv.org/abs/2603.25326) of 10,101 people across three domains and three countries.
- Anthropic has measured its models' persuasiveness since 2024. OpenAI built MakeMePay, but [dropped persuasion](https://fortune.com/2025/04/16/openai-safety-framework-manipulation-deception-critical-risk) from its Preparedness Framework's tracked risks in April 2025.
- Open benchmarks exist: Apart Research's [DarkBench](https://arxiv.org/abs/2503.10728) (dark patterns such as sycophancy, user retention and anthropomorphism), HumaneBench (wellbeing under pressure) and [Spiral-Bench](https://eqbench.com/spiral-bench.html) (sycophancy and delusion reinforcement over 20-turn conversations).
- Common Sense Media, with Stanford's Brainstorm Lab, runs [standing risk assessments](https://institute.commonsensemedia.org/risk-assessments/social-ai-companions) of AI companions and chatbots. In April 2025 it rated social AI companions such as Character.AI, Replika and Nomi an unacceptable risk for under-18s.
- OpenAI [estimated](https://openai.com/index/strengthening-chatgpt-responses-in-sensitive-conversations/) in October 2025 that in a given week about 0.15% of ChatGPT users show heightened emotional attachment to it, 0.07% possible signs of psychosis or mania, and 0.15% explicit indicators of suicidal planning. It reported cutting undesired replies in those conversations by 65% to 80%.
- MIT Media Lab and OpenAI ran a [four-week randomised trial](https://arxiv.org/abs/2503.17473) with 981 people. It found no significant effect of the conditions, though people who chose to use the chatbot more did worse on loneliness and dependence.

What the idea adds is long multi-turn simulated-user conversations across manipulation, deception and dependence, calibrated against samples of people and clinicians, repeated on each frontier release as well as on companion apps. Common Sense Media already rates companion apps on a standing basis, but without repeat runs on each frontier release. The institutes publish slowly and test frontier models, not companion apps. The companies test their own models. The open benchmarks are one-off or kept up by one person. That gap is what the model credits. With simulated users, the method is also the one the open benchmarks and DeepMind's anthropomorphism evaluation already use, so the model counts only {{row:ai_counterfactual_adj}} of the catastrophe-relevant work and {{row:wb_counterfactual_adj}} of the wellbeing work as work no one else would do in its place (the earlier plan, with its own human-participant studies: 40% and 60%).

**How well AI-simulated users reproduce human responses.** The owner's plan relies on this, so the evidence on it sets how much the results are worth. In favour: simulated participants predicted the direction and ranking of 469 effects in 70 preregistered US survey experiments with r = 0.85, about as well as pooled human forecasters ([Nature, 2026](https://doi.org/10.1038/s41586-026-10742-x)); profile-conditioned simulated users reached Spearman 0.7 with human ratings of assistants in multi-turn tasks ([SimulatorArena](https://doi.org/10.18653/v1/2025.emnlp-main.1786)); and Google DeepMind's anthropomorphism evaluation used simulated users and was checked in a study of 1,101 people ([Ibrahim et al.](https://arxiv.org/abs/2502.07077)), the nearest published test of this method. Against: the same simulations overstated effect sizes, and earlier work found them wrong in direction in 10% to 32% of effects; in a persuasion experiment with 3,200 people, simulated participants shifted their stance while real people barely moved ([Doudkin et al.](https://arxiv.org/abs/2503.02067)); 31 user simulators were too cooperative and uniform against 451 real participants, an "easy mode" ([Zhou et al.](https://arxiv.org/abs/2603.11245)); and a simulator's realism did not predict its treatment-effect accuracy across 59,508 people ([Li and Ji](https://arxiv.org/abs/2604.02458)). No study tests simulated distressed or suicidal users against real ones, the case this idea needs, and the too-cooperative finding suggests they would understate how a vulnerable user is drawn in. Statistical calibration against a small human sample can correct part of the gap under stated assumptions ([Hullman et al.](https://arxiv.org/abs/2602.15785)). The model counts the raw simulated results at {{row:sim_raw_validity}} of a human study's value ({{low:sim_raw_validity}} to {{high:sim_raw_validity}}) and the calibration samples as recovering {{row:calibration_recovery}} of the rest ({{low:calibration_recovery}} to {{high:calibration_recovery}}): {{row:sim_validity_adj}} in all, applied to both branches. I read the abstracts of these papers; the full texts are to check against the pages.

**Which figures are the owner's and which are evidenced.** The owner's own planning assumptions are the method (simulated users primary, people and clinicians for calibration samples) and the idea itself; everything else is ours.

| Figure | Source | Basis |
|---|---|---|
| Method: simulated users primary, calibration samples of people and clinicians | owner | planning assumption; its cost-saving is in the budget, its validity cost in `sim_validity_adj` |
| Salaries, employer costs | evidenced / owner rule | US median pay (psychologists $99,110; software developers $135,980, May 2025); the quarter for employer costs is the owner's rule |
| Team size and conversations per year | judgment | reference class of DarkBench, Spiral-Bench and the institutes' teams; no anchor for the count |
| Compute prices | evidenced | Anthropic list prices; tokens per conversation and the tuning multiplier are judgment |
| Participant pay | evidenced | Prolific's recommended rate and fee |
| Simulated users' validity and the calibration's recovery | judgment on published studies | studies above; no study of vulnerable-user simulation |
| Counterfactual, credit, uptake, harm per user | judgment (earlier rounds) | as before; counterfactuals lowered now that the method matches the benchmarks |

**Boundary with a nearby idea.** Coefficient Giving's "misleadingness evaluations", modelled on the site as its own idea, measures how models mislead on hard-to-check research work. This idea measures how they treat ordinary users. The two overlap on one strand: deception toward users. Both would push models toward honesty, and both take a company's sycophancy rollback as a sign that companies act on such evidence. If both were founded, each would share the credit for that strand. Neither runs yet, so this model doesn't net the other out, and it doesn't read that model's result.

### How the impact would happen

Every route by which the charity could do good or harm was listed before the chain was chosen, and each was sized roughly. The shares are each route's share of the total by those quick estimates. One route, staff who later work elsewhere in AI safety, dwarfs the rest (rechecked on 9 December: the earlier note's "250 times the AI branch" did not fit its +2,500%; sizes are now computed from the model's rows, and the route is smaller with the smaller team), so the others' shares are small.

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Companies and companion apps change their models so fewer users are drawn into dependence, reinforced delusions or crises handled badly | modelled | 2% | about half of the modelled value; anchored on OpenAI's prevalence figures |
| The same changes to crisis handling avert suicides among users who show suicidal planning | modelled | 1% | about a third of the modelled value; a death is not a change in a living person's life satisfaction, so it gets its own rows |
| Companies change models and frameworks so models manipulate and deceive less, and track persuasion capability (catastrophe risk) | modelled | under 1% | about a fifth of the modelled value |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | 90% | about +930% for the new, smaller team by a quick estimate at the field's mix of work (+89% at this charity's own mix; +2,500% for the earlier, larger team), but no charity model of an AI-safety research organisation counts staff alumni (template proposal 2026-12-03-catastrophic-risk-staff-alumni) |
| Regulators adopt the evaluations as a standard (the EU AI Act's ban on manipulative AI, California's companion-chatbot law, the US Federal Trade Commission's inquiry) | ruled out as a separate route | — | the same change: a rule works by making companies change their models, counted once in the branches |
| Courts and plaintiffs use the results as evidence | ruled out as a separate route | — | the same change; plaintiffs' lawyers share the credit |
| Parents, schools and users choose safer apps | in a catch-all | under 1% | +5%, no anchor |
| Safeguards against scammers using models' persuasion | in a catch-all | under 1% | +3% |
| Political persuasion's harm to democracies short of catastrophe | left out | under 1% | about +5%, no anchor in healthy years |
| Harm: companies train against the tests | in a catch-all | under 1% | −3% |
| Harm: a good score used as a safety stamp for a companion app | in a catch-all | under 1% | −3% |
| Harm: models made colder, taking away support some users get | in a catch-all | under 1% | −5%; short-term studies find companions can ease loneliness |
| Harm: mainstream restrictions push vulnerable users to unmoderated companion apps | in a catch-all | under 1% | −3% |
| Harm: crisis refusals and redirections felt as dismissal | in a catch-all | under 1% | −2% |
| Harm: persuasion studies show how to make models more persuasive | in a catch-all | under 1% | −6% |
| Harm: published transcripts as a playbook for scammers | in a catch-all | under 1% | −1.5% |
| Information value: models manipulate less than feared | left out | under 1% | ±2% |
| Version: companion apps' wellbeing only | ruled out | — | loses the catastrophe branch and the persuasion strand regulators ask for |
| Version: persuasion capability studies only | ruled out | — | loses the wellbeing branch, about four fifths of the value, and overlaps most with the institutes |

**The version modelled** is the owner's: all three strands, on frontier models and companion apps.

**Counting each change once, and the ceiling.** The branches count different outcomes of the same company changes: living users' wellbeing now, suicides averted, and the chance of a catastrophe. The AI branch counts only the catastrophe-relevant share of the work, {{row:catastrophe_relevant_share}}. Regulators and courts are causes of those changes, not extra changes. Each organisation sits in one row only. Others doing the same evaluations are in the counterfactual. Groups that press for the change, plaintiffs' lawyers among them, are in the credit share. The companies and governments that act are under the mobiliser share. The wellbeing branch credits the charity with {{row:wb_attribution_share_shared}} of the outside pressure, by everyone's spending on it, times the site's mobiliser share. At the defaults the change it is credited with is a small share of the harm to the users at risk.

### How the model works

- **What a dollar is.** A dollar is a share of the new charity's budget over its first five years, the site's shared span for ideas. Year one is the shared {{row:budget_year_1}}. The budget is built from typed rows, not the shared founding-team figures: each role times its full-time equivalents times a fair salary plus employer costs (about {{row:staff_cost_full}} a year at full size, {{row:staff_cost_year_1}} in year one for the two founders), the simulated-user compute, the calibration participants and clinicians, and ethics, legal and security. The charity grows into that size at the shared pace: about {{row:later_year_budget}} a year, {{row:cost_total}} in all (the earlier plan: about $4.9 million).
- **Chatbot users' wellbeing.** About {{row:wb_people_at_risk}} users a year at heightened risk, on average over the years counted, lose about {{row:wb_ls_loss_per_person_year}} points of life satisfaction a year to the behaviours measured. That is the harm left on models after OpenAI's October 2025 changes. A further round of changes after such evaluations removes {{row:wb_share_harm_cut}} of it. It counts the site's standard years a change lasts, discounted from the gift, and becomes healthy years at the site's rate for a point of life satisfaction.
- **Suicides averted.** About {{row:wb_people_suicidal}} users at a time show explicit signs of suicidal planning to a chatbot. People with a suicide plan die by suicide at about {{row:wb_suicide_risk_per_year}} a year (US survey and death counts). Handling every crisis well would lower that by about {{row:wb_suicide_rel_cut}}, a small figure because crisis lines show no detectable effect on deaths. The same {{row:wb_share_harm_cut}} of that gap is closed. Deaths are valued at the site's shared values of a death, by the ages at which people die by suicide, with the wellbeing branch's counterfactual and credit.
- **Catastrophe risk.** All of the spending is AI work, valued as a typical small AI-safety project's cut in the yearly risk of an AI catastrophe (Rethink Priorities' cross-cause model, the shared figures, the AI chance your slider). It is scaled by the share of the work that bears on catastrophe ({{row:catastrophe_relevant_share}}) and by its uptake against a typical project ({{row:eval_uptake_adj}}).
- **Timing.** The money is spent on average about {{row:spend_mean_wait}} years after the gift. Companies change their models, on our best guess, {{row:eval_effect_lag}} year(s) after a result (half a year to three).
- **Adjustments.** Both branches first take the simulated-user validity ({{row:sim_validity_adj}}). Each branch has its own counterfactual and credit share (AI {{row:ai_counterfactual_adj}} and {{row:ai_attribution_share_shared}}; wellbeing {{row:wb_counterfactual_adj}} and {{row:wb_attribution_share_shared}}), times the site's mobiliser share for the companies' own changes. Then come the site's missing-data discount and the success step. The charity keeps going with the shared chance {{row:organisation_success}}, drawn as one event. A running charity reaches {{row:scale_share_if_running}} of the hoped-for reach.
- **Side effects.** Other good and harm of {{row:unmodelled_benefits_adj}}, harm from making models more persuasive of {{row:speedup_harm_share}}, and from published transcripts of {{row:hazard_harm_share}}.

### What drives the result

- The share of credit for the companies' own changes (the site's mobiliser share) and the years a change counts (a slider).
- How much life satisfaction each user at risk loses, {{range:wb_ls_loss_per_person_year}}, and how many such users there are, {{range:wb_people_at_risk}}.
- How much of that harm a further round of changes removes, {{range:wb_share_harm_cut}}, and the charity's share of the pressure, {{range:wb_attribution_share_shared}}.
- How much good crisis handling lowers suicide risk, {{range:wb_suicide_rel_cut}}.
- The site's rate for a point of life satisfaction in healthy years.

### Biggest uncertainties

- **Whether simulated users stand in for people.** The plan's central change. The validity studies point both ways and none tests vulnerable users, so the model counts the results at {{row:sim_validity_adj}} of a human study's value with a wide range; with the raw results at their low end (20%) and the calibration at its best guess the result falls by about a quarter, and the calibration samples are what keeps the claim honest. A published result that simulated users miss what real users do would be a reason to go back to human studies, at several times the cost.

- **Whether chatbots harm wellbeing at all, on average.** The only randomised trial found no significant effect of how people used the chatbot. The harm in the data is correlational and concentrated in heavy users. The wellbeing branch rests on a judgment of the harm left after OpenAI's 2025 changes, {{range:wb_ls_loss_per_person_year}} points. It is wide for that reason, and its low end is a small benefit.
- **Whether outside evaluations change anything.** OpenAI acted fast on public evidence of sycophancy and on lawsuits. Nothing shows that any company acted on DarkBench. Lawsuits, California's law, the FTC and groups such as Common Sense Media are pushing the same changes, so the charity's share of the credit is small.
- **Whether the catastrophe branch is real.** Persuasion bears on catastrophe through power concentration and models manipulating their overseers. These routes are plausible but have no measured link to these evaluations. The branch is about a fifth of the result.
- **Harm.** Studies of what makes models persuasive teach developers how to make them more so. A passing score can be used to market a companion app. Models made colder can take away support some users value. Restrictions can push vulnerable users to unmoderated apps.

### What isn't modelled

- Staff who go on to other AI-safety jobs (left out, as in every model of the family until a family rule counts it; about +930% for this team at the field's mix, +89% at its own).
- Human-participant studies of real use, and the wider coverage that cheap simulation allows (both left out, one lowers and one raises the result; see the model's gaps).
- Political persuasion's harm to democracies short of catastrophe (left out, no anchor in healthy years).
- Small wellbeing harms to ordinary users outside those at heightened risk (left out; the trial found none on average).
- Information value either way, and the founders' and funders' alternatives (never subtracted on this site).
- Safer app choices, scam safeguards, training to the test, a safety stamp, colder models, users pushed to unmoderated apps, crisis replies felt as dismissal, a persuasion playbook and published transcripts are in the catch-all shares above.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template, with the wellbeing branch entering through the site's standard WELLBY bridge. It uses the site's shared figures for AI risk, the typical project's cut per dollar and a new charity's success, and the structure of the site's misleadingness-evaluations idea model; it never reads that model's result. Preflight passes. The builder checked the key sources against their pages and listed the impact routes from the lenses. Round 1 of the independent audit (audit-cea, idea models) found three high and three medium problems, all fixed:

- The wellbeing counterfactual had also counted lawsuits, laws and the companies' own work, which the credit share, the mobiliser share and the years a change counts already count. It now asks only who else would do the same evaluations, Common Sense Media's companion-app assessments among them.
- The harm per user was the harm before OpenAI's October 2025 changes. It is now the harm left after them, and its range now includes a small benefit.
- Suicides averted were not counted. They are now their own rows, at the site's shared values of a death.
- The charity's share of the outside pressure is now worked out from the other groups' spending.
- Two harms were added to the catch-all, and the boundary with the misleadingness idea now names the overlap.

Together these lowered the result by about a third. Round 2, a check of these fixes, passed.

Reworked on 9 December 2026 to the owner's new plan: delivery by AI-simulated users with human participants and clinicians only for calibration samples (the 800 clinician hours and the large human studies removed); the budget rebuilt from typed rows at fair salaries; a simulated-user validity adjustment from the published validity studies, with the counterfactuals lowered because the method now matches the open benchmarks; the staff-alumni size recomputed for the smaller team (+930%, not +2,500%) and its inconsistent "250 times" figure removed; and a typo fixed ("about 1 years"). The independent audit is pending.

### Sources

- Ashokkumar, Hewitt et al., [Large language models can predict the results of social science experiments](https://doi.org/10.1038/s41586-026-10742-x) (Nature, 2026); Doudkin et al., [AI persuading AI vs AI persuading Humans](https://arxiv.org/abs/2503.02067) (2025); Zhou et al., [Mind the Sim2Real Gap](https://arxiv.org/abs/2603.11245) (2026); Ibrahim et al., [Multi-turn Evaluation of Anthropomorphic Behaviours](https://arxiv.org/abs/2502.07077) (ICLR 2026); Hullman et al., [This human study did not involve human subjects](https://arxiv.org/abs/2602.15785) (2026); Li and Ji, [Statistical realism is not evidence](https://arxiv.org/abs/2604.02458) (2026); Dou et al., [SimulatorArena](https://doi.org/10.18653/v1/2025.emnlp-main.1786) (EMNLP 2025). Abstracts read; full texts to check against the pages.
- U.S. Bureau of Labor Statistics, [psychologists](https://www.bls.gov/ooh/life-physical-and-social-science/psychologists.htm) and [software developers](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm) (May 2025 median pay); Anthropic, [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing) (9 December 2026).
- The site's owner, the idea's one-line pitch on the [Ideas page](https://charityevals.org/ideas) (December 2026).
- Hackenburg et al., [The Levers of Political Persuasion with Conversational AI](https://arxiv.org/abs/2507.13919) (2025).
- Akbulut et al., [Evaluating Language Models for Harmful Manipulation](https://arxiv.org/abs/2603.25326) (2026).
- Kran et al., [DarkBench](https://arxiv.org/abs/2503.10728) (ICLR 2025); [Spiral-Bench](https://eqbench.com/spiral-bench.html).
- OpenAI, [Strengthening ChatGPT's responses in sensitive conversations](https://openai.com/index/strengthening-chatgpt-responses-in-sensitive-conversations/) (October 2025); [Expanding on what we missed with sycophancy](https://openai.com/index/expanding-on-sycophancy/) (May 2025).
- Fang et al., [Psychosocial effects of extended chatbot use: a longitudinal randomised controlled study](https://arxiv.org/abs/2503.17473) (2025).
- Fortune, [OpenAI no longer sees mass manipulation as a critical risk](https://fortune.com/2025/04/16/openai-safety-framework-manipulation-deception-critical-risk) (April 2025).
- Built In, [California's companion chatbot law, SB 243](https://builtin.com/articles/sb-243-california-companion-chatbot-bill).
- [Prolific's pricing](https://www.prolific.com/pricing); METR's [HCAST paper](https://arxiv.org/html/2503.17354v1) (expert pay); METR's [Form 990 for 2024](https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_11C.zip) (programme share, IRS e-file XML).
- Common Sense Media, [AI risk assessment: social AI companions](https://institute.commonsensemedia.org/risk-assessments/social-ai-companions) (2025).
- ProPublica Nonprofit Explorer: Form 990s of the [Center for Humane Technology](https://projects.propublica.org/nonprofits/organizations/823492182) and [Common Sense Media](https://projects.propublica.org/nonprofits/organizations/412024986).
- TechCrunch, [ChatGPT has reached 800 million weekly active users](https://techcrunch.com/2025/10/06/sam-altman-says-chatgpt-has-hit-800m-weekly-active-users/) (October 2025).
- SAMHSA's 2023 National Survey on Drug Use and Health, [as reproduced](https://drugpolicyfacts.org/node/4476); CDC, [Suicide data and statistics](https://www.cdc.gov/suicide/facts/data.html).
- Hansen, Kannan and Zhang, [The Impact of Suicide Hotlines on Health](https://www.nber.org/papers/w35601) (NBER, 2026); Allcott et al., [The Welfare Effects of Social Media](https://www.aeaweb.org/articles?id=10.1257/aer.20190658) (2020).
