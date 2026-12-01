# Backtest report: audit-one-for-the-world-charityevals (batch 2026-12-b)

Task: round 1 of audit-cea on `one-for-the-world-charityevals` (sandbox copy). Findings: `sandbox/audits/one-for-the-world-charityevals/audit-r1.md`.

## Verdict
**Fix needed.** Findings: **3 high, 5 medium, 4 low**.

- As modelled: 70.22 years of healthy life per $1,000 (page range 0.39–3.16), 138× the global-health median.
- Fixing the two unit errors (high #1, own_effect typed as 50 rather than 0.5; high #2, pledges_to_mid_2020 typed as 24,980 rather than 2,498) gives **1.70**.
- Also using the 2024 report's cohort chart for the pledge book (medium #4) gives **1.34** (range 0.56–3.41), 2.6× the median.

High:
1. own_effect percent/fraction unit error (INV-27, blocking).
2. pledges_to_mid_2020 ×10 typo. It makes the recent-cohort count negative, so the pledge branch is negative (−$10.1M). Preflight missed it.
3. No `gaps` list (Convention 14, blocking).

Medium:
4. pledges_to_date: the 2,913 total contradicts the cohort chart (2,187 pledges in 2020-23 against the model's 415). The yearly gift per pledger is about double the observed active-donor average (−21%).
5. new_pledges range leaves out the chart's 237.
6. corporate_new_run_rate: the talk count is unsourced and its source unreachable.
7. A literal 0.5 blend weight in corporate_pledge_moved.
8. Write-up errors: donors' new money said to be in the credit by share of resources; stale pledge text; the top drivers left out.

Low:
9. recurring_share should be anchored on the run-rate chart (about 60%).
10. new_pledge_size_adj is anchored on pledge values, not giving.
11. The summary's driver sentence leaves out the top drivers.
12. The simulation is stale.

## Sources not accessible
- The EA Forum posts all returned HTTP 429, and the greaterwrong mirror was refused by the proxy:
  - oRmqmQTtr7DcGxbAb (moved_ay24 $1.55M)
  - Re3D8rt8TaWWDaKSa (recording_adj; next-dollar evidence)
  - QpAbe8Dqig3o5GPrx (corporate talks $2,800)
- Everything else was fetched and checked: the audited FY24 statements, the FY24 Form 990, the UK accounts, and the 2018-19, 2019-20, 2022-23 and 2023-24 reports.

## Skill: unclear, missing or wrong
- **Preflight misses impossible values.** It caught the percent error but not an integer input ten times its own note's sum, which flipped a branch's sign. A lint for a cohort split's part being greater than its whole (or for any intermediate count or $ row going negative on a "positive" path) would have caught it.
- **Severity for literal weights is ambiguous.** Section 6 makes "any breach of section 2's rules" high. A literal blend weight with a ±4% effect (Convention 7) then reads as high, while the effect rules say low. I rated it medium. The skill should say whether convention breaches with small effects are high.
- **Unreachable sources have no fallback.** The skill says "unreachable: ask for an archived copy", but gives no route for an auditor when a forum blocks bots (429) and mirrors are blocked. A note on what to do (e.g. web.archive.org via fetch.sh) would help.
- **A point result outside the page's range has no rule.** Section 5's sanity check doesn't mention this case (here the point is 70 against a 0.39–3.16 range, a symptom of a domain clamp). It is worth listing as an automatic red flag.

## Not modelled or improvised
This is what the audited model leaves out, folds into a catch-all, or models with a stand-in, with rough shares at the corrected defaults (#1, #2 fixed: caused giving $724K = new pledges $324K (45%), new corporate donors $151K (21%), one-off gifts $249K (34%)).

- **The UK charity's giving** (£159K, about $203K, about 13% of money moved): assumed to be inside the $1.55M, with only the range's high end adding it.
- **New corporate donors** (21% of caused giving): a stand-in judgment (20 talks × $2,800 from a 2022 post) with a literal 0.5 retention blend. No 2023-24 count exists.
- **The yearly gift per new pledger:** derived from the year's recurring giving over a modelled book of active pledgers. That book comes from the shared Giving What We Can curve plus two judged adjustments (own_retention_adj 0.65, stock_retention_link 0.3), not from One for the World's own active-donor count. Its pledge-book total is a stand-in (#4). It drives the whole pledge branch (45%).
- **Recurring vs one-off split** (one-off gifts are 34% of caused giving): a judgment (70%), not the reported run rate.
- **Side effects** (further giving, careers in effective giving, 1% anchoring, volunteers' attention): a catch-all, the shared 5% (−5% to +20%) of value.
- **Unrecorded off-platform giving:** a 7% judgment multiplier (0–20%).
- **Earlier pledgers' continued giving:** treated as a stock and not credited (correct by Convention 3). The year's full cost, including donor care and the platform that keep them giving, falls on new pledges and one-off gifts. This is conservative, share unknown.
- **Money to non-GiveWell charities** (16%): valued as an ordinary charity, the shared prior. GiveWell-directed money takes the shared 50% credit split (judgment).
- **Policy, research and careers branches:** empty (0) by design. Their template rows are kept at the template's values and multiply nothing.
- **No gaps list in the model itself** (high #3).
