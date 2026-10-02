'use client';

import {useEffect, useRef, useState} from 'react';
import {eventData} from '@/lib/game';

type EventState={eventDue:boolean;lastSpin?:number;lastSpinAt?:number;host:string;me:string};
type Session={pin:string;token:string};

export function GameEventOverlay(){
  const [game,setGame]=useState<EventState|null>(null);
  const [notice,setNotice]=useState<number|null>(null);
  const [spinning,setSpinning]=useState(false);
  const seen=useRef<number|undefined>(undefined);
  const ready=useRef(false);

  useEffect(()=>{
    let active=true;
    const readSession=():Session|null=>{try{return JSON.parse(sessionStorage.getItem('stox-session')||'null')}catch{return null}};
    const refresh=async()=>{
      const session=readSession();
      if(!session?.pin||!session.token)return;
      try{
        const response=await fetch(`/api/game?pin=${session.pin}&token=${session.token}`,{cache:'no-store'});
        if(!response.ok)return;
        const next=await response.json() as EventState;
        if(!active)return;
        setGame(next);
        if(!ready.current){ready.current=true;seen.current=next.lastSpinAt;return}
        if(next.lastSpin&&next.lastSpinAt&&next.lastSpinAt!==seen.current){seen.current=next.lastSpinAt;setNotice(next.lastSpin);window.setTimeout(()=>setNotice(null),6500)}
      }catch{}
    };
    refresh();const id=window.setInterval(refresh,1000);
    return()=>{active=false;window.clearInterval(id)};
  },[]);

  const spin=async()=>{
    const session=(()=>{try{return JSON.parse(sessionStorage.getItem('stox-session')||'null') as Session|null}catch{return null}})();
    if(!session)return;
    setSpinning(true);
    try{await fetch('/api/game',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({type:'spin',...session})})}finally{setSpinning(false)}
  };
  const event=notice?eventData[notice]:null;
  return <>{game?.eventDue&&<div className="event-overlay" role="dialog" aria-modal="true"><div className="event-overlay-card"><span>RUNDE UNTERBROCHEN</span><h2>Wirtschaftsevent</h2><p>{game.host===game.me?'Drehe jetzt das Rad. Erst danach beginnt der Zug und Handel, Karten und Zugende werden freigeschaltet.':'Die Spielleitung dreht das Rad. Danach beginnt der nächste Zug automatisch.'}</p>{game.host===game.me&&<button disabled={spinning} onClick={spin}>{spinning?'Rad dreht …':'Rad drehen'}</button>}</div></div>}{event&&<div className="event-overlay result" role="status"><div className="event-overlay-card"><span>WIRTSCHAFTSEVENT · FELD {notice}</span><h2>{event.title}</h2><p>{event.description}</p><div className="event-impact">{event.changes.map((change,index)=><b key={index}>{['NVS','GOOGL','MBG','RHM','NESN','NVDA'][index]} {change>0?'+':''}{change} %</b>)}</div></div></div>}</>;
}
