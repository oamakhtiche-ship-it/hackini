'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import {
  formatTableLocation,
  type Region,
  type RegionStatusFilter,
} from '../types/region.types';
import { REGION_STATUSES } from '../data/mockRegions';
import { StatusBadge } from './StatusBadge';

interface RegionalDirectoryProps {
  regions: Region[];
  selectedId: string | null;
  editingId: string | null;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export function RegionalDirectory({
  regions,
  selectedId,
  editingId,
  onView,
  onEdit,
  onDelete,
  onAdd,
}: RegionalDirectoryProps) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<RegionStatusFilter>('All');
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  const filtersActive = query.trim() !== '' || status !== 'All';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return regions.filter((r) => {
      if (status !== 'All' && r.status !== status) return false;
      if (!q) return true;
      const haystack =
        `${r.name} ${formatTableLocation(r)} ${r.province} ${r.species}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [regions, query, status]);

  const resetFilters = () => {
    setQuery('');
    setStatus('All');
  };

  const total = regions.length;
  const subtitle =
    total === 0
      ? 'No regions yet. Add one to get started.'
      : filtersActive
        ? `Showing ${filtered.length} of ${total} regions.`
        : `${total} example region${total === 1 ? '' : 's'} along the Algerian coast.`;

  return (
    <section className="rounded-[20px] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold text-[#0F294A]">
            Regional directory
          </h2>
          <p className="mt-1 text-xs text-slate-600" aria-live="polite">
            {subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onAdd}
          className="rounded-full bg-[#7AB8F5] px-5 py-2.5 text-xs font-semibold text-[#0F294A] transition-colors hover:bg-[#62a9f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A]"
        >
          + Add New Region
        </button>
      </div>

      {/* Filter bar */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={resetFilters}
          aria-pressed={!filtersActive}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0F294A] transition-colors ${
            filtersActive
              ? 'border border-slate-300 bg-white hover:bg-[#EDF3F8]'
              : 'bg-[#DCE8F6]'
          }`}
        >
          All regions
        </button>

        <label className="relative">
          <span className="sr-only">Search region</span>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search region"
            className="w-44 rounded-full border border-slate-300 bg-white py-2 pl-9 pr-4 text-xs font-medium text-[#0F294A] placeholder:text-[#0F294A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AB8F5]"
          />
        </label>

        <label className="relative">
          <span className="sr-only">Fishing status</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as RegionStatusFilter)}
            className="appearance-none rounded-full border border-slate-300 bg-white py-2 pl-4 pr-9 text-xs font-medium text-[#0F294A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AB8F5]"
          >
            <option value="All">Fishing status</option>
            {REGION_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F294A]"
            aria-hidden="true"
          />
        </label>
      </div>

      {/* Table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left">
          <thead>
            <tr>
              {['Region', 'Location', 'Associated species', 'Status', 'Actions'].map(
                (h) => (
                  <th
                    key={h}
                    scope="col"
                    className="bg-[#EBF1F6] px-4 py-3 text-xs font-medium text-slate-600 first:rounded-l-xl last:rounded-r-xl"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-slate-600"
                >
                  No regions match your filters.
                </td>
              </tr>
            )}
            {filtered.map((region) => {
              const confirming = confirmingId === region.id;
              const highlighted =
                region.id === selectedId || region.id === editingId;
              return (
                <tr
                  key={region.id}
                  className={highlighted ? 'bg-[#F5F9FC]' : undefined}
                >
                  <td className="border-b border-slate-200/70 px-4 py-3.5 text-sm font-bold text-[#0F294A]">
                    {region.name}
                  </td>
                  <td className="border-b border-slate-200/70 px-4 py-3.5 text-sm text-slate-600">
                    {formatTableLocation(region)}
                  </td>
                  <td className="border-b border-slate-200/70 px-4 py-3.5 text-sm text-slate-600">
                    {region.species}
                  </td>
                  <td className="border-b border-slate-200/70 px-4 py-3.5">
                    <StatusBadge status={region.status} />
                  </td>
                  <td className="border-b border-slate-200/70 px-4 py-3.5 text-xs">
                    {confirming ? (
                      <span className="flex items-center gap-2.5 font-bold">
                        <span className="text-slate-600">Delete?</span>
                        <button
                          type="button"
                          onClick={() => {
                            onDelete(region.id);
                            setConfirmingId(null);
                          }}
                          className="text-[#DC2626] hover:underline"
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmingId(null)}
                          className="text-[#0F294A] hover:underline"
                        >
                          No
                        </button>
                      </span>
                    ) : (
                      <span className="flex items-center gap-3 font-bold">
                        <button
                          type="button"
                          onClick={() => onView(region.id)}
                          className="text-[#0F294A] hover:underline"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => onEdit(region.id)}
                          className="text-[#0F294A] hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmingId(region.id)}
                          className="text-[#DC2626] hover:underline"
                        >
                          Delete
                        </button>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}