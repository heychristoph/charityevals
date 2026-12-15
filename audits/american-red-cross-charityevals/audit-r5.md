# Audit: american-red-cross-charityevals, round 5 (re-verification of coverage gap)

Result: 0.00032 years of healthy life per $1,000 (was 0.00029). Verdict: pass.
Model-sha: 21f713c3ede1bfa4b55ff53ec1f9aa16633d7133da43dcbba63fe4e2dc3b8f31
Rules: 0.19.7
Scope: Coverage re-audit, December 2026 (docs/normalization.md 2.17: the share of spending whose work the model credits; cost cut to the modelled work). Gap added: 10% (5-15%, our estimate) of the donor-funded domestic spending is work the model does not credit (preparedness, evacuation shelters and home repairs, military whole-health and respite). Cost cut once by a new row modelled_work_share; gap share 0.094 = 10% of the $721M the model costs over the charity's $770M programme spending (the coverage figure is over that total, so 0.10 would overstate it).
Previous round: round 4: pass.

| Severity | Finding | Fix |
|---|---|---|
| Medium | The attribution share (cost over cost plus partners plus volunteers' unpaid time) fell when the cost was cut, because the volunteer hours behind it cover all domestic work, so the credited branches lost credit along with the cost (headline +8.8% instead of +11.1%). | Volunteer value net of recorded contributed services is multiplied by modelled_work_share in attribution_share_shared; the share is unchanged at the defaults and the headline now rises by exactly 1/0.9. |
| Low | The gap share was 0.10 (of the $721M modelled spending) but gaps are shares of the charity's $770M programme spending. | Set to 0.094 and the note says so. |
| Low | Writeup and model prose now say the cost is cut and the work is a gap; no old cost or result stated as a number. | None needed. |

No open high or medium.
