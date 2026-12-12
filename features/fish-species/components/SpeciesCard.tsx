import type { Species } from "../types";
import { ConservationBadge } from "./ConservationBadge";
import { FishImage } from "./FishImage";

interface SpeciesCardProps {
  species: Species;
  isSelected: boolean;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function SpeciesCard({
  species,
  isSelected,
  onView,
  onEdit,
  onDelete,
}: SpeciesCardProps) {
  return (
    <article
      className={`rounded-xl border bg-slate-50/70 p-3 ${
        isSelected ? "border-[#0f2a4a]" : "border-slate-200"
      }`}
    >
      <div className="rounded-md bg-[#dbe8f5] p-2">
        <div className="relative h-28 w-full overflow-hidden rounded">
          <FishImage
            key={species.image}
            src={species.image}
            alt={`${species.commonName} (${species.scientificName})`}
          />
        </div>
      </div>

      <h3 className="mt-3 text-sm font-semibold text-[#0f2a4a]">
        {species.commonName}
      </h3>
      <p className="text-[11px] italic text-slate-500">{species.scientificName}</p>
      <p className="mt-1 text-xs font-semibold text-[#0f2a4a]">
        {species.regions.join(", ")}
      </p>

      <p className="mt-2 text-[10px] text-slate-500">Reproduction period</p>
      <p className="text-xs font-semibold text-[#0f2a4a]">
        {species.reproductionPeriod}
      </p>

      <div className="mt-2">
        <ConservationBadge status={species.conservationStatus} />
      </div>

      <div className="mt-2 flex gap-4 text-[11px] font-medium">
        <button
          type="button"
          onClick={() => onView(species.id)}
          className="text-[#0f2a4a] hover:underline"
        >
          View
        </button>
        <button
          type="button"
          onClick={() => onEdit(species.id)}
          className="text-[#0f2a4a] hover:underline"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(species.id)}
          className="text-red-700 hover:underline"
        >
          Delete
        </button>
      </div>
    </article>
  );
}