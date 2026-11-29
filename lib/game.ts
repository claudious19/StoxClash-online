export const companies = [
  ['NVS','Novartis'],['GOOGL','Alphabet'],['MBG','Mercedes-Benz Group'],['RHM','Rheinmetall'],['NESN','Nestlé'],['NVDA','NVIDIA']
] as const;
export const eventData: Record<number,{title:string;description:string;changes:number[]; minimum:number[]}> = {
  1:{title:'Pharma-Skandal bei Novartis',description:'Ein schwerwiegender Medikamentenskandal bei Novartis wurde aufgedeckt.',changes:[-35,2,3,2,-5,4],minimum:[-15,1,1,1,-2,2]},
  2:{title:'Datenschutzskandal bei Alphabet',description:'Ein massiver Datenschutzverstoss bei Google wurde bekannt.',changes:[3,-30,2,3,2,-8],minimum:[1,-12,1,1,1,-3]},
  3:{title:'Emissionsskandal bei Mercedes-Benz',description:'Ein neuer Abgasskandal bei Mercedes-Benz wurde enthüllt.',changes:[2,3,-28,-5,2,4],minimum:[1,1,-10,-2,1,2]},
  4:{title:'Rüstungsexport-Stopp für Rheinmetall',description:'Die Bundesregierung stoppt alle Rüstungsexporte von Rheinmetall.',changes:[2,3,-3,-40,2,4],minimum:[1,1,-1,-20,1,2]},
  5:{title:'Lebensmittelskandal bei Nestlé',description:'Ein gravierender Lebensmittelskandal bei Nestlé wurde publik.',changes:[-3,3,2,3,-25,4],minimum:[-1,1,1,1,-10,2]},
  6:{title:'Chip-Design-Patentverlust bei NVIDIA',description:'NVIDIA verliert wichtige Chip-Design-Patente vor Gericht.',changes:[2,-5,3,2,2,-45],minimum:[1,-2,1,1,1,-25]},
  7:{title:'Weltweiter Wirtschaftsboom',description:'Ein unerwartet starker globaler Wirtschaftsaufschwung setzt ein.',changes:[20,25,22,18,15,30],minimum:[8,10,9,7,6,12]},
  8:{title:'Globaler Börsencrash',description:'Ein schwerer Börsencrash erfasst alle wichtigen Märkte weltweit.',changes:[-25,-30,-28,-22,-20,-35],minimum:[-10,-12,-11,-9,-8,-15]},
};
export type CardCategory='Markt'|'Aktion'|'Bonus'|'Ereignis'|'Dual'|'Strafe';
export type CardId='block-trade'|'kurskorrektur'|'kurssteigerung'|'panikverkauf'|'compliance'|'liquiditaet'|'steuer'|'bullenmarkt'|'baerenmarkt'|'margin-call'|'grossmutter'|'zinsentscheid'|'luxusuhr'|'skandal'|'insider'|'stop-loss'|'liquiditaetsspritze'|'preisanker'|'kartenverzicht'|'cashback'|'stiller-teilhaber'|'dividendenwelle'|'buyback-bonus'|'anreiz-audit'|'hedge-hebel';
export type CardInfo={title:string;category:CardCategory;image:string;description:string;choices?:readonly {id:string;label:string}[];needsStock?:boolean;needsTarget?:boolean};
export const cardData:Record<CardId,CardInfo>={
  'block-trade':{title:'Block Trade',category:'Markt',image:'Block Trade',description:'Verkaufe bis zu 5 Aktien einer Firma. Erhalte 2 zufällige Aktien.',needsStock:true},'kurskorrektur':{title:'Kurskorrektur',category:'Markt',image:'Kurskorrektur',description:'Setze den Kurs einer Firma auf den Durchschnitt der letzten drei Kurswerte.',needsStock:true},'kurssteigerung':{title:'Kurssteigerung',category:'Markt',image:'Kurssteigerung',description:'Erhöhe den Kurs einer Firma um 5 % und kaufe danach Aktien.',needsStock:true},'panikverkauf':{title:'Panikverkauf',category:'Markt',image:'Panikverkauf',description:'Senke den Kurs einer Firma um 5 % und verkaufe danach Aktien.',needsStock:true},
  'bullenmarkt':{title:'Bullenmarkt',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Bullenmarkt.jpg',description:'Erhöhe alle Kurse um 10 %.'},'baerenmarkt':{title:'Bärenmarkt',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Bärenmarkt.jpg',description:'Senke alle Kurse um 10 %.'},'margin-call':{title:'Margin Call',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Margin_Call.jpg',description:'Lege eine Handkarte ab oder zahle $800.',choices:[{id:'discard',label:'Karte ablegen'},{id:'pay',label:'$800 zahlen'}]},'grossmutter':{title:'Grossmutter schenkt Portfolio',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Grossmutter_schenkt_Portfolio.jpg',description:'Erhalte 2 zufällige Aktien.'},'zinsentscheid':{title:'Zinsentscheid',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Zinsentscheid.jpg',description:'Alle Kurse sinken um 5 %. Du erhältst $500.'},'luxusuhr':{title:'Luxusuhr gekauft',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Luxusuhr_gekauft.jpg',description:'Zahle $4’000.'},'skandal':{title:'Skandal',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Skandal.jpg',description:'Wähle eine Firma. Deren Kurs sinkt um 20 %.',needsStock:true},
  'insider':{title:'Insider-Gerücht',category:'Aktion',image:'Modern/Modern_Action/Action_Modern_Insider-Gerücht.jpg',description:'Sieh die obersten 3 Karten des Nachziehstapels und ordne sie neu.'},'stop-loss':{title:'Stop-Loss',category:'Aktion',image:'Modern/Modern_Action/Action_Modern_Stop-Loss.jpg',description:'Dein nächster Geld- oder Depotverlust wird automatisch ausgeglichen.'},'liquiditaetsspritze':{title:'Liquiditätsspritze',category:'Aktion',image:'Modern/Modern_Action/Action_Modern_Liquiditätsspritze.jpg',description:'Erhalte $1’000 Sofortkapital.'},'preisanker':{title:'Preisanker',category:'Aktion',image:'Modern/Modern_Action/Action_Modern_Preisanker.jpg',description:'Deine nächste Order in diesem Zug erhält 10 % Preisvorteil, maximal $1’000.'},'kartenverzicht':{title:'Kartenverzicht',category:'Aktion',image:'Modern/Modern_Action/Action_Modern_Kartenverzicht.jpg',description:'Alle anderen Spieler legen eine zufällige Handkarte ab.'},
  'cashback':{title:'Cashback',category:'Bonus',image:'Modern/Modern_Bonus/Bonus_Modern_Cashback.jpg',description:'Erhalte $300 pro ausgespielte Karte dieser Runde, maximal $1’800. Diese Karte zählt mit.'},'stiller-teilhaber':{title:'Stiller Teilhaber',category:'Bonus',image:'Modern/Modern_Bonus/Bonus_Modern_Stiller-Teilhaber.jpg',description:'Nimm $500 vom Spieler mit dem meisten Kapital.'},'dividendenwelle':{title:'Dividendenwelle',category:'Bonus',image:'Modern/Modern_Bonus/Bonus_Modern_Bonus_Dividendenwelle.jpg',description:'Erhalte $100 pro Aktie, die du besitzt.'},
  'buyback-bonus':{title:'Buyback oder Bonus',category:'Dual',image:'Modern/Modern_Dual/Dual_Modern_Buyback_oder_Bonus.jpg',description:'Wähle einen von zwei Effekten.',choices:[{id:'buyback',label:'Buyback: +10 % auf eine eigene Firma'},{id:'bonus',label:'Bonus: Ziehe 2 Karten'}],needsStock:true},'anreiz-audit':{title:'Anreiz oder Audit',category:'Dual',image:'Modern/Modern_Dual/Dual_Modern_Anreiz_oder_Audit.jpg',description:'Wähle einen von zwei Effekten.',choices:[{id:'anreiz',label:'Anreiz: Erhalte $800'},{id:'audit',label:'Audit: Spieler legt 1 Karte ab'}],needsTarget:true},'hedge-hebel':{title:'Hedge oder Hebel',category:'Dual',image:'Modern/Modern_Dual/Dual_Modern_Hedge_oder_Hebel.jpg',description:'Wähle einen von zwei Effekten.',choices:[{id:'hedge',label:'Hedge: Schutz vor dem nächsten Ereignis mit Geldverlust'},{id:'hebel',label:'Hebel: +$1’000, am Rundenende −$500'}]},
  'compliance':{title:'Compliance-Verstoss',category:'Strafe',image:'Compliance-Verstoss',description:'Lege 3 Handkarten deiner Wahl ab.'},'liquiditaet':{title:'Liquiditätsengpass',category:'Strafe',image:'Liquiditätsengpass',description:'Du darfst die nächsten 3 Runden keine Aktien kaufen.'},'steuer':{title:'Transaktionssteuer',category:'Strafe',image:'Transaktionssteuer',description:'Zahle $100 pro Handel der letzten 2 Runden, mindestens $100.'}
};
export const marketCards:CardId[]=['block-trade','kurskorrektur','kurssteigerung','panikverkauf'];
export const actionCards:CardId[]=['insider','stop-loss','liquiditaetsspritze','preisanker','kartenverzicht'];
export const bonusCards:CardId[]=['cashback','stiller-teilhaber','dividendenwelle'];
export const eventCards:CardId[]=['bullenmarkt','baerenmarkt','margin-call','grossmutter','zinsentscheid','luxusuhr','skandal'];
export const dualCards:CardId[]=['buyback-bonus','anreiz-audit','hedge-hebel'];
export const drawCards:CardId[]=[...marketCards,...actionCards,...bonusCards,...eventCards,...dualCards];
export const penaltyCards:CardId[]=['compliance','liquiditaet','steuer'];
export type Player={id:string;token:string;name:string;cash:number;holdings:number[];drawn:boolean;hand?:CardId[];buyBlockedUntil?:number;trades?:{round:number}[];pendingPenalty?:CardId;cardPlays?:{round:number}[];nextOrderBonus?:boolean;hedge?:boolean;stopLoss?:boolean;hebelDebt?:number;purchaseShares?:number[];purchaseCost?:number[]};
export type Stock={symbol:string;name:string;price:number;previous:number;running:boolean;history?:number[];supply?:number};
export const TURN_DURATION_MS=60_000;
export const EVENT_CHANCE_PER_TURN=.2;
export type Game={pin:string;host:string;players:Player[];stocks:Stock[];round:number;turn:number;deck:number;drawPile?:CardId[];pendingInsider?:{playerId:string;cards:CardId[]};started:boolean;finished:boolean;cancelled?:boolean;winnerIds?:string[];finishedAt?:number;eventDue:boolean;total:number;lastTick:number;turnEndsAt?:number;lastSpin?:number;lastSpinAt?:number;lastCardPlay?:{card:CardId;player:string;playerId:string;choice?:string;auto?:boolean;time:number};lastPenalty?:{card:CardId;player:string;playerId:string;reason?:string;time:number};pendingEvent?:{card:CardId;playerId:string;drawsRemaining:number};pendingMarket?:{card:CardId;playerId:string;drawsRemaining:number};pause?:{reason:'penalty'|'event'|'market'|'insider';playerId:string;remainingTurnMs?:number;running:boolean[]};log:{text:string;time:number}[]};
export type ShareMarket={stocks:Pick<Stock,'supply'>[];total:number;players:{holdings:number[]}[]};
export const money=(n:number)=>Math.round(n*100)/100;
export const availableShares=(market:ShareMarket,stockIndex:number)=>{
  const supply=market.stocks[stockIndex]?.supply??market.total;
  const held=market.players.reduce((sum,player)=>sum+Math.max(0,Number(player.holdings[stockIndex])||0),0);
  return Math.max(0,supply-held);
};
export function effectTextForViewer(text:string,playerName:string,isActor:boolean){
  if(isActor)return text;
  const possessive=`${playerName}s`;
  return text
    .replace(/\bDeine\b/g,`${possessive} eigene`)
    .replace(/\bdeine\b/g,`${possessive} eigenen`)
    .replace(/\bDein\b/g,possessive)
    .replace(/\bdein\b/g,possessive)
    .replace(/\bDu\b/g,playerName)
    .replace(/\bdu\b/g,playerName);
}
export const buyCost=(qty:number,price:number,bonus=false)=>{const gross=money(qty*price);return money(gross-(bonus?Math.min(1000,gross*.1):0))};
export function maxBuyableShares(cash:number,price:number,available:number,bonus=false){
  if(!Number.isFinite(cash)||!Number.isFinite(price)||price<=0||!Number.isFinite(available))return 0;
  let low=0,high=Math.max(0,Math.min(10000,Math.floor(available)));
  while(low<high){const middle=Math.ceil((low+high)/2);if(buyCost(middle,price,bonus)<=cash)low=middle;else high=middle-1}
  return low;
}
const random=<T,>(list:T[])=>list[Math.floor(Math.random()*list.length)];
export const selectEconomicEvent=()=>{const point=Math.random()*360;let edge=0;for(let number=1;number<=8;number++){edge+=number<=6?52.5:22.5;if(point<edge)return number}return 8};
function protectLosses(game:Game,event:boolean,run:()=>void){
  const before=game.players.map(player=>({player,cash:player.cash,holdings:[...player.holdings],prices:game.stocks.map(stock=>stock.price),stopLoss:player.stopLoss,hedge:player.hedge}));
  run();
  for(const state of before){
    const {player}=state;
    const loss=money(Math.max(0,state.cash-player.cash)+state.holdings.reduce((sum,shares,index)=>sum+Math.max(0,shares*state.prices[index]-player.holdings[index]*game.stocks[index].price),0));
    if(loss<=0)continue;
    const protection=event&&state.hedge?'Hedge':state.stopLoss?'Stop-Loss':undefined;
    if(!protection)continue;
    if(protection==='Hedge')player.hedge=false;else player.stopLoss=false;
    player.cash=money(player.cash+loss);
    game.log.unshift({text:`${player.name}: ${protection} gleicht ${loss.toFixed(2)} Verlust aus`,time:Date.now()});
  }
}
const record=(s:Stock,price:number)=>{s.previous=s.price;s.price=Math.max(.01,price);s.history=[...(s.history?.length?s.history:[s.previous]),s.price].slice(-30)};
export function fresh(pin:string,name:string,token:string,deck:number):Game {
  const prices=[95.5,145.75,68.3,520.4,105.2,950.6];for(let j=prices.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[prices[j],prices[k]]=[prices[k],prices[j]]}
  const id=crypto.randomUUID();
  return {pin,host:id,players:[{id,token,name,cash:700,holdings:[0,0,0,0,0,0],drawn:false,hand:[],trades:[],purchaseShares:[0,0,0,0,0,0],purchaseCost:[0,0,0,0,0,0]}],stocks:companies.map(([symbol,name],i)=>({symbol,name,price:prices[i],previous:prices[i],running:true,history:[prices[i]]})),round:1,turn:0,deck,started:false,finished:false,eventDue:false,total:30,lastTick:Date.now(),log:[{text:`${name} hat das Spiel erstellt`,time:Date.now()}]};
}
export function publicGame(game:Game,token:string){
  const me=game.players.find(p=>p.token===token);if(!me)throw Error('Zugang ungültig');
  const {drawPile:_,pendingInsider,...visible}=game;
  return {...visible,lastCardPlay:visible.lastCardPlay&&cardData[visible.lastCardPlay.card]?visible.lastCardPlay:undefined,pendingInsider:pendingInsider?{playerId:pendingInsider.playerId,cards:pendingInsider.playerId===me.id?pendingInsider.cards:[]}:undefined,players:game.players.map(({token:_,...p})=>({...p,hand:p.id===me.id?(p.hand||[]).filter(card=>drawCards.includes(card)):undefined})),me:me.id};
}
export function act(g:Game,token:string,input:Record<string,unknown>){
  // Alte Partien behalten ihre gültigen Karten und erhalten einen festen Nachziehstapel.
  for(const player of g.players)player.hand=(player.hand||[]).filter(card=>drawCards.includes(card));
  if(!g.drawPile||g.drawPile.length!==g.deck||g.drawPile.some(card=>!drawCards.includes(card)))g.drawPile=Array.from({length:g.deck},()=>random(drawCards));

  const p=g.players.find(p=>p.token===token);if(!p)throw Error('Zugang ungültig');
  const host=p.id===g.host, active=g.started&&!g.finished&&g.players[g.turn]?.id===p.id;
  const type=String(input.type||''),qty=Number(input.qty),i=Number(input.stock),stock=g.stocks[i];
  const log=(text:string)=>{g.log.unshift({text,time:Date.now()});g.log=g.log.slice(0,100)};
  const assertActive=()=>{if(!active)throw Error('Du bist nicht am Zug');if(g.pause)throw Error('Das Spiel ist pausiert');if(g.turnEndsAt&&Date.now()>=g.turnEndsAt)throw Error('Zugzeit abgelaufen');if(g.eventDue)throw Error('Zuerst das Wirtschaftsevent auslösen');if(p.pendingPenalty)throw Error('Zuerst die Strafkarte abschliessen')};
  const startTimer=()=>{if(!g.pause)g.turnEndsAt=Date.now()+TURN_DURATION_MS};
  const resumeMarket=()=>{g.stocks.forEach(s=>s.running=true);g.lastTick=Date.now()};
  const finishGame=()=>{for(const player of g.players)if(player.hebelDebt){player.cash=money(player.cash-player.hebelDebt);log(`${player.name} zahlt $${player.hebelDebt} für Hebel`);player.hebelDebt=undefined}const highest=Math.max(...g.players.map(player=>player.cash));g.winnerIds=g.players.filter(player=>player.cash===highest).map(player=>player.id);g.finished=true;g.finishedAt=Date.now();g.turnEndsAt=undefined;g.stocks.forEach(stock=>stock.running=false);log(`Stapel leer · ${g.players.filter(player=>g.winnerIds!.includes(player.id)).map(player=>player.name).join(' und ')} gewinnt mit $${highest.toFixed(2)} Liquidität`)};
  const nextTurn=(automatic=false)=>{const previous=g.players[g.turn];previous.drawn=false;previous.nextOrderBonus=false;if(g.deck===0){finishGame();return}g.turn=(g.turn+1)%g.players.length;if(g.turn===0){for(const player of g.players)if(player.hebelDebt){player.cash=money(player.cash-player.hebelDebt);log(`${player.name} zahlt ${player.hebelDebt} für Hebel am Rundenende`);player.hebelDebt=undefined}g.round++;}if(Math.random()<EVENT_CHANCE_PER_TURN)applyEconomicEvent();resumeMarket();drawFor(g.players[g.turn]);startTimer();log(automatic?`Zugzeit abgelaufen: ${previous.name}. Zugwechsel: ${g.players[g.turn].name}`:`Zugwechsel: ${g.players[g.turn].name}`)};
  const halt=()=>{if(g.stocks.some(s=>s.running)){g.stocks.forEach(s=>s.running=false);log('Kurse für die Aktion angehalten')}};
  const drawFor=(player:Player,count=1)=>{for(let draw=0;draw<count&&g.deck>0;draw++){const card=g.drawPile!.shift()!;g.deck=g.drawPile!.length;if(eventCards.includes(card)){player.drawn=true;if(activateEventCard(player,card,count-draw-1))return}else player.hand=[...(player.hand||[]),card]}player.drawn=true;log(`${player.name} zieht ${count===1?'eine Karte':count+' Karten'} · ${g.deck} verbleiben`)};
  const applyEconomicEvent=()=>protectLosses(g,true,()=>{halt();const n=selectEconomicEvent(),event=eventData[n];g.stocks.forEach((s,j)=>{const raw=s.price*event.changes[j]/100;const delta=event.changes[j]<0?Math.min(raw,event.minimum[j]):Math.max(raw,event.minimum[j]);record(s,s.price+delta)});g.lastSpin=n;g.lastSpinAt=Date.now();g.eventDue=false;log(`Wirtschaftsevent ${n}: ${event.title}`)});
  const validateQty=(n:number,max=10000)=>{if(!Number.isInteger(n)||n<0||n>max)throw Error('Ungültige Stückzahl')};
  const availability=(j:number)=>availableShares(g,j);
  const pauseGame=(reason:'penalty'|'event'|'insider',player:Player)=>{if(g.pause)return;g.pause={reason,playerId:player.id,remainingTurnMs:g.turnEndsAt===undefined?undefined:Math.max(0,g.turnEndsAt-Date.now()),running:g.stocks.map(stock=>stock.running)};g.turnEndsAt=undefined;g.stocks.forEach(stock=>stock.running=false);log(`Spiel pausiert: ${player.name} muss ${reason==='penalty'?'die Strafkarte abschliessen':reason==='insider'?'den Nachziehstapel ordnen':'die Ereigniskarte entscheiden'}`)};
  const resumeGame=()=>{const pause=g.pause;if(!pause)return;g.pause=undefined;g.stocks.forEach((stock,index)=>stock.running=Boolean(pause.running[index]));g.lastTick=Date.now();g.turnEndsAt=Date.now()+(pause.remainingTurnMs===undefined?TURN_DURATION_MS:pause.remainingTurnMs);log('Spiel fortgesetzt')};
  const applyPenalty=(target:Player,card:CardId,reason?:string)=>{
    const announcement=`${target.name} wurde mit ${cardData[card].title} bestraft${reason?` · ${reason}`:''}`;
    g.lastPenalty={card,player:target.name,playerId:target.id,reason,time:Date.now()};
    log(`STRAFAKTION · Spieler: ${target.name} · Strafe: ${cardData[card].title} · Grund: ${reason||'Regelverstoss'}`);
    if(target.pendingPenalty)throw Error('Eine Strafkarte ist bereits offen');
    target.pendingPenalty=card;
    pauseGame('penalty',target);
    if(card==='compliance'){
      log(`${announcement} · drei Handkarten auswählen`);
    }else if(card==='liquiditaet'){
      target.buyBlockedUntil=Math.max(target.buyBlockedUntil||0,g.round+3);
      log(`${announcement} · Kaufverbot in Runde ${g.round}–${target.buyBlockedUntil-1}`);
    }else{
      const count=(target.trades||[]).filter(t=>t.round>=g.round-1&&t.round<=g.round).length,amount=Math.max(100,count*100);
      protectLosses(g,false,()=>{target.cash=money(target.cash-amount)});
      log(`${announcement} · ${count} Handel in 2 Runden, $${amount} bezahlt`);
    }
  };
  const grantShare=(target:Player,j:number,reason:string)=>{const supply=g.stocks[j].supply??g.total,wasOver=target.holdings[j]>supply/2;target.holdings[j]++;if(!target.pendingPenalty&&!wasOver&&target.holdings[j]>supply/2)applyPenalty(target,random(penaltyCards),`Mehr als 50 % aller ${g.stocks[j].symbol}-Aktien im Depot (${target.holdings[j]}/${supply}) · ${reason}`)};
  const buy=(j:number,n:number)=>{validateQty(n);const s=g.stocks[j];if(!s)throw Error('Firma wählen');const availableBefore=availability(j),cost=buyCost(n,s.price,p.nextOrderBonus),wasOver=p.holdings[j]>(s.supply??g.total)/2;if(n>availableBefore)throw Error('Nicht genug Aktien am Markt');if(cost>p.cash)throw Error('Nicht genug Geld');if(n&&g.round<(p.buyBlockedUntil||0))throw Error(`Kaufsperre bis Runde ${p.buyBlockedUntil}`);p.cash=money(p.cash-cost);p.holdings[j]+=n;p.purchaseShares=[...(p.purchaseShares||[0,0,0,0,0,0])];p.purchaseCost=[...(p.purchaseCost||[0,0,0,0,0,0])];p.purchaseShares[j]+=n;p.purchaseCost[j]=money(p.purchaseCost[j]+cost);p.nextOrderBonus=false;if(!wasOver&&p.holdings[j]>(s.supply??g.total)/2)applyPenalty(p,random(penaltyCards),`Mehr als 50 % aller ${s.symbol}-Aktien im Depot (${p.holdings[j]}/${s.supply??g.total})`);return cost};
  const sell=(j:number,n:number)=>{validateQty(n);const s=g.stocks[j];if(!s)throw Error('Firma wählen');if(n>p.holdings[j])throw Error('Nicht genug Aktien');const gross=money(n*s.price),amount=money(gross+(p.nextOrderBonus?Math.min(1000,gross*.1):0));p.cash=money(p.cash+amount);p.holdings[j]-=n;p.nextOrderBonus=false;return amount};
  const applyAutomaticEvent=(player:Player,card:CardId)=>protectLosses(g,true,()=>{
    if(card==='bullenmarkt')g.stocks.forEach(s=>record(s,s.price*1.1));
    else if(card==='baerenmarkt')g.stocks.forEach(s=>record(s,s.price*.9));
    else if(card==='grossmutter'){for(let k=0;k<2;k++){const eligible=g.stocks.map((_,j)=>j).filter(j=>availability(j)>0);if(eligible.length)grantShare(player,random(eligible),'Grossmutter schenkt Portfolio')}}
    else if(card==='zinsentscheid'){g.stocks.forEach(s=>record(s,s.price*.95));player.cash=money(player.cash+500)}
    else if(card==='luxusuhr')player.cash=money(player.cash-4000);
    else throw Error('Ungültige automatische Ereigniskarte');
  });
  const activateEventCard=(player:Player,card:CardId,drawsRemaining=0)=>{
    if(!eventCards.includes(card))throw Error('Ungültige Ereigniskarte');
    g.lastCardPlay={card,player:player.name,playerId:player.id,auto:true,time:Date.now()};
    if(card==='skandal'||(card==='margin-call'&&!player.hedge&&!player.stopLoss)){g.pendingEvent={card,playerId:player.id,drawsRemaining};pauseGame('event',player);log(`${player.name} zieht ${cardData[card].title} · Entscheidung erforderlich`);return true}
    if(card==='margin-call'&&(player.hedge||player.stopLoss)){protectLosses(g,true,()=>{player.cash=money(player.cash-800)});log(`${player.name} zieht ${cardData[card].title} · Verlust verhindert`);return false}
    applyAutomaticEvent(player,card);log(`${player.name} zieht ${cardData[card].title} · automatisch ausgelöst`);return Boolean(g.pause);
  };
  const migrateLegacyMarket=()=>{if(g.pause?.reason!=='market'||!g.pendingMarket)return false;const pending=g.pendingMarket,owner=g.players.find(player=>player.id===pending.playerId);if(owner)owner.hand=[...(owner.hand||[]),pending.card];g.pendingMarket=undefined;resumeGame();log(`Alte Marktkarte ${cardData[pending.card].title} liegt jetzt in ${owner?.name||'der'} Hand`);return true};
  const migratedLegacyMarket=migrateLegacyMarket();
  if(migratedLegacyMarket&&type==='resolveMarket')return;
  const migrateLegacyHandEvent=()=>{if(!active||g.pause)return false;const card=(p.hand||[]).find(item=>eventCards.includes(item));if(!card)return false;p.hand!.splice(p.hand!.indexOf(card),1);activateEventCard(p,card);log(`Alte Ereigniskarte ${cardData[card].title} automatisch ausgelöst`);return true};
  if(type!=='leave'&&migrateLegacyHandEvent())return;
  if(type==='resolveInsider'){
    const pending=g.pendingInsider,order=input.order;
    if(!pending||pending.playerId!==p.id||g.pause?.reason!=='insider')throw Error('Keine offene Kartenreihenfolge');
    if(!Array.isArray(order)||order.length!==pending.cards.length||new Set(order).size!==order.length||order.some(index=>!Number.isInteger(index)||index<0||index>=pending.cards.length))throw Error('Jede Karte genau einmal einordnen');
    g.drawPile!.splice(0,pending.cards.length,...order.map(index=>pending.cards[index]));g.pendingInsider=undefined;resumeGame();log(`${p.name} ordnet die nächsten ${order.length} Karten neu`);return;
  }
  if(type==='resolveEvent'){

    const pending=g.pendingEvent;if(!pending||pending.playerId!==p.id||g.pause?.reason!=='event')throw Error('Keine offene Ereigniskarte');if(!eventCards.includes(pending.card))throw Error('Ungültige Ereigniskarte');
    const choice=String(input.choice||''),discardIndex=Number(input.discardIndex);
    if(pending.card==='skandal'){if(!stock)throw Error('Firma wählen');protectLosses(g,true,()=>record(stock,stock.price*.8))}
    else if(pending.card==='margin-call'){if(choice==='discard'){const hand=p.hand||[];if(!Number.isInteger(discardIndex)||discardIndex<0||discardIndex>=hand.length)throw Error('Handkarte auswählen');hand.splice(discardIndex,1)}else if(choice==='pay')protectLosses(g,true,()=>{p.cash=money(p.cash-800)});else throw Error('Option wählen')}
    else throw Error('Diese Ereigniskarte benötigt keine Auswahl');
    const card=pending.card,remaining=pending.drawsRemaining;g.pendingEvent=undefined;resumeGame();g.lastCardPlay={card,player:p.name,playerId:p.id,choice:choice||undefined,auto:true,time:Date.now()};log(`${p.name} entscheidet ${cardData[card].title}${card==='skandal'?` · ${stock?.symbol}`:` · ${choice==='pay'?'$800 bezahlt':'Handkarte abgelegt'}`}`);if(remaining&&!g.pause)drawFor(p,remaining);return;
  }
  if(type==='leave'){
    const oldTurn=g.turn,index=g.players.findIndex(player=>player.id===p.id);
    if(g.pause?.playerId===p.id){g.pause=undefined;g.pendingEvent=undefined;g.pendingMarket=undefined;g.pendingInsider=undefined;g.turnEndsAt=undefined;g.stocks.forEach(stock=>stock.running=false);log(`Offene Entscheidung von ${p.name} entfällt durch Austritt`)}
    g.players.splice(index,1);log(`${p.name} hat das Spiel verlassen`);
    if(g.players.length<=1){g.finished=true;g.cancelled=true;g.winnerIds=[];g.finishedAt=Date.now();g.turnEndsAt=undefined;g.stocks.forEach(s=>s.running=false);log('Spiel abgebrochen: weniger als zwei Spieler verbleiben');return}
    if(host)g.host=g.players[0].id;
    g.turn=index<oldTurn?oldTurn-1:index===oldTurn?oldTurn%g.players.length:oldTurn;
    if(g.started&&!g.finished&&index===oldTurn){if(g.deck===0)finishGame();else{const next=g.players[g.turn];if(!next.drawn)drawFor(next);startTimer();log(`${next.name} ist jetzt am Zug`)}}
    return;
  }
  if(type==='start'){if(!host||g.started||g.players.length<2)throw Error('Mindestens zwei Spieler nötig');g.started=true;g.total=30+Math.max(0,g.players.length-4)*7;resumeMarket();log('Das Spiel beginnt');drawFor(g.players[0]);startTimer();return}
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
  if(type==='sellAll'){
    assertActive();if(!p.drawn)drawFor(p);if(!p.holdings.some(count=>count>0))throw Error('Dein Depot enthält keine Aktien');
    let total=0,shares=0;for(let j=0;j<g.stocks.length;j++){const count=p.holdings[j];if(count<=0)continue;total=money(total+sell(j,count));shares+=count;p.trades=[...(p.trades||[]),{round:g.round}]}
    halt();log(`${p.name} verkauft das gesamte Depot: ${shares} Aktien für $${total.toFixed(2)}`);return;
  }
  if(type==='end'){
    assertActive();if(!p.drawn)drawFor(p);nextTurn();return;
  }
  if(type==='playCard'){
    assertActive();if(!p.drawn)drawFor(p);const card=String(input.card) as CardId,choice=String(input.choice||''),target=g.players.find(x=>x.id===String(input.target));
    if(!drawCards.includes(card)||!(p.hand||[]).includes(card))throw Error('Karte nicht auf der Hand');
    if(eventCards.includes(card)){p.hand!.splice(p.hand!.indexOf(card),1);activateEventCard(p,card);return}
    const data=cardData[card];
    if(data.category==='Dual'&&(!data.choices?.some(option=>option.id===choice)))throw Error('Bei Dualkarten genau einen Effekt wählen');
    const needsStock=data.needsStock&&!(card==='buyback-bonus'&&choice==='bonus');
    const needsTarget=data.needsTarget&&!(card==='anreiz-audit'&&choice==='anreiz');
    if(needsStock&&!stock)throw Error('Firma wählen');if(needsTarget&&!target)throw Error('Spieler wählen');validateQty(qty);
    if(card==='block-trade'){validateQty(qty,5);if(qty>p.holdings[i])throw Error('Nicht genug Aktien für den Block Trade');sell(i,qty);for(let k=0;k<2;k++){const eligible=g.stocks.map((_,j)=>j).filter(j=>availability(j)>0);if(!eligible.length)break;grantShare(p,random(eligible),'Block Trade')}}
    else if(card==='kurskorrektur'){const values=(stock.history?.length?stock.history:[stock.price]).slice(-3),average=Math.round(values.reduce((a,b)=>a+b,0)/values.length);protectLosses(g,false,()=>record(stock,average))}
    else if(card==='kurssteigerung'){record(stock,stock.price*1.05);if(qty)buy(i,qty)}
    else if(card==='panikverkauf'){protectLosses(g,false,()=>record(stock,stock.price*.95));if(qty)sell(i,qty)}
    else if(card==='bullenmarkt')g.stocks.forEach(s=>record(s,s.price*1.1));
    else if(card==='baerenmarkt')g.stocks.forEach(s=>record(s,s.price*.9));
    else if(card==='margin-call'){if(p.hedge)p.hedge=false;else if(choice==='discard'){const other=(p.hand||[]).find(x=>x!==card);if(!other)throw Error('Keine weitere Karte zum Ablegen');p.hand!.splice(p.hand!.indexOf(other),1)}else if(choice==='pay')p.cash=money(p.cash-800);else throw Error('Option wählen')}
    else if(card==='grossmutter'){for(let k=0;k<2;k++){const eligible=g.stocks.map((_,j)=>j).filter(j=>availability(j)>0);if(eligible.length)grantShare(p,random(eligible),'Grossmutter schenkt Portfolio')}}
    else if(card==='zinsentscheid'){g.stocks.forEach(s=>record(s,s.price*.95));p.cash=money(p.cash+500)}
    else if(card==='luxusuhr'){if(p.hedge)p.hedge=false;else p.cash=money(p.cash-4000)}
    else if(card==='skandal')record(stock,stock.price*.8);
    else if(card==='insider'){const cards=g.drawPile!.slice(0,3);if(cards.length){g.pendingInsider={playerId:p.id,cards};pauseGame('insider',p)}}
    else if(card==='stop-loss')p.stopLoss=true;
    else if(card==='liquiditaetsspritze')p.cash=money(p.cash+1000);
    else if(card==='preisanker')p.nextOrderBonus=true;
    else if(card==='kartenverzicht')g.players.filter(x=>x.id!==p.id).forEach(x=>{if(x.hand?.length)x.hand.splice(Math.floor(Math.random()*x.hand.length),1)});
    else if(card==='cashback'){const count=(p.cardPlays||[]).filter(x=>x.round===g.round).length;p.cash=money(p.cash+Math.min(1800,(count+1)*300))}
    else if(card==='stiller-teilhaber'){const richest=[...g.players].filter(x=>x.id!==p.id).sort((a,b)=>b.cash-a.cash)[0];if(richest){const amount=500;protectLosses(g,false,()=>{richest.cash=money(richest.cash-amount)});p.cash=money(p.cash+amount)}}
    else if(card==='dividendenwelle')p.cash=money(p.cash+p.holdings.reduce((sum,value)=>sum+Math.max(0,value),0)*100);
    else if(card==='buyback-bonus'){if(choice==='buyback'){if(p.holdings[i]<=0)throw Error('Du besitzt keine Aktie dieser Firma');record(stock,stock.price*1.1)}else if(choice==='bonus')drawFor(p,2);else throw Error('Option wählen')}
    else if(card==='anreiz-audit'){if(choice==='anreiz')p.cash=money(p.cash+800);else if(choice==='audit'){if(target?.hand?.length)target.hand.splice(Math.floor(Math.random()*target.hand.length),1)}else throw Error('Option wählen')}
    else if(card==='hedge-hebel'){if(choice==='hedge')p.hedge=true;else if(choice==='hebel'){p.cash=money(p.cash+1000);p.hebelDebt=(p.hebelDebt||0)+500}else throw Error('Option wählen')}
    halt();const index=p.hand!.indexOf(card);p.hand!.splice(index,1);p.cardPlays=[...(p.cardPlays||[]),{round:g.round}];g.lastCardPlay={card,player:p.name,playerId:p.id,choice:choice||undefined,time:Date.now()};log(`${p.name} spielt ${cardData[card].title}`);return;
  }
  if(type==='discard'){
    if(p.pendingPenalty!=='compliance')throw Error('Keine offene Ablage');
    const hand=p.hand||[],indices=input.indices;
    if(!Array.isArray(indices)||indices.length!==Math.min(3,hand.length)||new Set(indices).size!==indices.length||indices.some(x=>!Number.isInteger(x)||x<0||x>=hand.length))throw Error(`Genau ${Math.min(3,hand.length)} Handkarten auswählen`);
    p.hand=hand.filter((_,j)=>!indices.includes(j));p.pendingPenalty=undefined;log(`${p.name} legt ${indices.length} Handkarten ab`);resumeGame();return;
  }
  if(type==='resolvePenalty'){
    if(!p.pendingPenalty||p.pendingPenalty==='compliance'||g.pause?.reason!=='penalty'||g.pause.playerId!==p.id)throw Error('Keine bestätigbare Strafkarte');const card=p.pendingPenalty;p.pendingPenalty=undefined;log(`${p.name} bestätigt ${cardData[card].title}`);resumeGame();return;
  }
  if(type==='effect'){
    assertActive();if(!p.drawn)drawFor(p);
    const label=String(input.label||'Karteneffekt').trim().slice(0,100),change=Number(input.change);if(!Number.isFinite(change)||Math.abs(change)>100000)throw Error('Ungültiger Wert');
    if(input.effect==='cash'){const target=g.players.find(x=>x.id===String(input.target))||p;if(target.cash+change<0)throw Error('Geld kann nicht negativ werden');protectLosses(g,false,()=>{target.cash=money(target.cash+change)});log(`${label}: ${target.name} ${change>=0?'+':''}$${change.toFixed(2)}`)}
    else{if(!stock)throw Error('Firma wählen');protectLosses(g,false,()=>record(stock,input.effect==='percent'?stock.price*(1+change/100):stock.price+change));log(`${label}: ${stock.symbol} ${change>=0?'+':''}${change}${input.effect==='percent'?'%':' $'}`)}halt();return;
  }
  if(type==='tick'){
    if(!g.started||g.finished)return;
    if(g.pause)return;
    if(g.eventDue){applyEconomicEvent();resumeMarket();drawFor(g.players[g.turn]);startTimer();return}
    if(!g.eventDue&&!g.turnEndsAt){startTimer();return}
    if(!g.eventDue&&g.turnEndsAt&&Date.now()>=g.turnEndsAt){nextTurn(true);return}
    if(!g.stocks.some(stock=>stock.running)){if(Date.now()-g.lastTick>=3000){resumeMarket();log('Kursüberwachung: eingefrorene Kurse automatisch neu gestartet')}return}
    if(Date.now()-g.lastTick<1950||!g.stocks.some(s=>s.running))return;
    g.lastTick=Date.now();protectLosses(g,false,()=>g.stocks.forEach((s,j)=>{if(!s.running)return;const available=Math.max(1,availability(j));const scarcity=Math.min(2,1+Math.log10(30/available));record(s,s.price*(1+(Math.random()*4-2)*scarcity/100))}));return;
  }
  throw Error('Unbekannte Aktion');
}
