# Rule change lead-figure-refs (15 Dec 2026)

Every #owner:charity reference reads the charity's lead evaluator (INV-29); evaluators' own models keep their own figures. Applied by `/tmp/fk/apply.py`; files changed: 8. 8 models moved; 7 receipts re-stamped (headline within 1%), 1 to verify, 0 other models moved more than 2×.

Rules 0.19.7 → 0.19.8 (minor); 0 receipts moved to 0.19.8, the 1 to verify stay on theirs until verified.

## Verification list

- [ ] **farmkind-charityevals**: rule lead-figure-refs moved the headline 0.00294 → 0.001637 (−44%); rows changed: value_destinations, moved_dollar_value, moved_dollar_net_value, moved_value +5. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.

## Before and after

| model | before | after | move | rows changed | receipt |
|---|---|---|---|---|---|
| farmkind-charityevals | 0.00294 | 0.001637 | −44% | value_destinations, moved_dollar_value, moved_dollar_net_value, moved_value +5 | verify |
| the-life-you-can-save-charityevals | 1.529 | 1.542 | +0.84% | value_destinations, moved_dollar_value, moved_dollar_net_value, moved_value +5 | re-stamp |
| high-impact-professionals-charityevals | 2.852 | 2.85 | −0.076% | value_destinations, moved_dollar_value, moved_dollar_net_value, moved_value +6 | re-stamp |
| giving-what-we-can-charityevals | 6.872 | 6.868 | −0.057% | value_destinations, moved_dollar_value, moved_dollar_net_value, moved_value +5 | re-stamp |
| effektiv-spenden-charityevals | 2.423 | 2.422 | −0.048% | value_destinations, moved_dollar_value, shifted_dollar_value, informed_money_value +7 | re-stamp |
| consultants-for-impact-charityevals | 1.091 | 1.091 | −0.026% | value_destinations, moved_dollar_value, moved_dollar_net_value, career_employer_value +5 | re-stamp |
| first-domino-charityevals | 0.4533 | 0.4532 | −0.021% | value_destinations, moved_dollar_value, moved_dollar_net_value, career_employer_value +6 | re-stamp |
| 80000-hours-charityevals | 0.2186 | 0.2185 | −0.011% | value_destinations, moved_dollar_value, moved_dollar_net_value, career_employer_value +5 | re-stamp |
