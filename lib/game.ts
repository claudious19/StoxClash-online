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
export type Player={id:string;token:string;name:string;cash:number;holdings:number[];drawn:boolean};
export type Game={pin:string;host:string;players:Player[];stocks:{symbol:string;name:string;price:number;previous:number;running:boolean}[]; round:number;turn:number; deck:number; started:boolean; finished:boolean; eventDue:boolean; total:number; lastTick:number; log:{text:string;time:number}[]};
export const money=(n:number)=>Math.round(n*100)/100;
export function fresh(pin:string,name:string,token:string,deck:number):Game {
  const prices=[95.5,145.75,68.3,520.4,105.2,950.6].sort(()=>Math.random()-.5);
  const id=crypto.randomUUID();
  return {pin,host:id,players:[{id,token,name,cash:700,holdings:[0,0,0,0,0,0],drawn:false}],stocks:companies.map(([symbol,name],i)=>({symbol,name,price:prices[i],previous:prices[i],running:true})),round:1,turn:0,deck,started:false,finished:false,eventDue:false,total:30,lastTick:Date.now(),log:[{text:`${name} hat das Spiel erstellt`,time:Date.now()}]};
}
export function publicGame(game:Game,token:string){
  const me=game.players.find(p=>p.token===token);
  if(!me)throw Error('Zugang ungültig');
  return {...game,players:game.players.map(({token:_,...p})=>p),host:game.host,me:me.id};
}
export function act(g:Game,token:string,input:Record<string,unknown>){
  const p=g.players.find(p=>p.token===token);if(!p)throw Error('Zugang ungültig');
  const host=p.id===g.host, active=g.started&&!g.finished&&g.players[g.turn]?.id===p.id;
  const type=String(input.type||'');
  const qty=Number(input.qty),i=Number(input.stock);
  const stock=g.stocks[i];
  const log=(text:string)=>{g.log.unshift({text,time:Date.now()});g.log=g.log.slice(0,80)};
  const assertActive=()=>{if(!active)throw Error('Du bist nicht am Zug');if(g.eventDue)throw Error('Zuerst das Wirtschaftsevent auslösen')};
  if(type==='join')throw Error('Ungültige Aktion');
  if(type==='start') {if(!host||g.started||g.players.length<2)throw Error('Mindestens zwei Spieler nötig');g.started=true;g.total=30+Math.max(0,g.players.length-4)*7;log('Das Spiel beginnt');return;}
  if(type==='draw'){assertActive();if(p.drawn||g.deck<=0)throw Error('Keine Karte verfügbar');p.drawn=true;g.deck--;log(`${p.name} zieht eine Karte · ${g.deck} verbleiben`);return;}
  if(type==='trade'){
    assertActive();if(!p.drawn)throw Error('Zuerst eine Karte ziehen');
    if(g.stocks.some(s=>s.running))throw Error('Vor dem Handel zuerst alle Kurse stoppen');
    if(!stock||!Number.isInteger(qty)||qty<1||qty>10000)throw Error('Ungültige Stückzahl');
    const buy=input.side==='buy',owned=g.players.reduce((sum,x)=>sum+x.holdings[i],0),cost=money(qty*stock.price);
    if(buy){if(qty>g.total-owned)throw Error('Nicht genug Aktien am Markt');if(cost>p.cash)throw Error('Nicht genug Geld');if(p.holdings[i]+qty>Math.floor(g.total/2))throw Error('Maximal 50 % pro Firma');p.cash=money(p.cash-cost);p.holdings[i]+=qty;}
    else {if(qty>p.holdings[i])throw Error('Nicht genug Aktien');p.cash=money(p.cash+cost);p.holdings[i]-=qty;}
    log(`${p.name} ${buy?'kauft':'verkauft'} ${qty} ${stock.symbol} zu $${stock.price.toFixed(2)} · $${cost.toFixed(2)}`);return;
  }
  if(type==='end'){
    assertActive();if(!p.drawn&&g.deck>0)throw Error('Karte ziehen ist Pflicht');
    p.drawn=false;
    if(g.deck===0){g.finished=true;log('Der Stapel ist leer. Das Spiel ist beendet.');return;}
    g.turn=(g.turn+1)%g.players.length;
    if(g.turn===0){g.round++;if((g.round-1)%3===0)g.eventDue=true;}
    log(`Zugwechsel: ${g.players[g.turn].name}`);return;
  }
  if(type==='event'){
    if(!host||!g.started||g.finished)throw Error('Nur die Spielleitung kann Ereignisse auslösen');
    if(g.stocks.some(s=>s.running))throw Error('Zuerst alle Kurse stoppen');
    const n=Number(input.event),event=eventData[n];if(!event)throw Error('Ereignis 1 bis 8 wählen');
    g.stocks.forEach((s,j)=>{s.previous=s.price;const raw=s.price*event.changes[j]/100;const delta=event.changes[j]<0?Math.min(raw,event.minimum[j]):Math.max(raw,event.minimum[j]);s.price=money(Math.max(.01,s.price+delta))});
    g.eventDue=false;log(`Wirtschaftsevent ${n}: ${event.title}`);return;
  }
  if(type==='effect'){
    assertActive();if(!p.drawn)throw Error('Zuerst eine Karte ziehen');
    if(g.stocks.some(s=>s.running))throw Error('Vor dem Karteneffekt zuerst alle Kurse stoppen');
    const label=String(input.label||'Karteneffekt').trim().slice(0,100);
    const change=Number(input.change);if(!Number.isFinite(change)||Math.abs(change)>100000)throw Error('Ungültiger Wert');
    if(input.effect==='cash') {const target=g.players.find(x=>x.id===String(input.target))||p;if(target.cash+change<0)throw Error('Geld kann nicht negativ werden');target.cash=money(target.cash+change);log(`${label}: ${target.name} ${change>=0?'+':''}$${change.toFixed(2)}`);}
    else {if(!stock)throw Error('Firma wählen');stock.previous=stock.price;stock.price=money(Math.max(.01,input.effect==='percent'?stock.price*(1+change/100):stock.price+change));log(`${label}: ${stock.symbol} ${change>=0?'+':''}${change}${input.effect==='percent'?'%':' $'}`);}
    return;
  }
  if(type==='pause'){if(!host&&!active)throw Error('Nur am eigenen Zug');g.stocks.forEach(s=>s.running=false);log('Kurse angehalten');return;}
  if(type==='resume'){if(!host&&!active)throw Error('Nur am eigenen Zug');g.stocks.forEach(s=>s.running=true);g.lastTick=Date.now();log('Kurse gestartet');return;}
  if(type==='tick'){
    if(!g.started||g.finished||g.eventDue||Date.now()-g.lastTick<1950)return;
    g.lastTick=Date.now();g.stocks.forEach((s,j)=>{if(!s.running)return;const owned=g.players.reduce((a,x)=>a+x.holdings[j],0),available=Math.max(1,g.total-owned);const scarcity=Math.min(2,1+Math.log10(g.total/available));s.previous=s.price;s.price=money(Math.max(.01,s.price*(1+(Math.random()*4-2)*scarcity/100)))});return;
  }
  throw Error('Unbekannte Aktion');
}
