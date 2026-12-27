// Decorative line studies. Geometry is generated on the server.
const lines = Array.from({ length: 32 }, (_, i) => i);

export function Intersections() {
  return (
    <svg className="study" viewBox="0 0 480 380" aria-hidden="true" fill="none">
      <path d="M30 190H450M240 10V370" stroke="#47726d" strokeDasharray="2 7" />
      {lines.map(i => (
        <g key={i} transform={`rotate(${i * 2.5 - 39} 240 190)`}>
          <ellipse cx="177" cy="190" rx="134" ry="73" stroke="#222" />
          <ellipse cx="303" cy="190" rx="134" ry="73" stroke="#3653ff" />
        </g>
      ))}
      <circle cx="240" cy="190" r="7" fill="#080808" />
    </svg>
  );
}

export function Layers() {
  return (
    <svg className="study" viewBox="0 0 480 360" aria-hidden="true" fill="none">
      {[0,1,2].map(level => (
        <g key={level} transform={`translate(0 ${level * 74})`} stroke={level===1 ? "#526dff" : "#c9c9c9"}>
          <path d="M38 106L240 12L442 106L240 200Z" fill="#080808" />
          {lines.map(i => <path key={i} d={`M${44+i*6.125} ${109+i*2.85} l202 -94`} />)}
        </g>
      ))}
      <path d="M240 12V348M38 106V254M442 106V254" stroke="#fff" strokeDasharray="3 7" />
    </svg>
  );
}

export function Signal({ variant = 0 }: { variant?: number }) {
  return (
    <svg className="study" viewBox="0 0 420 270" aria-hidden="true">
      {lines.map(i => {
        const h = 26 + 202 * Math.abs(Math.sin(i * .14 + variant) * Math.cos(i * .067 + variant));
        return <rect key={i} x={6+13*i} y={(270-h)/2} width="8" height={h} fill={i%11<4 ? "#3250ee" : "#222"} />;
      })}
    </svg>
  );
}
