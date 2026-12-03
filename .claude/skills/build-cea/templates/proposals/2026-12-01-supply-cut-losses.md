# Proposal: one rule for the losses of a supply cut won plant by plant

**For the owner (a question, not a template diff).** Should the site count the loss to producers and buyers when a
model's work keeps a plant or farm from being built or running, where no regulator's analysis gives that cost? Today
docs/normalization.md 2.21 says no ("where no analysis gives a cost, one line in the branch's explainer says so (coal
retirements, ...)"), but one model types such a loss anyway, so the site does not treat these cases one way.

**Why it came up.** Three kinds of model cut supply unit by unit (the first no longer does):

- **ai-farm-observatory-charityevals** (idea, this proposal's source): evidence packs on planning applications for
  intensive pig and poultry units in England and Wales; a unit refused or withdrawn is animals never raised. Round 0
  typed the owners' and shoppers' loss (1.5% of the farm-gate value of the whole capacity kept from running) and the
  applicants' added costs ($5,000 a pack). Together they set the sign (−0.00068 years per $1,000). The round-1 audit
  (audits/ai-farm-observatory-charityevals/audit-r1.md, finding 1) applied 2.21 as written, and the loss was removed.
  Since 2026-12-02 that model is rebuilt as a worldwide farm dataset whose good is the movement's spending it changes,
  with no planning branch, so it no longer cuts supply; the question stands for the other two kinds of model below.
- **insect-farming-lmics-charityevals** (idea) types a producers' loss (`net_surplus_share`, `producers_loss_uov`)
  added after its round-1 audit. It takes the loss on the net fall in production (units not produced × the net share).
- **The coal retirements** (Sierra Club Foundation, Earthjustice) count none: "settlements and orders plant by plant,
  for which no regulator's impact analysis gives a cost, so none is counted". a court case on fast-growing breeds,
  its local rules, and welfare technology's voluntary switch count none either.

So one model counts a supply cut's loss and the others do not, and the one that counts it uses a base the farm
observatory's round 0 did not. At the farm observatory's round-0 figures the loss was larger than its animals' gain
and its tonnes together, so the answer can turn a sign.

**Options.**

1. **Keep 2.21 as written** (no loss without a regulator's analysis). Then insect-farming-lmics should drop its typed
   `producers_loss_uov` and add the explainer line, as the farm observatory's planning version did. This is the simplest option and
   is consistent with the coal retirements.
2. **Add a 2.21 clause for supply cuts won plant by plant**, read from one shared fact in facts/compliance_costs.json.
   An example is `farm_supply_cut_rent_share`: the denied site's rent as a share of the farm-gate value of its output.
   It is a ranged judgment anchored on sector margins (UK pig producers' 11p/kg on a full economic cost of 190p/kg
   late in 2025, Farmers Weekly; broiler growers' contract margins), with a parallel figure for power plants. The same
   chain as 2.21's costs would value it (money lost by those who bear it, the payer multiple, the branch's adjustments
   without the evidence step). insect-farming-lmics and the coal-retirement branches would read it, and any later
   model that keeps a farm from being built.

**If option 2, three points to settle in the clause** (from the farm observatory's audit):

- **Base.** The site's rent is lost on the whole capacity kept from running: the output made up elsewhere costs a
  little more there, and the output not made up loses its margin. The insect model's base (the net fall only) would
  then need aligning. Alternatively the clause could choose the net fall for all, with its reason.
- **Delay counted once.** A delay costs the rent over the delay years or the capital waiting, not both. The farm
  observatory's round 0 counted it in the surplus term and again in the applicants' costs.
- **The counterfactual.** Reports the law already requires (the greenhouse gas assessment since Finch) are not a cost
  of the work. The counterfactual step nets out other groups' objections, not legal requirements, so the clause should
  say where that subtraction goes.

**Diff, if option 2 is chosen** (for the orchestrator to draft):

- docs/normalization.md 2.21: one paragraph after "Where no analysis gives a cost ...".
- facts/compliance_costs.json: the new fact(s).
- The models that cut supply plant by plant: one negative row each in the main chain, in place of their explainer lines or typed
  figures.

**Recommendation.** Option 1 until the owner decides. It is what the rule says, and it treats the coal retirements
and the insect model alike.
