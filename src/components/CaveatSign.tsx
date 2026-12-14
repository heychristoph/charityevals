import { AlertTriangle } from "lucide-react";
import InfoTip from "./InfoTip";
import "./caveat-sign.css";
import type { Flag } from "../engine/sensitivity";

/** The warning sign on an estimate with reasons to trust it less (its "warn" caveats, one per kind): the
 * rankings row and the charity's page show the same sign and text. */
export default function CaveatSign({ flags, className = "r-flags" }: { flags: Flag[]; className?: string }) {
  const warns = [...new Map(flags.filter((f) => f.level === "warn").map((f) => [f.short, f])).values()];
  if (!warns.length) return null;
  return (
    <InfoTip
      className={className}
      label={`${warns.length} ${warns.length === 1 ? "caveat" : "caveats"} on this estimate`}
      icon={<AlertTriangle size={13} aria-hidden />}
    >
      <p className="r-flag-lead">
        <strong>Read with care.</strong> The warning sign marks an estimate with{" "}
        {warns.length === 1 ? "a reason" : "reasons"} to trust it less:
      </p>
      <ul className="r-flag-list">
        {warns.map((f) => <li key={f.short}>{f.text}.</li>)}
      </ul>
    </InfoTip>
  );
}
