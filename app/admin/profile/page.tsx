import RoleProfile from "@/components/RoleProfile";

// La navbar et le fond viennent de app/admin/layout.tsx
export default function AdminProfilePage() {
  return (
    <>
      <section className="ad-hero">
        <h1>My Profile</h1>
        <p>Your account details and home port.</p>
      </section>

      <RoleProfile />
    </>
  );
}