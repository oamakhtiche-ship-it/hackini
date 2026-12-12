'use client';

import { useState } from 'react';
import type { Region, RegionFormValues } from '../types/region.types';
import { INITIAL_REGIONS } from '../data/mockRegions';
import { RegionalDirectory } from './RegionalDirectory';
import { RegionDetailCard } from './RegionDetailCard';
import { RegionFormCard } from './RegionFormCard';

type FormTarget = { kind: 'edit'; id: string } | { kind: 'add' };

/** Builds a unique ID like DZ-ALG-01 from the province (falls back to the name). */
function generateRegionId(values: RegionFormValues, existing: Region[]): string {
  const source = values.province.trim() || values.name.trim();
  const letters = source.replace(/[^A-Za-z]/g, '').toUpperCase();
  const code = (letters.slice(0, 3) || 'XXX').padEnd(3, 'X');
  const ids = new Set(existing.map((r) => r.id));
  let n = 1;
  let id = `DZ-${code}-${String(n).padStart(2, '0')}`;
  while (ids.has(id)) {
    n += 1;
    id = `DZ-${code}-${String(n).padStart(2, '0')}`;
  }
  return id;
}

export function FishingRegionsView() {
  const [regions, setRegions] = useState<Region[]>(INITIAL_REGIONS);
  const [selectedId, setSelectedId] = useState<string | null>(
    INITIAL_REGIONS[0]?.id ?? null,
  );
  const [formTarget, setFormTarget] = useState<FormTarget>(
    INITIAL_REGIONS[0]
      ? { kind: 'edit', id: INITIAL_REGIONS[0].id }
      : { kind: 'add' },
  );
  // Bumped whenever the form must reset (Edit / Add / Cancel clicks).
  const [formVersion, setFormVersion] = useState(0);

  const selectedRegion = regions.find((r) => r.id === selectedId) ?? null;
  const editingRegion =
    formTarget.kind === 'edit'
      ? (regions.find((r) => r.id === formTarget.id) ?? null)
      : null;

  const openEdit = (id: string) => {
    setFormTarget({ kind: 'edit', id });
    setFormVersion((v) => v + 1);
  };

  const openAdd = () => {
    setFormTarget({ kind: 'add' });
    setFormVersion((v) => v + 1);
  };

  const handleCancel = () => {
    if (editingRegion) {
      setFormVersion((v) => v + 1); // revert unsaved edits
    } else if (selectedRegion) {
      openEdit(selectedRegion.id); // leave add mode
    } else {
      setFormVersion((v) => v + 1);
    }
  };

  const handleDelete = (id: string) => {
    const remaining = regions.filter((r) => r.id !== id);
    setRegions(remaining);
    if (selectedId === id) setSelectedId(remaining[0]?.id ?? null);
    if (formTarget.kind === 'edit' && formTarget.id === id) {
      setFormTarget({ kind: 'add' });
      setFormVersion((v) => v + 1);
    }
  };

  const handleSave = (values: RegionFormValues) => {
    if (editingRegion) {
      setRegions((prev) =>
        prev.map((r) => (r.id === editingRegion.id ? { ...r, ...values } : r)),
      );
      setSelectedId(editingRegion.id);
      return;
    }
    const created: Region = {
      id: generateRegionId(values, regions),
      coast: '',
      ...values,
    };
    setRegions((prev) => [...prev, created]);
    setSelectedId(created.id);
    setFormTarget({ kind: 'edit', id: created.id });
    setFormVersion((v) => v + 1);
  };

return (
  <main className="min-h-screen bg-[#EDF3F8] px-4 py-8 font-sans text-slate-600 sm:px-6">
    <div className="mx-auto mt-8 max-w-6xl space-y-6">
        <header className="px-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0F294A]/70">
            Fisheries operations / Demo workspace
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0F294A] md:text-4xl">
            Fishing regions
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Manage coastal fishing areas and the species associated with each
            region.
          </p>
        </header>

        <RegionalDirectory
          regions={regions}
          selectedId={selectedId}
          editingId={editingRegion?.id ?? null}
          onView={setSelectedId}
          onEdit={openEdit}
          onDelete={handleDelete}
          onAdd={openAdd}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <RegionDetailCard region={selectedRegion} />
          <RegionFormCard
            key={`${formTarget.kind === 'edit' ? formTarget.id : 'new'}-${formVersion}`}
            region={editingRegion}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </main>
  );
}