### Summary

FarmKind runs a giving platform for farmed animals. Donors give through it, with no fee, to six charities it recommends, mostly through an Impact Fund that splits each gift between them. Its Bonus Fund tops up their gifts. This model is of a gift for FarmKind's own work, not of the money that passes through it. It comes to **{{result}} years of healthy life per $1,000** ({{range}}). In 2025 the giving it caused came to about {{row:moved_per_dollar}} its own spending.

### What the charity does

FarmKind was started in 2024 through Ambitious Impact's incubation programme. It publishes its donations and spending month by month in a public spreadsheet. In 2025 it spent $253,520, paid for by grants from foundations and funds. It has no audited accounts of its own, because it runs under a fiscal sponsor (Players Philanthropy Fund).

Donors gave $3.33 million through the platform in 2025, net of fees. That was $2.01 million to the Impact Fund, $1.18 million to the Bonus Fund, and small amounts to single charities. The six charities each got between $0.50 million and $0.60 million: The Humane League, Sinergia Animal, The Good Food Institute, Dansk Vegetarisk Forening, Fish Welfare Initiative and Shrimp Welfare Project. Most of the year's money, $2.66 million, came in August and September. A podcast host offered to match his listeners' gifts after an interview about factory farming, and other large donors added to the match.

FarmKind's pitch is that people can make up for the harm their diet does to animals by giving to effective charities, rather than going vegan. It runs a giving calculator, paid media campaigns and press work around that idea.

### How the impact happens

FarmKind does no animal work itself. People who would not otherwise have given to these charities give through it, because of its platform, its outreach and the bonus on their gifts. That money then pays for the charities' corporate campaigns, research, plant-based meal work and stunning of farmed shrimp.

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Donors give through the platform to its recommended charities | modelled | 90% | almost all of its value |
| Bonus Fund and matches draw extra gifts | ruled out | – | the same money as the first route, counted once |
| Media, calculator and podcasts change what the public eats or gives outside the platform | catch-all | 4% | the shared side-effects share and unrecorded gifts |
| The "offset, don't go vegan" message leads some people to give instead of eating less meat | modelled | 2% (a harm) | its own row, small |
| Monthly subscribers keep giving in later years | catch-all | 3% | one year is counted; later years in the side-effects share |
| New donors keep giving to farmed animals outside the platform | left out | 1% | no data |

Its own costs are under a tenth of the money given through it. Even if all of that giving were caused by FarmKind, it would be a small share of what farmed-animal charities spend each year.

### How the model works

The model starts from the $3.33 million given through the platform in 2025. It adds 5% for gifts made straight to its charities because of FarmKind, which the platform doesn't record. FarmKind estimates that the giving it caused was 2.94 times its spending: about {{row:farmkind_cf_money}}, or {{row:farmkind_cf_share}} of the money given. It counts most of the match-drive money as caused by others: the podcast, the match donors and the people in the interview. Its method isn't published and isn't based on a donor survey, so we multiply it by a judgment of 1 with a range of 0.6 to 1.6. That leaves {{row:money_moved}} of giving caused by FarmKind. Bonus and match money count only for this share: a dollar given to the Bonus Fund is counted once, when it is given, and the gifts a match brings count only as far as they wouldn't have come anyway.

Each dollar moved is valued at the recipients' figures on this site, read live. They are weighted by what each charity got through FarmKind in 2025. Four of the figures are Animal Charity Evaluators' evaluations (The Humane League, Sinergia Animal, Dansk Vegetarisk Forening and Shrimp Welfare Project), and The Good Food Institute's is our own. Each recipient is read at its evaluator's own figure, so the site shows the source's reasoning and conclusion. ACE's figure for The Humane League is read as published; our own estimates of its programmes put it much lower, a known disagreement we show rather than override. Fish Welfare Initiative has no model here. It got about a sixth of the money, so the mix is weighted over the five modelled recipients only.

