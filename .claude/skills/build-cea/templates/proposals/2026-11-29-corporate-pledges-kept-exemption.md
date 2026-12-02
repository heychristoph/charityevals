# Proposal: widen the pledges-kept exemption in corporate-campaign's lint

**What.** In src/engine/templates.ts (corporate-campaign reads), let `implementation_adj` be a ranged judgment
for "pig, fish and shrimp pledges, and pledges to stop buying a material or a test (fur, skins, fibres,
animal testing)", not only pig, fish and shrimp; the lint text and templates.md follow.

**Why.** PETA's corporate model (peta-charityevals, 2026-11-29) credits fur-, skin-, fibre- and test-free
pledges. The shared fulfilment rates measure cage-free and broiler pledges, costly supply-chain switches over
years; a pledge to stop buying a material needs nothing built. No shared record exists, so the rule's own reason
applies; the model anchors its judgments (0.8) on the cage-free rate (0.77) and the medium lint fires anyway.

**Also (2026-12-01): models that credit no pledge.** ai-readable-animal-data-charityevals credits purchases that shoppers' AI agents switch between welfare tiers. No pledge is counted, and what would happen anyway is already netted by its `*_share_not_yet_compliant` rows. Its `implementation_adj` is the agents' follow-through, a ranged judgment anchored on agent-shopping experiments. The lint's no-pledge exemption (`noPledge`, src/engine/lint.ts) recognises a no-pledge change only through `NO_PLEDGE_RATE` SAD facts, so the medium line fires on every audit (audit rounds 1 and 2 confirmed it a false positive). Proposed: a model-level marker the lint reads, for example `"no_pledge": true` with a reason, for "no pledge credited: purchases switched by buyers or their agents".
