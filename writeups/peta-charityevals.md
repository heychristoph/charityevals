### Summary

People for the Ethical Treatment of Animals (PETA) campaigns against the use of animals in experiments, clothing, food and entertainment, runs vegan outreach and provides spay/neuter, fieldwork and shelter services in Virginia and North Carolina. Our model of its largest programme, campaigns aimed at companies and institutions (labs, airlines, food-industry sponsors and schools dropping animal tests; retailers dropping fur, exotic skins, mohair, cashmere and angora), comes to **{{result}} years of healthy life per $1,000**: the commitments cover tens of thousands of animals, each spared weeks of suffering at most. Its vegan outreach comes to **{{result:peta-charityevals-vegan-outreach}}**, mostly through the greenhouse gases of the milk and meals people stop buying; its companion-animal work to **{{result:peta-charityevals-companion-animals}}**, mostly the wellbeing of poor families whose animals it helps; and its work on government policy to **{{result:peta-charityevals-policy}} years of healthy life per $1,000**, a net harm at our best guess because replacing NIH-funded animal studies may slow medicine a little, though that effect could as well run the other way.

### What the charity does

We model People for the Ethical Treatment of Animals, Inc., the 501(c)(3) in Norfolk, Virginia, that takes the donations. The US "PETA Foundation" (the Foundation to Support Animal Protection) employs many of the lawyers, scientists and campaigners who work for PETA and bills PETA for them ($22.6m in the year, nearly all of the Foundation's own spending), so its work is already in PETA's accounts; modelling it too would count it twice. PETA's affiliates abroad are separate charities, except for the $2.4m PETA gave them, which counts as the work it funds.

In the year to 31 July 2025 PETA spent $84.7m: $25.1m on public outreach and education, $16.5m on international grassroots campaigns, $28.8m on research, investigations and rescue, $0.5m on merchandise, and $13.8m on fundraising and management. Of that, $4.8m was donated advertising, legal services and goods, which are other people's resources, so they come off the cost and off PETA's credit. The accounts don't split the rest by issue, so we split it by how many words PETA's own Form 990 narrative gives each issue, judgments shared by the four models: government policy about $13m, company campaigns about $20m, food and vegan outreach about $17m, companion animals about $17m.

The year's company wins include a university marmoset lab closed, Maleth Aero no longer flying monkeys to labs, Kewpie and the University of Wisconsin food institute's sponsors dropping animal tests, over 10,000 silicone frogs given to schools in place of dissected ones, and Von Maur, SHEIN's sellers, October's Very Own, Zumiez and Tailored Brands dropping fur, mohair, cashmere or exotic skins; Max Mara's fur-free pledge only ruled out a return, since it had sold no fur for several seasons. Its policy wins include NIH's move away from research using only animals and FDA's plan to replace animal tests of antibody drugs, with PETA among many groups pressing for both, and over 300 animals freed from an Oregon roadside zoo. PETA's glue-trap wins (Lowe's, Dollarama, Culver City) came after the year and are not counted.

### How the impact happens

Each company commitment means fewer animals bred, held or used: primates and rodents in labs (net of the share another lab, airline or supplier takes up), mink and foxes farmed for the fur the retailers no longer sell (net of buyers who go elsewhere), and goats, rabbits and reptiles for fibres and skins. Each animal spared counts the suffering the site's shared figures give it (facts/sad_factors.json, days of pain weighted by intensity, 2026 SADs), converted into chicken-equivalent pain days with Rethink Priorities' welfare ranges (goats at a pig's, the others at the site's stand-in for species it didn't estimate). Each commitment counts the site's one number of years before it would have come anyway, times a judged share of such pledges kept, and PETA is credited its share of the campaigning times the mobiliser's share, since the companies carry the changes out. The policy model works the same way for the federal changes, with a side effect on people's health in healthy years (research money behind each animal use, what research pays per healthy year, how much better or worse the replacing methods do, after research's 17-year lag), and counts the years sooner the zoo animals were freed.

### How the model works

Costs are the audited accounts, in cash, with fundraising and management spread over the programmes; this model's share is our split by issue and, within testing, between labs and companies and federal policy (facts/peta.json). Reach is the year's wins from PETA's Form 990 and annual review; the animals behind each commitment (a closed lab's marmosets, an airline's monkey shipments, a retailer's fur sales) are our judgments with wide ranges, since nobody counts them. The result is a past average (the year's spending over everything it won), so the next dollar is valued at PETA's own share of that average (facts/next_dollar.json).

### What drives the result

The retailers' shares of the US fur market (SHEIN's sellers and Von Maur most), how much of that fur buyers don't simply buy elsewhere, PETA's share of the push on those retailers, and the companies' and schools' rodents and frogs spared. Each animal spared counts weeks of suffering at most, and few are spared per dollar. In the policy model, the people's-health side effect drives the range.

### Biggest uncertainties

- How much fur, mohair, cashmere and exotic skin the year's retailers sold, and how much of it buyers replaced elsewhere.
- How much suffering a laboratory animal or a fur-farmed mink goes through: the shared figures are our judgment.
- Whether replacing animal studies helps or harms people's health (policy model, where it decides the sign), and how much use the federal changes end.
- The split of PETA's spending by issue, which its accounts don't give.

### What isn't modelled

Company wins with no animal count (Condé Nast and Hearst ending fur promotion, 200 companies added to the cruelty-free list, A Taste of Thai dropping coconuts picked by monkeys) are an unmodelled share, as are the entertainment company wins (Carnival's end of elephant-ride excursions, Fasig-Tipton's whipping ban) and the policy model's (Oregon's primate-centre law, Taiwan's FDA guidance, Mexico City's bullfighting change), less a small share for backlash against PETA's tactics. The good of the lives of animals never bred is none counted, for want of a sourced figure for their pain-free time.

### How this model was checked

Mechanical checks (scripts/preflight.ts, scripts/audit-model.ts) and independent audit rounds with the audit-cea skill, kept in audits/. Round 1 (4 high, 4 medium, 9 low), on a first version that held the company and policy work in one model, moved the company wins into this corporate-campaign model with shared suffering figures and the federal policy and zoo rescues into the policy model, gave the people's-health side effect its own row in healthy years, rebuilt the fur reach around what each retailer actually sold (Max Mara had sold no fur for several seasons), dropped the glue-trap wins that came after the year, recounted the issue split, took donated advertising out of the cost and credit, and asked the federal branch's questions once each. Round 2 of this model (2 high, 2 medium) dropped the evidence step's second discount for unmeasured outcomes, put mink, foxes, monkeys, goats and rabbits on the pig's welfare range, rebuilt the fur and primate suffering figures from hours and intensity (fur 30 → 20), and tied the retailers' fur to shares of the US market; the policy model's round 1 (3 high, 4 medium) rebuilt the health side effect from research returns and lag and split it between FDA and NIH, set PETA's federal credit by the advocates' spending, and stopped counting sanctuaries twice.

### Sources

- [PETA audited financial statements, year to 31 July 2025](https://www.peta.org/wp-content/uploads/2026/03/PETA-AFS-FY25.pdf)
- [PETA Form 990 for the year to 31 July 2025 (ProPublica)](https://projects.propublica.org/nonprofits/organizations/521218336)
- [PETA Annual Review 2025](https://annual-review.peta.org/wp-content/uploads/2026/01/Annual-Review-2025.pdf)
- [Carbone 2021, Estimating mouse and rat use in American laboratories](https://pmc.ncbi.nlm.nih.gov/articles/PMC7803966/)
- [USDA APHIS research facility annual usage summary, fiscal 2023](https://www.aphis.usda.gov/sites/default/files/fy2023-research-animal-use-summary.pdf)
- [Green, Smith and Mathur 2025, meta-analysis of interventions to reduce meat and animal-product consumption](https://doi.org/10.1016/j.appet.2025.108233)
- [PETA Community Animal Project quarterly report, second quarter 2025](https://www.peta.org/wp-content/uploads/2025/07/CAP-Qrtrly-Report-Second-Quarter-2025_FIN-NC300.pdf)
- [Virginia animal custody records: PETA, 2025](https://arr.vdacs.virginia.gov/PublicReports/ViewReport?SysFacNo=157&Calendar_Year=2025)
