import CubeLetters from "./CubeLetters";
const practices = [["data","Data engineering"],["cloud","Cloud infrastructure"],["staffing","IT staffing"],["appdev","Applications"]];

export default function Orbit(){
  return <div className="orbit">
    <svg viewBox="-320 -215 640 430" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="trace" x2="1" y2=".35">
          <stop stopColor="white"/><stop offset=".45" stopColor="#343434"/><stop offset="1" stopColor="#bbb"/>
        </linearGradient>
        <radialGradient id="core"><stop stopColor="#fff"/><stop offset=".44" stopColor="#96bcff"/><stop offset="1" stopColor="#162aff"/></radialGradient>
        <linearGradient id="glass" x2=".6" y2="1"><stop stopColor="#768fff"/><stop offset="1" stopColor="#1c2be6"/></linearGradient>
      </defs>
      {[-30,30,90].map(angle=><g key={angle} transform={`rotate(${angle})`}>
        <ellipse rx="207" ry="70" stroke="url(#trace)" strokeWidth=".9"/>
        <circle cx="-207" r="4" fill="white"/>
      </g>)}
      <g className="crystal" stroke="#98afff" strokeWidth=".85" strokeLinejoin="round">
        <path fill="url(#core)" d="M0 -62 54 -31V31L0 62 -54 31V-31Z"/>
        <path fill="#1221af" fillOpacity=".76" d="M-54 -31 0 0V62L-54 31Z"/>
        <path fill="#071487" fillOpacity=".8" d="M54 -31 0 0V62L54 31Z"/>
        <path fill="#3349df" d="M0 -62 54 -31 0 0 -54 -31Z"/>
        <CubeLetters/>
      </g>
    </svg>
    {practices.map(([id,label])=><a key={id} href={`/services#${id}`}>{label}</a>)}
  </div>
}
