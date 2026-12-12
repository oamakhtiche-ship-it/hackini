import type { Fish, FishingDecision, Region, RegionSpecies } from "@/lib/types";
import FishCard from "./FishCard";

interface Props {
  fish: Fish[];
  selectedId: string;
  onSelect: (id: string) => void;
  region: Region;
  entryFor: (fish: Fish) => RegionSpecies | undefined;
  decisionFor: (fish: Fish) => FishingDecision | null;
}

export default function FishGrid({ fish, selectedId, onSelect, region, entryFor, decisionFor }: Props) {
  return (
    <section aria-labelledby="species-heading" className="mt-8">
      <h2 id="species-heading" className="mb-3 text-sm font-bold text-[#0b2a55]">
        Fish species <span className="font-medium text-[#0b2a55]/70">· data for {region.name}</span>
      </h2>
      {fish.length === 0 ? (
        <p className="text-sm text-[#0b2a55]/80">No species to display.</p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fish.map((f) => (
            <FishCard
              key={f.id}
              fish={f}
              entry={entryFor(f)}
              decision={decisionFor(f)}
              selected={f.id === selectedId}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
