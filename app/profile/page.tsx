import type { Metadata } from "next";
import { ProfileView } from "@/components/ProfileView";

export const metadata: Metadata = { title: "My Profile — El Bahri" };

export default function ProfilePage() {
  return <ProfileView />;
}