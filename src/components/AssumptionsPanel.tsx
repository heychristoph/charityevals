import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { RotateCcw, Link2, Check, ChevronRight, X } from "lucide-react";
import { lib } from "../lib/data";
import { pickValue } from "../engine/model";
import { COUNTRIES, byCode } from "../engine/countries";
import { formatAssumption, formatShown, parseTyped } from "../lib/format";
import { useAssumptionValues } from "../lib/use-results";
import { setAssumption, resetAssumptions, useOverrides, PRESETS, VALUE_SETS, chooseSet, presetOf, shareUrl, sliderEnds } from "../lib/assumption-state";
import { cancelAssumptionEvents, track, trackAssumption } from "../lib/analytics";
import type { Row } from "../engine/schema";
import InfoTip, { WithTip } from "./InfoTip";
import { METRICS, setMetric, useMetricId, type MetricId } from "../lib/metric";
import { useGivingCountry, useDeductibleFilter, nameOf } from "./GivingCountry";
import { givingCharities, givingOf } from "../lib/giving-data";
import { COUNTRIES as ISO_COUNTRIES, deductibleCountries } from "../lib/giving";
import "./assumptions.css";

const STEPS = 400;
/** Within this many steps of the default, the slider snaps to it: the way back to the default. */
const SNAP = 8;

function scaleFor(r: Row) {
  const { low, high, zero } = sliderEnds(r);
  // Every positive range is a ratio, so it runs on a log scale: halving and doubling the default are the
  // same distance. A range that starts at zero (the discount rate) stays linear. A log scale with a
  // zero stop gives 0 the first step and the log scale the rest.
  const log = low > 0 && !r.slider?.linear;
  const first = zero ? 1 : 0;
  return {
    low,
    high,
    log,
    zero,
    toStep: (x: number) => {
      if (zero && x <= 0) return 0;
      const t = log ? Math.log(x / low) / Math.log(high / low) : (x - low) / (high - low);
      return first + Math.round(Math.min(1, Math.max(0, t)) * (STEPS - first));
    },
    fromStep: (s: number) => {
      if (zero && s === 0) return 0;
      const t = (s - first) / (STEPS - first);
      const x = log ? low * (high / low) ** t : low + t * (high - low);
      return Number(x.toPrecision(2));
    },
  };
}

/** Whether a control is offered: one that depends on another (`shown_when`) only while that one is
 * above 0, where it can change a result. */
export function offered(row: Row, overrides: Record<string, number>): boolean {
  if (!row.shown_when) return true;
  const on = lib.assumptions.rows.find((r) => r.id === row.shown_when);
  return (overrides[row.shown_when] ?? (on ? pickValue(on.value) : 0)) > 0;
}

/** How a shared assumption reads on screen: some are multipliers shown in the site's own terms. */
function shownAs(row: Row) {
  const k = row.shown_as?.factor ?? 1;
  const inv = !!row.shown_as?.inverse;
  return {
    fmt: row.shown_as?.format ?? row.format,
    show: (v: number) => formatShown(row, v),
    /** A typed on-screen number back to the stored value. */
    fromShown: (x: number) => (inv ? (x === 0 ? undefined : k / x) : x / k),
  };
}

/** The value beside a slider; click it to type one in. */
function ValueField({ row, value, best, log }: { row: Row; value: number; best: number; log: boolean }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState("");
  const { fmt, show, fromShown } = shownAs(row);
  const shown = show(value);
  const seed = shown.replace(/[%×,]/g, "");
  const commit = () => {
    // Left as shown (rounded), the value keeps its full precision.
    if (text.trim() === seed) return setEditing(false);
    const typed = parseTyped(text, fmt, log);
    const v = typed === undefined ? undefined : fromShown(typed);
    if (v !== undefined) {
      setAssumption(row.id, v, best);
      trackAssumption(row.id, v, best);
    }
    setEditing(false);
  };
  if (!editing)
    return (
      <button type="button" className="value-field num" aria-label={`${row.label}: ${shown}. Type a value`} onClick={() => {
        setText(seed);
        setEditing(true);
      }}>
        {shown}
      </button>
    );
  return (
    <span className="value-edit num">
      <input
        autoFocus
        inputMode="decimal"
        aria-label={`${row.label}, type a value`}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onFocus={(e) => e.target.select()}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
          if (e.key === "Escape") setEditing(false);
        }}
      />
      {fmt === "percent" ? "%" : fmt === "multiple" ? "×" : ""}
    </span>
  );
}

