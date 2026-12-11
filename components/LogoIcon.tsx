/* Icône poisson du logo El Bahri (remplacez par votre SVG exporté de Figma si besoin) */
export default function LogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 26" className={className} fill="none" aria-hidden>
      {/* queue */}
      <path d="M1 8 L13 13.5 L3 21 L7.5 14 Z" fill="#fff" />
      {/* corps : crochet épais */}
      <path
        d="M11 15.5 C14 8.5 21 5 29 5 C38 5 45 9.5 45 15.5 C45 21 40.5 23.5 36.5 22 C33 20.5 33.5 16.5 37 16"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* nageoire dorsale */}
      <path d="M16 9 C17 3 22 0.5 27 1.5 L25 6 Z" fill="#fff" />
      {/* œil */}
      <circle cx="38" cy="10.5" r="1.3" fill="#0c2547" />
      {/* ligne aqua */}
      <path d="M15 21.5 H31" stroke="#7ed9e5" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
