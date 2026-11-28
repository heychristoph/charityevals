# domestic-services: a one-person service's household size, and public money a service saves

Found building meals-on-wheels-charityevals (home-delivered meals to older people).

## 1. household_size = 1 for a service to one person

**What.** The skeleton's `household_size` explainer says to use 1, with the reason, for a service to one
person (a mentee, a veteran, an older person living alone), but the template's read rule
(src/engine/templates.ts, domestic-services: `household_size` must read `@household_size.`) flags that as a
medium lint, and the preflight's household-size concept check flags it high unless an INV-13 waiver is
added per model.

**Why.** The two rules contradict each other; every one-person service needs a waiver for a choice the
template asks for.

**Diff.** In src/engine/lint.ts (or the read rule in templates.ts), accept `household_size` formula `1`
when its explainer gives the reason (a regex on "one person" / "one older person" / "individual"), and
skip the same row in the preflight's concept check (src/engine/preflight.ts `sharedFactProblems`, the
household-size concept) when the formula is the literal 1. Then remove the waiver
`INV-13 "meals-on-wheels-charityevals household-size household_size"`.

## 2. Public money a service saves (a nursing-home stay, a hospital stay averted)

**What.** families/domestic-services.md has no recipe for costs a service saves public payers (Medicaid
nursing-home or hospital costs). meals-on-wheels-charityevals counts them as the payers' log gain,
`savings * @public_funds.mcpf / (payer_multiple * @united_states.ce_expenditure_per_person_2024)` times
`$uov_per_ln_consumption`, inside `uov_bridged` (the reverse of normalization.md 2.23's public cost);
make-a-wish-charityevals counts hospital savings the same way without the cost of public funds.

**Why.** One consistent way: two models of the family already value payers' savings, one with and one
without `mcpf`.

**Diff.** Add to families/domestic-services.md, "The chain": `payers   savings_per_person × @public_funds.mcpf
× $uov_per_ln_consumption / (payer multiple × the survey consumption) → uov_bridged` (Medicaid's payer
multiple: the federal share × `us_federal_payer_multiple` + the rest × `us_state_local_payer_multiple`),
and a pitfall: "count a saving net of the care used instead, and never the same saving as the clients'
own income". Optionally an optional skeleton row `payer_ln_gain_per_person` (0 by default) in
`uov_bridged`.
