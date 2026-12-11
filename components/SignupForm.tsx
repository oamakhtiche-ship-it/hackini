"use client";

import Link from "next/link";
import { useState } from "react";
import { PasswordField, SelectField, SubmitButton, TextField } from "./fields";

const ROLES = ["Fisherman", "Boat owner", "Marine expert"];
const PORTS = ["Algiers", "Oran", "Annaba", "Béjaïa", "Skikda", "Mostaganem", "Tipaza", "Jijel"];

export default function SignupForm() {
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setLoading(true);
    // TODO : appeler votre API d'inscription ici
    console.log("signup", data);
    setTimeout(() => setLoading(false), 800);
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
      <TextField
        id="license"
        label="License number"
        required
        placeholder="Enter your license number"
      />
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