export function Slider({ row, value, compact }: { row: Row; value: number; compact: boolean }) {
  const id = useId();
  const best = pickValue(row.value);
  const base = scaleFor(row);
  // An inverse one (chickens per person) runs the other way, so the number shown grows to the right.
  const rev = !!row.shown_as?.inverse;
  const scale = rev ? { ...base, toStep: (v: number) => STEPS - base.toStep(v), fromStep: (s: number) => base.fromStep(STEPS - s) } : base;
  const ends = [base.zero ? 0 : base.low, base.high];
  if (rev) ends.reverse();
  const { show } = shownAs(row);
  const changed = Math.abs(value - best) > Math.abs(best) * 1e-9;
  const av = useAssumptionValues();
  return (
    <div className={`assumption tip-host ${changed ? "changed" : ""}`} id={`a-${row.id}`}>
      <div className="assumption-head">
        {compact && row.explainer ? (
          <LabelWithTip htmlFor={id} text={row.label}><InfoTip label="Why this value"><Markdown text={row.explainer} /></InfoTip></LabelWithTip>
        ) : <label htmlFor={id} className="assumption-name">{row.label}</label>}
        <ValueField row={row} value={value} best={best} log={scale.log && !scale.zero} />
      </div>
      <div className="slider-wrap" style={{ ["--default" as string]: `${scale.toStep(best) / STEPS}` }}>
        <span className="default-tick" aria-hidden />
        <input
          id={id}
          aria-label={row.label}
          type="range"
          min={0}
          max={STEPS}
          value={scale.toStep(value)}
          onChange={(e) => {
            const step = Number(e.target.value);
            const v = Math.abs(step - scale.toStep(best)) <= SNAP ? best : scale.fromStep(step);
            setAssumption(row.id, v, best);
            trackAssumption(row.id, v, best);
          }}
          aria-valuetext={show(value)}
        />
      </div>
      <div className="assumption-scale small num">
        <span>{show(ends[0])}</span>
        <span>{show(ends[1])}</span>
      </div>
      {row.explainer && !compact && <div className="explainer small"><Markdown text={row.explainer} /><Technical row={row} /></div>}
    </div>
  );
}

/** A slider's label ending in an info tip, with the tip outside the <label> so its button stays out of
 * the label's text. The last word and the tip share one unbreakable span, as in WithTip. */
function LabelWithTip({ htmlFor, text, children }: { htmlFor: string; text: string; children: React.ReactNode }) {
  const i = text.lastIndexOf(" ") + 1;
  return (
    <span className="assumption-name">
      {i > 0 && <label htmlFor={htmlFor}>{text.slice(0, i)}</label>}
      <span className="nobr"><label htmlFor={htmlFor}>{text.slice(i)}</label>{"\u00a0"}{children}</span>
    </span>
  );
}

export function Toggle({ row, value, compact }: { row: Row; value: number; compact: boolean }) {
  const best = pickValue(row.value);
  const on = value >= 0.5;
  return (
    <div className={`assumption toggle-row tip-host ${on !== best >= 0.5 ? "changed" : ""}`} id={`a-${row.id}`}>
      <div className="assumption-head">
        <span className="toggle-label">
          {compact && row.explainer ? (
            <WithTip text={row.label}><InfoTip label="What this means"><Markdown text={row.explainer} /></InfoTip></WithTip>
          ) : row.label}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={row.label}
          className="switch"
          onClick={() => {
            setAssumption(row.id, on ? 0 : 1, best);
            trackAssumption(row.id, on ? 0 : 1, best, true);
          }}
        >
          <span className="switch-knob" />
          <span className="switch-text">{on ? "On" : "Off"}</span>
        </button>
      </div>
      {row.explainer && !compact && <div className="explainer small"><Markdown text={row.explainer} /><Technical row={row} /></div>}
    </div>
  );
}

const BY_NAME = [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name));

