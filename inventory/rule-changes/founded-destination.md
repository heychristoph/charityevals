# Rule change: new charities valued at charities like them (4 December 2026)

docs/normalization.md 2.8, "New charities at charities like them". A model crediting the money the charities it
founds will raise values that money at charities an incubator has launched in the cause (each at its figure on
the rankings, weighted by spending), never at the cause's portfolio of established, recommended charities.
Lint `founded-destination` (high, src/engine/lint.ts), audit-cea checklist item.

Models checked: every model with `founding_counterfactual_share` and `raised_per_charity_to_date` on its path
(Ambitious Impact, already its launched charities; the AI-first animal incubator idea, changed). First Domino
founds talent and giving organisations whose outputs go to existing organisations, so the portfolio is right
there; charityevals' own model values founders' better ideas as a share of the gap to the portfolio, not the
founded charities at it.

| Model | Defaults | Animal-focused values |
|---|---|---|
| AI-first animal incubator (idea) | 0.0116 → 0.0047 | 387 → 75 |

Found by: a ranking of idea models under the value presets (4 December 2026), where the incubator came out at
387 under Animal-focused values on the animal portfolio's evaluator figures.
