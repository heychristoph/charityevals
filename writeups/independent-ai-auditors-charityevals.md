### Summary

This is an idea, not a charity. Coefficient Giving asks for a professional, consistent audit service whose technically informed assessors carry out the external audits and evaluations that new AI laws lean on. This model takes the source's own version: a US nonprofit that audits large frontier AI developers' compliance with their safety frameworks and runs the independent model evaluations the EU's Code of Practice asks for, growing to about {{row:assessors_at_scale}} assessors. Counting a dollar as part of the new charity's first five years, about {{row:cost_total}} in all, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} in 90% of the simulation's draws. The result is mostly uncertainty: no one runs this yet, nothing measures what audits do to the risk of an AI catastrophe, and the value rests on shared forecasts of that risk and on what a typical dollar of AI safety work does to it.

### What the idea is

Recent laws lean on outside assessment of frontier AI developers. Illinois' AI Safety Measures Act (signed July 2026) requires each large frontier developer, one training models over 10^26 operations with over $500 million in revenue, to retain an independent auditor every year from 2028, to check that it complies with its own safety framework and to publish a redacted report. The EU's General-Purpose AI Code of Practice asks signatories to have "adequately qualified independent external evaluators" evaluate their most capable models, but lets a developer go ahead without them if it fails to find qualified evaluators "despite using early search efforts". California's SB 53 and New York's RAISE Act ask developers to say how third parties were involved, and California set up a registry of AI auditors in September 2026. Coefficient Giving's page says the laws "do not specify how these audits should actually work", best practices are not established, and "there may not be enough auditing capacity to meet near-term demand for even these established evaluations" ([Tailwind initiatives: Independent AI auditors](https://coefficientgiving.org/tailwind/initiatives/#independent-ai-auditors)).

It asks someone to "build and provide a professional, consistent service offering, with assessors who are technically informed": a clear methodology, credible assessors (including subcontracts with existing evaluators), calibrated reporting and excellent internal security. This model takes that version as it stands. The new charity is a US nonprofit with its staff in the San Francisco Bay Area and Washington, D.C. In its first year two founders and one or two assessors build the methodology and run pilot evaluations; from 2028 it takes on Illinois' yearly compliance audits and the EU external evaluations, growing to about {{row:assessors_at_scale}} assessors, with subcontracts, computing and secure facilities.

Others already do parts of this. METR runs pre-release tests with the developers' access, and ran a pilot third-party risk report with four developers in 2026; AVERI (the AI Verification and Evaluation Research Institute) sets audit standards and runs pilot audits; Apollo Research tests models for deception; the UK AI Security Institute and the US Center for AI Standards and Innovation test models before release; and accounting firms are building AI assurance practices. None runs a professional audit service of this kind as its main work. The model counts only what the new charity adds: Illinois' audits would mostly be done by someone, often with less technical depth, while the EU evaluations are where capacity is short.

The neighbouring idea of frontier lab accountability, also on Coefficient Giving's list, reviews developers' published claims from outside and compares their practices. This idea is the engaged auditor working with the developers' access and confidential information under the laws' audit rules; the two spend separate budgets and neither model counts the other's work.

### How the impact would happen

