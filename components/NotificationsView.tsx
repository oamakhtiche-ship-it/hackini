"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProfileNavbar from "./ProfileNavbar";
import ExpertPublisher from "./ExpertPublisher";
import { loadSession, normalize } from "./Profile";
import { getNotices, getReadIds, markRead, markAllRead, deleteNotice } from "@/lib/notifications";
import type { Notice, Category } from "@/lib/notifications";

type Filter = "all" | "unread" | "restrictions";

const BADGE: Record<Category, { label: string; cls: string }> = {
  restriction: { label: "RESTRICTION", cls: "bg-orange-100 text-orange-800" },
  closure: { label: "CLOSED", cls: "bg-rose-100 text-rose-700" },
  schedule: { label: "SCHEDULED", cls: "bg-aqua text-navy" },
  alert: { label: "ALERT", cls: "bg-red-500 text-white" },
  advice: { label: "ADVICE", cls: "bg-emerald-100 text-emerald-800" },
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function NotificationsView() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState({ email: "", name: "", isExpert: false });
  const [notices, setNotices] = useState<Notice[]>([]);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  const refresh = useCallback((email: string) => {
    setNotices(getNotices());
    setReadIds(getReadIds(email));
  }, []);

  useEffect(() => {
    const s = loadSession();
    if (!s.raw) {
      router.replace("/login");
      return;
    }
    const p = normalize(s.raw);
    const email = p.email || p.fullName;
    setUser({ email, name: p.fullName, isExpert: String(s.raw.role ?? "") === "Marine expert" });
    refresh(email);
    setReady(true);

    const onStorage = () => refresh(email); // mise à jour entre onglets
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [router, refresh]);

  if (!ready) {
    return <main className="grid min-h-screen place-items-center bg-[#e8f1fb] text-sm text-navy">Loading…</main>;
  }

  const isUnread = (n: Notice) => !readIds.includes(n.id);
  const unreadCount = notices.filter(isUnread).length;
  const visible = notices.filter((n) =>
    filter === "unread" ? isUnread(n)
    : filter === "restrictions" ? n.category === "restriction" || n.category === "closure"
    : true,
  );

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "All notices" },
    { key: "unread", label: `Unread${unreadCount ? ` (${unreadCount})` : ""}` },
    { key: "restrictions", label: "Restrictions" },
  ];

  return (
    <main className="min-h-screen bg-[#e8f1fb] px-4 py-6">
      <ProfileNavbar />

      <div className="mx-auto max-w-5xl">
        <h1 className="mt-8 text-3xl font-bold text-navy">Notifications</h1>
        <p className="mt-1 text-xs text-slate-600">
          Fishing restrictions, schedule updates and other notices for your region.
        </p>

        <div className="mt-6 flex items-center gap-3">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setFilter(t.key)}
              aria-pressed={filter === t.key}
              className={`rounded-full px-5 py-2 text-[11px] font-semibold transition ${
                filter === t.key ? "bg-navy text-white" : "bg-white text-navy hover:bg-slate-50"
              }`}
            >
              {t.label}
            </button>
          ))}
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => setReadIds(markAllRead(user.email, notices))}
              className="ml-auto text-[11px] font-medium text-sky-700 underline"
            >
              Mark all as read
            </button>
          )}
        </div>

        {user.isExpert && (
          <ExpertPublisher author={user.name || "Marine expert"} onPublished={() => refresh(user.email)} />
        )}

        <ul className="mt-6 space-y-4">
          {visible.length === 0 && (
            <li className="rounded-2xl bg-[#cdebf5] p-6 text-center text-xs text-navy/70">
              {filter === "unread" ? "You're all caught up." : "No notices for your region yet."}
            </li>
          )}

          {visible.map((n) => {
            const unread = isUnread(n);
            const badge = BADGE[n.category];
            return (
              <li key={n.id}>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => unread && setReadIds(markRead(user.email, n.id))}
                  onKeyDown={(e) => e.key === "Enter" && unread && setReadIds(markRead(user.email, n.id))}
                  className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl bg-[#cdebf5] px-6 py-5 outline-none focus-visible:ring-2 focus-visible:ring-aqua"
                >
                  <div className="min-w-0">
                    <h2 className={`text-sm text-navy ${unread ? "font-bold" : "font-semibold"}`}>
                      {unread && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-aqua align-middle" aria-label="Unread" />}
                      {n.title}
                    </h2>
                    <p className="mt-1 text-[11px] text-slate-600">{n.message}</p>
                    <p className="mt-2 text-[10px] text-slate-500">
                      {fmt(n.createdAt)} · {n.zone} · {unread ? "New" : "Read"}
                      {n.maxQuantityKg !== null && (
                        <span className="ml-2 rounded bg-white/70 px-1.5 py-0.5 font-semibold text-navy">
                          Limit {n.maxQuantityKg} kg/day
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className={`w-28 rounded-xl py-3 text-center text-[10px] font-bold ${badge.cls}`}>
                      {badge.label}
                    </span>
                    {user.isExpert && (
                      <button
                        type="button"
                        aria-label="Delete notice"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotice(n.id);
                          refresh(user.email);
                        }}
                        className="text-xs text-slate-500 hover:text-red-600"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}