/** A country, stored as its ISO numeric code (0 for none): a list rather than a slider. */
export function CountrySelect({ row, value, compact }: { row: Row; value: number; compact: boolean }) {
  const id = useId();
  const best = pickValue(row.value);
  const country = byCode.get(value);
  return (
    <div className={`assumption country-row tip-host ${value !== best ? "changed" : ""}`} id={`a-${row.id}`}>
      <div className="assumption-head">
        {compact && row.explainer ? (
          <LabelWithTip htmlFor={id} text={row.label}><InfoTip label="What this means"><Markdown text={row.explainer} /></InfoTip></LabelWithTip>
        ) : <label htmlFor={id} className="assumption-name">{row.label}</label>}
      </div>
      <select
        id={id}
        className="country-select"
        value={country ? value : 0}
        onChange={(e) => {
          const v = Number(e.target.value);
          setAssumption(row.id, v, best);
          trackAssumption(row.id, v, best, true);
        }}
      >
        <option value={0}>Not set (no distance weighting)</option>
        {BY_NAME.map((c) => <option key={c.m49} value={c.m49}>{c.name}</option>)}
      </select>
      {row.explainer && !compact && <div className="explainer small"><Markdown text={row.explainer} /><Technical row={row} /></div>}
    </div>
  );
}

/** A fixed rate (evidence-based, or a judgment kept fixed, which says so): its value, source and range, with nothing to drag. */
function Fixed({ row }: { row: Row }) {
  const v = typeof row.value === "object" ? row.value : undefined;
  return (
    <div className="assumption" id={`a-${row.id}`}>
      <div className="assumption-head">
        <span className="assumption-name">{row.label}{row.kind === "judgment" && <span className="muted small"> · fixed judgment</span>}</span>
        <span className="num fixed-value">{formatAssumption(row, pickValue(row.value))}</span>
      </div>
      {v?.low !== undefined && v?.high !== undefined && (
        <p className="small muted">Range {formatAssumption(row, v.low)} to {formatAssumption(row, v.high)}, used for the plausible ranges.</p>
      )}
      <div className="explainer small"><Markdown text={row.explainer ?? ""} /><Technical row={row} /></div>
    </div>
  );
}

/** The jargon name, kept out of the label: shown only on the full settings page, for readers who know it from evaluators' sheets. */
function Technical({ row }: { row: Row }) {
  return row.technical ? <p className="technical muted">Technical name: {row.technical}</p> : null;
}

/** Paragraphs and **bold** only; explainers are short. */
export function Markdown({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\n+/).map((para, i) => (
        <p key={i}>
          {para.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/).map((part, j) => {
            if (part.startsWith("**")) return <strong key={j}>{part.slice(2, -2)}</strong>;
            const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
            return link ? <a key={j} href={link[2]} target="_blank" rel="noopener">{link[1]}</a> : part;
          })}
        </p>
      ))}
    </>
  );
}

