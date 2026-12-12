const ITEMS = [
  { label: "High Presence", color: "#22c55e" },
  { label: "Moderate Presence", color: "#facc15" },
  { label: "Low Presence", color: "#f83838" },
];

export default function MapLegend() {
  return (
    <ul className="space-y-1.5 rounded-xl bg-black/40 px-2.5 py-2 text-[11px] font-medium text-white backdrop-blur-sm">
      {ITEMS.map((i) => (
        <li key={i.label} className="flex items-center gap-2">
          <span className="size-3.5 rounded-full" style={{ background: i.color }} />
          {i.label}
        </li>
      ))}
    </ul>
  );
}
