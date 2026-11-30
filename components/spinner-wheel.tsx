import {companies} from '@/lib/game';

// Felder wie in selectEconomicEvent: sechs grosse (52.5°) und zwei kleine (22.5°). Feld 1 steht oben.
const sizes=[52.5,52.5,52.5,52.5,52.5,52.5,22.5,22.5];
// Gerundet, damit Server und Browser dieselben Koordinaten ausgeben.
const point=(radius:number,angle:number)=>{const a=(angle-90)*Math.PI/180;return `${(150+radius*Math.cos(a)).toFixed(2)} ${(150+radius*Math.sin(a)).toFixed(2)}`};
const segments=sizes.map((size,index)=>{
  const from=sizes.slice(0,index).reduce((sum,value)=>sum+value,-26.25),gap=.9,a=from+gap,b=from+size-gap;
  return {number:index+1,center:from+size/2,kind:index<6?'firm':index===6?'boom':'crash',path:`M${point(132,a)}A132 132 0 0 1 ${point(132,b)}L${point(56,b-gap)}A56 56 0 0 0 ${point(56,a+gap)}Z`,rim:`M${point(141,a)}A141 141 0 0 1 ${point(141,b)}`};
});

// Ablauf bei einem Event: 3,6 s drehen, kurz stehen bleiben, danach die Meldung.
export const SPIN_MS=4300;
export const EVENT_MESSAGE_MS=4500;
// Drehung von 0° aus, mit der das Feld unter dem Zeiger landet.
export const spinTo=(number:number)=>1440+360-segments[number-1].center;

export function SpinnerWheel({rotation,result}:{rotation:number;result?:number}){
  return <div className="spinner" role="img" aria-label={result?`Event-Rad, Feld ${result}`:'Event-Rad mit acht Feldern'}>
    <svg viewBox="0 0 300 300" className="spinner-wheel" style={{transform:`rotate(${rotation}deg)`}} aria-hidden="true">
      {segments.map(segment=><g key={segment.number} className={`spinner-field ${segment.kind}${result===segment.number?' active':''}`}>
        <path className="spinner-rim" d={segment.rim}/><path className="spinner-face" d={segment.path}/>
        <g transform={`rotate(${segment.center} 150 150)`}><text className="spinner-number" x="150" y={segment.kind==='firm'?56:48}>{segment.number}</text>{segment.kind==='firm'?<text className="spinner-symbol" x="150" y="76">{companies[segment.number-1][0]}</text>:<path className="spinner-arrow" d={segment.kind==='boom'?'M143 72l7-9 7 9M150 64v18':'M143 73l7 9 7-9M150 81V63'}/>}</g>
      </g>)}
    </svg>
    <svg viewBox="0 0 300 300" className="spinner-top" aria-hidden="true"><circle className="spinner-hub" cx="150" cy="150" r="46"/><text className="spinner-result" key={result||0} x="150" y="164">{result||'–'}</text><path className="spinner-pointer" d="M139 3.5h22a3 3 0 0 1 2.6 4.5l-11 18a3 3 0 0 1-5.2 0l-11-18a3 3 0 0 1 2.6-4.5Z"/></svg>
  </div>;
}
