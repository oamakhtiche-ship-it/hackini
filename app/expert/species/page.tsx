import { DM_Sans } from "next/font/google";
import ExpertNavbar from "../dashboard/components/ExpertNavbar";
import { FishSpeciesView } from "@/features/fish-species";
import "../dashboard/dashboard.css";
import "../embed.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"] });

export default function ExpertSpeciesPage() {
  return (
    <div className={`ed-page ${dmSans.className}`}>
      <div className="ed-container">
        <ExpertNavbar />
        <div className="ed-embed">
          <FishSpeciesView />
        </div>
      </div>
    </div>
  );
}