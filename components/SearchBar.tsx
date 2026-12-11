"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export default function SearchBar({ value, onChange, onSubmit }: Props) {
  return (
    <form
      role="search"
      className="mx-auto flex max-w-xl items-center gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[#0a3a85]/70 bg-white px-3">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0b2a55" strokeWidth="1.8" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <span className="sr-only">Search fish, regions, beaches or coastal locations</span>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search a fish, region, beach…"
          className="w-full min-w-0 bg-transparent py-2.5 text-sm outline-none placeholder:text-[#0b2a55]/45"
        />
      </label>
      <button type="submit" className="rounded-xl bg-[#0a3a85] px-6 py-3 text-xs font-bold text-white hover:bg-[#082f6d]">
        Search
      </button>
    </form>
  );
}
