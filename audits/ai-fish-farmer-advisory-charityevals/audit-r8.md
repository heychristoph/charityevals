# Audit: ai-fish-farmer-advisory-charityevals, round 8 (re-verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 8 on main, renumbered.)
Result: 0.003159 years of healthy life per $1,000 (0.5338 ced/$; range 0.000 - 0.03119 as the page shows it; 21% of draws at zero or below); split at the defaults 52% the fish's suffering averted, 48% the farmers' income gain. The fix changed text only; the result is the same as round 7.
Verdict: pass
Model-sha: e0474e25f7d25b9e5b37a3b033c777f2de46b6043ca2b945a14744f7fc8a3b56
Rules: 0.11.1
Scope: the fix commit df130819 (`git diff 38123601..df130819` on the model and write-up: three notes in the model, the write-up's summary, route-table note, 'version modelled', 'Rough share' text, drivers list and 'farmers' gain' bullet), checked against the engine (`audit-model`), and preflight against main 6ca6ece6.
Previous round: round 7 finding 1 (medium, write-up and notes type the old split of mostly farmers and fish 2%): resolved. Summary now says the figure is about evenly split, with the live rows for both shares; 'would dominate at a lower weight'; 'about half of the result' in the two body places; the quick-estimate table has a note under it that since the 2026 SADs rule the fish are about half; the drivers list names the fish's suffering; the three model notes (left-out route, route row, information-value decision) say the fish are about half on the 2026 basis and that the route audit estimated 2%. The only numbers typed are 'about half' (52%) and 'about half' for the farmers (48%): both match the rows. Finding 2 (low): not new, the builder's.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text | writeup route table, rows 1 and 7 ('about 2% of the result', 'the fish are 2% of the result') | The table is the dated route audit's quick estimates and now carries a note under it, but the 'Why' column still says it unqualified. | Append 'quick estimate; about half on the 2026 SADs basis' to both cells. | none (text) |

## Checks
- Numbers typed by the fixer: 'about half' for both branches against 52% / 48% (engine rows farmers_share_of_result, fish_share_of_result as round 7 recorded); no other figure typed.
- Preflight: passes, no blocking line (lows only: routes without a share, simulation out of date); same as main.
- audit-model: no high or medium finding beyond the spread medium round 7 noted as not new.
- Value changes: none in this model.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped to the fix. |

## Drivers
Not re-assessed (scoped). The fish's suffering and the farmers' gain are about equal in size at the defaults.
