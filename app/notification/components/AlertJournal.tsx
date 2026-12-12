"use client";

import { useState } from "react";
import Link from "next/link";

export type AlertType = "gps" | "forecast";
export type AlertStatus = "Pêcheur alerté" | "À examiner" | "Zone fermée";

export type AlertItem = {
  id: string;
  type: AlertType;
  title: string;
  place: string;
  time: string;
  status: AlertStatus;
  href: string;
};

type Filter = "all" | AlertType;

const tabs: { key: Filter; label: string }[] = [
  { key: "all", label: "TOUTES" },
  { key: "gps", label: "Alertes GPS" },
  { key: "forecast", label: "Prévisions IA" },
];

const statusClass: Record<AlertStatus, string> = {
  "Pêcheur alerté": "is-alerted",
  "À examiner": "is-review",
  "Zone fermée": "is-closed",
};

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function TrendDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
      <polyline points="16 17 22 17 22 11" />
    </svg>
  );
}

export default function AlertJournal({ alerts }: { alerts: AlertItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? alerts : alerts.filter((a) => a.type === filter);

  return (
    <section className="nt-journal">
      <h3>Journal des alertes</h3>

      <div className="nt-tabs" role="tablist" aria-label="Filtrer les alertes">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={filter === t.key}
            className={`nt-tab ${filter === t.key ? "is-active" : ""}`}
            onClick={() => setFilter(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="nt-list">
        <div className="nt-list-head">
          <span>Alerte</span>
          <span>État</span>
        </div>

        {visible.length === 0 && (
          <p className="nt-empty">Aucune alerte dans cette catégorie.</p>
        )}

        {visible.map((a, i) => (
          <Link key={a.id} href={a.href} className={`nt-row ${i === 0 && filter === "all" ? "is-highlight" : ""}`}>
            <span className={`nt-row-icon ${a.type === "gps" ? "is-gps" : "is-forecast"}`}>
              {a.type === "gps" ? <PinIcon /> : <TrendDownIcon />}
            </span>
            <span className="nt-row-main">
              <strong>{a.title}</strong>
              <small>
                {a.place} · {a.time}
              </small>
            </span>
            <span className={`nt-badge ${statusClass[a.status]}`}>{a.status}</span>
            <span className="nt-chevron" aria-hidden="true">›</span>
          </Link>
        ))}
      </div>
    </section>
  );
}