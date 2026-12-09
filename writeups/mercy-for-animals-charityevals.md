### Summary

Mercy For Animals (MFA) presses food companies to take hens out of cages, raise broiler chickens to higher standards and stun shrimp before slaughter. It works in the US and Canada and, through affiliates it funds, in Brazil, Mexico and India. Undercover investigations supply the evidence for its campaigns, and a smaller programme helps contract farmers switch from raising animals to growing crops. Our estimate for a dollar given to this work is **{{result}} years of healthy life per $1,000** (range {{range}}).

Most of the result comes from hens. MFA counts 125 million hens out of cages in 2024 under policies it helped secure. A switch comes about three years after the campaigning that wins it, so we set these hens against the spending of 2015–2021, the years that delivered them. MFA gets a share of the credit, since many groups campaigned for the same policies and state laws pushed the same way. Every count is MFA's own, so each part takes the site's shared discount for missing data.

### What the charity does

The audited accounts show $18.1 million of programme spending out of $25.1 million in total for 2024. The Form 990 splits it three ways:

- **Public engagement, $16.3 million.** This covers corporate engagement, policy, media and campaigns. It includes $6.8 million of grants to the affiliates: $4.7 million to South America, $1.9 million to North America and $0.2 million to South Asia.
- **Transfarmation, $1.2 million.**
- **Investigations, $0.7 million.**

Nothing in the accounts splits the public engagement line. We judge that 60% of it went to corporate animal-welfare campaigns, a shared figure in facts/mercy_for_animals.json. The anchors are the report's pages, Open Philanthropy's grant "for their global corporate work" and the restricted funds. Another 20% went to plant-based food work, which has [a model of its own](/mercy-for-animals/mercy-for-animals-charityevals-plant-based). The remaining 20% is US welfare legislation, Brazil's climate-plan work and media aimed at diets, and it isn't modelled.

### How the impact happens

Companies that pledged to go cage-free, or to adopt the Better Chicken Commitment for broilers, change their supply chains. The hens and chickens in those supply chains suffer less. MFA's footage and scorecards press companies to make pledges, and later to keep them. Examples in 2024 were Chipotle, Whole Foods and Compass Group. In 2024 MFA also campaigned for two European retailers' shrimp welfare policies, Albert Heijn's and Tesco's. Transfarmation takes a few chicken farms out of production. Other growers fill most of that capacity.

### How the model works

The model uses the site's corporate-campaign template, with four branches.

- **Hens.** MFA counts 125 million hens out of cages in 2024. These hens are already delivered, and a switch comes about three years after the spending that won it. So we set them against the spending of 2015–2021, about three and a half years of 2024's spending in real terms. MFA's three largest years, 2022–2024, buy hens that aren't in the 2024 count yet. The 125 million is a stock of hens under every policy MFA touched in any role, about the size of the whole US cage-free flock, so the flow is capped at the share of all pledge-driven switches a year (about 15 million across the US, Canada, Brazil, Mexico and India, partly unsourced) that MFA touched. That gives {{row:hen_switches_per_year}} hens a year at 2024's level of spending.
  - We judge that {{row:hen_counterfactual_adj}} of the switches weren't brought by a state law instead of the pledge.
  - We credit MFA with {{row:hen_attribution_share_shared}} among the groups behind the policies.
  - We count the hens at {{row:hen_evidence_adj}} because a hen at a cage-free supplier may also be counted at its buyer, and the figure is rounded. Other groups' share, hens that would have left cages anyway and the missing measurement each have their own step, so this one cuts for nothing else.
- **Broilers.** MFA counts 650 million chickens a year in the US and Canada under policies it helped win. These are birds under commitments, not yet delivered, so we spread them over the ten years of campaigns (2015–2024). Average real spending over those years was {{row:average_spend_vs_year}} of 2024's. Each bird counts at the shared figure for the Better Chicken Commitment, times the site's shared rate of broiler pledges kept. MFA's share among the groups is {{row:br_attribution_share_shared}}.
- **Shrimp.** The two retailers' policies cover 5.9 billion shrimp a year, by MFA's own posts. We count electrical stunning at the shared figure per shrimp, with our judgment of the share of pledges kept.
- **Transfarmation.** Nine farms changed over in six years, each raising about {{row:tf_broilers_per_farm}} broilers a year. Only {{row:tf_not_replaced}} of those birds are counted, because the integrators contract the rest elsewhere.

- **Compliance cost.** The hen-years and broilers credited, at the shared cost of a cage-free hen-year or a Better Chicken Commitment bird, valued as money lost by the shoppers who pay (docs/normalization.md 2.21).

Each won change counts the site's years a won reform counts, discounted for the wait. Side effects go through the side-effects slider:

