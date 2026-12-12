import type { Metadata } from "next";
import AuthLayout from "@/components/AuthLayout";
import LoginForm from "@/components/LoginForm";
export const metadata: Metadata = { title: "Log in — El Bahri" };

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Log in to your fishing account.">
      <LoginForm />
    </AuthLayout>
  );
}