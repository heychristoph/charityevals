### Summary

Meals on Wheels America's national awareness campaigns, federal advocacy and help for local providers' fundraising try to bring more money and volunteers to the local programmes that deliver meals to older people. Our model of this work in 2025 comes to **{{result}} years of healthy life per $1,000**. Its grants and capacity building have a model of their own ([grants and support](/meals-on-wheels), {{result:meals-on-wheels-charityevals}}).

The result is below zero because of the site's one rule for money a charity moves to others (docs/normalization.md 2.8): half of what donors give local providers because of the campaigns is counted as new money, at what a dollar of meals does, and half as shifted from other giving, which would otherwise have done GiveDirectly's good, far more than a dollar of meals in the US does. The federal money the coalition kept buys meals that do about as much good as the money costs its payers.

### How the model works

Cost: the marketing and communications line, the advocacy half of membership and advocacy and the fundraising-help share of the capacity work (Form 990 Part III, audited 2025 cash spending), with their share of overhead: {{row:cost_total}}.

- **Donations to providers**: the campaigns' spending times {{row:campaign_provider_return}} given to providers per dollar, and the fundraising help times {{row:fund_return}} raised per dollar (judgments; the charity publishes no count): {{row:money_moved}}, valued by the shared money-moved rows at what a dollar of meals does ({{row:moved_dollar_value}} units of value, read live from the grants model), and discounted for missing data since no count of them exists.
- **Volunteers**: {{row:vol_matches}} matches with local providers, {{row:vol_active_share}} becoming active for {{row:vol_hours}} hours a year, at the US volunteer hour; only the new hours count, at the mobiliser's share.
- **Federal money kept**: a cut of {{row:oaa_cut_at_risk}} of the Older Americans Act nutrition money, and the Social Services Block Grant's small meals share, valued as the meals they buy by the same trials and shared figures as the grants model, less what the money costs the taxpayers who pay it; times a {{row:oaa_counterfactual_adj}} chance that the coalition's work is why the cut didn't happen and Meals on Wheels America's share of the coalition ({{row:oaa_attribution_share_shared}}), counted over the years a kept cut lasts.
- Then the next-dollar step ({{row:marginal_vs_past_average}}) and the missing-data step.

### Biggest uncertainties

- Where shifted donations would otherwise have gone (the shared multiple of GiveDirectly), and the mobiliser's share: both shared settings, and they decide the size of the result.
- How much the campaigns and fundraising help raise for providers: no count is published.
- Whether the coalition's advocacy caused any of the funding kept: neither the President's request nor Congress proposed cutting senior meals in 2025.

### How this model was checked

Audit round 1 (two high, three medium, two low findings) led to: the taxpayers' cost no longer cut by the evidence step; the campaigns' donations and volunteers for providers counted through the shared money-moved rows instead of a share of the unmodelled benefits; the unmodelled share applied to the net value; the loneliness scale's standard deviation from the trial's paper and the trust in the pilot re-anchored; the nursing-home range widened; the cut at risk anchored on the series of Title III-C appropriations. Round 2 (one high) found the donations branch thin but undiscounted: it now takes the missing-data step; the unmodelled share now applies to the gross benefit so its sign holds. Round 3 verifies these.

### Sources

- Meals on Wheels America, audited financial statements, Form 990 and Annual Report for 2025: https://www.mealsonwheelsamerica.org/about/financials/
- ADvancing States, FY2026 President's Budget analysis: https://advancingstates.org/sites/default/files/FY26%20President%27s%20Budget%20Analysis%20%28Updated%20June%2013%202025%29.pdf
- Meals on Wheels America and NANASP, statement on the FY26 funding bill: https://www.mealsonwheelsamerica.org/news/meals-on-wheels-america-and-nanasp-issue-joint-statement-on-newly-passed-bill-providing-funding-for-fy26/
- Thomas, Akobundu and Dosa 2016, Journals of Gerontology B 71(6): https://doi.org/10.1093/geronb/gbv111