Half of the money caused counts as new giving. The other half would have gone to other charities anyway, so it counts only for what it gains over an ordinary animal charity. This follows the site's rule for an organisation outside global health. The model adds the shared side effects for a fundraising organisation and a small harm from the "offset" message. Then a further dollar is assumed to do {{row:marginal_vs_past_average}} as much as FarmKind's average dollar in 2025.

### What drives the result

- **The animal weights.** All the money FarmKind moves goes to animals, so the result scales with how much the site counts animal suffering against human health.
- **Its next-dollar figure ({{row:marginal_vs_past_average}}).** The 2025 average rests on one podcast match drive. It is set against FarmKind's own monthly counterfactual figures: the months before the drive caused well under the year's average per dollar spent, and the last quarter more. Its January 2026 media campaign review (one to three dollars raised per dollar of media spend) is a supporting check. Its running costs are paid by grants, and it publishes no funding gap, though its sheet implies reserves of roughly three to nine months of spending.
- **The share of giving it caused ({{row:donor_own_effect}}).** This is FarmKind's own unpublished estimate. The range of our multiplier on it moves the result by more than a factor of two.
- **The mobiliser's share.** Donors give their own money, so the site credits FarmKind with only part of the good done with it.

### Biggest uncertainties

- Whether FarmKind's own estimate of the giving it caused holds up. It hasn't surveyed its donors or published its method.
- How much of a podcast-driven windfall like 2025's a further dollar buys.
- Whether shifted money would otherwise have gone to an ordinary animal charity, or to a better or worse one.
- Credit shared with the evaluators whose research picked its charities. The site splits this credit only for GiveWell's charities so far. Splitting it here would lower the result.

### What isn't modelled

- Fish Welfare Initiative, about a sixth of the money, has no model here. The mix is weighted over the five modelled recipients only, which leaves its share at their mixed value.
- Future gifts from its 674 monthly subscribers, and later giving by donors it brought in, are counted only in the side-effects share. Both would raise the result a little.
- The side-effects share, {{row:moved_side_effects}} (−5% to +20%), also covers the effect of its media work and calculator on what people eat and give outside the platform.
- The "offset" message gets its own row, {{row:offset_messaging_side_effect}} ({{range:offset_messaging_side_effect}}) of the value. Lab studies find that people who do one good deed sometimes do less of another. But one person's meat-eating causes far less suffering than a typical donor's gifts spare.

### How this model was checked

Built on 8 December 2026 from FarmKind's public donation and spending spreadsheet (last updated 20 January 2026) and its January 2026 campaign review. The automatic checks were run (preflight, `npm run check`). An independent audit (audit-cea) ran in round 1 (audits/farmkind-charityevals/audit-r1.md). It found a comparison with other causes in the summary, which we deleted. It found text copied from another model naming the wrong charity in six places, which we corrected. It found that the next-dollar factor was anchored on the wrong measure (the January campaign's gross figures set against a counterfactual average). We re-anchored it on FarmKind's own monthly counterfactual multipliers, which moved it from 0.45 to 0.5 (0.2 to 1.0) and raised the result by about an eighth. It also asked for the tracker cell to be the primary source for the 2.94x figure, the reserves worked out from the sheet, the evaluators named in the shared-credit gap, and a gap line for the health and savings forgone by people who give instead of cutting meat (under 0.1%). Later rounds are recorded in the same folder.

### Sources

- FarmKind, Donation tracker and Financials, public spreadsheet linked from its "Who we are" page (last updated 20 January 2026).
- Aidan Alexander (FarmKind), Reflections on FarmKind's January media campaign (EA Forum, 23 January 2026).
- FarmKind, Who we are: transparency and funding.
- Green Queen, How a viral podcast helped raise millions in the fight to end factory farming (August 2025).
- Ambitious Impact, FarmKind (incubated charities).
- Blanken, van de Ven and Zeelenberg (2015), A meta-analytic review of moral licensing, Personality and Social Psychology Bulletin 41(4).
