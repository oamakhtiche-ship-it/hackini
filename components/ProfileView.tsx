"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import ProfileNavbar from "@/components/ProfileNavbar";
import {
  loadSession,
  normalize,
  emptyProfile,
  validate,
  cleanProfile,
  persist,
  resizeImage,
  clearSession,
} from "./Profile";
import type { Profile, Session } from "./Profile";

// Leaflet utilise `window` : on le charge uniquement côté client
const VesselMap = dynamic(() => import("./VesselMap"), {
  ssr: false,
  loading: () => <div className="h-44 w-full animate-pulse rounded-xl bg-slate-200" />,
});

const VESSEL_TYPES = ["Fishing boat", "Trawler", "Longliner", "Purse seiner", "Other"];
type Section = "personal" | "vessel" | null;

/* ---------- petits composants ---------- */
function Field({
  id, label, value, onChange, editing, error, placeholder, suffix,
}: {
  id: string; label: string; value: string; editing: boolean;
  onChange: (v: string) => void; error?: string; placeholder?: string; suffix?: string;
}) {
  const shown = !editing && suffix && value ? `${value} ${suffix}` : value;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[10px] font-medium text-blue-600">{label}</label>
      <input
        id={id}
        value={shown}
        disabled={!editing}
        placeholder={editing ? placeholder : "—"}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs text-navy outline-none focus:ring-2 focus:ring-aqua disabled:opacity-100"
      />
      {error && <p className="mt-1 text-[10px] text-red-600">{error}</p>}
    </div>
  );
}

function CardActions({
  editing, saving, onModify, onCancel,
}: { editing: boolean; saving: boolean; onModify: () => void; onCancel: () => void }) {
  if (!editing) {
    return (
      <button type="button" onClick={onModify}
        className="w-full rounded-xl bg-aqua py-2.5 text-xs font-semibold text-white shadow transition hover:brightness-105">
        Modify
      </button>
    );
  }
  return (
    <div className="flex gap-3">
      <button type="button" onClick={onCancel} disabled={saving}
        className="w-1/3 rounded-xl border border-blue-200 py-2.5 text-xs font-semibold text-navy">
        Cancel
      </button>
      <button type="submit" disabled={saving}
        className="flex-1 rounded-xl bg-aqua py-2.5 text-xs font-semibold text-white shadow disabled:opacity-60">
        {saving ? "Saving…" : "Save changes"}
      </button>
    </div>
  );
}

