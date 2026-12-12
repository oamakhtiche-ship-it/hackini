"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Presence } from "@/lib/types";

export interface MapMarker {
  id: string;
  name: string;
  lat: number;
  lng: number;
  presence: Presence;
  /** null while the current month is unknown (first render). */
  restricted: boolean | null;
}

interface Props {
  markers: MapMarker[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const COLORS: Record<Presence, string> = { high: "#22c55e", moderate: "#facc15", low: "#f83838" };

const BASES = {
  satellite: {
    label: "Satellite",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles © Esri",
  },
  streets: {
    label: "Streets",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: "© OpenStreetMap contributors",
  },
} as const;
type BaseId = keyof typeof BASES;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const ctrl =
  "grid size-8 place-items-center bg-white/90 text-[#0b2a55] hover:bg-white focus-visible:outline-2 focus-visible:outline-[#0a3a85]";

export default function LeafletMap({ markers, selectedId, onSelect }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const group = useRef<L.LayerGroup | null>(null);
  const lastFlown = useRef<string | null>(null);
  const [base, setBase] = useState<BaseId>("satellite");
  const [menu, setMenu] = useState(false);

  // create the map once
  useEffect(() => {
    if (!el.current || map.current) return;
    const m = L.map(el.current, { zoomControl: false }).setView([36.3, 3.3], 6);
    group.current = L.layerGroup().addTo(m);
    map.current = m;
    return () => {
      m.remove();
      map.current = null;
    };
  }, []);

  // base layer (satellite / streets)
 useEffect(() => {
  const m = map.current;
  if (!m) return;
  const b = BASES[base];
  const tiles = L.tileLayer(b.url, { attribution: b.attribution, maxZoom: 14 })
    .on("tileerror", (e) => console.warn("Tuile en erreur :", (e as L.TileErrorEvent).tile.src))
    .addTo(m);
  return () => {
    tiles.remove();
  };
}, [base]);

  // regions + selected pin
  useEffect(() => {
    const g = group.current;
    if (!g) return;
    g.clearLayers();
    for (const mk of markers) {
      const selected = mk.id === selectedId;
      const color = COLORS[mk.presence];
      const status = mk.restricted === null ? "" : mk.restricted ? " · Restricted" : " · Allowed";
      L.circle([mk.lat, mk.lng], {
        radius: 28000,
        color: mk.restricted ? "#ef4444" : color,
        dashArray: mk.restricted ? "6 5" : undefined,
        weight: selected ? 3 : 1.8,
        fillColor: color,
        fillOpacity: selected ? 0.55 : 0.35,
      })
        .on("click", () => onSelect(mk.id))
        .bindTooltip(`${mk.name}${status}`, { direction: "top" })
        .addTo(g);
      if (selected) {
        L.marker([mk.lat, mk.lng], {
          interactive: false,
          icon: L.divIcon({
            className: "",
            iconSize: [0, 0],
            html: `<div style="width:max-content;transform:translate(-50%,-100%);display:flex;align-items:center;gap:6px;background:#075e2f;color:#fff;border:1px solid #a7f3d0;border-radius:12px;padding:5px 10px;font:600 13px system-ui;white-space:nowrap;box-shadow:0 2px 8px #0006">📍 ${esc(mk.name)}</div>`,
          }),
        }).addTo(g);
      }
    }
  }, [markers, selectedId, onSelect]);

  // move the map to a newly selected region
  useEffect(() => {
    const m = map.current;
    const mk = markers.find((x) => x.id === selectedId);
    if (!m || !mk || lastFlown.current === selectedId) return;
    if (lastFlown.current !== null) m.flyTo([mk.lat, mk.lng], Math.max(m.getZoom(), 7), { duration: 0.8 });
    lastFlown.current = selectedId;
  }, [markers, selectedId]);

  return (
    <div className="relative isolate h-full w-full">
      <div ref={el} className="relative z-0 h-full w-full" role="application" aria-label="Map of Algerian fishing regions" />

      <div className="absolute bottom-6 right-2 z-10 flex flex-col items-end gap-1.5">
        {menu && (
          <fieldset className="rounded-xl bg-white/95 p-2 text-xs text-[#0b2a55] shadow">
            <legend className="sr-only">Map layer</legend>
            {(Object.keys(BASES) as BaseId[]).map((id) => (
              <label key={id} className="flex cursor-pointer items-center gap-2 px-1 py-0.5">
                <input type="radio" name="base" checked={base === id} onChange={() => { setBase(id); setMenu(false); }} />
                {BASES[id].label}
              </label>
            ))}
          </fieldset>
        )}
        <div className="flex flex-col overflow-hidden rounded-lg shadow">
          <button type="button" aria-label="Zoom in" className={ctrl} onClick={() => map.current?.zoomIn()}>+</button>
          <button type="button" aria-label="Zoom out" className={`${ctrl} border-t border-black/10`} onClick={() => map.current?.zoomOut()}>−</button>
          <button
            type="button"
            aria-label="Map layers"
            aria-expanded={menu}
            className={`${ctrl} border-t border-black/10`}
            onClick={() => setMenu((v) => !v)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
              <path d="m12 3 9 5-9 5-9-5 9-5Z" />
              <path d="m3 13 9 5 9-5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
