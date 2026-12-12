export default function AlertHero() {
  return (
    <section className="nt-hero">
      <div className="nt-hero-text">
        <h2>Centre d’alertes</h2>
        <p>
          Suivez les entrées en zone interdite et anticipez les restrictions de
          pêche grâce aux prévisions de stocks.
        </p>
      </div>

      <svg className="nt-radar" viewBox="0 0 320 200" aria-hidden="true">
        <defs>
          <linearGradient id="sweep" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#2f86b8" stopOpacity="0.1" />
            <stop offset="1" stopColor="#2f86b8" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        {[30, 60, 90, 120].map((r) => (
          <circle key={r} cx="90" cy="150" r={r} fill="none" stroke="#3a6a9c" strokeOpacity="0.5" />
        ))}
        <path d="M90 150 L250 40 A190 190 0 0 1 280 150 Z" fill="url(#sweep)" />
        <circle cx="175" cy="82" r="11" fill="#ff5a5f" fillOpacity="0.25" />
        <circle cx="175" cy="82" r="3.5" fill="#ff5a5f" />
        <circle cx="132" cy="118" r="3.5" fill="#22d3a6" />
        <circle cx="236" cy="130" r="2.5" fill="#22d3a6" />
      </svg>
    </section>
  );
}