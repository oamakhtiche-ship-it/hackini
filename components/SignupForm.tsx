
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PasswordField, SelectField, SubmitButton, TextField } from "./fields";
import { registerAccount, createSession } from "@/lib/localAuth";
import { getHomeRoute } from "@/lib/roles";

const ROLES = ["Fisherman", "Marine expert", "Administrator"];
const PORTS = ["Algiers", "Oran", "Annaba", "Béjaïa", "Skikda", "Mostaganem", "Tipaza", "Jijel"];

export default function SignupForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formData = new FormData(e.currentTarget);

      const user = await registerAccount({
        email: String(formData.get("email") ?? ""),
        fullName: String(formData.get("fullName") ?? ""),
        role: String(formData.get("role") ?? ""),
        port: String(formData.get("port") ?? ""),
        license: String(formData.get("license") ?? ""),
        password: String(formData.get("password") ?? ""),
      });

      createSession(user);
      router.replace(getHomeRoute(user.role)); // fisher -> /map, expert -> /expert/dashboard, admin -> /admin/dashboard
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <SelectField id="role" label="I am a" options={ROLES} dark />
        <SelectField id="port" label="Home port" options={PORTS} />
      </div>

      <TextField id="email" label="Email" type="email" required placeholder="you@example.com" />
      <TextField id="fullName" label="Full name" required placeholder="Enter your name" />
      <PasswordField />
      <TextField id="license" label="License number" required placeholder="Enter your license number" />

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="pt-2">
        <SubmitButton loading={loading}>Sign up →</SubmitButton>
      </div>

      <p className="border-t border-white/30 pt-4 text-center text-xs text-navy/80">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-navy underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
