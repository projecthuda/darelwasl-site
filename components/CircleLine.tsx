import type { ServiceArea } from "@/content/types";

/** The PRO/GRO circle line: a loop that starts at "Open for business". */
export function CircleLine({ areas }: { areas: ServiceArea[] }) {
  const cx = 240;
  const cy = 230;
  const r = 140;
  const start = 180;
  const step = 360 / (areas.length + 1);
  const pts = areas.map((a, i) => {
    const deg = start + step * (i + 1);
    const rad = (deg * Math.PI) / 180;
    return { a, x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad), cos: Math.cos(rad), sin: Math.sin(rad) };
  });
  const ox = cx - r;

  return (
    <div className="circle-diagram">
      <svg viewBox="0 0 560 460" role="img" aria-label="The PRO/GRO circle line loops from Open for business through renewals, government portals, employees and visas, and company changes.">
        <g strokeWidth="7" strokeLinecap="round">
          <line x1="0" y1={cy - 11} x2={ox} y2={cy - 11} stroke="var(--blue)" />
          <line x1="0" y1={cy} x2={ox} y2={cy} stroke="var(--orange)" />
          <line x1="0" y1={cy + 11} x2={ox} y2={cy + 11} stroke="var(--green)" />
        </g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#a46bc7" strokeWidth="9" />
        {pts.map((p) => {
          const lx = cx + (r + 24) * p.cos;
          const ly = cy + (r + 24) * p.sin;
          const anchor = Math.abs(p.cos) < 0.3 ? "middle" : p.cos > 0 ? "start" : "end";
          const dy = p.sin > 0.3 ? 14 : p.sin < -0.3 ? -4 : 6;
          return (
            <g key={p.a.title}>
              <circle cx={p.x} cy={p.y} r="10" fill="var(--navy-field)" stroke="#ffffff" strokeWidth="4" />
              <text x={lx} y={ly + dy} textAnchor={anchor} fill="#ffffff" fontSize="17" fontWeight="500" fontFamily="var(--font)">
                {p.a.title}
              </text>
            </g>
          );
        })}
        <rect x={ox - 13} y={cy - 27} width="26" height="54" rx="13" fill="var(--navy-field)" stroke="#ffffff" strokeWidth="4" />
        <text x={ox + 28} y={cy - 4} fill="#ffffff" fontSize="18" fontWeight="600" fontFamily="var(--font)">
          Open for
        </text>
        <text x={ox + 28} y={cy + 18} fill="#ffffff" fontSize="18" fontWeight="600" fontFamily="var(--font)">
          business
        </text>
      </svg>
    </div>
  );
}
