/**
 * Drawings of how each project works. Labels come from project.flow, so the
 * steps stay the same as in the content file.
 */

const label = "fill-[#1d1d1f] text-[14px] font-medium";
const soft = "#c9c9ce";
const ink = "#1d1d1f";
const accent = "#c8370f";

/** Auctions stream in, get priced, go round the replay loop, then leave. */
export function ReplayLoop({ flow }: { flow: string[] }) {
  const [feed, engine, replay, release] = flow;
  return (
    <svg
      viewBox="0 0 360 290"
      role="img"
      aria-label={flow.join(", then ")}
      className="w-full max-w-[520px]"
    >
      {/* the feed */}
      {[8, 26, 44, 62].map((x, i) => (
        <g key={x} fill={soft}>
          <circle cx={x} cy={232 - (i % 2) * 14} r="4" />
          <circle cx={x + 8} cy={246} r="4" />
          <circle cx={x} cy={260 + (i % 2) * 8} r="4" />
        </g>
      ))}
      <path d="M84 246H122" stroke={ink} strokeWidth="2" />
      {/* the replay loop */}
      <circle cx="180" cy="128" r="84" fill="none" stroke={soft} strokeWidth="22" />
      <path
        d="M180 212A84 84 0 1 1 234 192.3"
        fill="none"
        stroke={accent}
        strokeWidth="22"
      />
      <path d="M241 126h46l-23 26z" transform="rotate(50 180 128)" fill={accent} />
      {Array.from({ length: 20 }, (_, i) => i).filter((i) => i !== 8 && i !== 9 && i !== 10).map((i) => (
        <path
          key={i}
          d="M180 39v10"
          transform={`rotate(${i * 18} 180 128)`}
          stroke="#fff"
          strokeWidth="2"
        />
      ))}
      {/* the engine sits where the loop starts and ends */}
      <rect x="122" y="224" width="116" height="44" rx="10" fill={ink} />
      <text x="180" y="251" textAnchor="middle" className="fill-white text-[14px] font-medium">
        {engine}
      </text>
      {/* and out */}
      <path d="M238 246h38" stroke={ink} strokeWidth="2" />
      <path d="M274 239l10 7-10 7z" fill={ink} />
      <text x="290" y="251" className={label}>
        {release}
      </text>
      <text x="0" y="286" className={label}>
        {feed}
      </text>
      <text x="180" y="133" textAnchor="middle" className={label}>
        {replay}
      </text>
    </svg>
  );
}

const DEALS = [17, 43, 60];

/** A wall of listings with a few picked out and pulled to the side. */
export function PickedOut({ flow }: { flow: string[] }) {
  const [market, work, deals] = flow;
  const pos = (i: number) => ({ x: (i % 9) * 20, y: 30 + Math.floor(i / 9) * 20 });
  return (
    <svg
      viewBox="0 0 360 230"
      role="img"
      aria-label={flow.join(", then ")}
      className="w-full max-w-[520px]"
    >
      <text x="0" y="14" className={label}>
        {market}
      </text>
      <text x="292" y="14" className={label}>
        {deals}
      </text>
      {DEALS.map((d, n) => {
        const { x, y } = pos(d);
        const ty = 48 + n * 50;
        return (
          <path
            key={d}
            d={`M${x + 14} ${y + 7}C${x + 90} ${y + 7} 216 ${ty + 18} 292 ${ty + 18}`}
            fill="none"
            stroke={accent}
            strokeWidth="2"
          />
        );
      })}
      {Array.from({ length: 72 }, (_, i) => {
        const { x, y } = pos(i);
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="14"
            height="14"
            rx="3"
            fill={DEALS.includes(i) ? accent : "#d6d6da"}
          />
        );
      })}
      {DEALS.map((d, n) => (
        <rect key={d} x="292" y={48 + n * 50} width="36" height="36" rx="8" fill={accent} />
      ))}
      <text x="0" y="214" className={label}>
        {work}
      </text>
      <path d="M150 209H328" stroke={ink} strokeWidth="2" />
      <path d="M326 202l10 7-10 7z" fill={ink} />
    </svg>
  );
}

/** A plug from the CRM on one side, a fanned stack of finished pages on the other. */
export function PluggedIn({ flow }: { flow: string[] }) {
  const [source, code, output] = flow;
  return (
    <svg
      viewBox="0 0 360 230"
      role="img"
      aria-label={flow.join(", then ")}
      className="w-full max-w-[520px]"
    >
      <text x="0" y="14" className={label}>
        {source}
      </text>
      <text x="126" y="14" className={label}>
        {code}
      </text>
      <text x="230" y="14" className={label}>
        {output}
      </text>
      {/* socket and plug */}
      <rect x="0" y="76" width="54" height="76" rx="10" fill={ink} />
      <path d="M40 100h14M40 128h14" stroke="#f4f4f5" strokeWidth="6" />
      <path d="M58 100h16M58 128h16" stroke={accent} strokeWidth="6" />
      <path d="M74 86h14a28 28 0 0 1 0 56H74z" fill={accent} />
      {/* the cable is the work in between */}
      <path
        d="M116 114c22 0 16-52 38-52s16 104 38 104 12-52 36-52"
        fill="none"
        stroke={accent}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* pages */}
      <g stroke={ink} strokeWidth="2" fill="#fff">
        <rect x="246" y="56" width="92" height="120" rx="6" transform="rotate(9 292 176)" />
        <rect x="240" y="56" width="92" height="120" rx="6" transform="rotate(3 286 176)" />
        <rect x="232" y="56" width="92" height="120" rx="6" />
      </g>
      <path d="M246 78h40" stroke={accent} strokeWidth="6" />
      <path d="M246 98h64M246 112h64M246 126h64M246 140h40" stroke={soft} strokeWidth="4" />
    </svg>
  );
}
