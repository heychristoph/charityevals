# Crisis lines in the wellbeing suicides recipe

**What.** templates.md (wellbeing, "Suicides averted") and families/high-income-care.md ("Crisis lines")
say how to count suicides for a treatment of depression, but not for a crisis line, where the people
reached are selected by being in crisis and the effect is short. Add one bullet to each.

**Why.** Building The Trevor Project (`the-trevor-project-charityevals`) the recipe had to be read for
a crisis line: `(relative risk − 1)` became the risk of people who reach out, in the months after a
contact, against their age group, and the "share of the excess removed" the share a conversation
removes while its effect lasts. The anchors differ from therapy's (crisis-line callers' later suicide
rates, the 988 rollout studies), and the next build of a crisis line or helpline should use the same
reading so two such models differ only where the charities differ.

**Diff.**

templates.md, wellbeing, after the "Suicides averted" bullet:

```
- **Crisis lines and helplines**: the same recipe, with the relative risk that of people who reach
  out, in the months after a contact, against their age group (anchor: crisis-line callers' later
  suicide rates, e.g. Veterans Crisis Line callers 298 per 100,000 in the following year), and the
  share removed what a conversation removes while its (short) effect lasts (anchors: the 988 rollout
  studies, Hansen, Kannan and Zhang 2026 and Marcotte 2026, null at the margin of capacity; Patel,
  Liu and Jena 2026, 11% fewer youth suicides after 988 by trend). Reach is people, not contacts:
  a judged number of contacts per person (Erlangsen et al. 2025 for repeat use).
```

families/high-income-care.md, "Crisis lines, wishes and other wellbeing services", add:

```
- A crisis line's effect has no controlled trial; take it from single-session intervention trials
  (Schleider and Weisz 2017) with a short fade, the branch thin; the counterfactual is the share who
  would have had no other line plus the gap to a general line for the rest (a survey of users where
  one exists).
```
