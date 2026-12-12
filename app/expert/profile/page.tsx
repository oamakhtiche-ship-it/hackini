import { DM_Sans } from "next/font/google";
import ExpertNavbar from "../dashboard/components/ExpertNavbar";
import RoleProfile from "@/components/RoleProfile";
import "../dashboard/dashboard.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"] });

export default function ExpertProfilePage() {
  return (
    <main className={`ed-page ${dmSans.className}`}>
      <div className="ed-container">
        <ExpertNavbar />

        <section className="ed-hero">
          <h1>My Profile</h1>
          <p>Your account details and home port.</p>
        </section>

        <RoleProfile />
      </div>
    </main>
  );
}