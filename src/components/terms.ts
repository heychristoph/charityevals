// How "How it's worked out" lays a formula out (Working.tsx formulaBody). A formula that is one chain of
// named numbers is shown one number a line, each with what it is:
//   a × b ÷ c            a product
//   a × (1 − b) × c      a product where a factor is the rest of a share (or one plus a rate):
//                        "× 97%  1 − 3% <what b is>"
//   a + b − c, sum(a, b) a sum
// Anything else (a constant, a sum inside a product, a power, a branch) is shown as the formula, then
// each number it reads.
import { parse, type Node } from "../engine/expr";

export type Ref = Extract<Node, { type: "ref" }>;
/** One line: how it joins the line above (none on the first), the number it reads, and for `1 − b` /
 * `1 + b` which of the two. */
export type Term = { op?: "×" | "÷" | "+" | "−"; ref: Ref; shift?: "−" | "+" };

const OPS = { "*": "×", "/": "÷", "+": "+", "-": "−" } as const;
// Another model's live result has its working on its own page, so it can't be a line here.
const isRef = (n: Node): n is Ref => n.type === "ref" && n.scope !== "model";

type Item = Omit<Term, "op">;
const factor = (n: Node): Item | undefined => {
  if (isRef(n)) return { ref: n };
  if (n.type === "bin" && (n.op === "-" || n.op === "+") && n.left.type === "num" && n.left.value === 1 && isRef(n.right))
    return { ref: n.right, shift: n.op === "-" ? "−" : "+" };
};
const addend = (n: Node): Item | undefined => (isRef(n) ? { ref: n } : undefined);

function chain(n: Node, ops: readonly string[], term: (n: Node) => Item | undefined): Term[] | undefined {
  if (n.type === "bin" && ops.includes(n.op)) {
    const left = chain(n.left, ops, term), right = term(n.right);
    return left && right ? [...left, { op: OPS[n.op as keyof typeof OPS], ...right }] : undefined;
  }
  const t = term(n);
  return t ? [t] : undefined;
}

/** The lines of a formula that is one chain of named numbers, or undefined for any other formula. */
export function flatTerms(formula: string | Node): Term[] | undefined {
  let n: Node;
  try {
    n = typeof formula === "string" ? parse(formula) : formula;
  } catch {
    return undefined;
  }
  const terms =
    n.type === "call" && n.fn === "sum"
      ? (n.args.every(isRef) ? n.args.map((ref, i) => ({ op: i ? ("+" as const) : undefined, ref })) : undefined)
      : chain(n, ["*", "/"], factor) ?? chain(n, ["+", "-"], addend);
  return terms && terms.length > 1 ? terms : undefined;
}

/** The value of a line: the number, or one minus / plus it. */
export const termValue = (t: Term, v: number) => (t.shift === "−" ? 1 - v : t.shift === "+" ? 1 + v : v);
