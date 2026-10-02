'use client';

import {useEffect,useRef,useState} from 'react';
import {cardData,type CardId} from '@/lib/game';

type Played={card:CardId;player:string;choice?:string;time:number};
export function CardPlayOverlay(){
  const [played,setPlayed]=useState<Played|null>(null);const seen=useRef<number|undefined>(undefined);const ready=useRef(false);
  useEffect(()=>{let active=true;const poll=async()=>{try{const session=JSON.parse(sessionStorage.getItem('stox-session')||'null') as {pin?:string;token?:string};if(!session.pin||!session.token)return;const response=await fetch(`/api/game?pin=${session.pin}&token=${session.token}`,{cache:'no-store'});if(!response.ok)return;const game=await response.json() as {lastCardPlay?:Played};const next=game.lastCardPlay;if(!active||!next)return;if(!ready.current){ready.current=true;seen.current=next.time;return}if(next.time!==seen.current){seen.current=next.time;setPlayed(next);window.setTimeout(()=>setPlayed(null),6500)}}catch{}};poll();const id=window.setInterval(poll,1000);return()=>{active=false;window.clearInterval(id)}},[]);
  if(!played)return null;const card=cardData[played.card],choice=card.choices?.find(item=>item.id===played.choice)?.label;
  return <div className="event-overlay result" role="status"><div className="event-overlay-card"><span>KARTE AUSGESPIELT · {card.category}</span><h2>{played.player} spielt {card.title}</h2><p>{choice||card.description}</p></div></div>;
}
