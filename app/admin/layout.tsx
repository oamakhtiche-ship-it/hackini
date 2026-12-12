import { DM_Sans, Lora } from "next/font/google";
import RoleGuard from "@/components/RoleGuard";
import AdminNavbar from "./components/AdminNavbar";
import "./admin.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"] });
const lora = Lora({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-serif" });

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard role="admin">
      <main className={`ad-page ${dmSans.className} ${lora.variable}`}>
        <div className="ad-container">
          <AdminNavbar />
          {children}
        </div>
      </main>
    </RoleGuard>
  );
}