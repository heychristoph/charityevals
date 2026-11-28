### Summary

Special Olympics, Inc. (SOI), in Washington, DC, is the international headquarters of the Special Olympics movement: it accredits about 207 national and state Programmes, which run year-round sport for people with intellectual disabilities, organises the World Games, and runs health screenings and an inclusive-schools programme, largely with US federal money. Our estimate for its 2025 spending on sport, schools and fitness programmes is **{{result}} years of healthy life per $1,000**; its health screenings and training of health workers, modelled separately, come to {{result:special-olympics-charityevals-health}}.

A participant's year of sport is cheap, about {{row:cost_per_participant_year}} across the movement, but the gain in wellbeing from it is judged from studies of other measures (self-concept, social skills, mood), many of the counted participants train only now and then, and volunteers and the Programmes' own money provide most of the resources, so SOI's share of the credit is modest. No controlled study measures what Special Olympics does for life satisfaction, so every branch counts at the site's missing-data slider (default 50%).

### What the charity does

SOI is not the movement: each accredited Programme (the 50 US states, DC, and about 157 countries) is a separate organisation with its own board and accounts, which SOI does not consolidate. SOI sets the rules, accredits and supports the Programmes, gives them grants ($64.0 million in 2025), runs the World Games (Turin hosted the World Winter Games in March 2025), and runs two large federally funded programmes: Unified Champion Schools in US schools (the Department of Education's $36 million a year) and Special Olympics Health (a CDC cooperative agreement, about $23 million spent in 2025). We model SOI alone, the organisation a gift to specialolympics.org reaches, with its grants counted as the activities they fund and the Programmes' own spending as others' resources.

In 2025 SOI and its four small affiliates spent $186.0 million (audited, year to 31 December): programme services $157.5 million, fundraising $21.7 million, management $6.7 million. The accounts' three programme lines cut across the programmes, so we split the money:

| Spending, 2025 | Amount | How it is valued |
|---|---|---|
| Donated goods and services (volunteer clinicians, supplies, media) | $12.0 million | others' resources: out of the cost, into the health model's credit share |
| Direct-mail appeals booked as public education (joint costs) | about $11.9 million (our estimate from the 2024 Form 990's $13.9 million) | fundraising: spread over the programmes as overhead |
| Health screenings and training of health workers (about 70% of the health cash: CDC agreement $23.2 million, other about $8 million) | about $22 million | the health model |
| Fitness, Young Athletes' health work, family health forums (the other 30% of the health cash) | about $9 million | this model's fitness branch |
| Unified Champion Schools (Department of Education $37.1 million, abroad about $3 million) | about $40 million | this model's schools branch |
| Sport: support to Programmes, sport grants, World Games, communications | the rest, about $62 million | this model's sport branch |

### How the model works

The model follows the site's template for social services in rich countries, with three branches whose results are in WELLBYs:

- **Sport** (about three-quarters of the result): the movement counts 4.1 million athletes and 1.0 million unified partners. From the 51 US state Programmes' accounts ($292.5 million in 2024) and the far cheaper Programmes elsewhere, we judge the movement spends about {{row:cost_per_participant_year}} a participant a year on sport. SOI's sport spending over that is its share of the participant-years, with partners counted at {{row:partner_weight}} of an athlete. A year of sport is taken to lift an athlete's wellbeing by {{row:sport_effect_sd}} standard deviations, turned into life-satisfaction points at the site's shared rate, with {{row:family_share}} more for the family. The step from the studies' measures (self-concept, social skills, mood) to life satisfaction is in that effect size. Adjustments: {{row:sport_evidence_adj}} for the studies' internal validity, {{row:sport_implementation_adj}} for the share of counted participants who train through a season, {{row:sport_counterfactual_adj}} for those who would have found sport anyway, and the coaches' and volunteers' time (1.4 million people) as others' resources, which leaves the paid spending {{row:sport_attribution_share_shared}} of the resources.
- **Schools**: the Department of Education's money reaches about 10,000 US schools, about {{row:ucs_cost_per_school}} each. We count {{row:idd_students_per_school}} students with intellectual or developmental disabilities taking part per school, with the same gain as a year of sport (Unified Sports with classmates, leadership and whole-school events), plus a small share for their classmates who take part. Schools' staff time is others' resource (SOI's share {{row:ucs_attribution_share_shared}}); the evaluation's evidence is weaker than the sport literature ({{row:ucs_evidence_adj}}).
- **Fitness**: SOI's health report counts 105,110 athletes in its fitness programmes in 2025 (at least six weeks of activity and nutrition lessons), paid for from SOI's health money; each is counted at {{row:fit_vs_sport_year}} of a year of sport, with SOI's share of the resources {{row:fit_attribution_share_shared}}.
- **Waiting**: a gift waits about {{row:gift_to_grant_years}} years before it is spent (a shared judgment from the balance sheet), discounted in every branch.
- **Not modelled, as a share** (+{{row:unmodelled_benefits_adj}}): coaches' and volunteers' own satisfaction, athletes' fitness, friendships and leadership that outlast the year, and public attitudes, against injuries and displaced local fundraising.

### What drives the result

- **The missing-data slider**: both branches rest on judged reach and literature effects, so the result scales with it.
- **The effect of a year of sport** ({{range:sport_effect_sd}} standard deviations).
- **The exchange rate between WELLBYs and healthy years**, a shared slider.
- **How a dollar of headquarters support compares with a dollar spent locally** ({{range:soi_vs_programme_value}}).
- **How many counted participants train regularly** ({{range:sport_implementation_adj}}).

### Biggest uncertainties

- No trial measures what a year of Special Olympics does for an athlete's life satisfaction; the one randomised trial (Özer and others 2012, 38 Turkish youths, eight weeks of Unified soccer) measured social competence and behaviour, and the systematic review of 46 studies (Tint, Thomson and Weiss 2017) finds benefits but weak designs.
- The participant counts are the Programmes' own, not audited; large Programmes in Asia count school participants who may play on a day or two a year.
- What the movement spends per participant: there are no combined accounts, and costs differ about a hundredfold between the US and the largest Programmes.
- The split of SOI's programme lines into sport, schools and health is ours, from the federal grants' spending and judgments.

### What isn't modelled

Volunteers' and coaches' own wellbeing, athletes' physical health from training, lasting friendships and jobs, and attitudes changed by the Games and campaigns are in the share for effects not modelled. Health screenings and health-worker training are the [health model](/special-olympics/special-olympics-charityevals-health). The direct-mail appeals' educational content is not valued: it is treated as fundraising.

### How this model was checked

Built 2026-11-28 from the template for social services in rich countries, then audited by an independent reviewer with the audit-cea checklist (rounds in audits/special-olympics-charityevals/). Round 1 passed on highs with 1 medium and 8 lows. The medium: the step from the studies' measures to life satisfaction was discounted twice, in the effect size and again in the evidence adjustment; it is now only in the effect size (evidence 0.6 to 0.75). The lows: the movement's cost per participant now includes the schools money ($80 to $85), the US school count has a range (8,300 to 11,000), classmates' families are no longer counted, a gift's wait is discounted as in the health model, and the story, write-up and anchors (Hassett and others 2024, Lloyd and others 2023) were corrected. The health model's round 1 moved the fitness and family health programmes into this model as a third branch. The result moved from 0.0089 to 0.0103 healthy years per 1,000 dollars. Round 2 passed with no high or medium finding; its one low, adopted, counts the fitness branch's participants from SOI's Annual Health Report 2025 (105,110 athletes) instead of the annual report 2024's wider headline (300,000), which lowers the result by about 6%.

### Sources

- Special Olympics, Inc. and Affiliates, [Combined Financial Report, December 31, 2025](https://media.specialolympics.org/resources/planning-and-finance/Finance/Special-Olympics-Inc-2025-Audited-Financial-Statements.pdf): statement of activities (p. 5), functional expenses (p. 7), donated goods (note 2), grants to Programmes (note 5).
- Special Olympics, Inc., [Form 990 for 2024](https://media.specialolympics.org/resources/planning-and-finance/Finance/Annual_Reports_990s/Special-Olympics-2024-IRS-form-990.pdf): joint costs (Part IX line 26), grants (Schedules F and I).
- Federal Audit Clearinghouse, [single audit 2025](https://app.fac.gov/dissemination/summary/2025-12-GSAFAC-0000422855): federal awards spent.
- Special Olympics, [2025 Global Reach Report](https://media.specialolympics.org/resources/reports/reach-reports/2025-Global-Reach-Report-External.pdf) and [Annual Report 2024](https://media.specialolympics.org/resources/reports/annual-reports/2024-Special-Olympics-Annual-Report.pdf).
- US state Programmes' Forms 990 for 2024, via [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/search?q=%22special+olympics%22).
- Center for Social Development and Education, UMass Boston, [Unified Champion Schools 2023-2024 Annual Evaluation](https://www.umb.edu/media/umassboston/editor-uploads/center-for-social-development-and-education/documents/2023-2024-SO-Annual-UCS-Eval-Report---Final---Share-2.pdf).
- Kapsal and others (2019), [Effects of physical activity on the physical and psychosocial health of youth with intellectual disabilities](https://doi.org/10.1123/jpah.2018-0675); Buecker and others (2020), [Physical activity and subjective well-being in healthy individuals](https://doi.org/10.1080/17437199.2020.1760728); Özer and others (2012), [Effects of a Special Olympics Unified Sports soccer program](https://doi.org/10.1016/j.ridd.2011.09.011); Hassett and others (2024), [Effects of sport or physical recreation for adults with physical or intellectual disabilities](https://doi.org/10.1136/bjsports-2023-107123); Lloyd and others (2023), [Young adults with IDD who participate in Special Olympics are less likely to be diagnosed with depression](https://doi.org/10.1007/s00127-022-02406-8); Tint, Thomson and Weiss (2017), [Physical and psychosocial correlates of Special Olympics participation](https://doi.org/10.1111/jir.12295); Dykens and Cohen (1996), [Effects of Special Olympics International on social competence](https://doi.org/10.1097/00004583-199602000-00016).
