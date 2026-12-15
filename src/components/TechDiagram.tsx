/** Original line-art technical illustrations (fictional concept diagrams). */
const S = { stroke: "#b7c4d0", strokeWidth: 1, fill: "none", vectorEffect: "non-scaling-stroke" as const };
const A = { ...S, stroke: "#a9eaff" };

export function TechDiagram({ kind }: { kind: "aero" | "body" | "drive" | "suspension" | "interior" | "materials" }) {
  return (
    <svg viewBox="0 0 400 180" className="w-full" role="img" aria-label={`${kind} technical illustration`}>
      <g opacity="0.25" stroke="#b7c4d0" strokeWidth="0.5">
        {Array.from({ length: 9 }).map((_, i) => (<line key={i} x1={i * 50} y1="0" x2={i * 50} y2="180" />))}
        {Array.from({ length: 4 }).map((_, i) => (<line key={i} x1="0" y1={i * 50 + 15} x2="400" y2={i * 50 + 15} />))}
      </g>
      {kind === "aero" && (
        <g>
          <path d="M30 118 C70 112 100 84 160 78 C220 70 266 76 310 100 C340 108 362 112 372 118 Z" {...S} />
          <circle cx="110" cy="122" r="20" {...S} /><circle cx="296" cy="122" r="20" {...S} />
          {[40, 58, 76].map((y, i) => (<path key={y} d={`M10 ${y} C100 ${y - 10 - i * 4} 200 ${y - 18 - i * 3} 390 ${y + 6}`} {...A} strokeDasharray="4 5" />))}
          <path d="M338 96 l24 -14 l0 8" {...A} />
          <text x="300" y="60" fill="#8997a5" fontSize="8" fontFamily="DM Mono">Cd · concept</text>
        </g>
      )}
      {kind === "body" && (
        <g>
          {[0, 1, 2, 3].map((i) => (<path key={i} d={`M60 ${40 + i * 24} L200 ${22 + i * 24} L340 ${40 + i * 24} L200 ${58 + i * 24} Z`} {...(i === 1 ? A : S)} />))}
          <text x="350" y="46" fill="#8997a5" fontSize="8" fontFamily="DM Mono">Ti-weave</text>
          <text x="350" y="94" fill="#8997a5" fontSize="8" fontFamily="DM Mono">Core</text>
        </g>
      )}
      {kind === "drive" && (
        <g>
          <rect x="140" y="50" width="120" height="80" rx="6" {...A} />
          {[0, 1, 2].map((i) => (<circle key={i} cx={170 + i * 30} cy="90" r="11" {...S} />))}
          <path d="M140 90 H60 M260 90 H340" {...S} /><circle cx="50" cy="90" r="12" {...S} /><circle cx="350" cy="90" r="12" {...S} />
          <path d="M200 50 V20 M170 50 V30 M230 50 V30" {...S} />
        </g>
      )}
      {kind === "suspension" && (
        <g>
          <circle cx="200" cy="100" r="46" {...S} /><circle cx="200" cy="100" r="30" {...S} /><circle cx="200" cy="100" r="6" {...A} />
          <path d="M200 100 L90 60 M200 100 L90 130 M90 60 L90 130" {...A} />
          <path d="M270 22 L252 84 M262 34 l16 -4 M258 50 l16 -4 M254 66 l16 -4" {...S} />
        </g>
      )}
      {kind === "interior" && (
        <g>
          <path d="M40 130 L40 70 Q40 40 80 40 H320 Q360 40 360 70 V130 Z" {...S} />
          <rect x="90" y="78" width="60" height="42" rx="10" {...A} /><rect x="250" y="78" width="60" height="42" rx="10" {...S} />
          <circle cx="120" cy="60" r="11" {...S} /><path d="M60 54 H340" {...S} strokeDasharray="2 4" />
        </g>
      )}
      {kind === "materials" && (
        <g>
          {Array.from({ length: 7 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => (
            <circle key={`${r}-${c}`} cx={52 + c * 26 + (r % 2) * 13} cy={26 + r * 22} r={r === 3 && c === 5 ? 7 : 4} {...(r === 3 && c === 5 ? A : S)} />
          )))}
        </g>
      )}
    </svg>
  );
}
