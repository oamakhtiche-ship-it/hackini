import UsersTable, { User } from "./components/UsersTable";

// TODO: remplacer par de vraies données (API / base de données)
const users: User[] = [
  { id: 1, name: "Abdelkebir Raouane", email: "or_abdelkebir@esi.dz", role: "Admin", date: "25-02-2026", status: "active" },
  { id: 2, name: "Sample Fisherman", email: "fisherman@example.dz", role: "Fisherman", date: "26-02-2026", status: "active" },
  { id: 3, name: "Sample Expert", email: "expert@example.dz", role: "Expert", date: "27-02-2026", status: "active" },
];

export default function AdminUsersPage() {
  return (
    <>
      <section className="ad-hero">
        <h1>User Management</h1>
        <p>Manage fisheries, schedules and conservation across the Algerian coast.</p>
      </section>

      <UsersTable initialUsers={users} />
    </>
  );
}