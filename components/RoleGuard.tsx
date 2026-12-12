"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppRole, getHomeRoute, normalizeRole } from "@/lib/roles";

/**
 * Affiche son contenu seulement si l'utilisateur connecté a le bon rôle.
 * - pas connecté  -> /login
 * - mauvais rôle  -> la page d'accueil de son propre rôle
 */
export default function RoleGuard({
  role,
  children,
}: {
  role: AppRole;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("user");
      const token = localStorage.getItem("token");

      if (!raw || !token) {
        router.replace("/login");
        return;
      }

      const userRole = normalizeRole(JSON.parse(raw).role);

      if (userRole === role) {
        setAllowed(true);
      } else {
        router.replace(getHomeRoute(userRole));
      }
    } catch {
      router.replace("/login");
    }
  }, [role, router]);

  if (!allowed) return null;
  return <>{children}</>;
}