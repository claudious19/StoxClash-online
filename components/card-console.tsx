'use client';
import {apiFetch} from '@/lib/local-api';

import {useEffect,useState} from 'react';
import {availableShares,cardData,maxBuyableShares,type CardCategory,type CardId,type Game} from '@/lib/game';
import {guideImageUrl} from '@/lib/guide-images';

type View=Omit<Game,'players'>&{players:(Omit<Game['players'][number],'token'>)[];me:string};
type Session={pin:string;token:string};
const cardImage=guideImageUrl;
const cardTheme:Record<CardCategory,string>={Markt:'market',Aktion:'action',Bonus:'bonus',Ereignis:'event',Dual:'dual',Strafe:'penalty'};

export function CardConsole(){
  const [game,setGame]=useState<View|null>(null),[open,setOpen]=useState(false),[selected,setSelected]=useState<CardId|null>(null),[stock,setStock]=useState(0),[target,setTarget]=useState(''),[choice,setChoice]=useState(''),[qty,setQty]=useState(''),[busy,setBusy]=useState(false),[ordering,setOrdering]=useState<{key:string;order:number[]}>({key:'',order:[]});
  useEffect(()=>{let active=true;const refresh=async()=>{try{const session=JSON.parse(sessionStorage.getItem('stox-session')||'null') as Session|null;if(!session?.pin||!session.token){if(active){setGame(null);setOpen(false);setSelected(null)}return}const response=await apiFetch(`/api/game?pin=${session.pin}&token=${session.token}`,{cache:'no-store'});if(response.ok&&active)setGame(await response.json() as View)}catch{}};refresh();window.addEventListener('stox-session-changed',refresh);const id=window.setInterval(refresh,1000);return()=>{active=false;window.removeEventListener('stox-session-changed',refresh);window.clearInterval(id)}},[]);
  const me=game?.players.find(player=>player.id===game.me),card=selected?cardData[selected]:null;
  const needsStock=!!card?.needsStock&&!(selected==='buyback-bonus'&&choice==='bonus');
  const needsTarget=!!card?.needsTarget&&!(selected==='anreiz-audit'&&choice==='anreiz');
  const play=async()=>{if(!selected)return;try{const session=JSON.parse(sessionStorage.getItem('stox-session')||'null') as Session;setBusy(true);const response=await apiFetch('/api/game',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({type:'playCard',pin:session.pin,token:session.token,card:selected,stock,target,choice,qty:Number(qty||0)})});const result=await response.json() as {game?:View,error?:string};if(!response.ok)throw Error(result.error||'Karte konnte nicht gespielt werden');if(result.game){setGame(result.game);const after=result.game.players.find(player=>player.id===result.game!.me);if(!(after?.hand||[]).length)setOpen(false)}setSelected(null);setChoice('');setQty('')}catch(error){window.alert(error instanceof Error?error.message:'Karte konnte nicht gespielt werden')}finally{setBusy(false)}};
  const topCards=me?.insiderPeek?game?.topCards||[]:[],topKey=topCards.join('|');
  const order=ordering.key===topKey?ordering.order:topCards.map((_,index)=>index);
  const move=(from:number,to:number)=>{if(to<0||to>=order.length)return;const next=[...order];[next[from],next[to]]=[next[to],next[from]];setOrdering({key:topKey,order:next})};
  const confirmOrder=async()=>{try{const session=JSON.parse(sessionStorage.getItem('stox-session')||'null') as Session;setBusy(true);const response=await apiFetch('/api/game',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({type:'reorderTop',pin:session.pin,token:session.token,order})});const result=await response.json() as {game?:View,error?:string};if(!response.ok)throw Error(result.error||'Reihenfolge konnte nicht gespeichert werden');if(result.game)setGame(result.game)}catch(error){window.alert(error instanceof Error?error.message:'Reihenfolge konnte nicht gespeichert werden')}finally{setBusy(false)}};
  if(!game||!me)return null;
  // Kurssteigerung hebt den Kurs zuerst um 5 % an; gekauft wird zum neuen Kurs.
  const raisedPrice=game.stocks[stock].price*1.05,buyBlocked=game.round<(me.buyBlockedUntil||0);
  const maxBuy=buyBlocked?0:maxBuyableShares(me.cash,raisedPrice,availableShares(game,stock),me.nextOrderBonus);
  const hand=me.hand||[];
  const insiderDialog=topCards.length>0&&order.length===topCards.length&&<div className="hand-overlay insider-overlay" role="dialog" aria-modal="true"><section className="hand-console">
    <span>INSIDER-GERÜCHT · NUR FÜR DICH SICHTBAR</span><h2>Oberste {topCards.length} Karten ordnen</h2><p>{cardData.insider.description} Position 1 wird als Nächstes gezogen.</p>
    <div className="hand-grid">{order.map((cardIndex,position)=>{const item=topCards[cardIndex],data=cardData[item];return <div key={`${item}-${cardIndex}`} className={`card-tile ${cardTheme[data.category]}`}><div className="card-art"><img src={cardImage(item)} alt=""/><span>#{position+1}</span></div><div className="card-copy"><small>{data.category}</small><b>{data.title}</b><p>{data.description}</p><div className="insider-move"><button disabled={busy||position===0} onClick={()=>move(position,position-1)} aria-label={`${data.title} nach oben`}>▲</button><button disabled={busy||position===order.length-1} onClick={()=>move(position,position+1)} aria-label={`${data.title} nach unten`}>▼</button></div></div></div>})}</div>
    <button className="card-play" disabled={busy} onClick={confirmOrder}>{busy?'Wird gespeichert …':'Reihenfolge bestätigen'}</button>
  </section></div>;
  const handGroups=hand.reduce((groups,item)=>{groups.set(item,(groups.get(item)||0)+1);return groups},new Map<CardId,number>());
  return <>
    {insiderDialog}
    <button className="hand-launcher" onClick={()=>setOpen(true)}>KARTENHAND <b>{hand.length}</b></button>
    {open&&<div className="hand-overlay" role="dialog" aria-modal="true"><section className="hand-console">
      <button className="hand-close" onClick={()=>setOpen(false)} aria-label="Kartenhand schliessen">×</button>
      <span>DEINE HAND · {hand.length} KARTEN</span><h2>Karten ausspielen</h2><p>Sonderkarten auswählen, Effekt festlegen und ausspielen. Jede ausgespielte Karte wird allen Spielern angezeigt.</p>
      <div className="hand-grid">{Array.from(handGroups,([item,count])=>{const data=cardData[item];return <button key={item} aria-label={`${data.title}, ${count} auf der Hand`} className={`card-tile ${cardTheme[data.category]} ${selected===item?'selected':''}`} onClick={()=>{setSelected(item);setChoice('');setQty('');setTarget('')}}><div className="card-art"><img src={cardImage(item)} alt=""/><span>×{count}</span></div><div className="card-copy"><small>{data.category}</small><b>{data.title}</b><p>{data.description}</p></div></button>})}</div>
      {card&&<div className="card-console-form"><div><span>{card.category}</span><h3>{card.title}</h3><p>{card.description}</p></div>{card.choices&&<div className="choice-list">{card.choices.map(option=><label key={option.id}><input type="radio" name="card-choice" checked={choice===option.id} onChange={()=>setChoice(option.id)}/>{option.label}</label>)}</div>}{needsStock&&<label>Firma<select value={stock} onChange={event=>setStock(Number(event.target.value))}>{game.stocks.map((item,index)=><option key={item.symbol} value={index}>{item.name}</option>)}</select></label>}{needsTarget&&<label>Spieler<select value={target} onChange={event=>setTarget(event.target.value)}><option value="">Auswählen</option>{game.players.filter(player=>player.id!==game.me).map(player=><option key={player.id} value={player.id}>{player.name}</option>)}</select></label>}{['block-trade','kurssteigerung','panikverkauf','verkaufswelle'].includes(selected!)&&<label>Anzahl<input type="number" min="0" value={qty} onChange={event=>setQty(event.target.value)}/></label>}{selected==='kurssteigerung'&&<p className="max-buy">Maximal kaufbar: <strong>{maxBuy} Aktien</strong> {buyBlocked?`(Kaufsperre bis Runde ${me.buyBlockedUntil})`:`(zum neuen Kurs von $${raisedPrice.toLocaleString('de-CH',{minimumFractionDigits:2,maximumFractionDigits:2})})`}</p>}<button className="card-play" disabled={busy||(!!card.choices&&!choice)||(needsTarget&&!target)} onClick={play}>{busy?'Wird gespielt …':'Karte ausspielen'}</button></div>}
    </section></div>}
  </>;
}