/** What the figures are shown in: one factor for every charity, so the order never changes. */
function Measure({ metric }: { metric?: MetricId }) {
  const id = useMetricId(metric);
  const active = METRICS.find((m) => m.id === id) ?? METRICS[0];
  return (
    <div className="presets-pick measure-pick small tip-host">
      <label className="presets-pick">
        <span>Measure</span>
        <select
          value={active.id}
          onChange={(e) => {
            const id = e.target.value as MetricId;
            track("metric", { key: id });
            setMetric(id);
          }}
        >
          {METRICS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
        </select>
      </label>
      <InfoTip label={`What's ${active.label.toLowerCase()}?`}>{active.about}</InfoTip>
    </div>
  );
}

// Every country some checked charity is tax-deductible in, listed first in the giving menu.
const SOME_DEDUCTIBLE = [...new Set(givingCharities.flatMap((c) => deductibleCountries(givingOf(c))))];

/** Where you give from: "Anywhere" shows every charity; a country shows only those with a tax-deductible
 * way to give from it, and sends charity pages' donate buttons the best route from there. Not a value, but
 * it changes what the rankings show, so it sits with them. */
function Giving() {
  const giver = useGivingCountry();
  const [only, setOnly] = useDeductibleFilter();
  // Country names come from the browser's Intl, which names some differently from the server's.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const byName = (a: string, b: string) => nameOf(a).localeCompare(nameOf(b));
  const first = [...SOME_DEDUCTIBLE].sort(byName);
  const rest = ISO_COUNTRIES.filter((c) => !SOME_DEDUCTIBLE.includes(c)).sort(byName);
  const value = only && giver.country ? giver.country : "";
  const detected = giver.source === "detected" || giver.source === "language" ? giver.country : undefined;
  return (
    <div className="presets-pick measure-pick small tip-host">
      <label className="presets-pick">
        <span>Give from</span>
        <select
          value={value}
          onChange={(e) => {
            const c = e.target.value;
            if (c) giver.choose(c);
            setOnly(!!c);
          }}
        >
          <option value="">Any country</option>
          {mounted && (
            <>
              <optgroup label="Tax-deductible for some charities">
                {first.map((c) => <option key={c} value={c}>{nameOf(c)}{c === detected ? " (detected)" : ""}</option>)}
              </optgroup>
              <optgroup label="Other countries">
                {rest.map((c) => <option key={c} value={c}>{nameOf(c)}{c === detected ? " (detected)" : ""}</option>)}
              </optgroup>
            </>
          )}
        </select>
      </label>
      <InfoTip label="What does this do?">
        Pick the country you give from to see only charities where a gift is tax-deductible there. Donate buttons then go
        to the best way to give from that country{mounted && detected ? <> (your connection suggests {nameOf(detected)})</> : null}. We've
        checked the ways to give for all {givingCharities.length} charities; one missing from the list may still be tax-deductible
        by a route we haven't found.
      </InfoTip>
    </div>
  );
}

/** Ready-made sets of values; moving any slider from one makes the values Custom. */
function Presets({ overrides }: { overrides: Record<string, number> }) {
  const active = presetOf(overrides);
  const about = active === "custom"
    ? "Your own values: at least one slider differs from every set."
    : active === "default"
    ? "Pick a set of values, or move any slider."
    : VALUE_SETS.find((p) => p.id === active)?.about;
  return (
    <div className="presets-pick measure-pick small tip-host">
      <label className="presets-pick">
        <span>Values</span>
        <select
          value={active}
          onChange={(e) => {
            const id = e.target.value;
            if (id === "custom") return;
            cancelAssumptionEvents();
            track("preset", { key: id });
            chooseSet(id);
          }}
        >
          {active === "default" && <option value="default" disabled hidden>Pick a set</option>}
          {VALUE_SETS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          {active === "custom" && <option value="custom">Custom</option>}
        </select>
      </label>
      <InfoTip label="What do these values do?">{about}</InfoTip>
    </div>
  );
}

export default function AssumptionsPanel({ compact = true, groups, metric }: { compact?: boolean; groups?: string[]; metric?: MetricId }) {
  const overrides = useOverrides();
  const [copied, setCopied] = useState(false);
  // In the side panel each group folds; the values about people and animals, which move the ranking most, start open.
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const changedCount = Object.keys(overrides).length;
  const shown = lib.assumptions.groups.filter((g) => !groups || groups.includes(g.id));
  // On a narrow screen the side panel is a sheet over the lower part of the screen (global.css, .side):
  // a button at the bottom opens it, the page above stays in view, and closing it leaves the page where it was.
  const self = useRef<HTMLElement>(null);
  const jump = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [sheet, setSheet] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (!compact) return;
    setMounted(true);
    // A link to the panel (#your-assumptions) or to one value in it (#a-<id>) opens the sheet; one value
    // also unfolds its group and is scrolled to.
    const fromHash = () => {
      if (location.hash === "#your-assumptions") return setSheet(true);
      const row = location.hash.startsWith("#a-") ? lib.assumptions.rows.find((r) => r.id === location.hash.slice(3)) : undefined;
      if (!row) return;
      if (row.section) setOpen((o) => ({ ...o, [row.section!]: true }));
      setSheet(true);
      setTimeout(() => {
        const el = document.getElementById(`a-${row.id}`);
        const side = el?.closest<HTMLElement>(".side");
        if (!el) return;
        if (side && getComputedStyle(side).position === "fixed") side.scrollTop += el.getBoundingClientRect().top - side.getBoundingClientRect().top - 80;
        else el.scrollIntoView({ block: "center" });
      }, 50);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [compact]);
  useEffect(() => {
    if (!compact) return;
    self.current?.closest(".side")?.toggleAttribute("data-open", sheet);
    if (!sheet) return;
    close.current?.focus({ preventScroll: true });
    // Escape closes it the way the close button does, clearing a #your-assumptions or #a-<id> hash so
    // the same link opens it again.
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") closeSheet(); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [sheet, compact]);
  const closeSheet = () => {
    setSheet(false);
    if (location.hash === "#your-assumptions" || location.hash.startsWith("#a-")) history.replaceState(null, "", location.pathname + location.search);
    requestAnimationFrame(() => jump.current?.focus({ preventScroll: true }));
  };

  return (
    <section id="your-assumptions" ref={self} className={`assumptions ${compact ? "compact" : ""}`} aria-labelledby="assumptions-title">
      {compact && mounted && !sheet && createPortal(
        <button type="button" ref={jump} className="values-jump" aria-controls="your-assumptions" aria-expanded={false} onClick={() => {
          track("values_jump", { value: changedCount });
          setSheet(true);
        }}>
          Your values{changedCount > 0 && <span className="values-jump-count"> · {changedCount} changed</span>}
        </button>,
        document.body,
      )}
      <div className="assumptions-top">
        <h2 id="assumptions-title" className={compact ? undefined : "visually-hidden"}>Your values</h2>
        <div className="assumptions-actions small">
          <button
            type="button"
            className="link-button"
            onClick={() => {
              navigator.clipboard?.writeText(shareUrl(window.location.href, undefined, { explicitDefault: true })).then(() => {
                track("link_copy", { value: changedCount });
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              }).catch(() => {
                /* no clipboard access: the address bar still has the link */
              });
            }}
          >
            {copied ? <Check size={14} aria-hidden /> : <Link2 size={14} aria-hidden />} {copied ? "Copied" : "Copy link"}
          </button>
          <button type="button" className="link-button" disabled={!changedCount} onClick={() => {
            cancelAssumptionEvents();
            track("assumption_reset", { value: changedCount });
            resetAssumptions();
          }}>
            <RotateCcw size={14} aria-hidden /> Reset{changedCount ? ` (${changedCount})` : ""}
          </button>
          {compact && (
            <button type="button" ref={close} className="sheet-close" aria-label="Close your values" onClick={closeSheet}>
              <X size={18} aria-hidden />
            </button>
          )}
        </div>
      </div>
      {PRESETS.length > 0 && <Presets overrides={overrides} />}
      <Measure metric={metric} />
      <Giving />
      {shown.map((g) => {
        // Evidence-based rates aren't sliders: the side panel leaves them out, the full page lists them.
        const rows = lib.assumptions.rows.filter((r) => r.section === g.id && !(compact && r.fixed) && offered(r, overrides));
        if (!rows.length) return null;
        const shut = compact && !open[g.id];
        const changed = rows.filter((r) => overrides[r.id] !== undefined).length;
        return (
          <fieldset key={g.id} className={`group ${shut ? "shut" : ""}`}>
            <legend>
              {compact ? (
                <button type="button" className="group-toggle" aria-expanded={!shut} onClick={() => setOpen((o) => ({ ...o, [g.id]: shut }))}>
                  <ChevronRight size={14} className="chev" aria-hidden />
                  {g.title}
                  {shut && changed > 0 && <span className="group-changed">{changed} changed</span>}
                </button>
              ) : g.title}
            </legend>
            {!compact && g.explainer && <p className="group-explainer muted">{g.explainer}</p>}
            {!shut && rows.map((r) => (
              r.fixed
                ? <Fixed key={r.id} row={r} />
                : r.control === "country"
                ? <CountrySelect key={r.id} row={r} value={overrides[r.id] ?? pickValue(r.value)} compact={compact} />
                : r.format === "toggle"
                ? <Toggle key={r.id} row={r} value={overrides[r.id] ?? pickValue(r.value)} compact={compact} />
                : <Slider key={r.id} row={r} value={overrides[r.id] ?? pickValue(r.value)} compact={compact} />
            ))}
          </fieldset>
        );
      })}
    </section>
  );
}
