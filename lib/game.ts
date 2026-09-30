export const companies = [
  ['NVS','Novartis'],['GOOGL','Alphabet'],['MBG','Mercedes-Benz Group'],['RHM','Rheinmetall'],['NESN','Nestlé'],['NVDA','NVIDIA']
] as const;
export const eventData: Record<number,{title:string; changes:number[]; minimum:number[]}> = {
  1:{title:'Pharma-Skandal bei Novartis',changes:[-35,2,3,2,-5,4],minimum:[-15,1,1,1,-2,2]},
  2:{title:'Datenschutzskandal bei Alphabet',changes:[3,-30,2,3,2,-8],minimum:[1,-12,1,1,1,-3]},
  3:{title:'Emissionsskandal bei Mercedes-Benz',changes:[2,3,-28,-5,2,4],minimum:[1,1,-10,-2,1,2]},
  4:{title:'Rüstungsexport-Stopp für Rheinmetall',changes:[2,3,-3,-40,2,4],minimum:[1,1,-1,-20,1,2]},
  5:{title:'Lebensmittelskandal bei Nestlé',changes:[-3,3,2,3,-25,4],minimum:[-1,1,1,1,-10,2]},
  6:{title:'Chip-Design-Patentverlust bei NVIDIA',changes:[2,-5,3,2,2,-45],minimum:[1,-2,1,1,1,-25]},
  7:{title:'Weltweiter Wirtschaftsboom',changes:[20,25,22,18,15,30],minimum:[8,10,9,7,6,12]},
  8:{title:'Globaler Börsencrash',changes:[-25,-30,-28,-22,-20,-35],minimum:[-10,-12,-11,-9,-8,-15]},
};
export const cardData = {
  'block-trade':{title:'Block Trade',category:'Markt',image:'Block Trade',description:'Verkaufe bis zu 5 Aktien einer Firma. Erhalte 2 zufällige Aktien.'},
  'kurskorrektur':{title:'Kurskorrektur',category:'Markt',image:'Kurskorrektur',description:'Setze den Kurs einer Firma auf den gerundeten Durchschnitt ihrer letzten drei Kurswerte.'},
  'kurssteigerung':{title:'Kurssteigerung',category:'Markt',image:'Kurssteigerung',description:'Erhöhe den Kurs einer Firma um 5 % und kaufe danach beliebig viele Aktien.'},
  'panikverkauf':{title:'Panikverkauf',category:'Markt',image:'Panikverkauf',description:'Senke den Kurs einer Firma um 5 % und verkaufe danach beliebig viele Aktien.'},
  'compliance':{title:'Compliance-Verstoss',category:'Strafe',image:'Compliance-Verstoss',description:'Lege 3 Handkarten deiner Wahl ab.'},
  'liquiditaet':{title:'Liquiditätsengpass',category:'Strafe',image:'Liquiditätsengpass',description:'Du darfst die nächsten 3 Runden keine Aktien kaufen.'},
  'steuer':{title:'Transaktionssteuer',category:'Strafe',image:'Transaktionssteuer',description:'Zahle $100 pro Handel der letzten 2 Runden, mindestens $100.'},
} as const;
export type CardId=keyof typeof cardData;
export const marketCards:CardId[]=['block-trade','kurskorrektur','kurssteigerung','panikverkauf'];
export const penaltyCards:CardId[]=['compliance','liquiditaet','steuer'];
export type Player={id:string;token:string;name:string;cash:number;holdings:number[];drawn:boolean;hand?:CardId[];buyBlockedUntil?:number;trades?:{round:number}[];pendingPenalty?:CardId};
export type Stock={symbol:string;name:string;price:number;previous:number;running:boolean;history?:number[];supply?:number};
export const TURN_DURATION_MS=60_000;
export type Game={pin:string;host:string;players:Player[];stocks:Stock[];round:number;turn:number;deck:number;started:boolean;finished:boolean;eventDue:boolean;total:number;lastTick:number;turnEndsAt?:number;lastSpin?:number;lastSpinAt?:number;log:{text:string;time:number}[]};
export const money=(n:number)=>Math.round(n*100)/100;
const random=<T,>(list:T[])=>list[Math.floor(Math.random()*list.length)];
const record=(s:Stock,price:number)=>{s.previous=s.price;s.price=Math.max(.01,price);s.history=[...(s.history?.length?s.history:[s.previous]),s.price].slice(-30)};
export function fresh(pin:string,name:string,token:string,deck:number):Game {
  const prices=[95.5,145.75,68.3,520.4,105.2,950.6];for(let j=prices.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[prices[j],prices[k]]=[prices[k],prices[j]]}
  const id=crypto.randomUUID();
  return {pin,host:id,players:[{id,token,name,cash:700,holdings:[0,0,0,0,0,0],drawn:false,hand:[],trades:[]}],stocks:companies.map(([symbol,name],i)=>({symbol,name,price:prices[i],previous:prices[i],running:true,history:[prices[i]]})),round:1,turn:0,deck,started:false,finished:false,eventDue:false,total:30,lastTick:Date.now(),log:[{text:`${name} hat das Spiel erstellt`,time:Date.now()}]};
}
export function publicGame(game:Game,token:string){
  const me=game.players.find(p=>p.token===token);if(!me)throw Error('Zugang ungültig');
  return {...game,players:game.players.map(({token:_,...p})=>({...p,hand:p.id===me.id?p.hand||[]:undefined})),me:me.id};
}
export function act(g:Game,token:string,input:Record<string,unknown>){
  const p=g.players.find(p=>p.token===token);if(!p)throw Error('Zugang ungültig');
  const host=p.id===g.host, active=g.started&&!g.finished&&g.players[g.turn]?.id===p.id;
  const type=String(input.type||''),qty=Number(input.qty),i=Number(input.stock),stock=g.stocks[i];
  const log=(text:string)=>{g.log.unshift({text,time:Date.now()});g.log=g.log.slice(0,100)};
  const assertActive=()=>{if(!active)throw Error('Du bist nicht am Zug');if(g.turnEndsAt&&Date.now()>=g.turnEndsAt)throw Error('Zugzeit abgelaufen');if(g.eventDue)throw Error('Zuerst das Wirtschaftsevent auslösen');if(p.pendingPenalty)throw Error('Zuerst die Strafkarte abschliessen')};
  const startTimer=()=>{g.turnEndsAt=Date.now()+TURN_DURATION_MS};
  const nextTurn=(automatic=false)=>{const previous=g.players[g.turn];previous.drawn=false;if(g.deck===0){g.finished=true;g.turnEndsAt=undefined;log('Der Stapel ist leer. Das Spiel ist beendet.');return}g.turn=(g.turn+1)%g.players.length;if(g.turn===0){g.round++;if((g.round-1)%3===0)g.eventDue=true}if(!g.eventDue){drawFor(g.players[g.turn]);startTimer()}else g.turnEndsAt=undefined;log(automatic?`Zugzeit abgelaufen: ${previous.name}. Zugwechsel: ${g.players[g.turn].name}`:`Zugwechsel: ${g.players[g.turn].name}`)};
  const halt=()=>{if(g.stocks.some(s=>s.running)){g.stocks.forEach(s=>s.running=false);log('Kurse für die Aktion angehalten')}};
  const drawFor=(player:Player)=>{if(player.drawn||g.deck<=0)return;player.hand=[...(player.hand||[]),random(marketCards)];player.drawn=true;g.deck--;log(`${player.name} zieht eine Marktkarte · ${g.deck} verbleiben`)};
  const validateQty=(n:number,max=10000)=>{if(!Number.isInteger(n)||n<0||n>max)throw Error('Ungültige Stückzahl')};
  const availability=(j:number)=>(g.stocks[j].supply??g.total)-g.players.reduce((sum,x)=>sum+x.holdings[j],0);
  const buy=(j:number,n:number)=>{validateQty(n);const s=g.stocks[j];if(!s)throw Error('Firma wählen');const cost=money(n*s.price);if(n>availability(j))throw Error('Nicht genug Aktien am Markt');if(p.holdings[j]+n>Math.floor((s.supply??g.total)/2))throw Error('Maximal 50 % pro Firma');if(cost>p.cash)throw Error('Nicht genug Geld');if(n&&g.round<(p.buyBlockedUntil||0))throw Error(`Kaufsperre bis Runde ${p.buyBlockedUntil}`);p.cash=money(p.cash-cost);p.holdings[j]+=n;return cost};
  const sell=(j:number,n:number)=>{validateQty(n);const s=g.stocks[j];if(!s)throw Error('Firma wählen');if(n>p.holdings[j])throw Error('Nicht genug Aktien');const amount=money(n*s.price);p.cash=money(p.cash+amount);p.holdings[j]-=n;return amount};
  if(type==='start'){if(!host||g.started||g.players.length<2)throw Error('Mindestens zwei Spieler nötig');g.started=true;g.total=30+Math.max(0,g.players.length-4)*7;log('Das Spiel beginnt');drawFor(g.players[0]);startTimer();return}
  if(type==='draw'){
    assertActive();if(p.drawn||g.deck<=0)throw Error('Keine Karte verfügbar');
    drawFor(p);return;
  }
  if(type==='trade'){
    assertActive();if(!p.drawn)drawFor(p);if(!p.drawn)throw Error('Keine Karte verfügbar');if(!stock)throw Error('Firma wählen');validateQty(qty);if(qty<1)throw Error('Mindestens eine Aktie');
    const side=String(input.side);if(side!=='buy'&&side!=='sell')throw Error('Kauf oder Verkauf wählen');const amount=side==='buy'?buy(i,qty):sell(i,qty);p.trades=[...(p.trades||[]),{round:g.round}];
    halt();
    log(`${p.name} ${side==='buy'?'kauft':'verkauft'} ${qty} ${stock.symbol} zu $${stock.price.toFixed(2)} · $${amount.toFixed(2)}`);return;
  }
  if(type==='end'){
    assertActive();if(!p.drawn)drawFor(p);nextTurn();return;
  }
  if(type==='spin'){
    if(!host||!g.started||g.finished||!g.eventDue)throw Error('Spinner ist nur beim Pflicht-Event verfügbar');halt();
    // 6 grosse Felder à 52,5° und 2 kleine Felder à 22,5°.
    const r=Math.random()*360;let cursor=0,n=8;for(let j=1;j<=8;j++){cursor+=j<=6?52.5:22.5;if(r<cursor){n=j;break}}
    const event=eventData[n];g.stocks.forEach((s,j)=>{const raw=s.price*event.changes[j]/100;const delta=event.changes[j]<0?Math.min(raw,event.minimum[j]):Math.max(raw,event.minimum[j]);record(s,s.price+delta)});
    g.lastSpin=n;g.lastSpinAt=Date.now();g.eventDue=false;log(`Spinner ${n}: ${event.title}`);drawFor(g.players[g.turn]);startTimer();return;
  }
  if(type==='playCard'){
    assertActive();if(!p.drawn)drawFor(p);
    const card=String(input.card) as CardId;if(!marketCards.includes(card)||!(p.hand||[]).includes(card))throw Error('Karte nicht auf der Hand');if(!stock)throw Error('Firma wählen');validateQty(qty);
    if(card==='block-trade'){
      validateQty(qty,5);if(qty>p.holdings[i])throw Error('Nicht genug Aktien für den Block Trade');
      // Eine Karte bleibt auch bei 0 verkauften Aktien spielbar.
      const amount=sell(i,qty),received:string[]=[];
      for(let k=0;k<2;k++){const eligible=g.stocks.map((_,j)=>j).filter(j=>availability(j)>0&&p.holdings[j]<Math.floor((g.stocks[j].supply??g.total)/2));if(!eligible.length)break;const j=random(eligible);p.holdings[j]++;received.push(g.stocks[j].symbol)}
      if(qty)p.trades=[...(p.trades||[]),{round:g.round}];log(`${p.name} spielt Block Trade: ${qty} ${stock.symbol} verkauft für $${amount.toFixed(2)}, erhält ${received.join(' und ')||'keine verfügbaren Aktien'}`);
    }else if(card==='kurskorrektur'){
      const values=(stock.history?.length?stock.history:[stock.price]).slice(-3);const average=Math.round(values.reduce((a,b)=>a+b,0)/values.length);record(stock,average);log(`${p.name} korrigiert ${stock.symbol} auf $${average} (Durchschnitt aus ${values.length} Kurswerten)`);
    }else if(card==='kurssteigerung'){
      const newPrice=Math.max(.01,stock.price*1.05);const cost=money(qty*newPrice);if(qty>availability(i)||p.holdings[i]+qty>Math.floor((stock.supply??g.total)/2)||cost>p.cash||qty>0&&g.round<(p.buyBlockedUntil||0))throw Error('Kauf nach der Steigerung nicht möglich');
      record(stock,newPrice);buy(i,qty);if(qty)p.trades=[...(p.trades||[]),{round:g.round}];log(`${p.name} steigert ${stock.symbol} um 5 % und kauft ${qty} Aktien`);
    }else if(card==='panikverkauf'){
      if(qty>p.holdings[i])throw Error('Nicht genug Aktien');record(stock,stock.price*.95);sell(i,qty);if(qty)p.trades=[...(p.trades||[]),{round:g.round}];log(`${p.name} senkt ${stock.symbol} um 5 % und verkauft ${qty} Aktien`);
    }
    halt();const index=p.hand!.indexOf(card);p.hand!.splice(index,1);return;
  }
  if(type==='penalty'){
    if(!host||!g.started||g.finished)throw Error('Nur die Spielleitung kann Strafkarten auslösen');
    const target=g.players.find(x=>x.id===String(input.target));if(!target)throw Error('Spieler wählen');
    const card=(input.card==='random'?random(penaltyCards):String(input.card)) as CardId;if(!penaltyCards.includes(card))throw Error('Strafkarte wählen');
    if(card==='compliance'){
      if(target.pendingPenalty)throw Error('Eine Strafkarte ist bereits offen');target.pendingPenalty=card;log(`${target.name}: Compliance-Verstoss · drei Handkarten auswählen`);
    }else if(card==='liquiditaet'){
      target.buyBlockedUntil=Math.max(target.buyBlockedUntil||0,g.round+3);log(`${target.name}: Liquiditätsengpass · Kaufverbot in Runde ${g.round}–${target.buyBlockedUntil-1}`);
    }else{
      const count=(target.trades||[]).filter(t=>t.round>=g.round-1&&t.round<=g.round).length,amount=Math.max(100,count*100);target.cash=money(target.cash-amount);log(`${target.name}: Transaktionssteuer · ${count} Handel in 2 Runden, $${amount} bezahlt`);
    }return;
  }
  if(type==='discard'){
    if(p.pendingPenalty!=='compliance')throw Error('Keine offene Ablage');
    const hand=p.hand||[],indices=input.indices;
    if(!Array.isArray(indices)||indices.length!==Math.min(3,hand.length)||new Set(indices).size!==indices.length||indices.some(x=>!Number.isInteger(x)||x<0||x>=hand.length))throw Error(`Genau ${Math.min(3,hand.length)} Handkarten auswählen`);
    p.hand=hand.filter((_,j)=>!indices.includes(j));p.pendingPenalty=undefined;log(`${p.name} legt ${indices.length} Handkarten ab`);return;
  }
  if(type==='effect'){
    assertActive();if(!p.drawn)drawFor(p);
    const label=String(input.label||'Karteneffekt').trim().slice(0,100),change=Number(input.change);if(!Number.isFinite(change)||Math.abs(change)>100000)throw Error('Ungültiger Wert');
    if(input.effect==='cash'){const target=g.players.find(x=>x.id===String(input.target))||p;if(target.cash+change<0)throw Error('Geld kann nicht negativ werden');target.cash=money(target.cash+change);log(`${label}: ${target.name} ${change>=0?'+':''}$${change.toFixed(2)}`)}
    else{if(!stock)throw Error('Firma wählen');record(stock,input.effect==='percent'?stock.price*(1+change/100):stock.price+change);log(`${label}: ${stock.symbol} ${change>=0?'+':''}${change}${input.effect==='percent'?'%':' $'}`)}halt();return;
  }
  if(type==='setPrice'||type==='setPercent'){
    assertActive();if(!stock)throw Error('Firma wählen');const value=Number(input.value);
    if(!Number.isFinite(value)||type==='setPrice'&&value<=0||type==='setPercent'&&Math.abs(value)>1000)throw Error('Ungültiger Kurswert');
    halt();record(stock,type==='setPrice'?value:stock.price*(1+value/100));
    log(`${p.name} setzt ${stock.symbol} ${type==='setPrice'?'auf $'+stock.price.toFixed(2):'um '+value+' %'}`);return;
  }
  if(type==='adjustAvailability'){
    assertActive();if(!stock)throw Error('Firma wählen');const delta=Number(input.delta);if(delta!==1&&delta!==-1)throw Error('Ungültige Änderung');
    const next=(stock.supply??g.total)+delta,owned=g.players.reduce((sum,x)=>sum+x.holdings[i],0);
    if(next<owned||next<1||next>10000)throw Error('Marktbestand kann nicht weiter geändert werden');
    halt();stock.supply=next;log(`${p.name} ändert ${stock.symbol} Marktbestand auf ${next-owned}`);return;
  }
  if(type==='toggleStock'){
    if(!host&&!active)throw Error('Nur am eigenen Zug');if(!stock)throw Error('Firma wählen');
    stock.running=!stock.running;g.lastTick=Date.now();log(`${stock.symbol}: ${stock.running?'Kurs gestartet':'Kurs angehalten'}`);return;
  }
  if(type==='pause'){if(!host&&!active)throw Error('Nur am eigenen Zug');g.stocks.forEach(s=>s.running=false);log('Kurse angehalten');return}
  if(type==='resume'){if(!host&&!active)throw Error('Nur am eigenen Zug');g.stocks.forEach(s=>s.running=true);g.lastTick=Date.now();log('Kurse gestartet');return}
  if(type==='tick'){
    if(!g.started||g.finished)return;
    if(!g.eventDue&&!g.turnEndsAt){startTimer();return}
    if(!g.eventDue&&g.turnEndsAt&&Date.now()>=g.turnEndsAt){nextTurn(true);return}
    if(Date.now()-g.lastTick<1950||!g.stocks.some(s=>s.running))return;
    g.lastTick=Date.now();g.stocks.forEach((s,j)=>{if(!s.running)return;const available=Math.max(1,availability(j));const scarcity=Math.min(2,1+Math.log10(30/available));record(s,s.price*(1+(Math.random()*4-2)*scarcity/100))});return;
  }
  throw Error('Unbekannte Aktion');
}
