// A charity's card: an image charities and bloggers can put on their own sites, linking to the charity's
// page here (/card/<id>.svg and .png, src/pages/card/; the "Embed" button on the page gives the snippet).
// The same image is the page's social preview. It says what the page says at the default values, nothing
// more: the page's sentence, its likely range, whose estimate and when. Build time only.
//
// Not every charity gets one:
// - Not where the figure rests on an evaluator's work whose licence doesn't let us hand a picture of it to
//   anyone's site, commercial or not (directly, by extending it or by reading it live): non-commercial
//   licences (GiveWell, The Life You Can Save) and all rights reserved without permission (ACE, HLI, a
//   charity's own sheet), until the evaluator agrees. SoGive's terms allow reuse with credit and a link
//   back, which the card gives; ACE models published with ACE's permission are fine.
// - Not where the result is a net harm: a card is something a charity chooses to show.
// - Not for an idea's estimate (`theoretical`), which isn't the charity's own results.
import { lib, primaryOf } from "./data";
import { assumptionValues, comparable, referencedModels, type ResolvedModel } from "../engine/model";
import { charityFigure, modelFigure } from "../engine/figures";
import { rankingPlan } from "../engine/ranking";
import { possessive } from "./format";
import { rangeText, storyFigure } from "./seo";
import { updatedOn, longDate } from "./updated";
import type { CardText } from "./card-image";

export const cardPath = (id: string, ext: "svg" | "png" = "png") => `/card/${id}.${ext}`;

/** Whether a licence keeps a model's figure off a card. */
export function restrictedLicence(license: string): boolean {
  if (/with [^;.]*permission/i.test(license)) return false;
  return /GiveWell|NonCommercial|BY-NC|all rights reserved|no licence published/i.test(license);
}

/** Whether a model rests on restricted work: GiveWell's, under such a licence, or extending one that is. */
export function restricted(m: ResolvedModel): boolean {
  for (let x: ResolvedModel | undefined = m; x; x = x.extends ? lib.models.get(x.extends) : undefined)
    if (x.owner === "givewell" || restrictedLicence(x.source?.license ?? "")) return true;
  return false;
}

export type Card = CardText & { id: string; central: number };

const cards = new Map<string, Card | undefined>();

/** The charity's card, or undefined where it gets none (see above). */
export function cardOf(id: string): Card | undefined {
  if (cards.has(id)) return cards.get(id);
  const card = build(id);
  cards.set(id, card);
  return card;
}

function build(id: string): Card | undefined {
  const charity = lib.charities.get(id);
  const main = primaryOf(lib, id);
  if (!charity || !main || main.theoretical || !comparable(lib, main)) return undefined;
  // Every model behind the figure: the main one, the programmes its evaluator's figure combines, and every
  // model those read through `#id` references, directly or not.
  const parts = rankingPlan(lib, id).find((e) => e.owner === main.owner)?.parts.map((p) => p.model) ?? [];
  const behind = [main, ...parts];
  if ([...behind, ...behind.flatMap((m) => referencedModels(lib, m))].some(restricted)) return undefined;

  const av = assumptionValues(lib.assumptions);
  const fig = charityFigure(lib, id, av, (m) => modelFigure(lib, m, av), false);
  // The main evaluator's figure, as the page leads with it; a charity off the rankings, its main model's.
  const lead = fig?.evaluators.find((e) => e.owner === main.owner) ?? modelFigure(lib, main, av);
  const told = storyFigure(main, true);
  const central = lead.central;
  const [low, high] = told ? [told.low, told.high] : [lead.low, lead.high];
  // A range can reach below zero while the figure itself is a gain; the card shows it as the page does.
  if (!(central > 0) || !Number.isFinite(low) || !Number.isFinite(high)) return undefined;

  const owner = lib.owners.get(main.owner)!;
  const sentence = told?.sentence ?? `Each $1,000 given adds about **${rangeText(central, central)} years of healthy life**, on default assumptions.`;
  const updated = updatedOn(`/${id}`);
  const by = owner.kind === "charityevals" ? "charityevals estimate" : `charityevals estimate from ${possessive(owner.short ?? owner.name)} model`;
  return {
    id,
    central,
    name: charity.name,
    sentence,
    range: `Likely range: ${rangeText(low, high)} years of healthy life per $1,000`,
    credit: `${by} · ${longDate(updated ?? new Date().toISOString())}`,
    address: `open model · charityevals.org/${id}`,
    cause: charity.cause,
  };
}

/** Charities that get a card. */
export const cardIds = () => [...lib.charities.keys()].filter((id) => cardOf(id)).sort();

/** The snippet a site pastes: a plain link around a plain image, so it works anywhere HTML does (no script).
 * The brand is the link's only text; `?src=embed` tells the analytics the visit came from a card. */
export function embedSnippet(id: string): string {
  const url = `https://charityevals.org/${id}?src=embed`;
  return `<a href="${url}"><img src="https://charityevals.org${cardPath(id)}" width="600" height="315" alt="charityevals"></a>`;
}
