"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LocalUser, logout } from "@/lib/localAuth";
import "./role-profile.css";

const ACCOUNTS_KEY = "elBahriAccounts";

/** Reporte la modification dans la liste des comptes, pour qu'elle survive à la prochaine connexion. */
function saveToAccounts(user: LocalUser) {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return;
    const accounts = JSON.parse(raw) as { user: LocalUser }[];
    const next = accounts.map((a) => (a.user.id === user.id ? { ...a, user } : a));
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

/** Profil sans la section « My Vessel » (expert et admin). */
export default function RoleProfile() {
  const router = useRouter();
  const [user, setUser] = useState<LocalUser | null>(null);
  const [draft, setDraft] = useState<LocalUser | null>(null);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("user");
      if (raw) {
        const parsed = JSON.parse(raw) as LocalUser;
        setUser(parsed);
        setDraft(parsed);
      }
    } catch {
      /* ignore */
    }
  }, []);

  if (!user || !draft) return null;

  const set = (key: keyof LocalUser, value: string) =>
    setDraft({ ...draft, [key]: value });

  function save() {
    if (!draft) return;
    const next: LocalUser = {
      ...draft,
      fullName: draft.fullName.trim(),
      name: draft.fullName.trim(),
      license: draft.license.trim(),
    };
    localStorage.setItem("user", JSON.stringify(next));
    saveToAccounts(next);
    setUser(next);
    setDraft(next);
    setEditing(false);
    setSaved(true);
  }

  function cancel() {
    setDraft(user);
    setEditing(false);
  }

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <section className="rp-card" aria-label="My profile">
      <h2>My Profile</h2>

      <div className="rp-grid">
        <div className="rp-field is-wide">
          <label htmlFor="rp-name">Full name</label>
          <input id="rp-name" value={draft.fullName} readOnly={!editing} onChange={(e) => set("fullName", e.target.value)} />
        </div>

        <div className="rp-field is-wide">
          <label htmlFor="rp-email">Email</label>
          <input id="rp-email" value={draft.email} readOnly />
        </div>

        <div className="rp-field">
          <label htmlFor="rp-role">Role</label>
          <input id="rp-role" value={draft.role} readOnly />
        </div>

        <div className="rp-field">
          <label htmlFor="rp-port">Home port</label>
          <input id="rp-port" value={draft.port} readOnly={!editing} onChange={(e) => set("port", e.target.value)} />
        </div>

        <div className="rp-field is-wide">
          <label htmlFor="rp-license">License number</label>
          <input id="rp-license" value={draft.license} readOnly={!editing} onChange={(e) => set("license", e.target.value)} />
        </div>
      </div>

      <div className="rp-actions">
        {editing ? (
          <>
            <button type="button" className="rp-btn is-secondary" onClick={cancel}>Cancel</button>
            <button type="button" className="rp-btn is-primary" onClick={save}>Save</button>
          </>
        ) : (
          <button
            type="button"
            className="rp-btn is-primary"
            onClick={() => {
              setSaved(false);
              setEditing(true);
            }}
          >
            Modify
          </button>
        )}
      </div>

      {saved && <p className="rp-msg" role="status">Profile updated.</p>}

      <button type="button" className="rp-logout" onClick={handleLogout}>
        Log out
      </button>
    </section>
  );
}