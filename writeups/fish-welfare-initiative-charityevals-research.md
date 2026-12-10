### Summary

Fish Welfare Initiative works to improve the lives of farmed fish, mainly carp in India, and builds the field of fish welfare in China. We model its 2025 spending in two parts. Its farm programme, which tests the water of carp farms in Andhra Pradesh and tells farmers how to fix dangerous oxygen, ammonia or pH, comes to {{result:fish-welfare-initiative-charityevals}} years of healthy life per $1,000 ([its own page](/fish-welfare-initiative/fish-welfare-initiative-charityevals)). The rest of its programme spending, about three quarters, went to research for a programme that could reach far more farms and to the China work. That part, modelled here, comes to **{{result}} years of healthy life per $1,000**, with a plausible range from {{low}} to {{high}}: in most draws neither the research nor the China work leads anywhere, and the figure is the small chance that one does. The charity's figure in the rankings is the two parts weighted by their spending.

### What the charity does

Fish Welfare Initiative started in 2019. In 2025 it spent $702,529 (Form 990; cash basis, not audited; its only audited statement is for 2022), about 80% on India and 20% on China. Of its programme spending:

- **Research and development in India** ($321,559, including a $79,100 grant to a university partner). In 2025 it ran a data campaign on its partner farms, tried to predict pond water quality from satellite images, tested feed fortification for young fish, studied how much low oxygen rohu tolerate (a catla study ended in a mass mortality), and looked into slaughter (stunning, chill kill). Its goal for 2026 was a programme that meets its own thresholds for cost, scale and evidence.
- **China** ($149,713). With local partners it hosted an aquatic animal welfare forum and two webinars, hired two staff, gave input to a partner's welfare standard for grass carp and, in 2026, published an industry report with that partner.
- **The farm programme** ($142,583), on its own page.

### How the impact happens

**Research.** If the research finds a programme that works at scale (cheaper water monitoring, an oxygen forecast, a model run by local samplers), that programme would spare many more fish poor water than the farm programme does. By December 2026 most of the 2025 streams had stopped: satellite monitoring never met the charity's accuracy thresholds, feed fortification showed no welfare gain, stunning was found not viable in India and chill kill was paused, and the charity said it had not yet developed a programme meeting its thresholds. An oxygen forecast and a trial of local samplers (from November 2026) remain. We value the year's research as the small chance ({{row:rd_p_success}}) that it leads to such a programme, a few years from now, on about {{row:rd_fish_years_if_success}} fish-years a year, each spared {{row:rd_practice_share}} of what a full year of good water management spares a carp.

**China.** If producers in China adopt welfare practices for carp, the first adopters would be large farms and companies. We value the year's work as a small chance ({{row:cn_p_success}}) that the field it helps build leads producers to adopt them, on about {{row:cn_fish_years_if_success}} fish-years a year, for the years a producer's commitment counts on this site.

### How the model works

- **Cost.** The research and China lines of the 2025 Form 990, plus their share of shared field costs and of management and fundraising: {{row:cost_total}}.
- **Research branch.** Fish-years × that share of the shared suffering a year of good water management spares a carp × the chance × only the gain beyond what its funders' money would otherwise do ({{row:rd_net_gain_share}}) × the shared years a reform comes sooner, discounted for the wait. Then the share others would not have found ({{row:rd_counterfactual_adj}}), 2025's share of the research behind a programme ({{row:rd_year_share}}) times the charity's own share of that research, the site's mobiliser share (whoever runs and funds the resulting programme takes the rest) and the missing-data discount. Evidence used by others adds {{row:rd_info_share}}.
- **China branch.** The same steps: the shared suffering a year of good management spares a carp in an aerated pond, the share that would not come anyway ({{row:cn_counterfactual_adj}}; China's own green-aquaculture policy pushes some of the same practices), the charity's share among those building the field ({{row:cn_campaign_share}}) and 2025's share of the years needed ({{row:cn_year_share}}), the share of adopters who carry the practices out ({{row:cn_implementation_adj}}), the mobiliser share and the missing-data discount.
- **Your dollar.** As of November 2026 the charity said about $500,000 of its roughly $1 million budget for 2027 was still unfunded (its donate page; its cash at the end of 2025 is already counted in that gap), its 2026 goal was not met, and it found and disclosed a staff member's fabricated data in one area. So the next dollar counts at {{row:marginal_vs_past_average}} of the 2025 average.

### What drives the result

Every input is a judgment: the chances, the reach of a programme that does not yet exist and the share of credit. The research branch gives {{row:rd_share_of_result}} of the result. The species weight for fish, the mobiliser share, the missing-data discount and the shared suffering figures for carp move it most, then the research's reach and chance.

### Where we differ from the charity's own estimate

- **Fish helped.** The charity counts fish helped per dollar across the whole organisation (about 1 to 3 per dollar by its own figures) and counts no fish for research until a programme reaches them. We value the research and China work by their chance of leading to change, because that is what the money buys this year.
- **Steps of ours.** The species weights, the missing-data discount, the mobiliser's share of credit, the next-dollar figure and the shared discount rate are the site's standard steps.

### Biggest uncertainties

- **Whether the research leads to anything.** The 2025 streams have mostly stopped; the chance runs from {{low:rd_p_success}} to {{high:rd_p_success}}.
- **How many fish a scaled programme would reach** ({{range:rd_fish_years_if_success}} fish-years a year), and in China ({{range:cn_fish_years_if_success}}).
- **The weight of a fish's suffering** against a chicken's and a person's.
- **How much of a success to credit to 2025** rather than to the years before and after, and to the charity rather than whoever scales the programme.

### What isn't modelled

- Policy work in India with partners: no spending line or outcome published for 2025.
- Live-fish studies that kill or stress fish (a few thousand fish at most).
- Planned expansion to a new country (2026 onwards).
- Fish the charity counts as helped on one of its research study ponds in 2025 (35,000): negligible beside the branches.

### How this model was checked

The model was built from the policy, research and field-building template and passes the site's automatic checks. It was audited independently in December 2026.

- **Round 1** found one high and four low issues. High: the next-dollar figure rested on the charity's November 2025 funding update, which said its gap was full into 2027; its donate page now says that as of November 2026 about $500,000 of its roughly $1 million budget for 2027 is unfunded, so the shared next-dollar figure for the charity rose to {{row:marginal_vs_past_average}}. Lows fixed: the arithmetic behind the share of a successful programme's good that its funders would not have done anyway, the research's value to the charity's own choices (stopping streams before they scaled) in the information row, a study pond's 35,000 fish in what isn't modelled, and the oxygen study on this page (rohu, not catla).

### Sources

- Fish Welfare Initiative, Form 990 for calendar year 2025 (IRS e-file), and Statement of Activity 2025.
- Fish Welfare Initiative, 2025 year in review, donate page (funding gap as of November 2026) and Monitoring and Evaluation updates (January and July 2026).
- Fish Welfare Initiative, posts on satellite monitoring, feed fortification, chill kill and stunning, the Farm Ambassador model and its 2026 China industry report.
- Fish Welfare Initiative, How FWI Calculates Cost-Effectiveness.
- Shared figures: the site's suffering figures for carp ponds with and without good water management (2026 SADs), years a reform comes sooner, and the next-dollar figure for this charity.
