// The skyline of the agency's profile mark, redrawn as line art (logo-derived shape).
export const BUILDINGS = [
  { x: 40, w: 150, h: 170 }, { x: 205, w: 110, h: 250 }, { x: 330, w: 170, h: 130 },
  { x: 515, w: 120, h: 330, spire: true }, { x: 650, w: 160, h: 210 }, { x: 825, w: 110, h: 280 },
  { x: 950, w: 190, h: 150 },
];
export function Skyline({ windows = true, className }: { windows?: boolean; className?: string }) {
  const base = 380;
  return (
    <svg viewBox="0 0 1180 400" className={className} aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <line className="bld" x1="0" x2="1180" y1={base} y2={base} />
      {BUILDINGS.map((b, i) => {
        const top = base - b.h;
        const d = b.spire
          ? `M${b.x} ${base} V${top} H${b.x + b.w / 2 - 10} L${b.x + b.w / 2} ${top - 60} L${b.x + b.w / 2 + 10} ${top} H${b.x + b.w} V${base}`
          : `M${b.x} ${base} V${top} H${b.x + b.w} V${base}`;
        const cols = Math.max(2, Math.floor(b.w / 38)), rows = Math.floor((b.h - 30) / 44);
        return (
          <g key={i}>
            <path className="bld" d={d} />
            {windows && Array.from({ length: cols * rows }).map((_, k) => (
              <rect key={k} className="win" width="14" height="20"
                x={b.x + 16 + (k % cols) * ((b.w - 32 - 14) / Math.max(1, cols - 1))}
                y={top + 20 + Math.floor(k / cols) * 44} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
