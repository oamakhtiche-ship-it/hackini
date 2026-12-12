"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type {
  ConservationStatus,
  FishCatalogEntry,
  FormMode,
  Species,
} from "../types";
import { CONSERVATION_STATUSES, REGION_OPTIONS } from "../data/species";
import { speciesFromCatalog } from "../data/fishCatalog";
import { FishImage } from "./FishImage";

interface SpeciesFormProps {
  species: Species;
  mode: FormMode;
  /** Fish that can still be chosen (already-added ones are removed) */
  catalog: FishCatalogEntry[];
  onSave: (species: Species) => void;
  onCancel: () => void;
}

const TITLES: Record<FormMode, string> = {
  view: "Species details",
  edit: "Edit species",
  create: "Add species",
};

const inputClass =
  "w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-[#0f2a4a] outline-none focus:border-[#0f2a4a] disabled:bg-slate-50 disabled:text-slate-600 read-only:bg-slate-50 read-only:text-slate-600";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1 block text-[11px] font-semibold text-[#0f2a4a]"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

export function SpeciesForm({
  species,
  mode,
  catalog,
  onSave,
  onCancel,
}: SpeciesFormProps) {
  const [draft, setDraft] = useState<Species>(species);
  const [regionError, setRegionError] = useState(false);
  const readOnly = mode === "view";

  function update<K extends keyof Species>(key: K, value: Species[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  // Picking a fish fills in its scientific name, photo, spawning period, status and regions
  function handleSpeciesPick(id: string) {
    const entry = catalog.find((item) => item.id === id);
    if (entry) {
      setDraft(speciesFromCatalog(entry));
      setRegionError(false);
    }
  }

  function toggleRegion(region: string) {
    setRegionError(false);
    setDraft((current) => ({
      ...current,
      regions: current.regions.includes(region)
        ? current.regions.filter((item) => item !== region)
        : [...current.regions, region],
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft.regions.length === 0) {
      setRegionError(true);
      return;
    }
    onSave(draft);
  }

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[#0f2a4a]">{TITLES[mode]}</h2>
      {mode !== "create" && (
        <p className="text-xs text-slate-500">Record: {species.commonName}</p>
      )}

      <form onSubmit={handleSubmit} className="mt-4">
        <div className="flex flex-col gap-4 sm:flex-row">
          {/* Photo preview, changes as soon as a species is picked */}
          <div className="w-full shrink-0 rounded-md bg-[#dbe8f5] p-2 sm:w-56">
            <div className="relative h-32 w-full overflow-hidden rounded">
              <FishImage
                key={draft.image}
                src={draft.image}
                alt={draft.commonName || "No species selected"}
              />
            </div>
          </div>

          <fieldset
            disabled={readOnly}
            className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <Field label="Common name" htmlFor="commonName">
              <select
                id="commonName"
                required
                // The fish is chosen when creating; afterwards it stays fixed
                disabled={mode !== "create"}
                className={inputClass}
                value={draft.id}
                onChange={(e) => handleSpeciesPick(e.target.value)}
              >
                {mode === "create" ? (
                  <>
                    <option value="" disabled>
                      Select a species
                    </option>
                    {catalog.map((entry) => (
                      <option key={entry.id} value={entry.id}>
                        {entry.commonName}
                      </option>
                    ))}
                  </>
                ) : (
                  <option value={draft.id}>{draft.commonName}</option>
                )}
              </select>
            </Field>

            <Field label="Scientific name" htmlFor="scientificName">
              <input
                id="scientificName"
                readOnly
                placeholder="Filled in automatically"
                className={inputClass}
                value={draft.scientificName}
              />
            </Field>

            <Field label="Illustration" htmlFor="illustration">
              <input
                id="illustration"
                readOnly
                placeholder="Filled in automatically"
                className={inputClass}
                value={draft.image}
              />
            </Field>

            <Field label="Reproduction period" htmlFor="reproductionPeriod">
              <input
                id="reproductionPeriod"
                required
                className={inputClass}
                value={draft.reproductionPeriod}
                onChange={(e) => update("reproductionPeriod", e.target.value)}
              />
            </Field>

            <Field label="Conservation status" htmlFor="conservationStatus">
              <select
                id="conservationStatus"
                className={inputClass}
                value={draft.conservationStatus}
                onChange={(e) =>
                  update(
                    "conservationStatus",
                    e.target.value as ConservationStatus,
                  )
                }
              >
                {CONSERVATION_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </Field>

            {/* Any number of regions can be ticked */}
            <div className="sm:col-span-2 lg:col-span-3">
              <span
                id="regions-label"
                className="mb-1 block text-[11px] font-semibold text-[#0f2a4a]"
              >
                Associated regions
              </span>
              <div
                role="group"
                aria-labelledby="regions-label"
                className="flex flex-wrap gap-2"
              >
                {REGION_OPTIONS.map((region) => {
                  const checked = draft.regions.includes(region);
                  return (
                    <label
                      key={region}
                      className={`flex items-center rounded-full border px-3 py-1 text-xs focus-within:ring-2 focus-within:ring-[#0f2a4a]/40 ${
                        checked
                          ? "border-[#0f2a4a] bg-[#0f2a4a] text-white"
                          : "border-slate-200 bg-white text-[#0f2a4a]"
                      } ${readOnly ? "cursor-default opacity-80" : "cursor-pointer hover:border-slate-400"}`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={checked}
                        onChange={() => toggleRegion(region)}
                      />
                      {region}
                    </label>
                  );
                })}
              </div>
              {regionError && (
                <p role="alert" className="mt-1 text-[11px] text-red-700">
                  Select at least one region.
                </p>
              )}
            </div>
          </fieldset>
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full px-4 py-2 text-xs font-medium text-[#0f2a4a] hover:bg-slate-100"
          >
            {readOnly ? "Close" : "Cancel"}
          </button>
          {!readOnly && (
            <button
              type="submit"
              className="rounded-full bg-[#0f2a4a] px-4 py-2 text-xs font-medium text-white hover:bg-[#16396a]"
            >
              Save species
            </button>
          )}
        </div>
      </form>
    </section>
  );
}