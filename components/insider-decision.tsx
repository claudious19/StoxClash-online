'use client';

import {useState} from 'react';
import {cardData,type CardId} from '@/lib/game';

export function InsiderDecision({cards,owner,isMine,busy,onConfirm}:{cards:CardId[];owner:string;isMine:boolean;busy:boolean;onConfirm:(order:number[])=>void}){
  const [order,setOrder]=useState(()=>cards.map((_,index)=>index));
  const move=(position:number,step:number)=>setOrder(current=>{
    const next=[...current],destination=position+step;
    if(destination<0||destination>=next.length)return current;
    [next[position],next[destination]]=[next[destination],next[position]];
    return next;
  });
  return <div className="pending-overlay" role="dialog" aria-modal="true" aria-labelledby="insider-title"><section className="pending-card">
    <span>INSIDER-GERÜCHT</span><h2 id="insider-title">{isMine?'Nachziehstapel ordnen':'Spiel pausiert'}</h2>
    {isMine?<>
      <p>Die oberste Karte wird als Nächstes gezogen. Ordne die {cards.length} Karten; nur du kannst sie sehen.</p>
      <ol className="insider-order">{order.map((index,position)=><li key={index}>
        <strong>{cardData[cards[index]].title}</strong>
        <div><button type="button" disabled={busy||position===0} aria-label={`${cardData[cards[index]].title} früher ziehen`} onClick={()=>move(position,-1)}>Früher</button>
        <button type="button" disabled={busy||position===order.length-1} aria-label={`${cardData[cards[index]].title} später ziehen`} onClick={()=>move(position,1)}>Später</button></div>
      </li>)}</ol>
      <button disabled={busy} onClick={()=>onConfirm(order)}>{busy?'Wird gespeichert …':'Reihenfolge bestätigen'}</button>
    </>:<p>{owner} ordnet den Nachziehstapel. Countdown und Aktienkurse sind angehalten.</p>}
  </section></div>;
}
