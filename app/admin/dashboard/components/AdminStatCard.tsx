import type { ReactNode } from "react";

export type Tone = "blue" | "green" | "amber" | "red";

type Props = {
  label: string;
  value: number | string;
  description: string;
  icon: ReactNode;
  tone: Tone;
};

export default function AdminStatCard({ label, value, description, icon, tone }: Props) {
  return (
    <div className={`ad-stat-card tone-${tone}`}>
      <div className="ad-stat-top">
        <p className="ad-stat-label">{label}</p>
        <span className="ad-stat-icon">{icon}</span>
      </div>
      <p className="ad-stat-value ad-serif">{value}</p>
      <p className="ad-stat-desc">{description}</p>
    </div>
  );
}