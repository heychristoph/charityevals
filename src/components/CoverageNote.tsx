import { lib } from "../lib/data";
import { coverageChip, shortChip } from "../engine/ranking";

/** How much of the charity's spending the figure analyses, beside the figure: the pill the rankings' dot
 * shows, then what it means ("50%" of spending analysed). Nothing at 90% or more. */
export default function CoverageNote({ charity, owner }: { charity: string; owner: string }) {
  const chip = coverageChip(lib, charity, owner);
  if (!chip) return null;
  const pill = shortChip(chip);
  return <span className="ly-cover"><span className="ly-cover-pill num">{pill}</span> of spending analysed</span>;
}
