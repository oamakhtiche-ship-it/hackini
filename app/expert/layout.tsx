import RoleGuard from "@/components/RoleGuard";

export default function ExpertLayout({ children }: { children: React.ReactNode }) {
  return <RoleGuard role="expert">{children}</RoleGuard>;
}