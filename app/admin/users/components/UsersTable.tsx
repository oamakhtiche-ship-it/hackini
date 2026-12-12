"use client";

import { useState } from "react";

export type Role = "Admin" | "Fisherman" | "Expert";
export type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
  date: string;
  status: "active" | "suspended";
};

const roleClass: Record<Role, string> = {
  Admin: "is-admin",
  Fisherman: "is-fisherman",
  Expert: "is-expert",
};

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export default function UsersTable({ initialUsers }: { initialUsers: User[] }) {
  const [users, setUsers] = useState(initialUsers);

  const toggleSuspend = (id: number) =>
    setUsers((list) =>
      list.map((u) => (u.id === id ? { ...u, status: u.status === "active" ? "suspended" : "active" } : u))
    );

  const remove = (u: User) => {
    if (window.confirm(`Delete ${u.name} ?`)) {
      setUsers((list) => list.filter((x) => x.id !== u.id));
    }
  };

  return (
    <section className="ad-users-card">
      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead>
            <tr>
              <th>User (Name, Email)</th>
              <th>User ID</th>
              <th>Role</th>
              <th>Date &amp; Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 && (
              <tr>
                <td colSpan={5} className="ad-empty">No users found.</td>
              </tr>
            )}

            {users.map((u) => (
              <tr key={u.id} className={u.status === "suspended" ? "is-suspended" : ""}>
                <td>
                  <span className="ad-user-name">{u.name}</span>
                  <span className="ad-user-email">{u.email}</span>
                </td>
                <td>{u.id}</td>
                <td>
                  <span className={`ad-role ${roleClass[u.role]}`}>{u.role}</span>
                  {u.status === "suspended" && <span className="ad-suspended-tag">Suspended</span>}
                </td>
                <td>{u.date}</td>
                <td>
                  <div className="ad-actions">
                    <button
                      type="button"
                      onClick={() => toggleSuspend(u.id)}
                      aria-label={u.status === "active" ? `Suspend ${u.name}` : `Reactivate ${u.name}`}
                      title={u.status === "active" ? "Suspend" : "Reactivate"}
                    >
                      <Svg>
                        <circle cx="12" cy="12" r="9" />
                        {u.status === "active" ? (
                          <>
                            <line x1="10" y1="9" x2="10" y2="15" />
                            <line x1="14" y1="9" x2="14" y2="15" />
                          </>
                        ) : (
                          <polygon points="10 8.5 16 12 10 15.5" />
                        )}
                      </Svg>
                    </button>

                    {/* TODO: ouvrir un formulaire de modification */}
                    <button type="button" aria-label={`Edit ${u.name}`} title="Edit">
                      <Svg>
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </Svg>
                    </button>

                    <button type="button" onClick={() => remove(u)} aria-label={`Delete ${u.name}`} title="Delete">
                      <Svg>
                        <path d="M3 6h18" />
                        <path d="M8 6V4h8v2" />
                        <path d="M19 6l-1 14H6L5 6" />
                        <path d="M10 11v6M14 11v6" />
                      </Svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}