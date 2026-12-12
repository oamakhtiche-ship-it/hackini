import type { ReactNode } from "react";

type Props = {
  icon: ReactNode;
  label: string;
  value: number;
};

export default function AlertSummaryCard({ icon, label, value }: Props) {
  return (
    <div className="nt-summary-card">
      <span className="nt-summary-icon">{icon}</span>
      <div>
        <p className="nt-summary-label">{label}</p>
        <p className="nt-summary-value">{String(value).padStart(2, "0")}</p>
      </div>
    </div>
  );
}