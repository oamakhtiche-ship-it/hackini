"use client";

import { useState } from "react";
import type { FormMode, Species } from "../types";
import { EMPTY_SPECIES, INITIAL_SPECIES } from "../data/species";
import { FISH_CATALOG } from "../data/fishCatalog";
import { SpeciesCatalog } from "./SpeciesCatalog";
import { SpeciesForm } from "./SpeciesForm";

export function FishSpeciesView() {
  const [items, setItems] = useState<Species[]>(INITIAL_SPECIES);
  const [selectedId, setSelectedId] = useState<string | null>(INITIAL_SPECIES[0].id);
  const [mode, setMode] = useState<FormMode>("edit");

  const selected =
    mode === "create"
      ? EMPTY_SPECIES
      : items.find((item) => item.id === selectedId) ?? null;

  // Fish that are not in the list yet
  const availableCatalog = FISH_CATALOG.filter(
    (entry) => !items.some((item) => item.id === entry.id),
  );

  function open(id: string, nextMode: FormMode) {
    setSelectedId(id);
    setMode(nextMode);
  }

  function handleAdd() {
    setSelectedId(null);
    setMode("create");
  }

  function handleDelete(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
    if (id === selectedId) setSelectedId(null);
  }

  function handleSave(species: Species) {
    if (mode === "create") {
      setItems((current) => [...current, species]);
      setSelectedId(species.id);
    } else {
      setItems((current) =>
        current.map((item) => (item.id === species.id ? species : item)),
      );
    }
    setMode("view");
  }

  function handleCancel() {
    setMode("view");
    if (mode === "create") setSelectedId(items[0]?.id ?? null);
  }

  return (
    <main className="min-h-screen bg-[#e6f0fa] px-4 pb-16 pt-8">
      <div className="mx-auto max-w-5xl space-y-5">
        <header>
          <h1 className="font-serif text-3xl font-semibold text-[#0f2a4a]">
            Fish species
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Maintain species records, reproduction periods and conservation status.
          </p>
        </header>

        <SpeciesCatalog
          species={items}
          selectedId={selectedId}
          onAdd={handleAdd}
          onView={(id) => open(id, "view")}
          onEdit={(id) => open(id, "edit")}
          onDelete={handleDelete}
        />

        {selected && (
          <SpeciesForm
            key={`${mode}-${selected.id}`}
            species={selected}
            mode={mode}
            catalog={availableCatalog}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}
      </div>
    </main>
  );
}