import type { Fish, FishingDecision, RegionSpecies } from "@/lib/types";
import FishFields from "./FishFields";

interface Props {
  fish: Fish;
  entry?: RegionSpecies;
  decision: FishingDecision | null;
  selected: boolean;
  onSelect: (id: string) => void;
}

export default function FishCard({ fish, entry, decision, selected, onSelect }: Props) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={selected}
        onClick={() => onSelect(fish.id)}
        className={`block w-full rounded-3xl bg-[#c2e2ee] p-4 text-left transition hover:bg-[#b6dbe9] focus-visible:outline-2 focus-visible:outline-[#0a3a85] ${
          selected ? "ring-2 ring-[#0a3a85] ring-offset-2 ring-offset-[#dae3ef]" : ""
        }`}
      >
        <div
          className="relative h-32 overflow-hidden rounded-2xl border border-[#0a3a85]/60"
          style={{ background: fish.imageTint }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fish.image} alt={fish.name} className="absolute inset-0 h-full w-full object-contain p-1" />
          {decision && (
            <span
              className={`absolute bottom-1.5 left-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                decision.status === "allowed" ? "bg-white/95 text-emerald-700" : "bg-red-100 text-red-700"
              }`}
            >
              {decision.status === "allowed" ? "Allowed" : "Restricted"}
            </span>
          )}
        </div>
        <FishFields fish={fish} entry={entry} />
      </button>
    </li>
  );
}
