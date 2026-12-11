import type { Fish, RegionSpecies } from "@/lib/types";
import { PRESENCE_LABEL, formatNumber, formatQuota, formatRange } from "@/lib/format";

const label = "mt-2 text-[11px] font-bold text-[#0b2a55]";
const value = "mt-1 min-h-8 rounded-lg bg-[#f4f9fb] px-3 py-1.5 text-xs text-[#3b5775]";

/** The five labelled fields shared by the details panel and the fish cards. */
export default function FishFields({ fish, entry }: { fish: Fish; entry?: RegionSpecies }) {
  return (
    <dl>
      <dt className={label}>Type</dt>
      <dd className={value}>{fish.name}</dd>
      <dt className={label}>Reproduction Period</dt>
      <dd className={value}>{formatRange(fish.reproductionPeriod)}</dd>
      <dt className={label}>Fishing Season</dt>
      <dd className={value}>{formatRange(fish.fishingSeason)}</dd>
      <dt className={label}>Presence in the Region</dt>
      <dd className={value}>
        {entry ? `${formatNumber(entry.population)} (${PRESENCE_LABEL[entry.presenceLevel]})` : "Not reported here"}
      </dd>
      <dt className={label}>Maximum Quota</dt>
      <dd className={value}>{entry ? formatQuota(entry.maximumQuota) : "-"}</dd>
    </dl>
  );
}
