'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import styles from '../app/profile/profile.module.css';
import { CONFIG } from './Profile';

type Props = {
  lat: number | null;
  lng: number | null;
  editing: boolean;
  onPick: (lat: number, lng: number) => void;
};

const INTERACTIONS = ['dragging', 'scrollWheelZoom', 'doubleClickZoom', 'touchZoom', 'boxZoom'] as const;

export default function VesselMap({ lat, lng, editing, onPick }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const pinRef = useRef<L.Marker | null>(null);
  const editingRef = useRef(editing);
  const onPickRef = useRef(onPick);
  editingRef.current = editing;
  onPickRef.current = onPick;

  // create the map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const hasPos = lat !== null && lng !== null;
    const map = L.map(containerRef.current, {
      center: hasPos ? [lat as number, lng as number] : CONFIG.defaultCenter,
      zoom: hasPos ? 8 : CONFIG.defaultZoom,
      zoomControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      boxZoom: false,
      keyboard: false,
    });
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 17,
      attribution: 'Imagery © Esri',
    }).addTo(map);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 17,
    }).addTo(map);

    map.on('click', (e: L.LeafletMouseEvent) => {
      if (editingRef.current) onPickRef.current(+e.latlng.lat.toFixed(5), +e.latlng.lng.toFixed(5));
    });

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
      pinRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keep the blue dot in sync with lat/lng
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (lat === null || lng === null) {
      pinRef.current?.remove();
      pinRef.current = null;
      return;
    }
    if (pinRef.current) {
      pinRef.current.setLatLng([lat, lng]);
    } else {
      const icon = L.divIcon({
        className: 'vessel-pin',
        html: '<span class="vessel-pin__beam"></span><span class="vessel-pin__dot"></span>',
        iconSize: [0, 0],
      });
      pinRef.current = L.marker([lat, lng], { icon, interactive: false }).addTo(map);
      map.setView([lat, lng], Math.max(map.getZoom(), 8));
    }
  }, [lat, lng]);

  // enable pan/zoom only while editing
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    INTERACTIONS.forEach((h) => (editing ? map[h].enable() : map[h].disable()));
  }, [editing]);

  return (
    <div
      ref={containerRef}
      className={styles.locmap}
      role="img"
      aria-label="Vessel location map"
    />
  );
}