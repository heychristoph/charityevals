// Who a model is credited to, and the name an idea goes by on the Ideas page.
//
// An evaluator's label (AIM, GW, ACE...) belongs only on that evaluator's own published estimate, imported
// (import-cea): a model we built, from a template (build-cea, build-idea-cea), is ours even when the idea it
// models is an evaluator's, so its owner is charityevals and its source is ours. The Ideas page lists an
// idea by a short name: the detail belongs in the model's summary.
import type { Library, ResolvedModel } from "./model";

/** The longest name an idea may go by on the Ideas page and the rankings' layout (characters): a few words. */
export const IDEA_NAME_MAX = 45;

/** The name an idea goes by on the Ideas page: the model's name without the report's bracket and without
 * the charity's name in front. "Neev: energy-efficient brick kilns (Ambitious Impact, 2026 idea report)"
 * reads "Energy-efficient brick kilns". */
export function ideaName(lib: Library, m: ResolvedModel): string {
  const charity = lib.charities.get(m.charity)?.name;
  let s = m.name.replace(/\s*\([^)]*\)\s*$/, "").trim();
  if (charity && s.startsWith(`${charity}:`)) s = s.slice(charity.length + 1).trim();
  return s ? s[0].toUpperCase() + s.slice(1) : m.name;
}

/** Errors in a model's credit: a model built on our template owned by an evaluator, our model credited to
 * another publisher, an evaluator's model whose source isn't that evaluator's own publication, and an idea
 * whose name is too long for the Ideas page. */
export function attributionErrors(lib: Library, m: ResolvedModel): string[] {
  const errors: string[] = [];
  const owner = lib.owners.get(m.owner);
  const publisher = m.source?.publisher;
  if (m.template && m.owner !== "charityevals")
    errors.push(`${m.id}: built on our ${m.template} template but owned by ${m.owner}: a model we built is ours ("owner": "charityevals"), even of an evaluator's idea; an evaluator owns only its own published estimate, imported`);
  if (m.owner === "charityevals" && m.kind !== "template" && publisher !== "charityevals")
    errors.push(`${m.id}: our own model credits ${publisher ?? "no one"} as its source.publisher: set it to "charityevals" (the evaluator whose idea it models goes in the summary and resources)`);
  if (owner?.kind === "evaluator" && owner.id !== "self" && !publisher?.startsWith(owner.name))
    errors.push(`${m.id}: owned by ${owner.name} but its source.publisher is ${publisher ?? "missing"}: an evaluator owns only an import of its own published estimate`);
  if (m.theoretical && m.kind !== "template") {
    const name = ideaName(lib, m);
    if (name.length > IDEA_NAME_MAX)
      errors.push(`${m.id}: the Ideas page would name it "${name}" (${name.length} characters, at most ${IDEA_NAME_MAX}): give the idea a name of a few words and move the rest into the summary`);
  }
  return errors;
}
