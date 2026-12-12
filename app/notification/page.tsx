import { DM_Sans } from "next/font/google";
import FisherNavbar from "./components/FisherNavbar";
import AlertHero from "./components/AlertHero";
import AlertSummaryCard from "./components/AlertSummaryCard";
import AlertJournal, { AlertItem } from "./components/AlertJournal";
import "./notifications.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"] });

// TODO: remplacer par de vraies données (API / base de données)
const alerts: AlertItem[] = [
  { id: "1", type: "gps", title: "Entrée en zone de pêche interdite", place: "Baie d’Alger", time: "Il y a 8 min", status: "Pêcheur alerté", href: "#" },
  { id: "2", type: "forecast", title: "Baisse prévue du stock de sardines", place: "Golfe de Béjaïa", time: "Il y a 46 min", status: "À examiner", href: "#" },
  { id: "3", type: "gps", title: "Franchissement d’un périmètre protégé", place: "Cap de Garde", time: "Il y a 1 h", status: "Pêcheur alerté", href: "#" },
  { id: "4", type: "forecast", title: "Fermeture temporaire d’une zone de pêche", place: "Golfe d’Annaba", time: "19 déc.", status: "Zone fermée", href: "#" },
];

const BellIcon = (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
  </svg>
);
const PinIcon = (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const TrendIcon = (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

export default function NotificationsPage() {
  const gpsCount = alerts.filter((a) => a.type === "gps").length;
  const forecastCount = alerts.filter((a) => a.status === "À examiner").length;

  return (
    <main className={`nt-page ${dmSans.className}`}>
      <div className="nt-container">
        <FisherNavbar />

        <header className="nt-title">
          <h1>Notifications</h1>
          <p>Fishing restrictions, schedule updates and other notices for your region.</p>
        </header>

        <AlertHero />

        <section className="nt-summary" aria-label="Résumé des alertes">
          <AlertSummaryCard icon={BellIcon} label="Alertes enregistrées" value={alerts.length} />
          <AlertSummaryCard icon={PinIcon} label="Alertes GPS" value={gpsCount} />
          <AlertSummaryCard icon={TrendIcon} label="Prévisions à examiner" value={forecastCount} />
        </section>

        <AlertJournal alerts={alerts} />
      </div>
    </main>
  );
}