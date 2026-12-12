import type { Fish, FishingDecision, RegionSpecies } from "@/lib/types";
import FishFields from "./FishFields";

interface Props {
  fish: Fish;
  entry?: RegionSpecies;
  regionName: string;
  decision: FishingDecision | null;
}

export default function FishDetails({ fish, entry, regionName, decision }: Props) {
  return (
    <aside aria-label={`${fish.name} in ${regionName}`} className="rounded-3xl bg-[#c2e2ee] p-4">
      <div className="relative h-36 overflow-hidden rounded-2xl border border-[#0a3a85]/70 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={fish.image} alt={fish.name} className="absolute inset-0 h-full w-full object-contain p-2" />
      </div>
      <p className="mt-2 text-[11px] font-medium text-[#0b2a55]/80">
        {fish.scientificName} · {regionName}
        {decision && <span className="font-bold"> · {decision.status === "allowed" ? "Allowed" : "Restricted"}</span>}
      </p>
      <FishFields fish={fish} entry={entry} />
    </aside>
  );
}
