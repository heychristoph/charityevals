### Summary

icddr,b, a health research institute in Bangladesh, trains mothers of young children, through government health workers in rural community clinics, to play with, talk to and stimulate their children (the Reach Up programme). The Happier Lives Institute's speculative estimate is 50 WELLBYs per $1,000 for a donation restricted to this programme; on our scale that is **{{result}} years of healthy life per $1,000** (plausible range {{range}}).

HLI calls the programme "a promising, albeit speculative funding opportunity" but does not recommend it, because there is no way yet to give to it directly. The model reproduces HLI's report (Tables 6 and 7) with the formulas of its linked spreadsheet.

### What the charity does

icddr,b runs research, hospitals and clinics across Bangladesh. With the Reach Up curriculum, first tested in a trial in Jamaica in the 1980s, it trains government community-clinic health workers to coach mothers of children aged about 6 to 36 months in play, storytelling and naming things, in groups or in pairs every fortnight for a year (the original programme used weekly home visits; HLI's report calls it home visiting). By June 2024 it reported more than 14,000 caregivers trained. HLI's estimate is for this programme only, a small part of icddr,b's spending.

### How the impact happens

1. **The child's long-run effect:** HLI averages two bodies of evidence with equal weight: two trials that followed children of home-visiting programmes in Jamaica and South Africa into adolescence and adulthood (0.28 standard deviations less depression, not statistically significant), and four studies of early-childhood programmes in the US (0.17). The result, 0.225 standard deviations, is assumed to hold flat for 32 years, when the US studies' trend reaches zero. At 2 WELLBYs per standard-deviation-year that is 14.5 WELLBYs per child.
2. **The household:** HLI adds its psychotherapy spillover, about 16% of the child's gain for each other household member.
3. **Replication:** two adjustments cut the total by 77%: Reach Up's effects on child development in 18 later trials averaged 45% of the original Jamaica trial's, and HLI's standard 0.51 for how far social-science findings replicate.
4. **Cost:** trials in Bangladesh cost $136 to $156 a child; HLI takes $44 to $47 at national scale and interpolates to icddr,b's current scale (about 14,000 children a year): $98.34 a child. With the full cost at scale (below) it is {{row:cost_per_child}}.

### How the model works

HLI's rows come first, in the report's order, ending at its WELLBYs per $1,000 ({{row:wellbys_per_1000:evaluator}} unrounded; HLI's Table 6 shows 50.12 because it rounds intermediate figures). Our steps follow: later years of wellbeing are discounted at the shared rate from a year after the gift, a funging row (at 1) stands for what other funders would have paid, staff's forgone pay counts when credit by share of resources is on, and the site converts WELLBYs to healthy years at the shared exchange rate. Because no trial measures the long-run effect of this programme, the result is counted at the share set under "Results nobody measured".

### What drives the result

- **The long-run effect from the two trials in poorer countries**, whose confidence interval runs from harm (−0.36) to a large benefit (0.92).
- **The exchange rate between life satisfaction and healthy years**, a shared setting.
- **Discounting:** the benefit is spread over 32 years, so the discount rate matters more than for most programmes.
- **Results nobody measured**, the shared setting for how much a result resting on research about other programmes counts.
- **The Reach Up replication adjustment** (0.45), HLI's average of ratios that run from 0.15 to 0.78.
- **How many children icddr,b reaches**, which sets where on the cost curve it sits.

### Where we differ from HLI

- **Exchange rate (changed for consistency):** every HLI model converts WELLBYs at the site's shared rate (Your values). HLI compares charities with GiveDirectly's cash transfers, which implies about 0.575 healthy years per WELLBY; the evaluator view converts at that rate.
- **Household spillover (changed for consistency):** HLI uses 16%, rounded from its psychotherapy report; the site's one figure for that report's spillover is 16.24%. The evaluator view keeps 16%.
- **Household size (changed for consistency):** HLI extrapolates UN data to 3.98 people per household in Bangladesh; every model reads one figure per place, here the 2022 Demographic and Health Survey's 4.2 for rural Bangladesh, where the clinics are. The evaluator view keeps 3.98.
- **Cost at scale (corrected):** HLI's $44 and $47 at scale leave out supervision and the clinics' own costs, which the trial costs it interpolates from include; the same study's scale-up scenario that keeps the clinics' costs and part of the supervision gives $61 and $77 (Hossain et al. 2025). The evaluator view keeps HLI's figures.
- **Discounting:** HLI counts a year of wellbeing the same whenever it comes; we discount the 32 years at the shared rate, starting after the year-long course. The evaluator view pins the rate at 0.
- **Results nobody measured:** no trial measures this programme's long-run wellbeing effect, so the result counts at the share set under "Results nobody measured". HLI applies no such step; its replication adjustments stay.
- **The estimate's age:** like every estimate, HLI's 2024 figure counts a little less each year under "An estimate counts … % less for each year since it was made".
- **Funging:** HLI raises it but leaves it out; our row is at 1, as most of icddr,b's money is restricted to projects.
- **Staff pay:** with credit by share of resources on, health workers' pay below market counts as an in-kind contribution.
- **Ranges of ours** where HLI gives none: how many children icddr,b reaches a year (5,000 to 40,000; HLI reads the 14,000 caregivers trained "so far" as a yearly figure), the weight on the evidence from poorer countries (25% to 75%), the Reach Up replication adjustment (0.15 to 0.78, the three ratios HLI averages), the duration's decline rate and the high-income effect.

### Biggest uncertainties

Whether the large, lasting effects of one small trial in Jamaica (about 100 children followed) carry over to a shorter, cheaper programme in Bangladesh. HLI rates the evidence low and its own depth of work low (a shallow report of about 90 hours), and notes its search of the US studies probably found an optimistic sample. HLI also notes reasons the figure could be higher: Bangladeshi trials of Reach Up found larger short-run effects than Jamaica's, and costs may fall further with scale.

### What isn't modelled

icddr,b's other work (about 98% of its programme spending); gains in schooling, earnings and health beyond what shows up in wellbeing; mothers' own depression beyond the household spillover; and icddr,b's effort to have the government deliver the programme nationally.

HLI's linked spreadsheet has since been edited for later, unpublished work on another parenting programme (a 75/25 weighting and a household of 4, giving 56.35); this model follows the published report.

### Sources

- Happier Lives Institute, [Does improving parenting practices in childhood lead to happier adults?](https://www.happierlivesinstitute.org/report/does-improving-parenting-practices-in-childhood-lead-to-happier-adults/) (November 2024), and its [PDF](https://www.happierlivesinstitute.org/wp-content/uploads/2025/11/HLI-Does-improving-parenting-practices-in-childhood-lead-to-happier-adults.pdf), sections 3 to 4 and Tables 5 to 7.
- Hossain et al., [Cost-effectiveness analysis of two integrated early childhood development programs into Bangladeshi primary health-care services](https://doi.org/10.1016/j.lansea.2025.100564), Lancet Regional Health Southeast Asia (2025).
- icddr,b, [Annual Report 2024](http://dspace.icddrb.org/jspui/bitstream/123456789/11894/2/icddrb_Annual_Report_2024.pdf), Finance.
- HLI's [parenting CEA spreadsheet](https://docs.google.com/spreadsheets/d/1M3dyz40jQP3KDa-GsopFwQcuim1aOimIqKqfkhfELo4/edit), tabs CEA, Tables and CEA, Costs (log interpolation), Reach up.
