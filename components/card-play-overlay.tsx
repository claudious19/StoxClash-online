'use client';
import {apiFetch} from '@/lib/local-api';

import {useEffect,useRef,useState} from 'react';
import {EVENT_MESSAGE_MS,SPIN_MS} from '@/components/spinner-wheel';
import {cardData,chipForViewer,effectTextForViewer,type CardId} from '@/lib/game';
import {guideImageUrl} from '@/lib/guide-images';

type Played={card:CardId;player:string;playerId:string;choice?:string;auto?:boolean;time:number;summary?:string;selfSummary?:string;targetId?:string;targetSummary?:string;impact?:string[]};
const BANNER_MS=6500;

// Banner für alle Spieler, sobald eine Karte gespielt oder ein Ereignis gezogen wird (gleicher Stil wie Wirtschaftsevents).
export function CardPlayOverlay(){
  const [played,setPlayed]=useState<Played|null>(null);const seen=useRef<number|undefined>(undefined);const ready=useRef(false);const timer=useRef<number|undefined>(undefined);const seenSpin=useRef<number|undefined>(undefined),eventUntil=useRef(0);
  const [me,setMe]=useState(''),[myName,setMyName]=useState('');
  useEffect(()=>{let active=true;const poll=async()=>{try{const session=JSON.parse(sessionStorage.getItem('stox-session')||'null') as {pin?:string;token?:string};if(!session?.pin||!session.token)return;const response=await apiFetch(`/api/game?pin=${session.pin}&token=${session.token}`,{cache:'no-store'});if(!response.ok)return;const game=await response.json() as {lastCardPlay?:Played;lastSpinAt?:number;me:string;players:{id:string;name:string}[]};const next=game.lastCardPlay;if(!active)return;setMe(game.me);setMyName(game.players.find(player=>player.id===game.me)?.name||'');if(!ready.current){ready.current=true;seen.current=next?.time;seenSpin.current=game.lastSpinAt;return}if(game.lastSpinAt&&game.lastSpinAt!==seenSpin.current){seenSpin.current=game.lastSpinAt;const spin=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:SPIN_MS;eventUntil.current=Date.now()+spin+EVENT_MESSAGE_MS}if(next&&next.time!==seen.current){seen.current=next.time;window.clearTimeout(timer.current);/* Läuft gerade ein Wirtschaftsevent, erscheint der Banner erst danach. */const wait=Math.max(0,eventUntil.current-Date.now());const show=()=>{setPlayed(next);timer.current=window.setTimeout(()=>setPlayed(null),BANNER_MS)};if(wait){setPlayed(null);timer.current=window.setTimeout(show,wait)}else show()}}catch{}};poll();const id=window.setInterval(poll,1000);return()=>{active=false;window.clearInterval(id);window.clearTimeout(timer.current)}},[]);
  if(!played)return null;
  const card=cardData[played.card],isMe=played.playerId===me,choice=card.choices?.find(item=>item.id===played.choice)?.label;
  const description=(isMe?played.selfSummary:played.targetId===me?played.targetSummary:undefined)||played.summary||effectTextForViewer(choice||card.description,played.player,isMe);
  const drawnEvent=played.auto&&card.category==='Ereignis';
  const heading=drawnEvent?`${isMe?'Du hast':`${played.player} hat`} die Karte gezogen`:`${isMe?'Du spielst':`${played.player} spielt`} ${card.title}`;
  return <div className="event-overlay result card-banner" role="status" key={played.time} style={{animationDuration:`${BANNER_MS}ms`}}><div className={`event-overlay-card card-banner-card ${card.category==='Ereignis'?'is-event':''}`}>
    <img className="card-banner-art" src={guideImageUrl(played.card)} alt={card.title}/>
    <div className="card-banner-copy"><span>{drawnEvent?`EREIGNISKARTE · ${card.title.toUpperCase()}`:`KARTE AUSGESPIELT · ${card.category.toUpperCase()}`}</span><h2>{heading}</h2>{choice&&<small className="card-banner-choice">Gewählt: {choice.split(':')[0]}</small>}<p>{description}</p>{played.impact?.length?<div className="event-impact">{played.impact.map((item,index)=><b key={index}>{chipForViewer(item,myName)}</b>)}</div>:null}</div>
  </div></div>;
}
