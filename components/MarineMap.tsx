"use client";

import dynamic from "next/dynamic";
import type { FishingDecision, FishingStatus } from "@/lib/types";
import type { MapMarker } from "./LeafletMap";
import MapLegend from "./MapLegend";
import RegionStatus from "./RegionStatus";

// Leaflet needs the browser, so the map is loaded client-side only.
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-sm text-white/80">Loading map…</div>,
});

export type StatusFilter = "all" | FishingStatus;

interface Props {
  markers: MapMarker[];
  selectedRegionId: string;
  onSelectRegion: (id: string) => void;
  statusFilter: StatusFilter;
  onStatusFilter: (f: StatusFilter) => void;
  decision: FishingDecision | null;
  fishName: string;
  regionName: string;
}

export default function MarineMap(p: Props) {
  return (
    <section aria-labelledby="map-title" className="flex flex-col rounded-3xl bg-gradient-to-b from-[#00c2d3] to-[#00727c] p-4 shadow">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h1 id="map-title" className="text-sm font-bold text-white">Algerian fishing regions</h1>
        <select
          aria-label="Filter regions by fishing status"
          value={p.statusFilter}
          onChange={(e) => p.onStatusFilter(e.target.value as StatusFilter)}
          className="rounded-full bg-white px-3 py-1.5 font-mono text-[11px] text-[#0b2a55]"
        >
          <option value="all">All statuses</option>
          <option value="allowed">Allowed</option>
          <option value="restricted">Restricted</option>
        </select>
      </div>

      <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-xl bg-[#0b4f5a] sm:min-h-[340px]">
        <LeafletMap markers={p.markers} selectedId={p.selectedRegionId} onSelect={p.onSelectRegion} />
        <div className="absolute left-2 top-2 z-10">
          <MapLegend />
        </div>
      </div>

      <RegionStatus decision={p.decision} fishName={p.fishName} regionName={p.regionName} />
    </section>
  );
}
