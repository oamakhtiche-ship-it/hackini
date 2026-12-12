import { registerAccount } from "./localAuth";

/**
 * Compte admin de démonstration (l'inscription ne propose pas le rôle admin).
 * À SUPPRIMER quand il y aura un vrai backend.
 */
export const DEMO_ADMIN = {
  email: "admin@elbahri.dz",
  password: "Admin@2026",
};

let pending: Promise<void> | null = null;

export function ensureDemoAdmin(): Promise<void> {
  pending ??= (async () => {
    try {
      await registerAccount({
        email: DEMO_ADMIN.email,
        fullName: "Administrator",
        role: "Administrator",
        port: "Algiers",
        license: "ADMIN-001",
        password: DEMO_ADMIN.password,
      });
    } catch {
      // le compte existe déjà : rien à faire
    }
  })();
  return pending;
}