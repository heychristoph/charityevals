### Summary

This is an idea, not a charity. The site's owner, Christoph, argues that insurers pricing the risk of deploying AI would turn safety into a cost companies feel, because safer deployments would pay lower premiums. Independent risk models and loss data, he argues, are the missing public good that the existing players (AIUC, Armilla) don't publish.

This model is the nonprofit version. A small US organisation builds an open AI loss database on a common taxonomy: public lawsuits, settlements, fines and incident costs, collected from court records and filings by agents and pipelines with analysts reviewing the output, plus anonymised claims that carriers agree to share. It also builds open risk models, including scenarios of correlated and severe losses, free for insurers, reinsurers and insurance regulators. The model counts only what the commercial insurers, the industry's data services and the existing incident databases would not publish anyway.

A dollar counts as part of the new charity's first five years, about {{row:cost_total}} in all, with the shared chance that a new organisation succeeds and the shared missing-data discount, which counts only {{row:missing_data_adj}} of the result (the site's setting, 10% to 100%: nothing here is measured, so the chain's figure is cut to that share). On that basis the idea comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} on the model's ranges. Most of that figure is uncertainty, and the model scales the idea down hard, for three reasons:

- insurance prices frequent, small losses, and catastrophic AI risk lies beyond what insurers cover;
- the nearest precedent, cyber insurance, has so far been a weak lever on companies' security;
- insurance also makes risky deployment easier, a harm the model counts.

The idea is the owner's. Ideas of his like this one, outside his own businesses, are modelled the same way, critically. His advocacy version, for mandatory AI liability insurance, is a separate model and an alternative to this one, not an addition: [ai-liability-insurance-mandate](https://charityevals.org/ai-liability-insurance-mandate).

### What the idea is

The owner's pitch: "insurers pricing AI deployment risk turn safety into a cost companies feel, since safer deployments pay lower premiums. Independent risk models and loss data are the missing public good that existing players (AIUC, Armilla) don't publish." It gives no team, budget or place; those are ours.

**The market.** AI insurance is young and growing:

