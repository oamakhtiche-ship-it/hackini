import AdminStatCard, { Tone } from "./components/AdminStatCard";
import PopulationChart, { Observation } from "./components/PopulationChart";


const icon = (children: React.ReactNode) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const UsersIcon = icon(
  <>
    <path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20" />
    <circle cx="10" cy="8" r="3.5" />
    <path d="M17 4.5a3.5 3.5 0 0 1 0 7M21 20v-1.5a3.5 3.5 0 0 0-2.5-3.3" />
  </>
);
const HookIcon = icon(
  <>
    <circle cx="14" cy="4.5" r="1.5" />
    <path d="M14 6v9a4 4 0 0 1-8 0v-1.5M4 12l2 2 2-2" />
  </>
);
const ShieldIcon = icon(
  <>
    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </>
);
const PinIcon = icon(
  <>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </>
);

// TODO: remplacer par de vraies données (API / base de données)
const stats: { label: string; value: number; description: string; icon: React.ReactNode; tone: Tone }[] = [
  { label: "Total Users", value: 3, description: "All registered accounts", icon: UsersIcon, tone: "blue" },
  { label: "Active Fishermen", value: 3, description: "Verified vessel captains", icon: HookIcon, tone: "green" },
  { label: "Verified Experts", value: 2, description: "Marine biologists & advisors", icon: ShieldIcon, tone: "amber" },
  { label: "Regions & Species", value: 1, description: "5 Coastal Zones • 6 Taxa", icon: PinIcon, tone: "red" },
];

const sardine: Observation[] = [
  { month: "Dec", value: 118 },
  { month: "Jan", value: 112 },
  { month: "Feb", value: 103 },
  { month: "Mar", value: 94 },
  { month: "Apr", value: 81 },
  { month: "May", value: 72 },
];

export default function AdminDashboardPage() {
  return (
    <>
      <section className="ad-hero">
        <h1>Admin dashboard</h1>
        <p>Manage fisheries, schedules and conservation across the Algerian coast.</p>
      </section>

      <section className="ad-stats" aria-label="Key figures">
        {stats.map((s) => (
          <AdminStatCard key={s.label} {...s} />
        ))}
      </section>

      <PopulationChart
        title="European sardine · Bay of Algiers"
        subtitle="Estimated population (thousands) · Example observations"
        data={sardine}
        alertThresholdPct={10}
      />
    </>
  );
}