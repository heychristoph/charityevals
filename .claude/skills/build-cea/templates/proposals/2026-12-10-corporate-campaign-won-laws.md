# Proposal: corporate-campaign lint, won laws are not pledges

**What.** The corporate-campaign lint's shared read of `implementation_adj` (src/engine/templates.ts, "pledges kept are the site's one rate") flags any branch whose SADs read a pledge-tracked figure (hen cage-free, broiler BCC) without `@sad_factors.commitment_fulfilment_*`. A branch that models a won law or ballot measure (enforced by a state, not a company's promise) has no pledge to keep: its implementation is compliance with a law, a ranged judgment.

**Why.** `animal-ballot-initiatives-charityevals` (2026-12-10) models a California broiler sales standard and an Ohio cage amendment in this family (the chain, species step, compliance costs and leakage fit). The lint's medium `shared` finding on its `implementation_adj` is a false positive; reading the pledge rate would cut a law's compliance to 20% (broilers), which no evidence supports (Proposition 12's pork supply was about 60% compliant at the start of enforcement and rising).

**The diff.** In `branchSummary` (src/engine/lint.ts), also accept a branch whose `<b>_p_success` (or a row tagged `"credit": "win"` in its attribution) marks it as a won law: its `<b>_implementation_adj` may be a ranged judgment. Alternatively a `NO_PLEDGE_BRANCH` marker on the branch's implementation row (`"law": true`).
