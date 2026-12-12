import { DM_Sans } from "next/font/google";
import ExpertNavbar from "../dashboard/components/ExpertNavbar";
import { FishingRegionsView } from "@/features/fishing-regions";
import "../dashboard/dashboard.css";
import "../embed.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"] });

export default function ExpertRegionsPage() {
  return (
    <div className={`ed-page ${dmSans.className}`}>
      <div className="ed-container">
        <ExpertNavbar />
        <div className="ed-embed">
          <FishingRegionsView />
        </div>
      </div>
    </div>
  );
}