/* ---------- page ---------- */
export function ProfileView() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>(emptyProfile());
  const [saved, setSaved] = useState<Profile>(emptyProfile());
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState("Fisherman");
  const [editing, setEditing] = useState<Section>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<{ field: string; msg: string }[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const s = loadSession();
    if (!s.raw) {
      router.replace("/login"); // pas d'utilisateur connecté
      return;
    }
    const data = normalize(s.raw);
    setSession(s);
    setProfile(data);
    setSaved(data);
    setRole(String(s.raw.role ?? "Fisherman"));
    setLoading(false);
  }, [router]);

  const err = (f: string) => errors.find((e) => e.field === f)?.msg;
  const setField = (k: keyof Omit<Profile, "vessel">, v: string) => setProfile((p) => ({ ...p, [k]: v }));
  const setVessel = (k: keyof Profile["vessel"], v: string | number | null) =>
    setProfile((p) => ({ ...p, vessel: { ...p.vessel, [k]: v } }));

  async function onPhoto(e: ChangeEvent<HTMLInputElement>, target: "profile" | "vessel") {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const img = await resizeImage(file, 1000, 0.8);
      target === "profile" ? setField("photo", img) : setVessel("photo", img);
      setMessage("");
    } catch {
      setMessage("Unable to load this image.");
    }
    e.target.value = "";
  }

  function cancel() {
    setProfile(saved);
    setErrors([]);
    setMessage("");
    setEditing(null);
  }

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    const v = validate(profile);
    setErrors(v);
    if (v.length) return setMessage("Please correct the highlighted errors.");
    if (!session) return setMessage("Session not found. Please log in again.");

    setSaving(true);
    try {
      const cleaned = cleanProfile(profile);
      await persist(session, cleaned);
      setProfile(cleaned);
      setSaved(cleaned);
      setEditing(null);
      setMessage("Profile saved.");
    } catch (er) {
      setMessage(er instanceof Error ? er.message : "Could not save your profile.");
    } finally {
      setSaving(false);
    }
  }

  function logout() {
    clearSession();
    router.replace("/login");
  }

  if (loading) {
    return <main className="grid min-h-screen place-items-center bg-[#e8f1fb] text-sm text-navy">Loading your profile…</main>;
  }

  const isPersonal = editing === "personal";
  const isVessel = editing === "vessel";
  const hasPos = profile.vessel.lat !== null && profile.vessel.lng !== null;

  return (
    <main className="min-h-screen bg-[#e8f1fb] px-4 py-6">
      <ProfileNavbar />

      {/* Bannière */}
      <section className="relative mx-auto mt-6 flex max-w-5xl items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#061b3d] to-[#0a2d5c] px-6 py-5 text-white shadow-md">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-white/80 bg-sky-200 text-xl font-semibold text-navy">
          {profile.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.photo} alt="Profile" className="h-full w-full object-cover" />
          ) : (
            <span className="grid h-full w-full place-items-center">
              {profile.fullName ? profile.fullName.charAt(0).toUpperCase() : "?"}
            </span>
          )}
        </div>
        <div className="leading-tight">
          <p className="text-[10px] text-white/70">Digital Fishing</p>
          <h1 className="text-xl font-bold">{profile.fullName || "Your name"}</h1>
          <p className="text-[11px] text-white/80">{role}</p>
        </div>
        {isPersonal && (
          <label className="ml-auto cursor-pointer rounded-lg bg-white/15 px-3 py-1.5 text-[11px] hover:bg-white/25">
            Change photo
            <input type="file" accept="image/*" className="hidden" onChange={(e) => onPhoto(e, "profile")} />
          </label>
        )}
      </section>

      {message && (
        <p role="status" className="mx-auto mt-4 max-w-5xl rounded-lg bg-white px-4 py-2 text-xs text-navy shadow">
          {message}
        </p>
      )}

      <form onSubmit={onSave} className="mx-auto mt-6 grid max-w-5xl items-start gap-6 md:grid-cols-2">
        {/* Colonne gauche */}
        <div className="space-y-10">
          <section className="rounded-2xl bg-white p-5 shadow-md">
            <h2 className="mb-4 text-sm font-bold text-navy">Personal Information</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-4">
              <Field id="fullName" label="Full Name" value={profile.fullName} editing={isPersonal}
                onChange={(v) => setField("fullName", v)} error={err("fullName")} placeholder="Your full name" />
              <Field id="email" label="Email" value={profile.email} editing={isPersonal}
                onChange={(v) => setField("email", v)} error={err("email")} placeholder="you@example.com" />
              <Field id="licence" label="Fishing Liscence Number" value={profile.licenceNumber} editing={isPersonal}
                onChange={(v) => setField("licenceNumber", v)} placeholder="Licence number" />
              <Field id="phone" label="Phone" value={profile.phone} editing={isPersonal}
                onChange={(v) => setField("phone", v)} error={err("phone")} placeholder="06XXXXXXXX" />
              <Field id="homePort" label="Home Port" value={profile.homePort} editing={isPersonal}
                onChange={(v) => setField("homePort", v)} placeholder="e.g. Annaba" />
            </div>
            <div className="mt-5">
              <CardActions editing={isPersonal} saving={saving}
                onModify={() => { setEditing("personal"); setMessage(""); }} onCancel={cancel} />
            </div>
          </section>

          <button type="button" onClick={logout}
            className="w-[92%] rounded-xl bg-slate-400/80 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-500">
            Log Out
          </button>
        </div>

        {/* Colonne droite */}
        <section className="rounded-2xl bg-white p-5 shadow-md">
          <h2 className="mb-4 text-sm font-bold text-navy">My Vessel</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-4">
            <Field id="vesselName" label="Vessel Name" value={profile.vessel.name} editing={isVessel}
              onChange={(v) => setVessel("name", v)} placeholder="Vessel name" />
            <Field id="registration" label="Registration Number" value={profile.vessel.registrationNumber} editing={isVessel}
              onChange={(v) => setVessel("registrationNumber", v)} placeholder="Registration number" />

            <div>
              <label htmlFor="vesselType" className="mb-1 block text-[10px] font-medium text-blue-600">Vessel Type</label>
              <select id="vesselType" value={profile.vessel.type} disabled={!isVessel}
                onChange={(e) => setVessel("type", e.target.value)}
                className="w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs text-navy outline-none focus:ring-2 focus:ring-aqua disabled:opacity-100 disabled:appearance-none">
                <option value="">Select…</option>
                {VESSEL_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>

            <Field id="vesselLength" label="Length" value={profile.vessel.length} editing={isVessel} suffix="m"
              onChange={(v) => setVessel("length", v)} error={err("vesselLength")} placeholder="12.5" />
          </div>

          {/* Photo */}
          <div className="mt-4">
            <p className="mb-1 text-[10px] font-medium text-blue-600">Vessel Photo</p>
            <div className="relative h-44 overflow-hidden rounded-xl bg-slate-200">
              {profile.vessel.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={profile.vessel.photo} alt="Fishing vessel" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full place-items-center text-[11px] text-slate-500">No photo yet</div>
              )}
              {isVessel && (
                <label className="absolute bottom-2 right-2 cursor-pointer rounded-lg bg-navy/85 px-3 py-1.5 text-[11px] text-white">
                  Upload photo
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => onPhoto(e, "vessel")} />
                </label>
              )}
            </div>
          </div>

          {/* Carte */}
          <div className="mt-4">
            <p className="mb-1 text-[10px] font-medium text-blue-600">
              Vessel Location
              {isVessel && <span className="ml-2 text-slate-500">— click on the map to place your vessel</span>}
              {!isVessel && !hasPos && <span className="ml-2 text-slate-500">— not set</span>}
            </p>
            <VesselMap
              lat={profile.vessel.lat}
              lng={profile.vessel.lng}
              editing={isVessel}
              onPick={(la, ln) => { setVessel("lat", la); setVessel("lng", ln); }}
            />
          </div>

          <div className="mt-5">
            <CardActions editing={isVessel} saving={saving}
              onModify={() => { setEditing("vessel"); setMessage(""); }} onCancel={cancel} />
          </div>
        </section>
      </form>
    </main>
  );
}