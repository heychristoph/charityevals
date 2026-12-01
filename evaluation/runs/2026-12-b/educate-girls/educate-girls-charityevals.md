### Summary

Educate Girls works in villages of Rajasthan, Madhya Pradesh, Uttar Pradesh and Bihar, where many girls never start school or leave early: it finds out-of-school girls and gets them enrolled, runs remedial classes in government primary schools, and helps young women who left school pass Grade 10 through the state open schools. Our model of its year to March 2025 gives **{{result}} years of healthy life per 1,000 dollars**. About two thirds of the result comes from the remedial classes, which two randomised trials found raise test scores a great deal, and most of the rest from the girls enrolled; the enrolment work and the Grade 10 programme have no controlled evaluation, so they rest on judgments and are discounted for missing data.

### What the charity does

The Indian charity, Foundation to Educate Girls Globally, spent 11,475 lakh rupees (about {{row:total_expenses}} with its US affiliate's own spending beyond its grants) in the year to March 2025, the latest with audited accounts. Most of it pays field staff ({{row:staff_cost_share}} of spending), backed by {{row:tb_volunteers}} unpaid village volunteers. It runs three programmes:

- **Enrolment and retention (Vidya).** Staff and volunteers survey villages door to door, find girls aged about 6 to 14 who are out of school, counsel their families and help with enrolment and documents. In 2024-25 they enrolled {{row:enr_girls}} girls; 85% of the previous year's girls were back at the start of the next school year. The programme also runs girls' councils and trains school management committees.
- **Remedial learning (Gyan Ka Pitara).** Classes in Hindi, English and maths for boys and girls of Grades 3 to 5, grouped by level, in 3,966 government schools: {{row:lrn_children}} children in 2024-25.
- **Second-chance Grade 10 (Pragati).** Young women aged 15 to 29 study in village camps for the Grade 10 exams of the state open schools: {{row:prg_learners}} enrolled in 2024-25; of the previous year's cohort in Rajasthan, 71% sat the exams and, in the charity's words, "53% successfully earned their credentials".

The accounts don't split spending by programme, so the model splits it by judgment, anchored on the one district project the charity has costed: about {{row:enr_share}} on enrolment, {{row:lrn_share}} on remedial learning and {{row:prg_share}} on Pragati. That puts the all-in cost at about {{row:enr_cost_per_girl}} per girl enrolled and {{row:lrn_cost_per_child}} per child in remedial classes.

### How the impact happens

Children who learn more read and count better as adults, and adults who read and count better earn more; part of a learning gain fades, and the part that lasts raises earnings over a working life, shared with the household. A girl back in school learns for each year she stays. Girls who stay in school longer also tend to marry later, have fewer children, and have children who survive more often.

### How the model works

Each programme is a branch with its own adjustments, valued through the site's shared figures for education: each standard deviation of skill that lasts into adult life raises earnings by {{row:edu_earnings_per_sd}}, and {{row:edu_persistence}} of a gain lasts; the earnings start after about {{row:years_until_work}} years and are discounted. Girls' gains are counted at {{row:women_earnings_share}}, since many women in rural North India don't work for pay.

- **Remedial learning**: the recent randomised trial of the programme as run today at scale (Madhya Pradesh, 2022-24) found 1.25 standard deviations more after two years; the impact bond trial of an older version (Rajasthan, 2015-18) found 0.31 over three years. Weighted {{row:lrn_new_rct_weight}} to the recent trial, which tests the programme as run today, a child-year of classes adds {{row:lrn_sd_per_child_year}} standard deviations. Because the trials' test is close to what the classes teach (the charity added its own items to it) and the recent effect is far above other trials of the approach, after school closures had pushed learning very low, only {{row:lrn_evidence_adj}} of it is counted as skill that pays. The charity counts the children and its own trials measure the effect, so this branch isn't discounted for missing data.
- **Enrolment**: each girl enrolled stays a judged {{row:enr_years_in_school}} further years, attends school {{row:enr_implementation_adj}} as often as a typical pupil, and learns {{row:enr_sd_per_school_year}} standard deviations a year in school; {{row:enr_counterfactual_adj}} of that schooling is judged not to have happened without the charity. The credit is split with the volunteers' time at the local wage, leaving the charity {{row:enr_attribution_share}}; the government's added spending on the girls (meals, books, uniforms) is public money spent because the charity enrolled them, and mostly reaches the girls themselves, so it isn't counted as a co-funder.
- **Pragati**: a year's study is valued like a school year's learning, for the {{row:prg_implementation_adj}} who study through to the exams.

The girls' added schooling also counts through their future children's survival, at a judged cut in under-five deaths per year of a mother's schooling, and through births averted: the lives that don't start count at the reader's weight for lives that never start (none by default), and the farmed animals those people would have eaten count as suffering spared. Gifts wait {{row:gift_to_grant_years}} years on average before they are spent (the unspent funds of the Indian charity and its US affiliate, which holds multi-year grants not yet paid, over their spending), discounted.

### What drives the result

The value of later earnings dominates, so the discount rate, the share of a learning gain that lasts and the earnings gain per standard deviation move the result most. Of the model's own inputs, the trust placed in the remedial trials' effect moves it most, then how many girls would have gone back to school anyway and how long they stay, and how much of their skills women turn into earnings. Counting lives that never start in full would turn the result negative, since girls' schooling averts births.

### Biggest uncertainties

- How much of the remedial trials' gain is lasting, general skill. The recent effect is among the largest in education research, measured on a test close to the classes' content, after school closures had pushed learning very low; the older trial found about a sixth as much a year.
- How many of the girls enrolled would have gone back to school anyway. The charity's counts are independently checked, but no study compares villages with and without the programme.
- How long the girls enrolled stay and how much they attend.
- How spending divides between the programmes, which the accounts don't show.

### What isn't modelled

Benefits of girls' schooling beyond earnings, child survival and births (later marriage, the girls' councils' life skills, school committees' improvement plans), against the crowding of classes, are one judged share ({{row:unmodelled_benefits_adj}}); siblings and neighbours helped are a small judged share ({{row:spillover_ratio}}). A school year is valued only through the learning it adds, not through credentials or staying on to secondary school; the Grade 10 certificate's own value is only in the range of Pragati's learning gain. Grants by the US affiliate to organisations other than the Indian charity are not modelled.

