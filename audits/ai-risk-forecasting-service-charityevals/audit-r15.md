# Audit: ai-risk-forecasting-service-charityevals, round 15 (scoped verification of a text-only change: the alternative idea renamed)
Result: 4.655e-4 ced/$ = 0.4655 years of healthy life per 1,000 dollars (range 0.000 - 5.151, 26% of draws at or below zero); the same as round 14. Verdict: pass (no open high or medium)
Model-sha: 161025cc11761d78517f255945ee073e8675c8d0c461668ea3e78c1823d7a1c1
Rules: 0.15.2
Scope: the change since round 12 (git diff origin/main of the model and its write-up): two note strings (the overlap gap, the ruled-out "contribute to AIRO or Metaculus" version route) and the write-up's "Neighbouring ideas" paragraph now name the new idea model ai-forecasting-skill-charityevals instead of the retired open-forecasting-contributions-charityevals. Round 12 had no open high or medium.
Re-applied on 10 December 2026 after merging main (rounds 13 and 14, rule ai-harms-healthy-years): this round was written as round 13 on the pre-rule model; the same two note strings were re-applied to round 14's model, and the diff against main's model is those two strings only (no number, formula or row changed), so round 14's result stands.
Preflight: pass (no blocking line); no shared-fact or stale-waiver line; lows only (stale generated/distributions.json, typed numbers in prose, as in round 12).
Previous round: no open high or medium (round 12's one medium was already resolved).

No open high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | - | - | - | No finding. | - | - | - |

## Checks
- **Text only, no number changed**: the model diff is two `note` lines (gaps: the overlap with sibling ideas; routes: the ruled-out version "contribute the open forecaster ... to AIRO or Metaculus"); the write-up diff is one paragraph. No row, formula, range, share or decision changed. audit-model gives the same result, range and share at or below zero as round 12 (0.3628; 0.000-3.877; 23%).
- **Notes accurate against the new model**: ai-forecasting-skill-charityevals's summary describes a new, independent nonprofit whose one product is a free, open-source forecasting skill any AI agent can load, "not hosted by an existing platform and not a branch of the merged AI risk forecasting service: an alternative to that service's open-source branch, never summed with it"; its `theoretical` reason records that it replaces the hosted-forecaster idea (owner decision, 10 December 2026). Its own overlap gap and ruled-out route name this model as the alternative. The retired model file is gone, the inventory row and a /open-forecasting-contributions redirect record the retirement, so "retired on 10 December 2026" holds. The gap note cites the charity id (ai-forecasting-skill), the route note the model id (ai-forecasting-skill-charityevals); both exist.
- **No double counting**: both are idea models (I8 nets only running charities; ideas are never summed or netted). Neither model reads a row or result of the other; they share only forecasting_org.* and catastrophe.* shared facts, read once in each as alternative versions. The ruled-out route here keeps share 0, and the new model's overlap row is "partial", never summed. The pair waivers (programme_share, catastrophe_relevant_share) now pair the new model with this one; preflight prints no shared-fact or stale-waiver line for this model, so the keys are in the order the check expects.
- Model-sha changed from round 12 only because the two notes changed.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline unchanged, 1 row changed, against 06e4fd3b.
