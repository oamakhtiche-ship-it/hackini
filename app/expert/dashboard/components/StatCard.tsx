import { Lora } from "next/font/google";

const serif = Lora({ subsets: ["latin"], weight: ["700"] });

type StatCardProps = {
  label: string;
  value: number | string;
  description: string;
};

export default function StatCard({ label, value, description }: StatCardProps) {
  return (
    <div className="ed-stat-card">
      <p className="ed-stat-label">{label}</p>
      <p className={`ed-stat-value ${serif.className}`}>{value}</p>
      <p className="ed-stat-desc">{description}</p>
    </div>
  );
}