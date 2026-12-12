import type { ConservationStatus } from "../types";

const STYLES: Record<ConservationStatus, string> = {
  "Least Concern": "bg-emerald-100 text-emerald-700",
  "Near Threatened": "bg-lime-100 text-lime-800",
  Vulnerable: "bg-amber-100 text-amber-800",
  Endangered: "bg-orange-100 text-orange-800",
  "Critically Endangered": "bg-red-100 text-red-700",
};

export function ConservationBadge({ status }: { status: ConservationStatus }) {
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-[10px] font-medium ${STYLES[status]}`}
    >
      {status}
    </span>
  );
}