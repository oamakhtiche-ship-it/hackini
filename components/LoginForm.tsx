"use client";

import Link from "next/link";
import { useState } from "react";
import { PasswordField, SubmitButton, TextField } from "./fields";

export default function LoginForm() {
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setLoading(true);
    // TODO : appeler votre API d'authentification ici
    console.log("login", data);
    setTimeout(() => setLoading(false), 800);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <TextField id="email" label="Email" type="email" required placeholder="you@example.com" />
      <PasswordField />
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
