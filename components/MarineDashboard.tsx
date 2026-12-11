"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { FISH } from "@/lib/data/fish";
import { REGIONS } from "@/lib/data/regions";
import { getFishingDecision, getRegionSpecies } from "@/lib/regulations";
import { searchCatalog } from "@/lib/search";
import type { Fish } from "@/lib/types";
import FishDetails from "./FishDetails";
import FishGrid from "./FishGrid";
import type { MapMarker } from "./LeafletMap";
import MarineMap, { type StatusFilter } from "./MarineMap";
import SearchBar from "./SearchBar";

// Current month, read in the browser only (0 on the server) so server and client HTML match.
const noopSubscribe = () => () => {};
const useCurrentMonth = () => useSyncExternalStore(noopSubscribe, () => new Date().getMonth() + 1, () => 0);

export default function MarineDashboard() {
  const month = useCurrentMonth();
  const [query, setQuery] = useState("");
  const [fishId, setFishId] = useState("dorade");
  const [regionId, setRegionId] = useState("bejaia");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const fish = FISH.find((f) => f.id === fishId) ?? FISH[0];
  const region = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];
  const decisionFor = useCallback((f: Fish) => (month ? getFishingDecision(f, region, month) : null), [month, region]);
  const decision = decisionFor(fish);

  const results = useMemo(() => searchCatalog(query, FISH, REGIONS), [query]);

  // Fish grid: matching fish; if only regions matched, the species living in those regions.
  const visibleFish = useMemo(() => {
    if (results.fish.length > 0 || results.regions.length === 0) return results.fish;
    return FISH.filter((f) => results.regions.some((m) => getRegionSpecies(f, m.region)));
  }, [results]);

  const markers = useMemo<MapMarker[]>(
    () =>
      REGIONS.flatMap((r) => {
        const entry = getRegionSpecies(fish, r);
        if (!entry) return [];
        const status = month ? getFishingDecision(fish, r, month).status : null;
        if (status && statusFilter !== "all" && status !== statusFilter) return [];
        return [{
          id: r.id, name: r.name, lat: r.coordinates[0], lng: r.coordinates[1],
          presence: entry.presenceLevel, restricted: status === null ? null : status === "restricted",
        }];
      }),
    [fish, month, statusFilter],
  );

  function submitSearch() {
    if (results.fish[0]) setFishId(results.fish[0].id);
    if (results.regions[0]) setRegionId(results.regions[0].region.id);
  }

  const noResults = query.trim() !== "" && results.fish.length === 0 && results.regions.length === 0;

  return (
    <main className="mx-auto mt-6 max-w-6xl">
      <SearchBar value={query} onChange={setQuery} onSubmit={submitSearch} />

      {results.regions.length > 0 && (
        <ul className="mx-auto mt-3 flex max-w-xl flex-wrap gap-2" aria-label="Matching regions">
          {results.regions.slice(0, 8).map(({ region: r, place }) => (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => setRegionId(r.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  r.id === regionId ? "bg-[#0a3a85] text-white" : "bg-white text-[#0a3a85] hover:bg-[#c2e2ee]"
                }`}
              >
                {r.name}{place ? ` · ${place.name}` : ""}
              </button>
            </li>
          ))}
        </ul>
      )}
      {noResults && (
        <p role="status" className="mx-auto mt-3 max-w-xl text-center text-sm text-[#0b2a55]/80">
          No fish, region, beach or coastal location matches “{query}”.
        </p>
      )}

      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_270px]">
        <MarineMap
          markers={markers}
          selectedRegionId={regionId}
          onSelectRegion={setRegionId}
          statusFilter={statusFilter}
          onStatusFilter={setStatusFilter}
          decision={decision}
          fishName={fish.name}
          regionName={region.name}
        />
        <FishDetails fish={fish} entry={getRegionSpecies(fish, region)} regionName={region.name} decision={decision} />
      </div>

      <FishGrid
        fish={visibleFish}
        selectedId={fish.id}
        onSelect={setFishId}
        region={region}
        entryFor={(f) => getRegionSpecies(f, region)}
        decisionFor={decisionFor}
      />
    </main>
  );
}
