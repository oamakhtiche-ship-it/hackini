
import MarineDashboard from "@/components/MarineDashboard";
import ProfileNavbar from "@/components/ProfileNavbar";

export const metadata = { title: "Marine Map · El Bahri" };

export default function MapPage() {
  return (
    <div className="min-h-screen overflow-x-hidden px-4 py-5 sm:px-6">
      <ProfileNavbar />
      <MarineDashboard />
    </div>
  );
}
