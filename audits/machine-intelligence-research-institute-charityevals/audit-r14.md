# Audit: machine-intelligence-research-institute-charityevals, round 14 (scoped verification)
Result: 0.02858 years of healthy life per 1,000 dollars, equal to the inventory's after (0.039 before the rule).
Verdict: fail (1 high, 0 medium)
Model-sha: c771376d29ff097e51138097bc13da551496e3e0357e3c9671566576736ebce6
Rules: 0.16.0
Scope: round 13's findings and the fixes of commit 335485b3 (leftover route wording) on models/ and writeups/; headline against inventory/rule-changes/no-staff-alumni.md; preflight; a last scan for staff alumni still counted or capped.

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | gaps | Round 13 #1: a gaps list now names "The later careers of the charity's own staff" as left out, with the owner decision. | none | none |
| 2 | high | capabilities_dollars_per_dollar | Preflight blocks (shared-fact, plus a medium pair with ai-company-ratings-agency-charityevals): the typed 0.3 equals @catastrophe.capabilities_per_dollar_policy. Not from this rule; round 13 listed it as low but preflight blocks. | Read @catastrophe.capabilities_per_dollar_policy, or add the waiver with its reason in src/engine/normalization-waivers.json. | none at 0.3 |

Checks:
- Preflight: 1 blocking line (above), copied as high.
- Headline 0.02858 equals the inventory's after; the commit changed only the gaps list.
- Scan: staff careers described only as not counted; no stale typed long-run figure found in the write-up.
- Round 13 lows (Name the survey sentence) not re-opened.
