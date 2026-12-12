import { formatDetailLocation, type Region } from '../types/region.types';
import { StatusBadge } from './StatusBadge';

export function RegionDetailCard({ region }: { region: Region | null }) {
  if (!region) {
    return (
      <section className="rounded-[20px] bg-white p-6 shadow-sm">
        <h2 className="font-serif text-xl font-bold text-[#0F294A]">
          No region selected
        </h2>
        <p className="mt-1 text-xs text-slate-600">
          Choose View on a region in the directory to see its details.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-[20px] bg-white p-6 shadow-sm">
      <h2 className="font-serif text-xl font-bold text-[#0F294A]">
        {region.name}
      </h2>
      <p className="mt-1 text-xs text-slate-600">Region detail · {region.id}</p>

      <div className="mt-4">
        <StatusBadge status={region.status} />
      </div>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs text-slate-600">Location</dt>
          <dd className="mt-1 text-sm font-bold text-[#0F294A]">
            {formatDetailLocation(region)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-600">Species associations</dt>
          <dd className="mt-1 text-sm font-bold text-[#0F294A]">
            {region.species}
          </dd>
        </div>
      </dl>
    </section>
  );
}