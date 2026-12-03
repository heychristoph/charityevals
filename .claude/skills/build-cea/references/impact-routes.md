# Impact routes: list them all, steelman the idea, count each change once

A model credits only the routes its builder thought of. A route never listed is a route valued at zero,
and an idea's model rests on the few its builder happened to see first. This step makes the list
explicit before the chain is chosen, so every route is either modelled or ruled out with a reason, and
the auditor can check that none was dropped. It is required for idea models (build-idea-cea step 2b;
preflight's `routes` check) and recommended for any charity whose work runs through others (advocacy,
research, data, meta).

**Steelman is about the list, never the numbers.** Every route's figures stay best guesses with ranges
(build-cea principle 2): a steelman finds routes and the strongest version of the programme, it never
shades a parameter up. Harms get the same search as gains.

## 1. List every route

A route is **who acts differently because of the charity, and the final change that follows** (hens
out of cages, deaths averted, money spent on something better, a risk lowered). Write each as one line:
`<actor> <does what> → <final change>`.

Build the list in this order, and keep every candidate, even the ones you will rule out:

1. **The source's own reasons.** Every goal, benefit or "this would let…" the idea's source names is a
   route. A source that says "for advocacy, for decision makers and for better campaigns" has three
   routes, whatever the version modelled.
2. **The lenses.** For each, ask whether the charity's output reaches that actor and what they would do
   differently:
   - **Own delivery**: what the charity itself does to people or animals.
   - **Governments and courts**: laws, rules, enforcement, procurement, aid budgets, prosecutions, the
     evidence officials and judges use.
   - **Companies, producers, investors and lenders**: corporate policies, supply chains, product design,
     investment and lending screens, insurers.
   - **Funders**: where philanthropic, movement or public money goes (informed or moved money).
   - **Other organisations' work**: better targeted, cheaper or more successful campaigns, services or
     research by others using the charity's tools, data, evidence or people (a multiplier on work that
     already exists).
   - **The public and media**: awareness, norms, consumer or voter choices, journalists' stories.
   - **People and talent**: careers changed, skills built, staff who go on to other organisations.
   - **Field and precedent**: copies in other countries, species, sectors or causes; standards,
     templates and open tools others reuse; organisations founded on its work.
   - **AI systems**: training data, model behaviour, AI agents' decisions, evaluations labs act on.
   - **Timing and lock-in**: acting before rules, infrastructure or norms are set (a cheaper change
     now than later), or the option value of being ready.
   - **Information value**: what the field learns from trying, including that the approach fails.
   - **Harms**: backlash and polarisation, crowding out other work, costs to payers or companies,
     partners' and officials' time, more animals or people affected elsewhere (leakage, rebound),
     information hazards, legitimising a harmful practice, speeding up a risk.
3. **The versions of the programme.** List two or three versions the source allows (country or
   setting, species or population, target actor, delivery). The modelled version is the one that does
   the most good by a quick estimate (below), or the source's own example; another than the source's
   example only with the reason in the write-up (build-idea-cea step 0). Never pick a narrow version
   because its chain is easiest to model.

## 2. Size each route roughly before choosing

For each route, one line of arithmetic in the model's units: units reached × change per unit × value
per unit change × the chance it happens, using the same shared figures the model would read. It is a
rough estimate (an order of magnitude is enough), not a model. Then each route's **share of the
total** (its absolute size over the sum of all routes' absolute sizes; a harm counts by its size).

A route whose quick estimate rests on no anchor at all says so; it is not dropped for that.

## 3. Decide each route

| Decision | When | Where it goes |
|---|---|---|
| `modelled` | a fifth or more of the total, or cheap to model from an anchor | its own branch (templates.md Convention 4), the rows named in `routes[].rows` |
| `catch-all` | under a fifth, sized | `unmodelled_benefits_adj` (or a harm's negative share) and a `gaps` entry naming the route |
| `left-out` | under a fifth, can't be sized from any anchor | a `gaps` entry naming the route, with which way it moves the result |
| `ruled-out` | the mechanism doesn't hold, isn't this idea's, or is the same change as another route | the reason in `routes[].note`, naming the evidence or the other route |

A route with a fifth or more of the total is never left out or in a catch-all (common-misses 8); one
ruled out "for lack of evidence" is left out instead, with its size. Thin evidence is the missing-data
discount and a wide range, never a reason to drop a route.

**One consistent way still wins.** A route that the site's other models of the same family don't count
either (staff who go on to other jobs, in every research organisation's model) isn't added to one idea
alone: that would rank the idea above charities for a counting rule, not for its work. Write a template
proposal (build-cea step 3) for the whole family, keep the route `left-out` with its size and `pending`
naming the proposal, and say so in the write-up. Once the proposal is applied, every model of the family
counts it.

## 4. Count each change once

Steelmanning adds routes, so it can add the same change twice. Before modelling, check every pair of
routes that end in the same final change:

- **One change, one count.** Two routes ending in the same change for the same units (other groups'
  campaigns win more cage-free pledges; funders move money to cage-free campaigns) are one change with
  two causes. Count the change once, with the charity's share of it, or split the units so each route
  counts different ones (different companies, countries, years). Never add both routes' full values.
- **A multiplier is the increase only.** A route that makes others' existing work better counts the
  extra wins (others' wins × the increase in their success rate × the charity's share), never others'
  wins themselves.
- **Money at the value before the improvement.** Money redirected to a destination the charity also
  improves is valued at the destination's value without the improvement; the improvement is the other
  route's (or the reverse, said once).
- **Nested counterfactuals.** Each route's counterfactual is what happens anyway given the routes
  already counted (the second route's baseline includes the first's effect).
- **A ceiling from the top.** The sum of the routes for one outcome can't exceed the outcome's size ×
  a plausible share for one small organisation (the movement's yearly wins, the money a field spends,
  the deaths at stake). Say the ceiling and the sum in the write-up, as a share of the outcome ("a vanishing share of the meals eaten"), never against other organisations ("more than a small organisation could" reads as a comparison, and the lint rejects it).
- **One success step.** Every route of one charity shares its one success step (idea-rows.md I4);
  no route adds its own "may not get going" cut.

Two modelled routes that end in the same change each carry an `overlap` note saying how the change is
counted once; preflight checks it.

## 5. Record it

- The model's **`routes`** (src/engine/schema.ts), one entry per route listed in step 1, kept even
  when ruled out:

  ```json
  { "route": "Funders move movement money to better targets", "actor": "animal movement funders",
    "outcome": "money moved", "sign": "good", "share": 0.4, "decision": "modelled",
    "rows": ["informed_money"], "note": "the quick estimate: …" }
  ```

  `share` is the route's share of the total from step 2 (omit only for a route ruled out as not this
  idea's); `rows` the branch's rows for a `modelled` route; a `catch-all` or `left-out` route also has a
  `gaps` entry whose `what` starts with the route's name; `overlap` where two modelled routes end in the
  same `outcome`; `pending` the proposal a family-wide route waits for (section 3). A version of the programme not chosen is a route ruled out ("version: <the version>")
  with its quick estimate.
- The write-up's "How the impact would happen" opens with the table of routes (route, decision, rough
  share, why), then the chosen version and why, then the ceiling check.
- `gaps` (common-misses 7) agree with the routes left out or in a catch-all.

The auditor (audit-cea, idea-models.md) lists the routes again **before** reading `routes`, from the
source and the lenses, then compares: a route missed or ruled out without a reason is a finding sized by
its quick estimate, and so is a route counted twice.
