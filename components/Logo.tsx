import Link from "next/link";

export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const text = size === "lg" ? "text-2xl" : "text-xl";
  return (
    <Link href="/" className="flex items-center gap-2 text-white" aria-label="El Bahri home">
      <svg viewBox="0 0 40 24" className={size === "lg" ? "h-7 w-11" : "h-6 w-9"} fill="none" aria-hidden>
        {/* petit poisson + vague */}
        <path d="M6 12c4-6 14-8 22-2l6-4v12l-6-4c-8 6-18 4-22-2Z" fill="currentColor" />
        <circle cx="12" cy="11" r="1.4" fill="#0a2347" />
        <path d="M2 20c3-2 6-2 9 0s6 2 9 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className={`font-serif italic ${text}`}>El Bahri</span>
    </Link>
  );
}
