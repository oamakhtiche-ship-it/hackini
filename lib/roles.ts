export type AppRole = "fisher" | "expert" | "admin";

/**
 * Transforme le rôle saisi à l'inscription en rôle de l'application :
 *  - "Administrator"               -> admin  -> /admin/dashboard
 *  - "Marine expert", "Boat owner" -> expert -> /expert/dashboard
 *  - "Fisherman"                   -> fisher -> /map
 */
export function normalizeRole(role: string | null | undefined): AppRole {
  const r = (role ?? "").toLowerCase();
  if (r.includes("admin")) return "admin";
  if (r.includes("expert") || r.includes("owner")) return "expert";
  return "fisher"; // Fisherman
}

/** Page d'accueil de chaque rôle. */
export const HOME_BY_ROLE: Record<AppRole, string> = {
  fisher: "/map",
  expert: "/expert/dashboard",
  admin: "/admin/dashboard",
};

export function getHomeRoute(role: string | null | undefined): string {
  return HOME_BY_ROLE[normalizeRole(role)];
}