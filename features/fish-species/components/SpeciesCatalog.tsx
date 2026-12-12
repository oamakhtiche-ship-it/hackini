import type { Species } from "../types";
import { SpeciesCard } from "./SpeciesCard";

interface SpeciesCatalogProps {
  species: Species[];
  selectedId: string | null;
  onAdd: () => void;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function SpeciesCatalog({
  species,
  selectedId,
  onAdd,
  onView,
  onEdit,
  onDelete,
}: SpeciesCatalogProps) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0f2a4a]">Species catalog</h2>
          <p className="text-xs text-slate-500">
            Review illustration, regions, spawning windows and conservation status.
          </p>
        </div>
        <button
          type="button"
          onClick={onAdd}
          className="rounded-full bg-[#0f2a4a] px-4 py-2 text-xs font-medium text-white hover:bg-[#16396a]"
        >
          + Add Species
        </button>
      </div>

      {species.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">
          No species yet. Select “Add Species” to create the first record.
        </p>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {species.map((item) => (
            <SpeciesCard
              key={item.id}
              species={item}
              isSelected={item.id === selectedId}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}