- some caged eggs are sold elsewhere ({{row:se_leakage_share}});
- dearer cage-free eggs move a few buyers to chicken ({{row:se_substitution_share}});
- the switches spread to other buyers;
- slower-growing chickens need more birds per kilogram.

The cost is set against what years of campaigning won, so the next dollar counts at MFA's own next-dollar figure, {{row:marginal_vs_past_average}}. In 2025 revenue fell to $14.9 million against $18.6 million of spending. Net assets of $24.2 million at the end of 2025, about 16 months of that year's spending, cover the gap for now. Grants to the affiliates fell from $6.8 million to $2.7 million in 2025, and none went to South America. Brazil is about a tenth of this work's result but, by our judgment, about a quarter of its spending (10% to 35%; MFA doesn't report the split), so a dollar given now does better than the past average here, and the next-dollar figure is raised for it.

### How we avoid counting the same animals twice

The cage-free and broiler policies were won by coalitions. MFA's credit is its own share of the groups' resources. Other groups' models take their own shares of the same policies (Convention 2), so a hen is never credited at more than the whole.

### What drives the result

- The site-wide sliders: a chicken against a person, the years a won reform counts, how much an unmeasured result counts, and the mobiliser's share.
- MFA's share among the groups behind the cage-free policies, and how many of the switches the laws or demand would have brought anyway.
- The shared figure per hen, and the three-year wait that sets which years' spending the hens are counted against.
- The compliance cost of the pledges: the shared cost of a cage-free hen-year and of a broiler, and who pays it.

### Biggest uncertainties

- MFA's share of the credit. No one publishes the groups' spending on the same companies.
- What the 125 million and 650 million counts include. MFA gives no list of companies or countries, and the counts may mix pledged and delivered animals.
- How the public engagement line splits between corporate, plant-based and other work. The split is our judgment.

### What isn't modelled

- The policy and outreach part of the line, about a fifth: US welfare bills, Brazil's climate plan and media.
- The investigations' own effects beyond the campaigns, such as public attitudes and a Brazilian slaughterhouse that closed.
- Transfarmation's policy and narrative work.
- Pigs and calves out of crates. These are reported only for 2025.

### How this model was checked

Built with charityevals' corporate-campaign template on 8 December 2026. The mechanical checks and the site's invariants pass.

The first independent audit round found two serious problems, and we fixed both:

- **The hens' cost window.** The hens were set against spending from 2015 to 2024. Hens out of cages in 2024 were bought by spending up to about 2021, so they now count against 2015–2021 spending. This raised the result by about 70%.
- **A cut applied twice.** The hens' count had been cut to 0.7 for reasons that other steps already cover: other groups' share, the counterfactual and delivery. It is now 0.9, kept only for hens counted at both a supplier and its buyer.

We also fixed four smaller points. The broilers' ten-year window is now marked as our judgment. The next-dollar note now gives the 2025 return and the drop in grants to the affiliates. This page uses the end-2025 net assets. Buyers' higher prices are listed as a gap. The result went from 0.0028 to 0.0060 years of healthy life per $1,000.

The second round found one moderate point and two minor ones. The first round's note argued that the end of the Brazilian grants helps a dollar given now but left the figure unchanged, while the plant-based model applied the same reasoning in full. Both models now use one method: the share of the result outside Brazil over the judged share of the spending outside Brazil, which raises the next-dollar figure and the result. We also corrected the name of a row in the hens' note and kept the ten-year campaign count as a judgment, since it cancels.

### Sources

- Mercy For Animals, [audited financial statements 2024](https://file-cdn.mercyforanimals.org/mercy4animals.wpengine.com/sites/450/2025/07/Mercy-For-Animals-FY-2024-Financials.pdf) [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/542076145/202502259349301135/full) and [Form 990 for 2025](https://projects.propublica.org/nonprofits/organizations/542076145/202642799349300724/full); earlier returns on [ProPublica](https://projects.propublica.org/nonprofits/organizations/542076145).
- Mercy For Animals, [2024 Annual Report](https://file-cdn.mercyforanimals.org/mercy4animals.wpengine.com/sites/450/2025/04/2024-Annual-Report-Digital-1.pdf) and [2025 Annual Report](https://file-cdn.mercyforanimals.org/mfaorg.wpenginepowered.com/sites/2/2026/07/2025-Annual-Report-PAGES.pdf).
- Mercy For Animals on the [Albert Heijn](https://mercyforanimals.org/blog/one-of-worlds-first-shrimp-welfare-policies/) and [Tesco](https://mercyforanimals.org/blog/tesco-shrimp-welfare-progress/) shrimp policies.
