'use client';

import {useEffect,useRef,useState} from 'react';
import {cardData,effectTextForViewer,type CardId} from '@/lib/game';

type Played={card:CardId;player:string;playerId:string;choice?:string;auto?:boolean;time:number};
export function CardPlayOverlay(){
  const [played,setPlayed]=useState<Played|null>(null);const seen=useRef<number|undefined>(undefined);const ready=useRef(false);
  const [me,setMe]=useState('');
  useEffect(()=>{let active=true;const poll=async()=>{try{const session=JSON.parse(sessionStorage.getItem('stox-session')||'null') as {pin?:string;token?:string};if(!session.pin||!session.token)return;const response=await fetch(`/api/game?pin=${session.pin}&token=${session.token}`,{cache:'no-store'});if(!response.ok)return;const game=await response.json() as {lastCardPlay?:Played;me:string};const next=game.lastCardPlay;if(!active||!next)return;setMe(game.me);if(!ready.current){ready.current=true;seen.current=next.time;return}if(next.time!==seen.current){seen.current=next.time;setPlayed(next);window.setTimeout(()=>setPlayed(null),6500)}}catch{}};poll();const id=window.setInterval(poll,1000);return()=>{active=false;window.clearInterval(id)}},[]);
  if(!played)return null;const card=cardData[played.card],choice=card.choices?.find(item=>item.id===played.choice)?.label,description=effectTextForViewer(choice||card.description,played.player,played.playerId===me);
  return <div className="event-overlay result" role="status"><div className="event-overlay-card"><span>{played.auto?`${card.category.toUpperCase()} AUTOMATISCH AKTIVIERT`:`KARTE AUSGESPIELT · ${card.category}`}</span><h2>{played.auto?`${played.player} zieht ${card.title}`:`${played.player} spielt ${card.title}`}</h2><p>{description}</p></div></div>;
}
