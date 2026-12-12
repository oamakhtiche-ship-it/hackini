import type { FishingDecision } from "@/lib/types";

interface Props {
  decision: FishingDecision | null;
  fishName: string;
  regionName: string;
}

export default function RegionStatus({ decision, fishName, regionName }: Props) {
  const allowed = decision?.status === "allowed";
  return (
    <div className="mt-3 flex flex-col gap-1.5 text-xs text-white" aria-live="polite">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-[11px] font-bold ${
            !decision ? "bg-white/70 text-[#0b2a55]" : allowed ? "bg-white text-emerald-700" : "bg-red-100 text-red-700"
          }`}
        >
          {!decision ? "…" : allowed ? "Allowed" : "Restricted"}
        </span>
        <span className="text-white/90">{fishName} · {regionName}</span>
      </div>
      {decision && !allowed && (
        <ul className="list-disc space-y-0.5 pl-5 text-white/95">
          {decision.reasons.map((r) => <li key={r}>{r}</li>)}
        </ul>
      )}
    </div>
  );
}