### How this model was checked

Independent audits (audits/). Round 1 found one high and four medium findings, all fixed: the government's added spending on the girls enrolled was taken out of the credit split (it is mobilised public money, mostly a transfer to the girls); the US affiliate's own programme spending was added to the cost and its unspent funds to the wait; the doubts about the remedial trials' size were moved into one adjustment, the trial weight now answering only which trial stands for today's programme; the discount for women's earnings became a shared figure for rural India, with a proposal for every education model; and births averted got their own rows (lives not started, at the reader's weight, and the animals they would have eaten). Lows fixed too: attendance counted relative to a typical pupil, child survival not passed through the learning evidence step, an earnings wait for the older girls enrolled, girls' share of the trial sample, and the story split by programme. Round 2 confirmed every fix and passed; open from it: the US affiliate's grants to partner organisations whose enrolments the charity counts aren't in the cost (about 7-10% lower if they are), and the charity's spending record doesn't yet show the affiliate's grants to other partners.

### Sources

- [Educate Girls, Annual Report 2024-2025](https://www.educategirls.ngo/wp-content/uploads/2026/02/Annual-Report-2024%E2%80%932025.pdf)
- [Educate Girls, Annual Progress Report FY2024-25](https://www.educategirls.ngo/wp-content/uploads/2025/05/Educate-Girls-Annual-Progress-Report-FY2024-25.pdf)
- [IDinsight and Sambodhi, Educate Girls Audacious Project evaluation: final report (2025)](https://www.idinsight.org/wp-content/uploads/2025/02/EducateGirls-FinalReport_updated.pdf)
- [IDinsight, Educate Girls Development Impact Bond: final evaluation report (2018)](https://www.educategirls.ngo/wp-content/uploads/2022/10/Educate-Girls-DIB-Final-Evaluation-Report_2018-06-10.pdf)
- [Educate Girls (US affiliate), Form 990, ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/organizations/464493359)
- [Social Impact Report FY2024-25, Bahraich district (Social Stock Exchange filing)](https://nsearchives.nseindia.com/corporate/FEGG_SSE_29062025195153_Annual_Social_Impact_Report_FY2024-25.pdf)
- [Periodic Labour Force Survey 2023-24 (press release)](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2057970)
- [ASER 2024 state reports](https://asercentre.org/wp-content/uploads/2022/12/Rajasthan-2.pdf)
