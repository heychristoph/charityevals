### Summary

The Trevor Project runs a round-the-clock crisis line by phone, chat and text for LGBTQ+ young people aged 13 to 24 in the US and Mexico, a moderated online community, research, advocacy and training. Our two models of its fiscal 2025 (August 2024 to July 2025) cover every programme. The crisis services, about nine-tenths of programme spending, come to **{{result}} years of healthy life per 1,000 dollars**; the research, advocacy and education come to **{{result:the-trevor-project-charityevals-advocacy}}** ([research, advocacy and education](/the-trevor-project/the-trevor-project-charityevals-advocacy)).

A crisis conversation costs about {{row:cost_per_contact}} with overhead. No controlled trial of any crisis line's effect exists, so the effect is borrowed from trials of single-session help for young people: a small easing of distress for a few months. The suicides a contact may avert add a smaller part. Both are discounted for missing data, and the result is mostly uncertainty.

### What the charity does

In the year to 31 July 2025 Trevor's counselors, staff and about 1,100 volunteers answered more than 390,000 calls, chats and texts (450,000 the year before). Until 17 July 2025 Trevor also answered, under a federal contract, about half the contacts from young people who chose the LGBTQ+ option of the 988 Suicide and Crisis Lifeline; the government closed that option, taking an estimated $25 million a year from Trevor, and about half its staff left in two rounds of cuts. TrevorSpace, its online community for 13- to 24-year-olds, had 32,000 users. Its research team runs a national survey of 18,000 LGBTQ+ young people and published four peer-reviewed papers, including a study of anti-transgender laws in *Nature Human Behaviour*; its advocacy team fought anti-LGBTQ+ bills in the states and the 988 closure in Washington; its educators trained about 6,800 adults who work with young people.

The audited accounts show $73.2 million of spending: crisis services $54.7 million, research $2.1 million, advocacy and education $2.9 million, management $5.8 million and fundraising $7.8 million. They include $2.4 million of donated legal work and advertising, which the models count as others' resources, not Trevor's cost.

### How the impact happens

A young person in distress reaches a counselor, who listens, assesses suicide risk, helps them through the moment, makes a safety plan and refers them on; a few at imminent risk are connected to emergency services. Studies of US crisis lines without a control group find callers' distress and suicidality fall during the call and keep falling over the following weeks. Whether that averts suicides is contested: studies of the 988 Lifeline's rollout find no detectable fall in suicide where more calls came to be answered, while a trend comparison finds youth suicides lower than expected after 988 began.

The advocacy works through laws: Trevor's own study found that state anti-transgender laws raise suicide attempts among transgender and nonbinary young people by 38 to 44% across ages 13 to 24 (7 to 72% for under-18s), so a bill defeated spares them that, where the defeat was the campaigners' doing. The training works through the adults around young people.

### How the models work

The crisis model follows the site's wellbeing template:

- **Cost**: the crisis services column less its donated services, with its share of management and fundraising: {{row:cost_total}}.
- **Reach**: 390,000 contacts, at a judged {{row:contacts_per_person}} contacts per young person ({{row:people_reached}} young people), anchored on Trevor's own count of the young people its volunteers supported; each repeat contact adds a quarter of a first contact's effect. 32,000 TrevorSpace users.
- **Effect**: {{row:initial_effect_sd}} standard deviations of distress just after a contact, fading over about five months, from 50 trials of single-session help for young people (0.19 for adolescents, 0.14 against active controls), turned into WELLBYs at the site's rate, with the site's household share. TrevorSpace gets a third of that effect, judged.
- **Suicides**: the young people's suicide rate (14 per 100,000 a year at 15 to 24), ten times higher for those reaching out, a tenth of the excess removed while the contact's effect lasts; valued at GiveWell's weights for ages 15 to 24.
- **Adjustments**: trust in single-session trials, for publication and small-study bias ({{row:cri_evidence_adj}}; the step from a structured session to a crisis conversation is taken once, in the effect size); what would have happened anyway, from a survey of Trevor's users (26% would not have contacted another line, 48% were unsure) and a general line's judged effect for the rest; Trevor's share of the resources against volunteers' hours and donated services; the share of answered contacts that are real conversations; the wait before a gift is spent; the site's missing-data discount on both branches. The suicides take every step but the trust in single-session trials, since they rest on the mortality studies instead.

