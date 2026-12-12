import { DM_Sans } from "next/font/google";
import ExpertNavbar from "./components/ExpertNavbar";
import StatCard from "./components/StatCard";
import PriorityWork, { PriorityItem } from "./components/PriorityWork";
import "./dashboard.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"] });

// TODO: replace with real data (API / DB)
const stats = [
  { label: "Fishing regions", value: 3, description: "Western, central and eastern coast" },
  { label: "Species records", value: 3, description: "With reproduction windows" },
  { label: "Active restrictions", value: 2, description: "Across the example regions" },
  { label: "Pending alerts", value: 1, description: "Requires expert decision" },
];

const priorityRows: PriorityItem[] = [
  { id: "1", item: "Sardine population decline", region: "Bay of Algiers", state: "Needs review", action: "Review", href: "#" },
  { id: "2", item: "European hake closure", region: "Annaba Bay", state: "Published", action: "View", href: "#" },
  { id: "3", item: "May group rotation", region: "Bay of Algiers", state: "Draft", action: "Edit", href: "#" },
];

export default function ExpertDashboardPage() {
  return (
    <main className={`ed-page ${dmSans.className}`}>
      <div className="ed-container">
        <ExpertNavbar />

        <section className="ed-hero">
          <h1>Expert dashboard</h1>
          <p>Manage fisheries, schedules and conservation across the Algerian coast.</p>
        </section>

        <section className="ed-stats" aria-label="Key figures">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </section>

        <PriorityWork rows={priorityRows} />
      </div>
    </main>
  );
}