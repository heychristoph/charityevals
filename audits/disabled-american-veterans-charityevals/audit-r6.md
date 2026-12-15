# Audit: disabled-american-veterans-charityevals, round 6 (re-verification of coverage gap)

Result: 0.00041 years of healthy life per $1,000 (was 0.00034). Verdict: pass.
Model-sha: ab3a9cef023509fc9f5be15662882d8a3fd856746864552af34eedda959d2225
Rules: 0.19.7
Scope: Coverage re-audit, December 2026 (docs/normalization.md 2.17: the share of spending whose work the model credits; cost cut to the modelled work). Gap added: membership programme ($9.30M), Patriot Boot Camp ($0.62M) and the 30% of communications and cash announcements that is not claims help ($3.84M) = $13.75M, 17.0% of the $81.0M programme spending, left out of the cost by a new row uncredited_spend (no branch credits them; mem_spend only sets the transport cash by subtraction, ent_spend is in no branch). The headline rises by 1/(1 - 0.17), as it should.
Previous round: round 5: pass.

| Severity | Finding | Fix |
|---|---|---|
| Low | Writeup intro still said the model covers every programme. | Reworded to the programmes that earn an outcome (83% of programme spending); the summary and "what isn't modelled" already say the rest is a gap. |

No open high or medium.
