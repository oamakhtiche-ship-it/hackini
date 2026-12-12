'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import type {
  Region,
  RegionFormValues,
  RegionStatus,
} from '../types/region.types';
import { REGION_STATUSES, SPECIES_OPTIONS } from '../data/mockRegions';
import { COASTAL_LOCATIONS } from '@/lib/locations';

interface RegionFormCardProps {
  /** The region being edited, or null to add a new one. */
  region: Region | null;
  onSave: (values: RegionFormValues) => void;
  onCancel: () => void;
}

const EMPTY: RegionFormValues = {
  name: '',
  province: '',
  species: '',
  status: 'Allowed',
};

const INPUT =
  'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F294A] placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AB8F5]';

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-[#0F294A]">
        {label}
      </span>
      {children}
      {error && (
        <span className="mt-1 block text-xs text-[#DC2626]">
          {error}
        </span>
      )}
    </label>
  );
}

export function RegionFormCard({
  region,
  onSave,
  onCancel,
}: RegionFormCardProps) {
  const isEdit = region !== null;

  // Recover province and location from an existing region.
  const savedParts = region?.province.split(' — ') ?? [];
  const savedProvince = savedParts[0] ?? '';

  const provinceExists = Object.prototype.hasOwnProperty.call(
    COASTAL_LOCATIONS,
    savedProvince,
  );

  const [province, setProvince] = useState(
    provinceExists ? savedProvince : '',
  );

  const [location, setLocation] = useState(
    provinceExists && savedParts.length > 1
      ? savedParts.slice(1).join(' — ')
      : '',
  );

  const [values, setValues] = useState<RegionFormValues>(
    region
      ? {
          name: region.name,
          province: region.province,
          species: region.species,
          status: region.status,
        }
      : EMPTY,
  );

  const [submitted, setSubmitted] = useState(false);

  const set = <K extends keyof RegionFormValues>(
    key: K,
    value: RegionFormValues[K],
  ) => {
    setValues((v) => ({ ...v, [key]: value }));
  };

  const locationOptions: string[] = province
    ? COASTAL_LOCATIONS[province] ?? []
    : [];

  // Preserve an old location if it is not in the current list.
  const displayedLocations =
    location && !locationOptions.includes(location)
      ? [location, ...locationOptions]
      : locationOptions;

  const errors = {
    name: values.name.trim() ? '' : 'Enter a region name.',
    province: province ? '' : 'Select a coastal province.',
    location: location ? '' : 'Select a location.',
    species: values.species
      ? ''
      : 'Select the associated species.',
  };

  const hasErrors = Boolean(
    errors.name ||
    errors.province ||
    errors.location ||
    errors.species
  );

  // Preserve an existing species if it is not in the options list.
  const speciesOptions =
    values.species && !SPECIES_OPTIONS.includes(values.species)
      ? [values.species, ...SPECIES_OPTIONS]
      : SPECIES_OPTIONS;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    if (hasErrors) return;

    onSave({
      name: values.name.trim(),
      province: `${province} — ${location}`,
      species: values.species,
      status: values.status,
    });
  };

  return (
    <section className="rounded-[20px] bg-white p-6 shadow-sm">

      <h2 className="font-serif text-xl font-bold text-[#0F294A]">
        {isEdit ? 'Edit region' : 'Add new region'}
      </h2>

      <p className="mt-1 text-xs text-slate-600">
        Use the same fields to add a new region.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-4">

        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">

          {/* Region name */}
          <Field
            label="Region name"
            error={submitted ? errors.name : ''}
          >
            <input
              type="text"
              value={values.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Bay of Algiers"
              className={INPUT}
            />
          </Field>

          {/* Province dropdown */}
          <Field
            label="Province"
            error={submitted ? errors.province : ''}
          >
            <div className="relative">
              <select
                value={province}
                onChange={(e) => {
                  setProvince(e.target.value);
                  setLocation('');
                }}
                className={`${INPUT} appearance-none pr-9`}
              >
                <option value="">Select province</option>

                {Object.keys(COASTAL_LOCATIONS).map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>

              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F294A]"
                aria-hidden="true"
              />
            </div>
          </Field>

          {/* Location dropdown */}
          <Field
            label="Coastal location"
            error={submitted ? errors.location : ''}
          >
            <div className="relative">
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                disabled={!province}
                className={`${INPUT} appearance-none pr-9 disabled:cursor-not-allowed disabled:bg-slate-100`}
              >
                <option value="">Select location</option>

                {displayedLocations.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>

              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F294A]"
                aria-hidden="true"
              />
            </div>
          </Field>

          {/* Associated species */}
          <Field
            label="Associated species"
            error={submitted ? errors.species : ''}
          >
            <div className="relative">
              <select
                value={values.species}
                onChange={(e) => set('species', e.target.value)}
                className={`${INPUT} appearance-none pr-9`}
              >
                <option value="" disabled>
                  Select species
                </option>

                {speciesOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F294A]"
                aria-hidden="true"
              />
            </div>
          </Field>

          {/* Fishing status */}
          <Field label="Fishing status">
            <div className="relative">
              <select
                value={values.status}
                onChange={(e) =>
                  set('status', e.target.value as RegionStatus)
                }
                className={`${INPUT} appearance-none pr-9`}
              >
                {REGION_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F294A]"
                aria-hidden="true"
              />
            </div>
          </Field>

        </div>

        {/* Form buttons */}
        <div className="mt-5 flex justify-end gap-2">

          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-[#0F294A] transition-colors hover:bg-[#EDF3F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AB8F5]"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-full bg-[#7AB8F5] px-5 py-2 text-xs font-semibold text-[#0F294A] transition-colors hover:bg-[#62a9f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A]"
          >
            Save region
          </button>

        </div>
      </form>
    </section>
  );
}