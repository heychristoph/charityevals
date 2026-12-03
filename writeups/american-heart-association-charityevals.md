### Summary

The American Heart Association is the largest US charity for heart disease and stroke. It funds research, runs public health campaigns and lobbies for heart-healthy laws. It also runs community blood-pressure and CPR programmes, and sells CPR courses and hospital quality programmes. This is charityevals' own model of its research, public health education and advocacy in the year to June 30, 2026. Its community services are a separate model, [community programmes](/american-heart-association/american-heart-association-charityevals-community). So are its fee-funded courses and hospital programmes, [professional education](/american-heart-association/american-heart-association-charityevals-professional).

We estimate **{{result}} years of healthy life per $1,000** you give to this work. The community-services model gives **{{result:american-heart-association-charityevals-community}}**. The charity's figure in the rankings weights the two by spending: about seven parts this model to one part community services. Course and hospital fees pay for the professional-education work, so it has weight 0. Almost all of this model's result rests on judgment: how much of the world's heart disease a year of research averts, how far the campaigns change behaviour, and how much of the US burden a year's policy wins remove. None of the four branches has measured outcomes for the charity's own spending.

### What the charity does

The charity spent $1,114M on programmes in 2025-26, and $244M on management and fundraising:

- **Research, $211.2M (19% of programmes):** $189M of new awards in the year, mostly to US universities and hospitals: fellowships, career development awards and research networks. It held an average of 2,294 active awards worth $584M.
- **Public health education, $376.5M (34%):** Go Red for Women, stroke warning signs, Life's Essential 8, the Nation of Lifesavers CPR campaign and the Kids Heart Challenge in more than 16,000 schools. The advocacy programme is part of this line: it counts 208 state and community victories and 17 federal successes in the year. Of this line, $172.8M is the educational share of joint activities with fundraising (Heart Walks, Heart Balls, Go Red events, direct mail), and $53.6M is donated advertising.
- **Professional education and training, $445.1M (40%):** CPR and emergency care courses (over 20 million people a year worldwide), Get With The Guidelines in more than 2,600 US hospitals, clinical guidelines, scientific meetings and journals. Course materials, subscriptions and other fees brought in $549.2M.
- **Community services, $81.6M (7%):** blood-pressure programmes with health centres (HeartCorps, Check. Change. Control.), Hands-Only CPR training, and Social Impact Funds grants.

Donated goods and services ($96.5M, mostly advertising space) are left out of the costs, as everywhere on the site. Management and fundraising are spread over the programmes, about {{row:overhead_ratio}} on each programme dollar.

### How the impact happens

**Research.** Research leads to new drugs, devices, tests and guidelines, which reach practice about 17 years after the money is spent. A year of the world's cardiovascular research brings those advances forward. The charity gets credit for its share of that research.

**Advocacy.** The charity lobbies for laws that cut heart disease and stroke: tobacco taxes and flavour bans, sugary drink taxes, school nutrition standards, CPR and emergency plans in schools, coverage and research budgets. Each year's wins lower the burden for years, shared with the other groups that campaign for them.

**Public education.** The campaigns reach tens of millions of Americans. A small share of them make a lasting change: they get their blood pressure checked and treated, quit smoking, eat better, or call 911 sooner for a stroke.

### How the model works

Research is the medical-research template's chain, with the same field-wide figures as other models of heart research:

- **Burden:** the world's cardiovascular burden, 436 million DALYs a year (GBD 2023).
- **Share averted:** what a year of the field's research averts once adopted, {{row:share_burden_averted_per_research_year}} a year (a shared judgment with a wide range), worked out from the fall in coronary deaths in rich countries.
- **Timing:** brought forward {{row:years_brought_forward}} years, after a wait of {{row:years_until_effect}} years.
- **Adjustments:** our trust in the evidence ({{row:research_evidence_adj}}), then the charity's share of the world's cardiovascular research funding, industry's included: {{row:research_attribution_share_shared}} of {{row:world_research_funding}} a year.
- **Check:** a 9% return in UK health gains with a 17-year lag implies about twice the healthy years per dollar of the chain. The model shows both rows.

Advocacy has two branches:

- **Tobacco:** the site's shared figure for the share of the US smoking burden a typical year's US tobacco wins avert, with half of the gain coming about 8 years later and half about 40 years later. The charity's share among the groups behind the wins is {{row:tob_attribution_share_shared}}. Second-hand smoke averted is counted as a side effect.
- **Other heart and stroke policy:** {{row:adv_share_burden_averted}} of the US cardiovascular burden (16.5 million DALYs a year) averted by a typical year's wins, our judgment. The charity's share among the groups behind them is {{row:adv_attribution_share_shared}}, as the usual lead group.

Both count the site's shared years a won reform counts, and credit the lawmakers who pass the laws through the mobiliser's share.

Public education is a chain from campaign studies:

