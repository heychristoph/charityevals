# Audit: humane-society-of-the-united-states-charityevals, round 5 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.05518 ced/$ = 3.265e-4 years of healthy life per $1,000 (range 1.319e-4 to 9.130e-4, 0% of draws at or below zero; round 4: 2.738e-4). Composition (chicken-equivalent days): owners' wellbeing 52%, the animals' own days of pain 29% (dogs 7%, cats 3%, other animals 19%; Poland's fur ban about three quarters of the animals' days), rabies deaths averted 19%.
Verdict: fail
Model-sha: 298134bd36ce6cc29107817e94806ec8000f1b74a991301440584815f315b201
Rules: 0.11.1
Scope: rule sads-v2 (0.0002738 to 0.0003265, +19%); broiler-breeders does not list this model. `git diff 6ca6ece6..HEAD` on the model and write-up is empty.
Preflight: three blocking lines (`shared-fact` for neu_young_per_litter and rsc_suffering_share_avoided, `gaps`), all on rows and fields the rules did not touch and the same on main; low: simulation out of date.
Previous round: round 4 passed.

Checks:
- The move is the rule's and goes its way: the model has no SADs fact; the animals' days are pain days times Rethink Priorities' welfare ranges and rise nothing by facts, but every human branch is converted into chicken days by dividing by `$chicken_vs_person`, which rose x2.23. In years the humans' branches are unchanged (they cancel in the conversion back) and only the animals' part scales with the slider: the animals were about 16% of the old result, so x2.23 on them is the +19%. The rows the inventory lists (rab_value_per_death, rab_uov, ced_from_wellby, uov_bridged) are the human rows' ced figures, which fell with the slider.
- No row is anchored on an old shared figure; no meal row.
- Text: the summary, the beneficiaries note and the write-up type the composition, and the rule changed it (the animals' days are now the second part, not a small part).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | Medium | Text | summary; beneficiaries_note; writeups/humane-society-of-the-united-states-charityevals.md line 19 | The text gives the owners first, then rabies, with the animals' own days "a small part" (summary), "under 1%" (note) and as outweighed by both humans' branches (write-up). Computed at the defaults from the model's rows: owners (ced_from_wellby) 52%, animals (ced_dog + ced_cat + ced_other) 29%, rabies (ced_from_uov) 19%. Poland's fur ban is 74% of the animals' pain days. | ced_from_wellby 0.02870, ced_dog+cat+other 0.01611, ced_from_uov 0.01037 of ced_per_donor_dollar 0.05518. | Summary: "Most of the result is the owners helped, then the animals' own days of pain (about three tenths, mostly Poland's fur-farming ban), then the human rabies deaths that vaccinating India's sterilised street dogs prevents (about a fifth)." Note: "Owners' wellbeing (about half) ...; rabies deaths averted by vaccinating India's sterilised street dogs (about a fifth); the animals' own days (about three tenths, mostly Polish fur farms)." Write-up line 19: "the owners' life satisfaction (about half of the result) outweighs the days of pain spared to animals (about three tenths of it) and the rabies deaths averted (about a fifth)." | none (text) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged: the owners' wellbeing gap and how long it lasts, the share of owners eased, deaths averted per dog vaccinated, credit; plus the animal slider, which now carries the animals' 29%. The round fails on finding 1 (medium, text).
