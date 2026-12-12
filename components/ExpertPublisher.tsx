"use client";

import { useState } from "react";
import { addNotice } from "@/lib/notifications";
import type { Category } from "@/lib/notifications";

const ZONES = ["Algiers", "Oran", "Annaba", "Béjaïa", "Skikda", "Mostaganem", "Tipaza", "Jijel"];
const CATEGORIES: { value: Category; label: string }[] = [
  { value: "restriction", label: "Quantity limit" },
  { value: "closure", label: "Closed / forbidden zone" },
  { value: "schedule", label: "Schedule update" },
  { value: "alert", label: "Alert" },
  { value: "advice", label: "Advice" },
];

const field =
  "w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs text-navy outline-none focus:ring-2 focus:ring-aqua";
const lbl = "mb-1 block text-[10px] font-medium text-blue-600";

export default function ExpertPublisher({
  author,
  onPublished,
  defaultOpen = false,
}: {
  author: string;
  onPublished: () => void;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const category = String(fd.get("category")) as Category;
    const title = String(fd.get("title") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const qty = parseFloat(String(fd.get("qty") ?? ""));

    if (!title || !message) return setError("Title and message are required.");
    if (category === "restriction" && !(qty > 0)) return setError("Enter a quantity limit in kg.");

    addNotice({
      title,
      message,
      category,
      zone: String(fd.get("zone")),
      maxQuantityKg: category === "restriction" ? qty : null,
      author,
    });
    form.reset();
    setError("");
    if (!defaultOpen) setOpen(false);
    onPublished();
  }

  return (
    <section className="mt-6 rounded-2xl bg-white p-5 shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-navy">Publish a notice</h2>
          <p className="text-[11px] text-slate-500">Visible to every fisherman in the selected zone.</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="rounded-xl bg-aqua px-4 py-2 text-xs font-semibold text-white"
        >
          {open ? "Close" : "New notice"}
        </button>
      </div>

      {open && (
        <form onSubmit={submit} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className={lbl}>Type</label>
            <select id="category" name="category" className={field} defaultValue="restriction">
              {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="zone" className={lbl}>Zone</label>
            <select id="zone" name="zone" className={field}>
              {ZONES.map((z) => <option key={z}>{z}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="title" className={lbl}>Title</label>
            <input id="title" name="title" className={field} placeholder="e.g. Sardine limits in the Bay of Algiers" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className={lbl}>Message</label>
            <textarea id="message" name="message" rows={3} className={field}
              placeholder="What is allowed, where, and for how long." />
          </div>
          <div>
            <label htmlFor="qty" className={lbl}>Quantity limit (kg per vessel per day)</label>
            <input id="qty" name="qty" inputMode="decimal" className={field} placeholder="25 — only for quantity limits" />
          </div>
          <div className="flex items-end">
            <button type="submit" className="w-full rounded-xl bg-navy py-2.5 text-xs font-semibold text-white">
              Publish notice
            </button>
          </div>
          {error && <p role="alert" className="text-xs text-red-600 sm:col-span-2">{error}</p>}
        </form>
      )}
    </section>
  );
}