- **Reach:** about {{row:edu_people_reached}} people a year take in the messages (no count is published).
- **Change:** {{row:edu_change_share}} of them make a lasting change. That is a fifth of the average effect in a meta-analysis of US health campaigns, since most of this reach is light.
- **Effect:** each change cuts the person's cardiovascular risk by {{row:edu_risk_cut}}, for {{row:edu_effect_years}} years.
- **Credit:** the charity's own share of the campaigns' resources, {{row:edu_attribution_share_shared}}, after the donated advertising and volunteers' time.

**Deaths by age.** The DALYs in every branch are mostly years lost to deaths, mostly at old ages. As everywhere on the site, each DALY is split into its illness part and the deaths behind the rest. Each death is valued at the site's value of a death by age, using GBD's age split. Three quarters of US cardiovascular deaths come at 70 or older.

Every branch is multiplied by the shared "How much we count a programme whose results aren't measured" (50% by default), because none has measured outcomes. The result divides spending by what past work of the kind achieved, so it is a past average. The next dollar counts at the charity's own figure, {{row:marginal_vs_past_average}} of the average: it holds about a year of spending in liquid reserves and ran a surplus.

### What drives the result

- **The missing-data discount and the next dollar against the past average** (your value judgments, and the charity's reserves).
- **The share of the burden a year of research averts.**
- **How many people the campaigns change:** {{low:edu_change_share}} to {{high:edu_change_share}}.
- **Years brought forward and the years a won reform counts.**
- **The discount rate:** a long wait for research and a 40-year wait for half of the tobacco gains make the result sensitive to it.

Research gives about two fifths of the result, public education somewhat under a third and advocacy the rest.

### Biggest uncertainties

- No study measures what one funder's research is worth. The chain is calibrated on returns-to-research studies, whose authors call them best-case figures and which count only UK gains.
- Credit is split by share of funding. Industry pays for most cardiovascular research, and we count all of it.
- No one has measured what the charity's campaigns change. Awareness of heart disease as women's leading killer rose alongside Go Red and then fell back, so awareness alone moves little.
- The policy branches rest on our judgment of what a typical year's wins avert. The charity counts its wins, but not their health effect.
- Much public health education spending is joint with fundraising events. We count it as the accounts allocate it.

### What isn't modelled

- The Heart Disease and Stroke Statistics report and the research workforce the fellowships train (in a small unmodelled share).
- Economic gains from research (not health).
- The professional-education work: CPR courses, Get With The Guidelines and the clinical guidelines. Fees pay for it, so it is modelled separately at weight 0.

### How this model was checked

First build (2026-11-27): mechanical checks (lint, the normalization invariants, the simulation, the reference class) and new shared facts: the US and world cardiovascular burdens, the cardiovascular research field's yearly result and funding, the US adult share, US cardiac arrests, the bystander-CPR survival gain and survivors' ages, and the charity's next-dollar figure.

Independent audit round 1 (pass on highs; 2 medium, 10 low). What changed:
- **Volunteers' time:** public education's credit now counts volunteers' hours (about 2 million a year, at the US hour value) beside the donated media, as the credit rule asks. Its share fell from 86% to {{row:edu_attribution_share_shared}}.
- **The field's funding:** the shared figure's range now matches its own explainer ($17bn to $40bn, industry at 4% to 12% of its R&D), and every heart-research model reads it.
- **Smaller fixes:** the world burden is a shared figure; the US burden stays at GBD 2019's 16.1 million, and its deaths per DALY is a point; figures in the text are live; the advocacy and unmodelled explainers say what they cover. The result moved from 0.0024 to 0.0023.
- **Declined:** committing the regenerated simulation files, which the build's batch rules leave to the merge.

Independent audit round 2: pass, no high or medium, 1 low (wording, fixed).

### Sources

- American Heart Association, [Consolidated Financial Statements, June 30, 2026 and 2025](https://www.heart.org/-/media/Annual-Report/2025-2026-Annual-Report-Files/FY_25_26_American_Heart_Association_Audited_Financial_Statements.pdf) (audited).
- American Heart Association, [2025-26 Annual Report](https://www.heart.org/en/-/media/Annual-Report/2025-2026-Annual-Report-Files/FY_25_26_American_Heart_Association_Annual_Report.pdf).
- American Heart Association, [Form 990 for the year to June 30, 2025](https://www.heart.org/-/media/Annual-Report/2024-2025-Annual-Report-Files/AHA_2024_2025_IRS_Form_990.pdf) (programme descriptions and lobbying).
- Ballreich et al. (2021), [Allocation of NIH funding by disease category in 2008 and 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC7841468/), JAMA Network Open (US burden of disease, GBD 2019).
- Glover et al. (2014), [the return on UK cancer research](https://www.ebi.ac.uk/europepmc/webservices/rest/PMC4058434/fullTextXML), BMC Medicine, with the cardiovascular figure it cites.
