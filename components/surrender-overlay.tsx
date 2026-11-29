'use client';
import {apiFetch} from '@/lib/local-api';

import {useEffect,useRef,useState} from 'react';
import type {Game} from '@/lib/game';

type State=Pick<Game,'surrender'>&{me:string};

// Meldung für den letzten verbleibenden Spieler, wenn der vorletzte das Spiel verlässt.
export function SurrenderOverlay(){
  const [name,setName]=useState<string|null>(null),seen=useRef<number|undefined>(undefined);
  useEffect(()=>{let active=true;const poll=async()=>{try{const session=JSON.parse(sessionStorage.getItem('stox-session')||'null') as {pin?:string;token?:string}|null;if(!session?.pin||!session.token)return;const response=await apiFetch(`/api/game?pin=${session.pin}&token=${session.token}`,{cache:'no-store'});if(!response.ok)return;const next=await response.json() as State;const surrender=next.surrender;if(!active||!surrender||surrender.time===seen.current)return;seen.current=surrender.time;if(surrender.playerId!==next.me)setName(surrender.player)}catch{}};poll();const id=window.setInterval(poll,1000);window.addEventListener('stox-session-changed',poll);return()=>{active=false;window.clearInterval(id);window.removeEventListener('stox-session-changed',poll)}},[]);
  if(!name)return null;
  return <div className="event-overlay" role="alertdialog" aria-modal="true"><div className="event-overlay-card"><span>SPIEL BEENDET</span><h2>{name} hat aufgegeben.</h2><p>Du bist als letzter Spieler übrig geblieben.</p><button onClick={()=>setName(null)}>OK</button></div></div>;
}
