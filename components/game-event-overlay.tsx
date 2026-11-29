'use client';
import {apiFetch} from '@/lib/local-api';

import {useEffect, useRef, useState} from 'react';
import {eventData} from '@/lib/game';

type EventState={lastSpin?:number;lastSpinAt?:number};
type Session={pin:string;token:string};

export function GameEventOverlay(){
  const [game,setGame]=useState<EventState|null>(null);
  const [notice,setNotice]=useState<number|null>(null);
  const seen=useRef<number|undefined>(undefined);
  const ready=useRef(false);

  useEffect(()=>{
    let active=true;
    const readSession=():Session|null=>{try{return JSON.parse(sessionStorage.getItem('stox-session')||'null')}catch{return null}};
    const refresh=async()=>{
      const session=readSession();
      if(!session?.pin||!session.token)return;
      try{
        const response=await apiFetch(`/api/game?pin=${session.pin}&token=${session.token}`,{cache:'no-store'});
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

  const event=notice?eventData[notice]:null;
  return event&&<div className="event-overlay result" role="status"><div className="event-overlay-card"><span>WIRTSCHAFTSEVENT · FELD {notice}</span><h2>{event.title}</h2><p>{event.description}</p><div className="event-impact">{event.changes.map((change,index)=><b key={index}>{['NVS','GOOGL','MBG','RHM','NESN','NVDA'][index]} {change>0?'+':''}{change} %</b>)}</div></div></div>;
}
