import type { ServiceArea } from "@/content/types";

/** The PRO/GRO circle line: a loop that starts at "Open for business". */
export function CircleLine({ areas }: { areas: ServiceArea[] }) {
  // Sized so the labels stay readable when the diagram shrinks to a phone's width.
  const cx = 205;
  const cy = 212;
  const r = 122;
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
      <svg viewBox="0 0 570 430" role="img" aria-label="The PRO/GRO circle line loops from Open for business through renewals, government portals, employees and visas, and company changes.">
        <g strokeWidth="5">
          <line x1="0" y1={cy - 9} x2={ox} y2={cy - 9} stroke="var(--blue)" />
          <line x1="0" y1={cy} x2={ox} y2={cy} stroke="var(--orange)" />
          <line x1="0" y1={cy + 9} x2={ox} y2={cy + 9} stroke="var(--green)" />
        </g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#a46bc7" strokeWidth="6" />
        {pts.map((p) => {
          const lx = cx + (r + 24) * p.cos;
          const ly = cy + (r + 24) * p.sin;
          const anchor = Math.abs(p.cos) < 0.35 ? "middle" : p.cos > 0 ? "start" : "end";
          const dy = p.sin > 0.3 ? 17 : p.sin < -0.3 ? -5 : 7;
          return (
            <g key={p.a.title}>
              <line x1={p.x} y1={p.y} x2={cx + (r + 13) * p.cos} y2={cy + (r + 13) * p.sin} stroke="#a46bc7" strokeWidth="6" />
              <text x={lx} y={ly + dy} textAnchor={anchor} fill="#ffffff" fontSize="21" fontWeight="500" fontFamily="var(--font)">
                {p.a.title}
              </text>
            </g>
          );
        })}
        <rect x={ox - 10} y={cy - 21} width="20" height="42" rx="10" fill="var(--navy-field)" stroke="#ffffff" strokeWidth="3.5" />
        <text x={ox + 26} y={cy - 5} fill="#ffffff" fontSize="21" fontWeight="600" fontFamily="var(--font)">
          Open for
        </text>
        <text x={ox + 26} y={cy + 20} fill="#ffffff" fontSize="21" fontWeight="600" fontFamily="var(--font)">
          business
        </text>
      </svg>
    </div>
  );
}
