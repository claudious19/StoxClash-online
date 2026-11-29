'use client';
import {apiFetch} from '@/lib/local-api';

import {useEffect,useRef,useState} from 'react';
import type {Game} from '@/lib/game';

type Result=Pick<Game,'finishedAt'|'winnerIds'|'cancelled'|'players'>;
export function WinnerOverlay(){
  const [result,setResult]=useState<Result|null>(null),seen=useRef<number|undefined>(undefined);
  useEffect(()=>{let active=true;let timeout:number|undefined;const poll=async()=>{try{const session=JSON.parse(sessionStorage.getItem('stox-session')||'null') as {pin?:string;token?:string};if(!session.pin||!session.token)return;const response=await apiFetch(`/api/game?pin=${session.pin}&token=${session.token}`,{cache:'no-store'});if(!response.ok)return;const next=await response.json() as Result;if(!active||!next.finishedAt||next.finishedAt===seen.current)return;seen.current=next.finishedAt;if(next.cancelled||!next.winnerIds?.length)return;if(Date.now()-next.finishedAt<6500){setResult(next);if(timeout)window.clearTimeout(timeout);timeout=window.setTimeout(()=>setResult(null),6500)}}catch{}};poll();const id=window.setInterval(poll,1000);return()=>{active=false;window.clearInterval(id);if(timeout)window.clearTimeout(timeout)}},[]);
  if(!result)return null;
  const winners=result.players.filter(player=>result.winnerIds?.includes(player.id));
  const names=winners.map(player=>player.name).join(' und ');
  return <div className="event-overlay result winner-overlay" role="status"><div className="event-overlay-card"><span>SPIELENDE · LIQUIDITÄT</span><h2>{names} {winners.length===1?'gewinnt':'gewinnen'}!</h2><p>{winners.length===1?'Höchste Liquidität':'Gleichstand bei der höchsten Liquidität'}: ${winners[0]?.cash.toLocaleString('de-CH',{minimumFractionDigits:2,maximumFractionDigits:2})} $</p></div></div>;
}
