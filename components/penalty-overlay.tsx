'use client';

import {useEffect,useRef,useState} from 'react';
import {cardData,type CardId} from '@/lib/game';

type Penalty={card:CardId;player:string;reason?:string;time:number};

export function PenaltyOverlay(){
  const [penalty,setPenalty]=useState<Penalty|null>(null),seen=useRef<number|undefined>(undefined);
  useEffect(()=>{let active=true;let timeout:number|undefined;const poll=async()=>{try{const session=JSON.parse(sessionStorage.getItem('stox-session')||'null') as {pin?:string;token?:string};if(!session.pin||!session.token){setPenalty(null);return}const response=await fetch(`/api/game?pin=${session.pin}&token=${session.token}`,{cache:'no-store'});if(!response.ok)return;const game=await response.json() as {lastPenalty?:Penalty};const next=game.lastPenalty;if(!active||!next||next.time===seen.current)return;seen.current=next.time;setPenalty(next);if(timeout)window.clearTimeout(timeout);timeout=window.setTimeout(()=>setPenalty(null),6500)}catch{}};poll();const id=window.setInterval(poll,1000);return()=>{active=false;window.clearInterval(id);if(timeout)window.clearTimeout(timeout)}},[]);
  if(!penalty)return null;const card=cardData[penalty.card];
  return <div className="event-overlay result penalty-overlay" role="status"><div className="event-overlay-card"><span>STRAFAKTION</span><h2>{penalty.player} wurde mit {card.title} bestraft.</h2><p>{card.description}{penalty.reason?` ${penalty.reason}.`:''}</p></div></div>;
}
