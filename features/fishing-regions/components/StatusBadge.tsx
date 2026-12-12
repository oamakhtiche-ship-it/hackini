import type { RegionStatus } from '../types/region.types';

const STYLES: Record<RegionStatus, string> = {
  Restricted: 'bg-[#FDECC8] text-[#92580C]',
  Allowed: 'bg-[#D1FAE5] text-[#065F46]',
  Prohibited: 'bg-[#FEE2E2] text-[#991B1B]',
};

export function StatusBadge({ status }: { status: RegionStatus }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${STYLES[status]}`}
    >
      {status}
    </span>
  );
}