'use client';
import {apiFetch} from '@/lib/local-api';

import {useEffect,useRef,useState} from 'react';
import {cardData,penaltyText,type CardId} from '@/lib/game';
import {guideImageUrl} from '@/lib/guide-images';

type Penalty={card:CardId;player:string;playerId:string;reason?:string;time:number};

export function PenaltyOverlay(){
  const [penalty,setPenalty]=useState<Penalty|null>(null),[me,setMe]=useState(''),seen=useRef<number|undefined>(undefined);
  useEffect(()=>{let active=true;let timeout:number|undefined;const poll=async()=>{try{const session=JSON.parse(sessionStorage.getItem('stox-session')||'null') as {pin?:string;token?:string};if(!session.pin||!session.token){setPenalty(null);return}const response=await apiFetch(`/api/game?pin=${session.pin}&token=${session.token}`,{cache:'no-store'});if(!response.ok)return;const game=await response.json() as {lastPenalty?:Penalty;me:string};const next=game.lastPenalty;if(!active||!next||next.time===seen.current)return;setMe(game.me);seen.current=next.time;setPenalty(next);if(timeout)window.clearTimeout(timeout);timeout=window.setTimeout(()=>setPenalty(null),6500)}catch{}};poll();const id=window.setInterval(poll,1000);return()=>{active=false;window.clearInterval(id);if(timeout)window.clearTimeout(timeout)}},[]);
  if(!penalty)return null;const card=cardData[penalty.card],isMe=penalty.playerId===me,text=penaltyText[penalty.card];
  return <div className="event-overlay result card-banner penalty-overlay" role="status"><div className="event-overlay-card card-banner-card"><img className="card-banner-art" src={guideImageUrl(penalty.card)} alt={card.title}/><div className="card-banner-copy"><span>STRAFAKTION</span><h2>{isMe?'Du wurdest':`${penalty.player} wurde`} mit {card.title} bestraft.</h2><p>{text?(isMe?text.self:text.other.replaceAll('{name}',penalty.player)):card.description}{penalty.reason?` ${penalty.reason}.`:''}</p></div></div></div>;
}