The advocacy model follows the rights-advocacy template as a past average: the year's spending against the year's results, then the next dollar's share of that average (Trevor's own figure: room, use and how it's run). Its first branch is the anti-transgender bills defeated: the transgender and nonbinary young people in states where bills were fought and defeated, the share of defeated bills that would have become law that session without the campaigns (anchored on the share of tracked bills that passed), and Trevor's share of the campaigners' spending from the co-advocates' Form 990s; the harm spared is the rise in suicides (the youth suicide rate the crisis model reads, transgender people's higher rate from Danish registers, and the rise in attempts Trevor's study found) and in distress. Its second branch is the adults trained, each working with a few LGBTQ+ young people.

### What drives the result

- **The site's missing-data discount**, which both models carry in full.
- **How long a contact's effect lasts** (two months to a year) and **how large it is** (0.05 to 0.3 standard deviations).
- **The WELLBY's value in healthy years**, a shared slider.
- **How many times each young person reaches out** (2.7 to 8 contacts) and **how much a repeat contact adds** (0 to 60% of a first contact's effect).
- **Whether contacts avert suicides**: the contacters' risk and the share a conversation removes each move the result by up to about half upward and a fifth downward.
- For the advocacy model, **how many defeats the campaigns caused** and **Trevor's share of the campaigning**, each spanning about tenfold.

### Biggest uncertainties

- No controlled evaluation of Trevor's or any crisis line's effect on wellbeing; the effect is borrowed from structured single-session trials.
- Whether crisis lines avert suicides: the evidence runs from a precise null at the margin of capacity to an 11% fall in youth suicides after 988, which cannot be separated from other changes.
- Trevor counts contacts, not people; repeat contacts are judged.
- Who would have helped otherwise: since 988 the general line is better known, and its LGBTQ+ option has closed.
- The cost per contact after the cuts may differ from fiscal 2025's.
- For the advocacy, the effect of the laws rests on one study by Trevor's own researchers, on self-reported attempts in an online sample.

### What isn't modelled

Referrals followed into ongoing care, against emergency rescues some young people experience as harmful and conversations that go badly: a net {{row:unmodelled_benefits_adj}} share. For the advocacy, the research's use by others (+10%) and backlash against visible campaigning (−2%). The failed campaign to keep 988's LGBTQ+ option counts nothing. The volunteers' own experience is not counted.

### How this model was checked

The models pass the site's mechanical preflight (lint, invariants, units, simulation, sources, shared figures). Round 1 of the independent audit (one auditor per model) found 2 high, 1 medium and 6 low issues in the crisis model and 2 high, 2 medium and 7 low in the advocacy model. In the crisis model: the doubt that a crisis conversation is not a structured session is now taken once (the evidence step is publication bias only); contacts per young person are anchored on Trevor's count of the young people its volunteers supported (4, not 2.5), with a repeat contact credited a share of a first one; the suicides no longer take the wellbeing evidence step; the wait before a gift is spent follows the reserves (0.4 years, the later $45M gift noted); the 988 network's resources no longer cut the credit for contacts on Trevor's own lines. In the advocacy model: the counterfactual asks only whether a bill would have passed that session, since the years a defeat counts are the site's figure; the suicides start from the measured youth suicide rate the crisis model reads, times transgender people's relative rate; the study's estimate for all 13- to 24-year-olds anchors the rise; Trevor's share of the campaigning comes from the co-advocates' 990s; others' use of the research counts on the law branch only. Round 2 (a scoped verification of each model) passed the advocacy model with 7 low issues; five wording fixes were made without changing its values, and two are left for the next revision: anchoring the share of a rise in attempts that carries through to deaths on the Danish registers' ratio of attempt and death rates (it would lower the 0.8 to about 0.6, the result by about 8%), and reading the National Center for Lesbian Rights' own Form 990 with an anchor for the share of the national groups' work spent on state bills from HRC's programme split. It found 1 medium and 2 low issues in the crisis model, all wording: the story's question on the evidence step still asked the transfer question now taken in the effect size, and the repeat-contact credit had no question; both are fixed, with the contacts-per-person reasoning and the drivers' ranges. A verification round of the crisis model follows.

### Sources

- The Trevor Project, [audited consolidated financial statements, year ended 31 July 2025](https://storage.googleapis.com/trevor-web-public/2026/08/0b8bc890-fs-thetrevorproject-073125-short-final-signed.pdf): functional expenses (p. 5), the 988 contract (note 1), in-kind contributions (note 6), net assets (notes 8-9).
- The Trevor Project, [Form 990 for the year ended 31 July 2025](https://storage.googleapis.com/trevor-web-public/2026/08/57a2ec37-fy25-trevor-990-final-signed-public-disclosure.pdf): programme descriptions, government grants, spending in Mexico (Schedule F).
- The Trevor Project, [Annual Report fiscal 2025](https://storage.googleapis.com/trevor-web-public/2026/08/903d573e-ttp_fy2025_annualreport.pdf) and [fiscal 2024](https://storage.googleapis.com/trevor-web-public/2025/10/984088db-ttp_annualreport_-fy2024_web.pdf): contacts, volunteers, TrevorSpace, research, advocacy and training.
- Schleider and Weisz (2017), [meta-analysis of single-session interventions for youth psychiatric problems](https://pubmed.ncbi.nlm.nih.gov/28117056/), *Journal of the American Academy of Child and Adolescent Psychiatry*.
- Gould et al. (2007), [An evaluation of crisis hotline outcomes. Part 2: suicidal callers](https://pubmed.ncbi.nlm.nih.gov/17579545/), and Kalafat et al. (2007), [Part 1: nonsuicidal crisis callers](https://pubmed.ncbi.nlm.nih.gov/17579544/), *Suicide and Life-Threatening Behavior*.
- Hoffberg, Stearns-Yoder and Brenner (2020), [The effectiveness of crisis line services: a systematic review](https://pmc.ncbi.nlm.nih.gov/articles/PMC6978712/), *Frontiers in Public Health*.
- Hansen, Kannan and Zhang (2026), [The impact of suicide hotlines on health: evidence from 988 implementation](https://www.nber.org/papers/w35601), NBER Working Paper 35601.
- Marcotte (2026), [The 988 Suicide and Crisis Lifeline and suicide](https://docs.iza.org/dp19038.pdf), IZA Discussion Paper 19038.
- Patel, Liu and Jena (2026), Suicide mortality among adolescents and young adults after launch of a suicide and crisis lifeline, *JAMA* 335(19), [summarised by The Policy Scientist](https://www.thepolicyscientist.com/post/did-the-introduction-of-the-988-suicide-and-crisis-lifeline-lead-to-fewer-suicides-among-adolescents).
- Green, Goldbach and Rhoades (2019), [Is there a need for LGBT-specific suicide crisis services?](https://sswr.confex.com/sswr/2019/webprogram/Paper35449.html), Society for Social Work and Research.
- Erlangsen et al. (2023), [Transgender identity and suicide attempts and mortality in Denmark](https://pubmed.ncbi.nlm.nih.gov/37367977/), *JAMA*.
- Erlangsen et al. (2025), [Use of suicide prevention helpline services by first-time, frequent, and daily callers](https://pubmed.ncbi.nlm.nih.gov/40842143/), *Australian and New Zealand Journal of Psychiatry*.
- Lee et al. (2024), [State-level anti-transgender laws increase past-year suicide attempts among transgender and non-binary young people in the USA](https://pubmed.ncbi.nlm.nih.gov/39327480/), *Nature Human Behaviour*.
- Williams Institute (2025), [How many adults and youth identify as transgender in the United States?](https://williamsinstitute.law.ucla.edu/publications/trans-adults-united-states/)
- Hatzenbuehler et al. (2010), [The impact of institutional discrimination on psychiatric disorders in lesbian, gay, and bisexual populations](https://pubmed.ncbi.nlm.nih.gov/20075314/), *American Journal of Public Health*.
