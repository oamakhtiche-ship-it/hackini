import type { Metadata } from "next";
import NotificationsView from "@/components/NotificationsView";

export const metadata: Metadata = { title: "Notifications — El Bahri" };

export default function NotificationsPage() {
  return <NotificationsView />;
}