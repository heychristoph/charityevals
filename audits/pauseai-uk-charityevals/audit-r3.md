# Audit: pauseai-uk-charityevals, round 3

Result: 4.624e-5 daly/$ = 0.0462 years of healthy life per 1,000 dollars (range 0.0045–0.376, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.666 (×0.069). Verdict: pass (no high or medium open; three lows).
Model-sha: 36d4ee9f901af0c73b904f1bed1ed63bba761c1dbc887a22724d07d7b0b0dd42
Rules: 0.8.0
Scope: unchanged from rounds 1 and 2. The model covers every programme of Safe AI Alliance Ltd (PauseAI UK) from July 2026 to June 2027, at £60,000 a month (Donor Prospectus p. 22). The spending is split between field work (protests and lawmaker outreach) and chapter-building. There are no accounts until January 2028.
Preflight: pass (preflight5.txt, run after the model's last edit). The lows are the same as in rounds 1 and 2: four zero-size template rows have no range, and `generated/distributions.json` is stale.
Previous round:
- 1 (medium, the organisers' later work inherited the year's 1% misuse share): resolved. There is a new row, `fb_misuse_share` (judgment, share, 0, range 0–0.03). Its explainer gives the Bill's end (last Lords stage 7 December 2026, verified) and PauseAI Global's value for the same organisers as anchors. `fb_deaths_per_million` and `fb_future_per_million` are now the `ai_` formulas term for term, with `fb_misuse_share` in place of `ai_misuse_cost_share`. They still read the shared `@catastrophe` presets and the AI-area rows, so no shared row is replaced. Both explainers say so. The template's own explainer asks for this change ("point it at the area of the alumni's work"). For a shared organiser, the two models now agree at the best guess: PauseAI Global's fb rows read its `ai_misuse_cost_share`, best 0.
- Changes checked against scratch runs (each with one input set to a point value):
  - With chapter-building off (`fb_people` 0) the result is 0.0345, so chapter-building is 25% of the net result. The summary and write-up say "about a quarter".
  - With chapter-building and lobbying both off the result is 0.0157, so protests are 34% of the net and lobbying 41%. The gross route shares, 0.29/0.35/0.22 (sum 0.86 as before), normalise to the same 0.34/0.41/0.26.
  - With `ai_misuse_cost_share` at 0 the result is 0.0294, so the 1% share carries 36% of the result. The write-up says "about a third", which is round-2 low 2's wording.
  - The spending note says +7% at £45k and −4% at £72k. Scratch runs give 0.0496 (+7.2%) and 0.0445 (−3.8%).
  - Recursive organising, +1.5%: $30k against about $500k of `fb_work_dollars` is about 6% of a branch that carries 25% of the result.
  - With `fb_misuse_share` set equal to `ai_misuse_cost_share` the result is 0.0574. That reproduces round 2's 0.0552 times the +4% from the new trainer hours.
- Round-2 lows:
  - 2: done. The write-up now says "about a third", which matches.
  - 3: done. `fb_volunteer_hours` is 1,500 (800–4,000): 720 + 300 + 20 × 20 = 1,420, about 1,500.
  - 4: done. There is a BlueDot `source` object with the quote verbatim, and `fb_years_until_work` now says "within about two years ... an upper bound".
  - 5: done. The note gives 7 December 2026 and "Royal Assent follows within weeks", and the high is lowered to 3% with its reason restated.
- Shared fact `@catastrophe.grassroots_protest_evidence_adj` (e384fac6, note only): verified. Dickens lists Larreboure and González as using "weather shocks", because "rainfall did not predict Women's March attendance". The value is unchanged.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up route table; summary; "What drives the result" | The table gives chapter-building "about a fifth", and the text and the summary give "about a quarter" of the result. Both are right: 0.22 is the share of the good before backlash and other harms, 25% is the share of the net result. A reader sees two figures for one route. | Route shares 0.29/0.35/0.22 of the gross; scratch runs give 34%/41%/25% of the net. | Put a line under the table: "Shares are of the good before backlash; after it, chapter-building is about a quarter of the result." Or label the column "Rough share of the good, before harms". | none |
| 2 | low | sensitivity | `fb_misuse_share`; write-up "Biggest uncertainties" | The new row's high end moves the result a lot: at 3% the result is 0.0799 (+73%). This is not in the uncertainties, which name only the field work's misuse share. Its range (0–3%) also differs from the range PauseAI Global's fb rows give the same organisers through its `ai_misuse_cost_share` (0–5%). The best guesses agree. | Scratch runs: `fb_misuse_share` 0.03 gives 0.0799; with `ai_misuse_cost_share` 0 and `fb_misuse_share` 0.03 it is 0.0630. pauseai-global-charityevals `ai_misuse_cost_share` {0, 0, 0.05}, read by its `fb_deaths_per_million`. | Add to the misuse bullet of "Biggest uncertainties": "Whether the organisers it trains later work on AI-enabled attacks: counted as none, but 3% of their work would raise the result by about three quarters." In PauseAI Global's next pass, give its fb rows the same `fb_misuse_share` row (0, 0–3%) in place of its field-work `ai_misuse_cost_share`. | none at the best (the high moves the range) |
| 3 | low | presentation | write-up "What drives the result" | "About 1% of its campaigning" is typed into the text. The method section uses `{{row:ai_misuse_cost_share}}` for the same figure, so the typed figure would go stale if the row changed. | writeups/pauseai-uk-charityevals.md lines 34 and 61. | Write "About {{row:ai_misuse_cost_share}} of its campaigning, the amendments on AI-enabled cyberattacks, carries about a third of the result". | none |

## Sources checked

| Row | URL | Status | Note |
|---|---|---|---|
| `fb_share_working` (new `source` object) | https://blog.bluedot.org/p/2022-ai-alignment-course-impact | verified | The quote is verbatim: "Based on this, we believe most of the 20 would not be working in AI safety today had they not participated in the course." |
| `fb_misuse_share`, `ai_misuse_cost_share` (note) | https://bills-api.parliament.uk/api/v1/Bills/4035/Stages | verified | Fetched 2026-12-03. Lords 3rd reading 2 November 2026; Commons consideration of Lords amendments 24 November; Lords consideration of Commons amendments 7 December 2026. |
| `@catastrophe.grassroots_protest_evidence_adj` (note) | https://buttondown.com/mdickens/archive/do-protests-work-a-critical-review/ | verified | The review's table has "Larreboure & González 13 Women's March nonviolent + weather shocks", and it says "they found that rainfall did not predict Women's March attendance. So instead, they used 'weather shocks'". |
| `fb_volunteer_hours` | none (judgment) | n/a | The components now add up: 720 + 300 + 400 = 1,420. |

## Drivers

1. `ai_catastrophe_chance` (slider, shared judgment): 0.0035–0.462.
2. `$mobiliser_share`, `$win_years_counted` (sliders) and `missing_data_discount` (shared judgment).
3. `@catastrophe.ai_extinction_cut_per_million` and `ai_misuse_catastrophe_cut_per_million` (shared estimates, ×10 ranges): 0.025–0.254 and 0.031–0.198.
4. `@next_dollar.pauseai_uk` (estimate, verified in round 1): 0.021–0.078.
5. `lobbying_evidence_adj` (judgment, Bergan reference class) and the shared protest multiplier, each about 0.029–0.09. `ai_misuse_cost_share` (judgment, sourced) is 0.029–0.080. Just below them in the tornado is `fb_misuse_share` (judgment): 0.046–0.080.

Peers: ×0.069 of the catastrophic-risk median, down from ×0.083. Round 1's explanation still holds: the advocacy multipliers are below 1, the next dollar is 0.56, and the misuse share is small. Since round 2, fewer of the organisers' later work-years count as misuse work, which lowers the result. That is a rule, not a move toward any peer. No summary or write-up text compares with peers.

What would most improve the model is a documented split of the year's lobbying between the Cyber Security and Resilience Bill and the pause. That split sets `ai_misuse_cost_share`, which carries a third of the result. After it, a follow-up of the 2025 and 2026 organisers would set `fb_share_working` and `fb_misuse_share`.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