- **AIUC**, the Artificial Intelligence Underwriting Company, launched AIUC-1, a standard for AI agents, in July 2025, and sells audits and insurance. In September 2026 it [raised $40 million](https://fintech.global/2026/09/17/aiuc-raises-40m-to-police-risk-in-frontier-ai-agents/), $55 million in all, to extend its audits, standards and insurance from agents to frontier models.
- **Armilla** sells AI liability cover [led by Chaucer at Lloyd's](https://www.insurancejournal.com/news/international/2025/05/07/822314.htm), for hallucinations and model drift.
- **Munich Re** has sold [performance guarantees for AI](https://www.munichre.com/en/solutions/for-industry-clients/insure-ai/faq.html) since 2018. Its premium depends on "the quality of the model and its performance stability".
- Testudo, another Lloyd's Lab graduate, insures companies that deploy AI.
- **The closest competitor** is the industry blueprint ["Underwriting the Agent Economy"](https://www.underwriting-agents.com/report.pdf) (July 2026, AIUC with QBE, Generali and RAND, with Stanford, AVERI, Anthropic and OpenAI authors). It recommends a shared AI incident database run as an industry resource on the model of CyberAcuView (combining public and private policyholder data, built with LLM extraction), a voluntary anonymised reporting database at NIST (like NASA's aviation ASRS) and carrier-led accumulation modelling. If carriers or NIST build these, the charity's data would be partly redundant; what stays for an independent open version is data and models anyone can check and regulators can use. The model prices this in the counterfactual shares (misuse {{range:misuse_counterfactual}}).
- Deloitte [projects](https://www.deloitte.com/us/en/insights/deloitte-insights-magazine/issue-33/ai-insurance-ai-risk.html) about $4.7 billion of AI premiums a year by 2032. In a Geneva Association [survey of 600 companies](https://www.genevaassociation.org/sites/default/files/2025-10/genai_report_pr_0110_0.pdf), over 90% wanted cover for generative-AI risks.

At the same time, carriers are excluding AI. Verisk's [optional exclusions](https://www.independentagent.com/vu_resource/verisk-to-roll-out-new-general-liability-exclusions-for-generative-ai-exposures/) let general liability insurers exclude generative-AI losses from January 2026.

**The data gap is real.** RAND's 2026 report, [The Insurability of Artificial Intelligence](https://www.rand.org/content/dam/rand/pubs/research_reports/RRA5100/RRA5130-1/RAND_RRA5130-1.pdf), finds "public information on AI claims data is nonexistent". As of mid-2026 it knew of no data that could estimate the size of AI losses. It recommends that researchers, brokers, carriers and reinsurers build a common taxonomy for AI incidents, claims and controls. But in its version each carrier's data stays confidential, and only aggregates are shared. The commercial players build their own models for their own books and don't publish them. The AI Incident Database and the OECD's incident monitor are open, but they carry no costs.

**But the tail is not insured.** RAND puts AI-caused pandemics and extinction-level events "beyond the scope of U.S. insurability", and its accumulation scenarios stop at losses across many firms. Policy limits run to tens of millions of dollars. So insurance prices hallucinations, lawsuits and fraud, not catastrophe. The catastrophe-relevant part is indirect: controls priced on frontier developers and on deployers of powerful agents that also cut tail risk, and risk models that let legislators set liability or insurance requirements. Gabriel Weil, for example, [proposes](https://cyber.harvard.edu/events/tort-law-tool-mitigating-catastrophic-ai-risk) liability insurance requirements that scale with a model's dangerous capabilities, and punitive damages for the risks that can't be insured.

**And insurance has been a weak lever before.** Woods and Moore [reviewed the evidence on cyber insurance](https://tylermoore.utulsa.edu/govins20.pdf) as a way to govern security. They found that 45% of pricing algorithms filed with US regulators didn't consider security at all, that insured firms had "little additional incentive to comply" once covered, and no evidence that premium discounts improved security. Their verdict: "Cyber insurance appears to be a weak form of governance at present." The closest precedent for a shared loss database, the US government's planned [cyber incident repository for insurers](https://www.route-fifty.com/cybersecurity/2017/04/dhs-preps-cyber-incident-data-repository/291403/), heard from insurers that they would need 10 to 15 years of data. No public dataset from it was found.

**The version modelled.** A nonprofit can't underwrite, and certification exists already (AIUC-1). What it can do is the owner's public good: open loss data and models that anyone, regulators included, can check. It is a US team of an actuary or catastrophe modeller and a data engineer, who found it, growing to {{row:actuary_fte_later}} actuaries and modellers, {{row:engineer_fte_later}} data engineer, {{row:coding_analyst_fte_later}} coding analysts who review what the pipeline collects, and part-time legal and operations staff. Each role is priced at the national median pay of its occupation with employer costs, not at the cost of a year of field work.

### How the impact would happen

Every route by which the charity could do good or harm was listed before the chain was chosen, and each was sized roughly. The shares are each route's share of the total by those quick estimates.

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Insurers price AI deployment on controls, and deployers adopt safety controls to pay less | modelled | 9% | the owner's route; most of the modelled value, scaled down by the cyber-insurance precedent |
| Regulators and legislators use the models to set liability or insurance requirements for frontier developers | modelled | 4% | requirements scaled to dangerous capabilities need risk models; inside the same uptake judgment; counts only the requirement a regulator would set on the data's own account, and is zero if the mandate version is also funded |
| Frontier developers face premiums and audits as insurers move from agents to models | modelled | 3% | AIUC is extending to frontier models; inside the same uptake judgment |
| Industry or NIST shared incident database makes the charity redundant (the July 2026 blueprint) | modelled in the counterfactual | — | priced in the counterfactual shares, not as an extra route |
| Staff who go on to other AI-safety jobs | modelled, capped | 23% | the site's family rule (9 December 2026): only the career uplift the job causes, at this model's own mix of work, capped at 30% (10% to 50%) of the value without it; their later work beyond that is their next employer's model's |
| Everyday AI losses priced better and victims compensated | in a catch-all | 1% | +8%, no anchor |
| Accumulation scenarios show reinsurers and regulators correlated losses | in a catch-all | under 1% | +3%; below catastrophe size |
| Funders and researchers use the loss data | in a catch-all | under 1% | +1% |
| Harm: moral hazard, and insurance that makes risky deployment easier and sooner | in a catch-all | 5% | −35%; cheaper cover across the whole market against a benefit cut to the catastrophe-relevant tenth; the cyber precedent's near-zero net effect is the anchor |
| Harm: false precision, "insured means safe", insurance instead of regulation | in a catch-all | under 1% | −3% |
| Plaintiffs' lawyers use the loss data in tort claims against developers | in a catch-all | under 1% | about +2% |
| Carriers use the data to exclude AI, so deployers carry the risk themselves | in a catch-all | under 1% | about 0, either way: may slow risky deployment or leave it uninsured |
| The taxonomy set early becomes the standard | left out | under 1% | under 5%, either way |
| Journalists and the public read the loss figures | left out | under 1% | about +1% |
| Information value: whether AI losses can be measured and priced at all | left out | under 1% | about ±1% |
| Harm: leaked confidential claims data | left out | under 1% | under 1%: only aggregates published |
| Version: a nonprofit or mutual insurer | ruled out | — | needs capital far beyond a charity; carriers already underwrite |
| Version: a certification standard | ruled out | — | AIUC-1 exists |
| Alternative version: advocacy for mandatory AI liability insurance | modelled separately, an alternative | — | its own idea model, [ai-liability-insurance-mandate](https://charityevals.org/ai-liability-insurance-mandate): one or the other would be founded, never both, so the results are never added. The data's use by regulators is a route here; the campaign is not |

**Counting each change once, and the ceiling.** The insurer, regulator and frontier-developer routes end in the same change, safer AI practices because risk has a price. They sit inside one uptake judgment on one budget, so the change is counted once. A separate policy branch for liability requirements would count the same change twice. Every route values the charity's spending at a typical small AI-safety project's cut, scaled down by evidence, counterfactual and credit, plus {{row:unmodelled_benefits_adj}} for the catch-alls. So the sum stays below what the same money would buy at a typical project.

The chain runs like this. Open loss data and models let insurers price AI risk by the controls a company has, and let regulators set requirements. Companies adopt safety controls to pay less, or to meet the requirements. The model values this as the site values all AI safety work: a typical small project's cut in the yearly risk of an AI catastrophe per dollar, from Rethink Priorities' cross-cause model, applied to this charity's spending. That cut is then scaled by the share of the data and models that bears on catastrophe ({{row:loss_data_catastrophe_share}}) and by how far prices and rules change practice ({{row:uptake_adj}}).

### How the model works

- **What a dollar is.** A dollar is a share of the new charity's budget over its first five years, the site's shared span for ideas. The budget is built from typed roles and prices, not from the shared cost of a work-year of field research ($250,000) or the shared new-charity budget (which comes from charities in low-income countries on stipend pay and can't pay an actuary and a data engineer in the United States).
  - **Roles.** Each full-time role is the national median pay of its occupation (Bureau of Labor Statistics, May 2025: actuaries $130,000, software developers $135,980, lawyers $159,670, paralegals $62,890 lifted by {{row:analyst_pay_multiple}} for insurance knowledge, administrative services managers $114,130) plus employer costs of {{row:employer_load}}. Year one is an actuary ({{row:actuary_fte_year_1}}), a data engineer ({{row:pipeline_engineer_fte_year_1}}, joining after a notice period), coding analysts ({{row:coding_analyst_fte_year_1}}), part-time legal and operations staff, build compute and half a year of data and hosting, about {{row:budget_year_1}}.
  - **Later years.** {{row:actuary_fte_later}} actuaries and modellers, {{row:engineer_fte_later}} engineer, {{row:coding_analyst_fte_later}} coding analysts, {{row:legal_fte_later}} lawyer, {{row:operations_fte_later}} operations; AI compute of about {{row:pipeline_compute_per_year}}, court-records data of about {{row:pacer_data_per_year}} (PACER's $0.10 a page capped at $3 a document, with free copies where others have fetched them), hosting of {{row:hosting_security_per_year}} and an outside accuracy check of {{row:error_audit_per_year}}. The charity grows into that full size at the shared pace. That is about {{row:cost_total}} in all.
- **Delivery: automated collection, with people who check it.** The owner's change: instead of analysts and modellers coding lawsuits, settlements and filings by hand, agents and pipelines collect them from court records and filings and code them into the taxonomy. The model counts {{row:court_records_automation_share}} of the collection and coding as done that way (40% to 90%: the owner's 'automated' is the high end; a 2026 benchmark found three systems recovering only about half of expert-filled values from 1,320 civil judgments, while extraction from structured filings and narrow fields with verification works), against {{row:manual_analyst_fte}} analysts needed by hand. What stays human is the hand-coded rest plus review and correction at {{row:review_effort}} of the hand effort on the automated part, giving {{row:coding_analyst_fte_later}} analysts. Automation is not free: an engineer to keep the pipeline running and correct errors, compute at published prices, purchased court data and an outside accuracy check are all counted. The by-hand cost of the same work over the automated cost is {{row:automation_efficiency}} at the best guess (below 1 means analysts' pay is low against the engineer, compute and checking, so automation saves nothing here; the range includes cases where it does), and records after review are {{row:record_quality}} as good as an analyst's own. Both multiply the typical project's value per dollar (that project is staffed by people) in ai_evidence_adj.
- **The effect.** All of the spending is AI work. Only the catastrophe-relevant part counts (below). Of that part, {{row:ai_misuse_cost_share}} bears on catastrophic misuse (AI-enabled attacks on critical infrastructure, weapons uplift), the AI safety field's typical mix. The insurable misuse losses, deepfake fraud and misinformation, are not catastrophic misuse, and RAND puts the catastrophic channels beyond what insurance covers. The rest bears on AI systems failing or going beyond what their deployers meant. Each part takes Rethink Priorities' typical cut per $1 million of the yearly risk of AI extinction, and of a catastrophe that kills over a tenth of people. These are the site's shared figures, with the AI chance your slider. A running new charity gets {{row:scale_share_if_running}} of the hoped-for effect, the shared share for new charities that keep going but stay small.
- **Timing.** The money is spent on average about {{row:spend_wait_years}} years after the gift. The data start from nothing. Insurers price on sparse data before it is actuarially credible, but they told the US government's cyber repository project they would need 10 to 15 years of data to make a difference, and rules take longer. So prices and rules follow about {{row:work_to_effect_years}} years later. The effect counts the site's standard years a change lasts, discounted from the gift.
- **Adjustments.**
  - *How far the work beats or trails a typical project* ({{row:ai_evidence_adj}}): the {{row:loss_data_catastrophe_share}} of the data and models that bears on catastrophe, times the uptake of that part, {{row:uptake_adj}}.
  - *The share no one else would have done* ({{row:ai_counterfactual_adj}}), weighted by where the value lies: {{row:ai_misuse_value_share}} of the deaths averted come from the misuse part.
  - *Its share of the credit* among the researchers who build the taxonomy, the incident databases it reuses and co-funders ({{row:ai_attribution_share_shared}}), times the site's mobiliser share for the carriers, companies and regulators who act on the data. The carriers who contribute claims also price on them, so they are credited once, as adopters.
  - *The site's missing-data discount* ({{row:missing_data_adj}}, 10% to 100%): nothing here is measured, so the chain's result is multiplied by it, a shared setting readers can move.
  - *Staff alumni, capped.* People employed over the span ({{row:fb_staff_people}}, the programme's spending over this organisation's own cost of a staff work-year, {{row:own_work_year_cost}}, over the average stay) go on to other AI-safety work. Only the extra field work the job causes counts ({{row:fb_staff_share_working}} of their later work-years, 3% to 25%), valued at this model's own mix of misuse and misalignment work, not the field's typical mix, and the route is capped at {{row:alumni_cap_share}} of the model's value without it, so it counts {{row:alumni_cap_factor}} of its uncapped size. Their later work beyond the uplift is their next employer's model's.
  - *The success step.* The charity keeps going with the shared chance {{row:organisation_success}}, drawn as one event. One that closes leaves data no one updates.
  - *Side effects.* Other good of {{row:unmodelled_benefits_adj}}. Harm from moral hazard and faster deployment of {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years, and from false precision of {{row:hazard_harm_share}}.

### What drives the result

- The shared chance of an AI catastrophe, and a typical misuse project's cut in it per dollar (your slider and the site's shared figures).
- The share of what insurers price that bears on catastrophe, {{range:loss_data_catastrophe_share}}.
- How far prices and rules change practice, {{range:uptake_adj}}, with the cyber-insurance record as the reference class.
- Moral hazard and cheaper cover speeding deployment, {{range:capabilities_dollars_per_dollar}} of capabilities investment per dollar.
- How much of the data and models others would have published anyway, {{range:misuse_counterfactual}}.
- The missing-data discount, {{row:missing_data_adj}} (10% to 100%), and the staff-alumni cap, {{row:alumni_cap_share}} (10% to 50%).
- How much of the collection agents can do, {{range:court_records_automation_share}}: it moves the cost and so the credit per dollar.
- The weight you give to future generations (none by default, the site's setting for lives that never start) and the discount rate.

### Biggest uncertainties

- **Whether pricing small losses moves catastrophe-relevant practice.** Insurance prices hallucinations, lawsuits, privacy breaches and fraud. The controls that lower those premiums (output checks, human review, logging) overlap only in part with the ones that matter for catastrophe (misuse safeguards, evaluations of dangerous capabilities, control of powerful agents). The catastrophic tail is excluded.
- **Whether insurance governs at all.** In cyber, insurers asked few questions about security, priced little on it and enforced less, because brokers steer clients to the easiest underwriter. AI insurance may repeat this. The high end of the uptake range is where AI insurers, or regulators setting requirements, do better.
- **Whether carriers share data.** Claims data are commercially sensitive. RAND's own proposal keeps each carrier's data private. Without contributed claims, an open database rests on lawsuits, fines and news reports, which lag and miss most losses.
- **Moral hazard.** Cover makes it easier to deploy AI agents sooner and with less care. Better data makes cover cheaper and more available for the whole market, while only a tenth of the data bears on catastrophe. In cyber, moral hazard has offset much of insurance's pull on security. The model counts this as a large harm, up to cancelling the benefit.
- The result as a whole is mostly this kind of uncertainty: a chain of judgments and forecasts, each with a wide range.

### What isn't modelled

- **Staff who go on to other AI-safety jobs, beyond the cap.** Counted only as the career uplift, capped; the uncapped route at this model's own mix would be many times the model's value (the data themselves are valued far below a typical project), which is why the cap binds. The cap binds in nearly all draws, so this route's value is the cap share times the model's own value and the staff-count ranges barely move it. Their later work is credited to their next employers' models.
- **Cheaper delivery buying more data per dollar** is counted only through the automation multiples (a stand-in).
- **The advocacy version** for mandatory AI liability insurance is a separate alternative model, never added to this one; this model's regulators route counts only the requirement a regulator would set on the data's own account and is zero if the mandate version is also funded.
- **Other good in a catch-all share** of {{row:unmodelled_benefits_adj}} of the modelled value: everyday losses priced better and victims compensated, accumulation scenarios below catastrophe size, funders' and researchers' use of the data, plaintiffs using it in tort claims, and carriers excluding AI (either way).
- **Harms in the speed-up and hazard shares**: moral hazard and faster deployment ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years), and false precision or insurance offered instead of regulation ({{row:hazard_harm_share}}).
- **Left out:** public and media attention (about +1%), an early taxonomy becoming the standard (under 5%, either way), the information value of learning whether AI losses can be priced (about ±1%), and leaks of contributed claims data (under 1%).
- **Smaller AI disasters**, killing fewer than a tenth of people: no published forecast, so not counted.
- **Founders' and funders' alternatives** are not subtracted, as for every charity on the site. The staff's forgone pay counts as part of the cost when credit by share of resources is on.

### How this model was checked

**Reworked on 9 December 2026 to the owner's new plan:** automated collection from court records and filings in place of analysts and modellers by hand, with the team and cost rebuilt from roles at fair pay, sourced prices for compute and court data, and the missing-data discount stated as a number; the advocacy version modelled as a separate alternative idea; and staff alumni counted by the site's new family rule (counterfactual uplift, capped; 9 December 2026). Independent audit pending. The rest of this section is the earlier checks.

Built with the build-idea-cea skill on the catastrophic-risk template. It uses the site's shared figures for AI risk, the typical project's cut per dollar and a new charity's success, laid out on the family's template; it reads no other model's result. Preflight passes. The builder checked the key quotes against their pages (RAND's report and Woods and Moore's paper from their PDFs) and listed the impact routes from the owner's pitch and the lenses. Round 1 of the independent audit (audit-cea, idea models) found three high and two medium problems, all fixed:

- The misuse part had valued insurable fraud and deepfake losses at the cut for catastrophic misuse. Its share is now the AI safety field's typical mix of the catastrophe-relevant work, the site's shared figure.
- The carriers had been cut twice, once in the credit share and once as adopters. They are now counted once, as adopters.
- Moral hazard and cheaper cover are now sized on the same base as the benefit, anchored on the cyber-insurance record.
- The time from data to effect had contradicted its own source. It now runs from two to twelve years.
- Uptake is now anchored on the cyber market.
- Lower-severity fixes: RAND's link was corrected, generic quotes were replaced with fitting anchors, three small routes were added, and this page names the advocacy version as possibly stronger.

Together these lowered the result by about five sixths. Round 2, a check of these fixes, is pending.

### Which figures are the owner's and which are evidenced

| Figure | Whose | Basis |
|---|---|---|
| Collection and coding done by agents and pipelines, {{row:court_records_automation_share}} | owner's plan (the high end of the range) | 2026 legal-extraction benchmark (about half of expert values recovered) and a tribunal-judgment study with manual verification; judgment |
| Review effort, {{row:review_effort}} | our judgment | the benchmark's false-fill rates; no anchor |
| Pay of each role | evidenced | Bureau of Labor Statistics medians, May 2025, plus employer costs (our estimate, the same figure the other reworked AI-safety ideas use) |
| Compute and court-records data | evidenced prices, judged volumes | Anthropic's published prices; PACER's fee schedule |
| Uptake, relevance to catastrophe, moral hazard | our judgments | the cyber-insurance record (Woods and Moore), RAND |
| Staff-alumni uplift and cap | the site's family rule, judgments | counterfactual career uplift 3% to 25%, cap 10% to 50%; no measure for a nonprofit's staff |
| Chance the charity survives and the scale a survivor reaches | the site's shared figures | no evidence found that moves them for a small low-cost team, so the shared figure is kept |

### Sources

- The site's owner, the idea's pitch on the [Ideas page](https://charityevals.org/ideas) (December 2026).
- Romanosky and Robinson (RAND), [The Insurability of Artificial Intelligence](https://www.rand.org/content/dam/rand/pubs/research_reports/RRA5100/RRA5130-1/RAND_RRA5130-1.pdf) (2026).
- Woods and Moore, [Does insurance have a future in governing cybersecurity?](https://tylermoore.utulsa.edu/govins20.pdf), IEEE Security & Privacy (2020).
- FinTech Global, [AIUC raises $40m](https://fintech.global/2026/09/17/aiuc-raises-40m-to-police-risk-in-frontier-ai-agents/); Insurance Journal, [Chaucer and Armilla's AI cover](https://www.insurancejournal.com/news/international/2025/05/07/822314.htm); Munich Re, [aiSure FAQ](https://www.munichre.com/en/solutions/for-industry-clients/insure-ai/faq.html); Big I, [Verisk's generative-AI exclusions](https://www.independentagent.com/vu_resource/verisk-to-roll-out-new-general-liability-exclusions-for-generative-ai-exposures/).
- The Geneva Association, [Gen AI Risks for Businesses](https://www.genevaassociation.org/sites/default/files/2025-10/genai_report_pr_0110_0.pdf) (press release, October 2025); Deloitte Insights, [AI insurance](https://www.deloitte.com/us/en/insights/deloitte-insights-magazine/issue-33/ai-insurance-ai-risk.html).
- Berkman Klein Center, [Gabriel Weil on tort law and catastrophic AI risk](https://cyber.harvard.edu/events/tort-law-tool-mitigating-catastrophic-ai-risk); Lior, [Insuring AI](https://jolt.law.harvard.edu/assets/articlePDFs/v35/2.-Lior-Insuring-AI.pdf), Harvard Journal of Law & Technology (2022).
- "Underwriting the Agent Economy", [industry blueprint](https://www.underwriting-agents.com/report.pdf) (AIUC with QBE, Generali, RAND and others, July 2026).
- Route Fifty, [DHS preps Cyber Incident Data Repository](https://www.route-fifty.com/cybersecurity/2017/04/dhs-preps-cyber-incident-data-repository/291403/) (2017).
- U.S. Bureau of Labor Statistics, Occupational Outlook Handbook, May 2025 medians: [actuaries](https://www.bls.gov/ooh/math/actuaries.htm), [software developers](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm), [lawyers](https://www.bls.gov/ooh/legal/lawyers.htm), [paralegals](https://www.bls.gov/ooh/legal/paralegals-and-legal-assistants.htm), [administrative services managers](https://www.bls.gov/ooh/management/administrative-services-managers.htm).
- [PACER fees](https://pacer.uscourts.gov/pacer-pricing-how-fees-work); Anthropic, [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing); the [LEGEX benchmark](https://icml.cc/virtual/2026/80600) (ICML 2026 abstract) and [Automatic Information Extraction From Employment Tribunal Judgements Using Large Language Models](https://arxiv.org/abs/2403.12936) (abstract; figures to check against the page).
- Trout, [Liability and Insurance for Catastrophic Losses](https://arxiv.org/abs/2409.06673), the case for the advocacy alternative.
- METR's [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864) and the other young AI-risk organisations' returns the site reads: the programme share.
- The site's shared AI-risk figures: Karger et al., [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf), and Rethink Priorities' [cross-cause model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public/blob/main/ccm/interventions/intervention_definitions/xrisk_interventions.py).
