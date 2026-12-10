### Summary

Sentinel Bio is a Washington DC grantmaker, founded in 2024, that pools philanthropists' money to prevent catastrophic pandemics. Our model of all it spent in its first tax year, May to December 2024, comes to **{{result}} years of healthy life per $1,000**. The figure rests on forecasts of how likely a catastrophic pandemic is and on an estimate of what a typical dollar of work against it does to the risk. Both are deeply uncertain, so the plausible range runs from about {{low}} to about {{high}}.

### What the charity does

Sentinel spent $1.53 million in its first tax year, from May to December 2024. Its 990 shows one programme in three areas: AI tools that can design biology, the governance of synthetic DNA, and general pandemic work.

- **Grants: $1.11 million, all made in November and December 2024.** The Engineering Biology Research Consortium got $330,000 to stress-test the systems DNA providers use to screen orders. The Council on Strategic Risks got $307,258 for policy work on AI and biosecurity. Resilience Action Network International got $150,000 for a roadmap for DNA governance in the European Union. Two fellowships, at the University of Maryland and Rosetta Commons, pay fellows to work on biosecurity policy. An independent researcher got $75,000 to build a way to check that customers of DNA providers are legitimate. Epoch AI got $80,000 to track AI models trained on biology.
- **Advice to other donors.** In December 2024 Sentinel advised a donor to give the Johns Hopkins Center for Health Security $1.08 million. The gift went straight from the donor to the Center.
- **Its own costs: $0.43 million.** This covers staff, contractors, software, travel, and legal and audit fees. Sentinel researches where to fund, picks the grants and meets each grantee at least every quarter.

Grants grew to about $4 million in 2025, and over $10 million had been committed by October 2026. They go to the same kinds of work.

### How the impact happens

Pandemics carry a yearly chance of catastrophe, taken from the domain experts' forecasts in the Existential Risk Persuasion Tournament and spread evenly to 2100. One size is a pandemic that kills over 10% of people. Another ends humanity's future. A third is a COVID-scale pandemic, 2% a year. A typical project cuts that risk by a share per dollar, taken from Rethink Priorities' cross-cause model. The cut counts for the years such progress would otherwise have taken to come (5 by default), each year discounted. A catastrophe the world survives kills a share of everyone, valued across the world's age groups like every death on the site. A COVID-scale pandemic's deaths are valued at COVID-19's age mix. A catastrophe that ends humanity's future also takes everyone not yet born, who count only where you count lives that never start (0% by default).

### How the model works

Each grant counts at what its recipient does with a dollar:

- **The Council on Strategic Risks and Epoch AI** have models on the site, so their grants count at those charities' figures on the rankings. Those figures already include each recipient's adjustments and next-dollar figure. The grants are part of each recipient's own spending, so they count once, here, per dollar.
- **Three other grants** ($555,000) go to groups the site doesn't model. They count as a typical dollar of pandemic work, with adjustments of their own: 0.8 for how far a typical project's effect applies, 0.7 for work no other group would have done now, 0.8 for work the grantees' other funders would not have paid for, 0.9 for Sentinel's share of the resources, and the missing-data discount.
- **The two fellowships** ($163,300) count through the work they add to the field. About 1 in 10 fellows is taken to stay in biosecurity longer because of it, over five years. The fellowships take all the credit for that work, since no other programme trained these fellows; the employers who pay for the work are mobilised, so they sit under the mobiliser's share, not in a split of resources.
- **The advised gift** counts as advice that changed where money went, the site's one method for it. Sentinel is taken to have caused 30% of it, the site's shared figure. That money was going to be given anyway, so it counts only for its gain over an ordinary catastrophic-risk charity, with the evidence and missing-data discounts. The Center counts at its figure on the rankings.

Sentinel's own costs are in the cost, but earn nothing of their own. They are what it costs to choose and steer the grants and give the advice, so counting them again as typical pandemic work would count the grantees' work twice.

Side effects for the grants and fellowships valued as typical work add 2%. Screening also catches orders for toxins, and the fellowships link protein designers with policy. Against that, stress-testing screening finds ways around it, which could help an attacker if published.

At the end of 2024 Sentinel held $9.1 million, six times what it spent from May to December 2024. But its grants have grown several times over since, and it now asks for gifts. The next dollar counts at {{row:marginal_vs_past_average}} of the past average.

### What drives the result

The grant to the Council on Strategic Risks brings about two fifths of the result, the three grants valued as typical pandemic work almost half, and the fellowships about a tenth; the advised gift brings under 2%. Epoch AI's grant adds almost nothing, because Epoch's figure on the site is small: most of its work is on AI trends, not pandemics. Catastrophes the world survives count for more than extinction does. With the Long-run value set (a 0.1% discount rate, lives that never start in full) the result rises to about 26.

### Biggest uncertainties

- **How much a dollar of pandemic work cuts the risk.** Rethink's figures are placeholders, and the range runs ten times either way.
- **The discount rate and how many years a cut counts.** The discount rate is a shared slider; the years a cut counts are the shared figure for reforms of no listed kind (reform_speedup, 5 years, from 1 to 12): at 1 year the result is about 1.0 and at 12 about 3.0. The Long-run value set (a 0.1% discount rate, lives that never start in full) gives about 26.
- **What the next dollar does.** Sentinel's spending has grown fast, so the room it has for more money is hard to judge. The figure runs from 17% to 90%.
- **How far the grants beat or trail a typical project.** Their results weren't out by the end of 2024, and nothing about them is measured.

### What isn't modelled

- Losses beyond deaths, such as survivors' lost income and health, are a shared figure set to 0.
- The forecasts are spread evenly over the century, though forecasters put much of the risk later.
- A grant to a charity the site models counts at that charity's average dollar, not at the project the grant paid for. Epoch's grant paid for its biology tracking, but counts at Epoch's whole figure.

### How this model was checked

The model was built from the catastrophic-risk template. Grants to charities the site models are read live at their figures, and the advised gift goes through the shared money-moved rows. Round 1 of the independent audit found two high findings and one medium, all fixed. Round 2 passed with one medium finding, the branches' shares as this text first gave them (corrected above), and small fixes: the University of Maryland fellow counts for the share of the grant paid in 2024. Before that, the model had first counted Sentinel as a money mover, which kept the distance slider from reaching its own grants; it is now spread by world population, and the grants read live carry their recipients' own missing-data discounts. The advised gift had been counted as half new money; advice that changes where money goes counts as money shifted to a better use. The two fellowships moved into the field-building branch. The result stayed at about 4.7, then 4.6 once the advised gift took its missing-data discount only once. The fellowships' credit then stopped cutting by the employers' pay (the mobiliser's share covers them), which lifted the result to about 7.8. The rounds are in audits/sentinel-bio-charityevals/.

### Sources

- Sentinel Bio Form 990 for 2024 (IRS e-file data), including its list of grants.
- Sentinel Bio's grant pages and its Support us page (sentinelbio.org).
- Karger et al., Forecasting Existential Risks (Forecasting Research Institute, 2023).
- Rethink Priorities, Cross-Cause Cost-Effectiveness Model.
