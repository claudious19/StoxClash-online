'use client';
import {apiFetch} from '@/lib/local-api';

import {useEffect, useRef, useState} from 'react';
import {eventData} from '@/lib/game';
import {EVENT_MESSAGE_MS,SPIN_MS,SpinnerWheel,spinTo} from '@/components/spinner-wheel';

type EventState={lastSpin?:number;lastSpinAt?:number};
type Session={pin:string;token:string};

export function GameEventOverlay(){
  const [game,setGame]=useState<EventState|null>(null);
  const [notice,setNotice]=useState<number|null>(null);
  const [stage,setStage]=useState<'ready'|'spin'|'message'>('ready');
  const timers=useRef<number[]>([]);
  const seen=useRef<number|undefined>(undefined);
  const ready=useRef(false);

  useEffect(()=>{
    let active=true;
    const clearTimers=()=>{timers.current.forEach(id=>window.clearTimeout(id));timers.current=[]};
    const show=(number:number)=>{
      clearTimers();setNotice(number);
      const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches,spin=reduced?0:SPIN_MS;
      const after=(ms:number,run:()=>void)=>timers.current.push(window.setTimeout(run,ms));
      setStage(reduced?'message':'ready');
      // Das Rad erscheint zuerst stehend und dreht sich erst danach, sonst gibt es keine Animation.
      if(!reduced){after(60,()=>setStage('spin'));after(spin,()=>setStage('message'))}
      after(spin+EVENT_MESSAGE_MS,()=>setNotice(null));
    };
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
        if(next.lastSpin&&next.lastSpinAt&&next.lastSpinAt!==seen.current){seen.current=next.lastSpinAt;show(next.lastSpin)}
      }catch{}
    };
    refresh();const id=window.setInterval(refresh,1000);
    return()=>{active=false;window.clearInterval(id);clearTimers()};
  },[]);

  const event=notice?eventData[notice]:null;
  if(notice&&stage!=='message')return <div className="event-overlay event-turn event-spin" key="spin"><SpinnerWheel rotation={stage==='spin'?spinTo(notice):0} result={stage==='spin'?notice:undefined}/></div>;
  return event&&<div className="event-overlay result event-turn" role="status" key="message" style={{animationDuration:`${EVENT_MESSAGE_MS}ms`}}><div className="event-overlay-card"><span>WIRTSCHAFTSEVENT · FELD {notice}</span><h2>{event.title}</h2><p>{event.description}</p><div className="event-impact">{event.changes.map((change,index)=><b key={index}>{['NVS','GOOGL','MBG','RHM','NESN','NVDA'][index]} {change>0?'+':''}{change} %</b>)}</div></div></div>;
}
