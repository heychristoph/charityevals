// A model's story (`story` in its file): live numbers written into plain words. `{expr}` is an expression
// over the model's rows and `result` (years of healthy life per $1,000); `|$`, `|%` and `|y` format it.
// Stories are written for a gift of $1,000; a page's amount box (src/lib/gift.ts) asks for them at
// another, and only the numbers that grow with the money change.
import { storyValue } from "../engine/story";
import { formatValue } from "./format";

export { storyValue };

/** The gift every story is written for: its sentences say "$1,000" and its expressions the number 1000. */
export const STORY_GIFT = 1000;

/** The name the money given takes in an expression read at another gift (a row id no model uses). */
const GIFT = "gift_dollars__";
/** A literal 1000 on its own (not 10000, 0.1000 or a row named per_1000). */
const THOUSAND = /(^|[^\w.])1000(?![\w.])/g;
/** A last "× 1000" is a unit, not the money: Earthjustice's story turns tonnes into kilograms that way. */
const UNIT_THOUSAND = /\*\s*1000\s*$/;

/** "$250", "$12,500": the amount the reader typed, every digit kept. */
export const giftText = (gift: number) => `$${gift.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

/** A story's numbers at a gift of `gift` dollars. Stories write the money given as the number 1000, and
 * `result` and rows named `…_per_1000` count per $1,000, so those grow with the gift; anything else (a
 * cost per life, a share, a rate) stays as it is. So "$1,000 puts 190 nets" becomes "$250 puts 47 nets"
 * while "every $5,500 saves a life" stays, and "1 in {cost / (1000 * p)}" shrinks as the gift grows. */
type Reader = { values: Record<string, number>; result: number; src: (s: string) => string };
function readerAt(values: Record<string, number>, result: number, gift: number): Reader {
  if (gift === STORY_GIFT) return { values, result, src: (s) => s };
  const k = gift / STORY_GIFT;
  const scaled: Record<string, number> = { ...values, [GIFT]: gift };
  for (const id of Object.keys(values)) if (id.endsWith("_per_1000")) scaled[id] = values[id] * k;
  return { values: scaled, result: result * k, src: (s) => s.replace(UNIT_THOUSAND, "* 1e3").replace(THOUSAND, `$1${GIFT}`) };
}

/** An expression's value at a gift (src/engine/story.ts storyValue at $1,000). */
export function giftValue(src: string, values: Record<string, number>, result: number, gift = STORY_GIFT): number {
  const r = readerAt(values, result, gift);
  return storyValue(r.src(src), r.values, r.result);
}

/** The words "$1,000" in a story's text, at another gift. */
export const withGift = (text: string, gift = STORY_GIFT) => (gift === STORY_GIFT ? text : text.replace(/\$1,000(?![\d,])/g, giftText(gift)));

function formatted(x: number, fmt: string | undefined, years: (x: number) => string): string {
  if (fmt === "$") return formatValue(x, "usd");
  if (fmt === "%") return formatValue(x, "percent");
  if (fmt === "y") return years(x);
  return formatValue(x, "number");
}

/** `expr|fmt` read and formatted; `years` formats a value in years of healthy life per $1,000. */
export function storyNumber(spec: string, values: Record<string, number>, result: number, years: (x: number) => string, gift = STORY_GIFT): string {
  const [src, fmt] = spec.split("|").map((s) => s.trim());
  return formatted(giftValue(src, values, result, gift), fmt, years);
}

/** A template with every `{…}` filled in, at a gift of `gift` dollars ($1,000 unless the reader typed
 * another amount). */
export function fillStory(text: string, values: Record<string, number>, result: number, years: (x: number) => string, gift = STORY_GIFT): string {
  // One reader for the whole sentence: the scaled rows are copied once, not per number.
  const r = readerAt(values, result, gift);
  return withGift(text, gift).replace(/\{([^}]+)\}/g, (_, spec: string) => {
    const [src, fmt] = spec.split("|").map((s) => s.trim());
    return formatted(storyValue(r.src(src), r.values, r.result), fmt, years);
  });
}

/** Every expression a story reads, for checks. */
export function storyExpressions(story: { sentence: string; steps: { total?: string; op?: string; text: string }[] }): string[] {
  const inner = (t: string) => [...t.matchAll(/\{([^}]+)\}/g)].map((m) => m[1].split("|")[0].trim());
  return [
    ...inner(story.sentence),
    ...story.steps.flatMap((s) => [...(s.total ? [s.total.split("|")[0].trim()] : []), ...inner(s.op ?? ""), ...inner(s.text)]),
  ];
}
