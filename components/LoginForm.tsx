"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PasswordField, SubmitButton, TextField } from "./fields";
import { loginAccount, createSession } from "@/lib/localAuth";
import { getHomeRoute } from "@/lib/roles";
import { ensureDemoAdmin } from "@/lib/demoAdmin";

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  // Crée le compte admin de démo (à retirer avec un vrai backend)
  useEffect(() => {
    ensureDemoAdmin();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formData = new FormData(e.currentTarget);

      const user = await loginAccount(
        String(formData.get("email") ?? ""),
        String(formData.get("password") ?? "")
      );

      createSession(user);
      router.replace(getHomeRoute(user.role));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <TextField id="email" label="Email" type="email" required placeholder="you@example.com" />
      <PasswordField />

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="pt-2">
        <SubmitButton loading={loading}>Log in</SubmitButton>
      </div>

      <p className="text-center text-xs text-navy/80">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-semibold text-navy underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}