import type { Metadata } from "next";
import AuthLayout from "@/components/AuthLayout";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = { title: "Sign up — El Bahri" };

export default function SignupPage() {
  return (
    
    <AuthLayout title="Welcome" subtitle="Create your El Bahri account.">
      <SignupForm />
    </AuthLayout>
  );
}
