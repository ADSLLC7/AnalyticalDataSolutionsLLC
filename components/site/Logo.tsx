import CubeLetters from "./CubeLetters";
type Props = {size?:number; onDark?:boolean; stacked?:boolean};

export function LogoMark({size=40}:Props){
  return <svg width={size} height={size} viewBox="-62 -62 124 124" aria-hidden="true">
    <path fill="#4259ef" d="M0 -62 54 -31 0 0 -54 -31Z"/>
    <path fill="#2637bd" d="M-54 -31 0 0V62L-54 31Z"/>
    <path fill="#122378" d="M54 -31 0 0V62L54 31Z"/>
    <CubeLetters/>
  </svg>
}

export default function Logo({size=40,onDark=false,stacked=false}:Props){
  return <span style={{display:"inline-flex",alignItems:"center",gap:10,color:onDark?"white":"black"}}>
    <LogoMark size={size} onDark={onDark}/>
    <span style={{fontWeight:700,fontSize:stacked?26:24,letterSpacing:"-.07em"}}>ADS</span>
    <span style={{font:"11px/1.2 monospace",textTransform:"uppercase",letterSpacing:".035em"}}>Analytical Data<br/>Solutions</span>
  </span>
}
