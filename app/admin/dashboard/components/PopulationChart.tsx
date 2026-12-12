export type Observation = { month: string; value: number }; // value = thousands

type Props = {
  title: string;
  subtitle: string;
  data: Observation[];
  alertThresholdPct: number;
};

const fmt = (thousands: number) => (thousands * 1000).toLocaleString("en-US");

export default function PopulationChart({ title, subtitle, data, alertThresholdPct }: Props) {
  // chart geometry
  const W = 520, H = 232, L = 40, R = 508, T = 14, B = 190;
  const MIN = 60, MAX = 120;
  const n = data.length;
  const x = (i: number) => L + 14 + (i * (R - L - 28)) / (n - 1);
  const y = (v: number) => B - ((v - MIN) / (MAX - MIN)) * (B - T);

  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i)} ${y(d.value)}`).join(" ");
  const area = `${line} L${x(n - 1)} ${B} L${x(0)} ${B} Z`;

  // figures
  const latest = data[n - 1].value;
  const previous = data[n - 2].value;
  const change = ((latest - previous) / previous) * 100;
  const changeLabel = `${change < 0 ? "−" : "+"}${Math.abs(change).toFixed(1)}%`;

  return (
    <section className="ad-chart-card">
      <div className="ad-chart-head">
        <div>
          <h2 className="ad-serif">{title}</h2>
          <p>{subtitle}</p>
        </div>
        {/* TODO: brancher sur un formulaire / une modale */}
        <button type="button" className="ad-add-btn">
          + Add observation
        </button>
      </div>

      <svg
        className="ad-chart"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${title}: ${data.map((d) => `${d.month} ${d.value}`).join(", ")} (thousands)`}
      >
        {[60, 80, 100, 120].map((t) => (
          <g key={t}>
            <line x1={L} x2={R} y1={y(t)} y2={y(t)} stroke="#e6ebf3" />
            <text x={L - 12} y={y(t) + 3} textAnchor="end" fontSize="9" fontWeight="700" fill="#12264a">
              {t}
            </text>
          </g>
        ))}

        <path d={area} fill="#e6f0fa" />
        <path d={line} fill="none" stroke="#12306b" strokeWidth="2" strokeLinejoin="round" />

        {data.map((d, i) => (
          <g key={d.month}>
            <circle cx={x(i)} cy={y(d.value)} r="3.5" fill="#fff" stroke="#12306b" strokeWidth="1.6" />
            <text x={x(i)} y={B + 18} textAnchor="middle" fontSize="9" fontWeight="700" fill="#12264a">
              {d.month}
            </text>
          </g>
        ))}
      </svg>

      <dl className="ad-figures">
        <div>
          <dt>Latest observation</dt>
          <dd>{fmt(latest)}</dd>
        </div>
        <div>
          <dt>Month-over-month</dt>
          <dd>{changeLabel}</dd>
        </div>
        <div>
          <dt>Alert threshold</dt>
          <dd>{alertThresholdPct}% decline</dd>
        </div>
      </dl>

      <p className="ad-formula">
        Change = ({fmt(latest)} − {fmt(previous)}) ÷ {fmt(previous)} × 100.
      </p>
    </section>
  );
}