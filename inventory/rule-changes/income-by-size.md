# Rule change income-by-size (2 Dec 2026)

Income gains count by their size per person: a year of income spread thinly is one unit of log-consumption, not a doubling (normalization.md 2.26). Applied by `scripts/_income-by-size.py`; files changed: 6. 3 models moved; 0 receipts re-stamped (headline within 1%), 0 to verify, 0 other models moved more than 2×.

Rules 0.6.0 → 0.6.1 (minor); every receipt current on 0.6.0 moved to 0.6.1 (none of the three moved models has one), the 0 to verify stay on theirs until verified.

## Verification list

None.

## Before and after

| model | before | after | move | rows changed | receipt |
|---|---|---|---|---|---|
| growth-policy-advocacy-aim | 7.295 | 10.52 | +44% | our_vs_aim_dalys, dalys_per_dollar, doublings_per_log_unit | - |
| health-rd-advocacy-aim | 0.108 | 0.1314 | +22% | income_years_per_daly, economic_dalys, net_dalys, our_vs_aim_dalys +1 | - |
| radius-institute-aim | 81.32 | 90.33 | +11% | income_years_per_daly, economic_dalys, our_vs_aim_dalys, gov_cost_share_of_good +1 | - |