An audit or evaluation with access to unreleased models and internal practices finds gaps in a developer's safeguards or departures from its framework. The developer fixes some of them, regulators and the public learn whether the developer does what it says, and the prospect of the next audit keeps practices up. Each fix lowers, a little, the chance that a frontier model helps someone build a weapon or carry out a cyberattack, or escapes its developer's control. Audits in other industries show the catch: in a field experiment on environmental audits in Gujarat, auditors chosen and paid by the plants were largely corrupted, while independent ones reported truthfully and the plants cut their pollution (Duflo et al. 2013). An audit service works when it is independent, technically able and given real access.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of a new charity plus {{row:year_1_staff_work_years}} work-years of technical staff at the shared cost of a year of work on catastrophic risks; later years the shared fixed costs plus the assessors and about {{row:other_programme_costs}} a year of subcontracts, computing and security, growing into full size. That is about {{row:cost_total}} in all. Whoever pays, donors or developers' fees, the whole budget is counted.
- **Effect**: the family's shared chain. Each dollar of AI safety work is valued as a typical project's cut in the forecast risk of an AI catastrophe (Rethink Priorities' cross-cause model, the Existential Risk Persuasion Tournament's forecasts), deaths valued like every death and the future lost counted only where you count lives that never start (0% by default). About {{row:ai_misuse_cost_share}} of the work is aimed at misuse (weapons uplift, cyber), which a typical project cuts far more of per dollar than the risk of AI escaping control; the rest, including the compliance audits of whole frameworks, takes the misalignment figure.
- **Years**: the work's effect counts for the site's standard years, from about {{row:ai_years_until_effect}} years after the money is given (the budget is spent over five years), discounted.
- **Adjustments**: how far audits beat or trail a typical AI safety project ({{row:ai_evidence_adj}}, anchored on audits in other industries and on METR's findings at Anthropic being patched); the share of the audit work others would not have done ({{row:ai_counterfactual_adj}}); the charity's share of the resources behind its audits, the developers giving access and staff time ({{row:ai_attribution_share_shared}}), times the mobiliser's share for the fixes they make; and the site's missing-data discount.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Side effects**: an audit that passes a developer can lend a risky release legitimacy, and an auditor that lives on a few developers' fees can go soft ({{row:speedup_harm_share}} of the value); the auditor's own security could fail ({{row:hazard_harm_share}}); standards others reuse, assessors trained and smaller harms prevented add {{row:unmodelled_benefits_adj}}.

### What drives the result

- the chance of an AI catastrophe (the slider), what a typical dollar of AI safety work cuts of it and the share of people a catastrophe the world survives would kill (shared);
- the share of the audit work aimed at misuse, since a typical misuse project cuts the deaths of catastrophes the world survives far more per dollar than a typical misalignment project;
- the mobiliser's share, the years work counts and the missing-data discount (shared);
- how much an audit does against a typical project, and how much other auditors would have done anyway.

About one draw in five of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **Whether audits change what developers do.** Required audits can become box-ticking: Illinois' audit checks procedural compliance with the developer's own framework, not whether its models are safe, and short audits are unlikely to catch deliberate deception (Brundage et al. 2026). Audits with deep access that developers act on would be worth far more.
- **Who else would audit.** Accounting firms and existing evaluators will grow into the market. The charity's addition is largest where qualified evaluators are scarce, which may not last beyond the five years counted.
- **What a typical dollar of AI safety work does.** The shared figure spans a hundredfold, and the risk itself is a forecast.

### What isn't modelled

- **Measured effect.** Nothing measures how audits change the chance of a catastrophe; the typical project's cut per dollar stands in, scaled by a judgment.
- **Standards, people and smaller harms.** A methodology other auditors and regulators reuse, assessors who move on to other auditors or government institutes, and harms smaller than a catastrophe are a 10% share, not branches of their own.
- **Fees.** Developers must pay for Illinois' audits. The model counts the whole budget whoever pays; whether seed money grows fee income or fees replace donations later is a range around no effect.
- **Founders' and funders' alternatives.** What the founders and the money would otherwise have done is not subtracted, as for every charity on the site; the staff's forgone pay is counted as part of the cost when credit by share of resources is on.

### How this model was checked

Preflight passes. The independent audit rounds (audit-cea, idea models) are run by the session that started the build and are recorded here when they finish.

### Sources

- Coefficient Giving, [Tailwind initiatives: Independent AI auditors](https://coefficientgiving.org/tailwind/initiatives/#independent-ai-auditors): the idea (the page's text as the site's owner copied it, 1 December 2026, since the site blocks automated reading).
- METR, [Frontier AI safety regulations: a reference for lab staff](https://metr.org/notes/2026-01-29-frontier-ai-safety-regulations/) (January 2026); Skadden, [Illinois enacts AI safety law](https://www.skadden.com/insights/publications/2026/07/illinois-enacts-ai-safety-law-becoming-first-state) (July 2026); [General-Purpose AI Code of Practice, Safety and Security chapter](https://code-of-practice.ai/?section=safety-security), Appendix 3.5; Legal 500, [California's framework for verifying independent AI auditors](https://www.legal500.com/intelligence/united-states/technology/california-establishes-first-in-the-nation-framework-for-verifying-independent-ai-auditors) (September 2026): what the laws require.
- Brundage et al. (2026), [Frontier AI Auditing](https://arxiv.org/abs/2601.11699): assurance levels, how long audits take, their risks.
- Duflo, Greenstone, Pande and Ryan (2013), [Truth-telling by third-party auditors and the response of polluting firms](https://doi.org/10.1093/qje/qjt024); Short, Toffel and Hugill (2015), [Monitoring global supply chains](https://doi.org/10.1002/smj.2417): audits in other industries.
- METR, [Frontier Risk Report](https://metr.org/blog/2026-05-19-frontier-risk-report/) (May 2026); AVERI, [About](https://www.averi.org/about): existing third-party assessment.
- Rethink Priorities' cross-cause model and the Existential Risk Persuasion Tournament (Karger et al. 2023), through the site's shared figures on catastrophic risks.
