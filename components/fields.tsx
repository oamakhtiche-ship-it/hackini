
"use client";

import { useState } from "react";
import type { ReactNode, InputHTMLAttributes } from "react";

const inputCls =
  "w-full rounded-md border border-white/40 bg-white px-3 py-2 text-sm text-navy placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-aqua";

// Label Component
export function Label({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1 block text-xs font-medium text-navy"
    >
      {children}
    </label>
  );
}

// Text Input Component
export function TextField(
  props: InputHTMLAttributes<HTMLInputElement> & {
    id: string;
    label: string;
  }
) {
  const { label, ...rest } = props;

  return (
    <div>
      <Label htmlFor={rest.id}>{label}</Label>
      <input
        name={rest.id}
        className={inputCls}
        {...rest}
      />
    </div>
  );
}

// Select Component
export function SelectField({
  id,
  label,
  options,
  dark = false,
}: {
  id: string;
  label: string;
  options: string[];
  dark?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>

      <select
        id={id}
        name={id}
        required
        defaultValue=""
        className={`${inputCls} ${
          dark ? "!border-navy !bg-navy !text-white" : ""
        }`}
      >
        <option value="" disabled>
          Select…
        </option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

// Password Input Component
export function PasswordField({
  id = "password",
  label = "Password",
}: {
  id?: string;
  label?: string;
}) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <Label htmlFor={id}>{label}</Label>

      <div className="relative">
        <input
          id={id}
          name={id}
          type={show ? "text" : "password"}
          required
          minLength={8}
          placeholder="Enter your password"
          className={`${inputCls} pr-10`}
        />

        <button
          type="button"
          onClick={() => setShow((previous) => !previous)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 px-3 text-slate-500 hover:text-navy"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
            {show && <path d="M3 3l18 18" />}
          </svg>
        </button>
      </div>
    </div>
  );
}

// Submit Button Component
export function SubmitButton({
  children,
  loading = false,
}: {
  children: ReactNode;
  loading?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full rounded-md bg-aqua py-2.5 text-sm font-medium text-navy shadow transition hover:brightness-105 disabled:opacity-60"
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}
