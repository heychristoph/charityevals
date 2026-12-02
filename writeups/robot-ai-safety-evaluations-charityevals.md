### Summary

This is an idea, not a charity: no one runs it yet. Kaylene Stocking and Bear Häon argue that the AI models now being built to control robots need safety work of their own, and that "dedicated funding for their safety, to our knowledge, rounds to zero" ([The Case for Physical AI Safety](https://www.lesswrong.com/posts/zEXhmzZF4wng3K3Ds/the-case-for-physical-ai-safety), July 2026). Their new Physical AI Safety Institute builds the field and runs no evaluations. This model fills in a different programme, which is ours: a small nonprofit in Amsterdam that tests each released robot foundation model and humanoid control stack in public, mostly in simulation, and gives the results to developers and the committees writing robot and AI standards. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} in 90% of the simulation's draws, so the result is mostly uncertainty. Only about {{row:catastrophe_relevant_share}} of the work bears on catastrophic risk, and almost every number is a judgment: no study measures what an outside robot safety evaluation changes.

### What the idea is

The source post makes the case that "physical embodiment is an AI risk amplifier", giving "misaligned or misused foundation models direct causal access to the world". Companies building robot foundation models and humanoids have raised over $18.7 billion, safeguards learned for chat "may fail on robots", and at least two companies promise to ship robots to homes this year. The post launches the Physical AI Safety Institute (PAISI, [paisi.ai](https://paisi.ai)), a nonprofit that runs a 12-week research fellowship, workshops at robotics conferences and, from 2027, an open course; the post says it "does not aim to be a research lab".

**The programme modelled is ours.** The source proposes field-building, not an evaluator; the specific organisation here is charityevals' version of the work the post says is missing. A new charity of about six people in Amsterdam:

- takes each newly released robot foundation model (vision-language-action models such as Google DeepMind's Gemini Robotics, Physical Intelligence's models, NVIDIA's GR00T and OpenVLA) and humanoid control stack into its simulation harness (MuJoCo, Isaac, Genesis) and a small hardware bench;
- tests four things: resistance to jailbreaks and misuse (about {{row:misuse_eval_share}} of the work), whether the model stays within its operator's limits, stops when told and accepts an override ({{row:control_eval_share}}), and whether it follows instructions that are unsafe in context and stays safe when scenes change (the rest);
- publishes a leaderboard and a report within weeks of each release, disclosing serious jailbreaks to the developer first;
- gives its results to developers and to the committees revising robot safety standards (ISO 10218, ISO 13482, ISO's robotics committee) and writing the standards behind the EU Machinery Regulation, which from January 2027 requires third-party conformity assessment for machine-learning safety components, and the AI Act.

It is placed in Amsterdam because pay is lower than in the US, robotics groups are near (TU Delft, the University of Amsterdam), and the European standards it feeds are written close by; the work is remote-friendly and simulation-based, so nothing in the evidence argues for another place.

**Who already does parts of it.** The model counts only what the new charity would add to:

1. **Robocurve**, a San Francisco public benefit corporation with a $10 million seed round (September 2026), the closest work: it publishes tests of frontier models and open robot models controlling real robot arms, among them RoboHarm (two frontier models attempted 158 of 160 hazardous trials), a study finding that refusal "falls from 73% of text requests to 18-25% once the model controls the robot" ([Sun et al. 2026](https://arxiv.org/abs/2610.14043)) and RoboSpoof (attacks on the camera feed), keeps a leaderboard, open-sources its harness and funds academic benchmarks ([The AI Insider](https://theaiinsider.tech/2026/09/15/robocurve-raises-10m-in-seed-funding-to-expand-independent-robotics-benchmarking/));
2. **Safeworld**, a for-profit with over $12 million of seed funding (October 2026), tests robot makers' control software in simulation with models of people, privately, for its customers ([TechCrunch](https://techcrunch.com/2026/10/05/can-safeworld-convince-people-that-gen-ai-robots-wont-hurt-them/));
3. **academic benchmarks**, published once each: jailbreaks (RoboPAIR, [Robey et al.](https://arxiv.org/abs/2410.13691), harmful tasks done on three robots, often at 100% success), semantic safety ([ASIMOV](https://arxiv.org/abs/2503.08663), from Google DeepMind and Princeton), governance ([EmbodiedGovBench](https://arxiv.org/abs/2604.11174)) and many more in 2026; a 2026 survey names "standardized evaluation" an open problem;
4. **developers' own testing** (Google DeepMind's ASIMOV work for its robot models);
5. **certifiers** such as UL and TÜV, who test functional safety against the ISO standards, not the behaviour of the AI model;
6. **AI security institutes**: none was found publishing evaluations of robot models.

Hundt and Azeem found that every popular model they tested approved at least one seriously harmful robot command and called for "robust, independent safety certification" ([CMU release](https://www.eurekalert.org/news-releases/1105395)); Perlo, Robey and colleagues recommend "mandatory testing and certification schemes" for embodied AI ([2025](https://arxiv.org/abs/2509.00117)).

### How the impact would happen

Most of the good the evaluations would do is near term: robots that hand a knife blade-first, ignore a stop command or can be talked into hurting someone get fixed sooner, and the tests become part of how robot models are certified. The catastrophic-risk channel is narrower, and the model counts only it in full:

- **Misuse**: the frontier models that refuse dangerous requests in chat mostly comply when they control a robot, so embodiment is a way around the safeguards that guard against catastrophic misuse; laboratory robots run by such models are a route to biological misuse, and robot fleets taken over or armed at scale a route to mass harm. Misuse here means weapons, cyber and biological harm only.
- **Loss of control and power concentration**: whether AI systems with actuators stay within the limits set for them is the physical side of AI control, and fleets that obey only whoever controls them are a route to AI-enabled power concentration, which counts here as misalignment.
- **Norms set early**: an industry that expects its models to be tested in public before release is easier to hold to safety rules when the models are more capable.

The evaluator does none of this itself; developers and standards bodies act, so they share the credit. It can also do harm: a good score can be used to say a robot is safe and speed its deployment, and published jailbreaks show attackers what to try.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of a new charity; later years the shared fixed costs (the director, operations, office and lab space, travel to standards meetings) plus about {{row:research_staff}} evaluation and standards staff at {{row:staff_cost_per_year}} a year each (Dutch pay for a senior machine-learning engineer with the employer's costs) and {{row:compute_per_year}} a year of simulation compute, hardware and model access, growing into full size at the shared rate. That is about {{row:cost_total}} in all.
- **What bears on catastrophic risk**: each kind of test's share of the spending times the share of it that bears on the catastrophes counted: {{row:misuse_catastrophe_share}} of the misuse tests, {{row:control_catastrophe_share}} of the operator-limit tests and {{row:other_catastrophe_share}} of the semantic-safety and robustness tests, so {{row:catastrophe_relevant_share}} of the work in all.
- **Effect**: that work is valued at a typical small AI-safety project's cut in the forecast risk of an AI catastrophe per dollar (Rethink Priorities' cross-cause model; the chances from the Existential Risk Persuasion Tournament's experts, the AI one your slider). The catastrophic-misuse part, {{row:ai_misuse_spend_share}} of the spending and {{row:ai_misuse_cost_share}} of the work counted, takes Rethink's preset for work against misuse, the rest its preset for work against misalignment. A catastrophe the world survives counts as deaths, valued like every death; the future lost in one humanity doesn't survive counts only with the setting for lives that never start (0% by default).
- **Uptake**: the counted work acts at {{row:research_uptake_adj}} times a typical project's uptake, below one for named reasons: most robot makers are in China, open-weight models can be fine-tuned around any safeguard, and the effect runs through developers and standards bodies.
- **Years**: a cut in the risk counts for the site's standard years, from about {{row:ai_years_until_effect}} years after the gift (the wait until the money is spent plus about two years from an evaluation to its effect, as fleets grow and standards follow), discounted.
- **Adjustments**: the share of the work no one else would do now, judged for each part and weighted by its value: {{row:ai_misuse_counterfactual_adj}} for the misuse tests, where Robocurve is already working, and {{row:ai_misalignment_counterfactual_adj}} for the rest, so {{row:ai_counterfactual_adj}} in all; the evaluator's share of the resources behind its own tests ({{row:ai_attribution_share_shared}}; it builds on open simulators, benchmarks and models), times the mobiliser's share for the developers and standards bodies who act; the site's missing-data discount, since nothing is measured yet.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event, because an evaluator that closes stops testing; a running one reaches {{row:scale_share_if_running}} of the hoped-for reach on average, since some stay small. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}. About one draw in five of the simulation is zero: the new charity closes.
- **Harms and other good**: safety-washing and benchmark-chasing take {{row:speedup_harm_share}} of the value and published jailbreaks {{row:hazard_harm_share}}; injuries prevented and other good below catastrophic scale add {{row:unmodelled_benefits_adj}}.

### What drives the result

- the chance of an AI catastrophe, the typical cut per dollar against misuse, the mobiliser's share and the years a cut counts (shared);
- how much of the misuse testing bears on catastrophic misuse: for catastrophes the world survives, Rethink's typical project against misuse cuts deaths far more per dollar than its typical project against misalignment, so this small part of the work gives most of the result;
- how much developers and standards bodies act on the results;
- how much of the misuse testing Robocurve or others would publish anyway.

### Biggest uncertainties

- **Whether robot safety testing touches catastrophic risk at all.** Today's robot models are small and their failures hurt a few people at a time. The model credits the share of the testing that bears on catastrophes (embodiment as a way around misuse safeguards, robot fleets, control of AI with actuators) at a typical AI safety project's value; that share is a judgment, from 5% to 35% of the misuse tests.
- **Whether anyone acts.** No study measures what an outside robot safety evaluation changes, and most robots are made in China, out of easy reach of a European evaluator; the uptake judgment runs from 0.2 to 1.2 times a typical project's, and the result carries the site's missing-data discount.
- **What others would do.** Robocurve already publishes much of the misuse testing and is growing; it could cover most of this work in five years, or stay with general frontier models on a few arms.
- **The near-term good.** If robot fleets grow far faster than forecast, the injuries prevented could matter more than the 5% share given here.

### What isn't modelled

- Injuries and deaths from unsafe robots prevented, with privacy, discrimination and single attacks: the catastrophic-risk family has no branch for harms below catastrophic scale, so they are a 5% share of benefits not modelled, sized by a worked estimate (about 4%).
- The work that doesn't bear on catastrophic risk, about five sixths of the spending: valued only through that share.
- How an evaluation changes models, standards and the risk: a stand-in, the typical project's cut per dollar times a judged uptake, for the whole result.
- Certification for a fee: the programme publishes and advises, it doesn't certify products.
- Founders' and funders' alternatives: not subtracted, as for every charity on the site.

### How this model was checked

Built with the site's idea recipe on the catastrophic-risk template, from the same idea skeleton as the other catastrophic-risk ideas, and checked by the mechanical preflight. The independent audit rounds had not yet been run when this was written.

### Sources

- Kaylene Stocking and Bear Häon, [The Case for Physical AI Safety](https://www.lesswrong.com/posts/zEXhmzZF4wng3K3Ds/the-case-for-physical-ai-safety) (LessWrong, 20 July 2026); [PAISI](https://paisi.ai).
- The AI Insider, [Robocurve raises $10M in seed funding](https://theaiinsider.tech/2026/09/15/robocurve-raises-10m-in-seed-funding-to-expand-independent-robotics-benchmarking/) (September 2026); Sun et al., [Refuses in Chat, Complies with Arms](https://arxiv.org/abs/2610.14043) (October 2026).
- TechCrunch, [Can Safeworld convince people that gen-AI robots won't hurt them?](https://techcrunch.com/2026/10/05/can-safeworld-convince-people-that-gen-ai-robots-wont-hurt-them/) (October 2026).
- Robey et al., [Jailbreaking LLM-Controlled Robots](https://arxiv.org/abs/2410.13691); Sermanet et al., [Generating Robot Constitutions & Benchmarks for Semantic Safety](https://arxiv.org/abs/2503.08663) (CoRL 2025); Qin et al., [EmbodiedGovBench](https://arxiv.org/abs/2604.11174) (2026); Li et al., [Vision-Language-Action Safety](https://arxiv.org/abs/2604.23775) (2026).
- Hundt and Azeem, LLM-Driven Robots Risk Enacting Discrimination, Violence, and Unlawful Actions (International Journal of Social Robotics, 2025; [release](https://www.eurekalert.org/news-releases/1105395)); Perlo et al., [Embodied AI: Emerging Risks and Opportunities for Policy Action](https://arxiv.org/abs/2509.00117) (2025).
- UL Solutions, [Navigating the new EU Machinery Regulation](https://www.ul.com/resources/navigating-new-eu-machinery-regulation-eu-20231230); Layne, [Robot-related fatalities at work in the United States, 1992-2017](https://stacks.cdc.gov/view/cdc/230667) (2023); Payscale, [Senior Machine Learning Engineer salary in the Netherlands](https://www.payscale.com/research/NL/Job=Senior_Machine_Learning_Engineer/Salary).
- Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public), x-risk presets; Karger et al., [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf) (2023).
