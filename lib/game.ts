const withBase=(path:string)=>(process.env.NEXT_PUBLIC_BASE_PATH||'')+path;
export const companies = [
  ['MEDI','Pharmaschlange'],['SUCH','Suchfuchs'],['AUTO','Autoross'],['PANZ','Panzerfels'],['FOOD','Suppenhof'],['CHIP','Chiphammer']
] as const;
export const eventData: Record<number,{title:string;description:string;changes:number[]; minimum:number[]}> = {
  1:{title:'Medikamentenskandal bei Pharmaschlange',description:'Ein schwerwiegender Medikamentenskandal bei Pharmaschlange wurde aufgedeckt.',changes:[-35,2,3,2,-5,4],minimum:[-15,1,1,1,-2,2]},
  2:{title:'Datenschutzskandal bei Suchfuchs',description:'Ein massiver Datenschutzverstoss bei Suchfuchs wurde bekannt.',changes:[3,-30,2,3,2,-8],minimum:[1,-12,1,1,1,-3]},
  3:{title:'Abgasskandal bei Autoross',description:'Ein neuer Abgasskandal bei Autoross wurde enthüllt.',changes:[2,3,-28,-5,2,4],minimum:[1,1,-10,-2,1,2]},
  4:{title:'Exportstopp für Panzerfels',description:'Die Regierung stoppt alle Rüstungsexporte von Panzerfels.',changes:[2,3,-3,-40,2,4],minimum:[1,1,-1,-20,1,2]},
  5:{title:'Lebensmittelskandal bei Suppenhof',description:'Ein gravierender Lebensmittelskandal bei Suppenhof wurde publik.',changes:[-3,3,2,3,-25,4],minimum:[-1,1,1,1,-10,2]},
  6:{title:'Chip-Patentverlust bei Chiphammer',description:'Chiphammer verliert wichtige Chip-Patente vor Gericht.',changes:[2,-5,3,2,2,-45],minimum:[1,-2,1,1,1,-25]},
  7:{title:'Weltweiter Wirtschaftsboom',description:'Ein unerwartet starker globaler Wirtschaftsaufschwung setzt ein.',changes:[20,25,22,18,15,30],minimum:[8,10,9,7,6,12]},
  8:{title:'Globaler Börsencrash',description:'Ein schwerer Börsencrash erfasst alle wichtigen Märkte weltweit.',changes:[-25,-30,-28,-22,-20,-35],minimum:[-10,-12,-11,-9,-8,-15]},
};
export type CardCategory='Markt'|'Aktion'|'Bonus'|'Ereignis'|'Dual'|'Strafe';
export type CardId='block-trade'|'kurskorrektur'|'kurssteigerung'|'panikverkauf'|'compliance'|'liquiditaet'|'steuer'|'bullenmarkt'|'baerenmarkt'|'margin-call'|'grossmutter'|'zinsentscheid'|'luxusuhr'|'skandal'|'insider'|'stop-loss'|'short-squeeze'|'verkaufswelle'|'rebalancing'|'dividenden-trick'|'liquiditaetsspritze'|'preisanker'|'gebotsschlacht'|'zwangsverkauf'|'kartenverzicht'|'cashback'|'stiller-teilhaber'|'dividendenwelle'|'buyback-bonus'|'anreiz-audit'|'hedge-hebel';
export type CardInfo={title:string;category:CardCategory;image:string;description:string;legacyImage?:string;legacy?:boolean;choices?:readonly {id:string;label:string}[];needsStock?:boolean;needsTarget?:boolean};
export const cardData:Record<CardId,CardInfo>={
  'block-trade':{title:'Block Trade',category:'Markt',image:'Modern/Modern_Markt/Markt_Modern_Blocktrade.jpeg',description:'Verkaufe bis zu 5 Aktien einer Firma. Erhalte 2 zufällige Aktien.',needsStock:true},'kurskorrektur':{title:'Kurskorrektur',category:'Markt',image:'Modern/Modern_Markt/Markt_Modern_Kurskorrektur.jpg',description:'Setze den Kurs einer Firma auf den Durchschnitt der letzten drei Kurswerte.',needsStock:true},'kurssteigerung':{title:'Kurssteigerung',category:'Markt',image:'Modern/Modern_Markt/Markt_Modern_Kurssteigerung.jpg',description:'Erhöhe den Kurs einer Firma um 5 % und kaufe danach Aktien.',needsStock:true},'panikverkauf':{title:'Panikverkauf',category:'Markt',image:'Modern/Modern_Markt/Markt_Modern_Panikverkauf.jpg',description:'Senke den Kurs einer Firma um 5 % und verkaufe danach Aktien.',needsStock:true},
  'bullenmarkt':{title:'Bullenmarkt',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Bullenmarkt.jpg',legacyImage:'Legacy_Bullenmarkt.png',description:'Erhöhe alle Kurse um 10 %. Grund: Optimismus treibt Nachfrage.'},'baerenmarkt':{title:'Bärenmarkt',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Bärenmarkt.jpg',legacyImage:'Legacy_Bärenmarkt.png',description:'Senke alle Kurse um 10 %. Grund: Angst drückt Bewertungen.'},'margin-call':{title:'Margin Call',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Margin_Call.jpg',legacyImage:'Legacy_Margin Call.png',description:'Gib eine Karte auf oder zahle 800 $. Grund: Nachschusspflicht belastet.',choices:[{id:'discard',label:'Karte aufgeben'},{id:'pay',label:'800 $ zahlen'}]},'grossmutter':{title:'Grossmutter schenkt Portfolio',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Grossmutter_schenkt_Portfolio.jpg',legacyImage:'Legacy_Grossmutter_schenkt_portfolio.png',description:'Erhalte 2 zufällige Aktien. Grund: Geschenk erhöht Vermögen.'},'zinsentscheid':{title:'Zinsentscheid',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Zinsentscheid.jpg',legacyImage:'Legacy_Zinsentschied.png',description:'Alle Kurse sinken um 5 %. Du erhältst 500 $. Grund: Zinsänderung verändert Kapitalfluss.'},'luxusuhr':{title:'Luxusuhr gekauft',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Luxusuhr_gekauft.jpg',legacyImage:'Legacy_Luxusuhr_gekauft.png',description:'Zahle 4000 $. Grund: Luxuskauf bindet Kapital.'},'skandal':{title:'Skandal',category:'Ereignis',image:'Modern/Modern_Ereignis/Ereignis_Modern_Skandal.jpg',legacyImage:'Legacy_Skandal.png',description:'Wähle eine Firma: Der Kurs einer zufälligen Firma sinkt um 20 %. Grund: Vertrauensverlust.'},
  'insider':{title:'Insider-Gerücht',category:'Aktion',image:'Modern/Modern_Action/Action_Modern_Insider-Gerücht.jpg',legacyImage:'Legacy_Insider-gerücht.png',description:'Sieh die obersten 3 Karten des Nachziehstapels und ordne sie neu.'},'stop-loss':{title:'Stop-Loss',category:'Aktion',image:'Modern/Modern_Action/Action_Modern_Stop-Loss.jpg',legacyImage:'Legacy_stop_loss.png',description:'Der nächste Verlust, der erscheint, nachdem diese Karte aktiviert wird, wird automatisch verhindert.'},'short-squeeze':{legacy:true,title:'Short Squeeze',category:'Aktion',image:'Legacy_Short_squeeze.png',description:'Alle anderen geben dir eine zufällige Aktie, falls vorhanden.'},'verkaufswelle':{legacy:true,title:'Verkaufswelle',category:'Aktion',image:'Legacy_Verkaufswelle.png',description:'Verkaufe bis zu 10 Aktien einer Firma.',needsStock:true},'rebalancing':{legacy:true,title:'Rebalancing',category:'Aktion',image:'Legacy_rebalancing.png',description:'Tausche eine Aktie einer Firma gegen eine zufällige verfügbare Aktie.',needsStock:true},'dividenden-trick':{legacy:true,title:'Dividenden-Trick',category:'Aktion',image:'Legacy_dividenden_trick.png',description:'Erhalte $200 pro eigener Aktie einer Firma, maximal $1’000.',needsStock:true},'liquiditaetsspritze':{title:'Liquiditätsspritze',category:'Aktion',image:'Modern/Modern_Action/Action_Modern_Liquiditätsspritze.jpg',legacyImage:'Legacy_Liquiditätsspritze.png',description:'Erhalte 1000 $ Sofortkapital aus der Bank.'},'preisanker':{title:'Preisanker',category:'Aktion',image:'Modern/Modern_Action/Action_Modern_Preisanker.jpg',legacyImage:'Legacy_Preisanker.png',description:'Für deine nächste Order in diesem Zug: Bei Kauf -10 % auf den Gesamtpreis (max. 1000 $ Vorteil); bei Verkauf +10 % auf den Gesamterlös (max. 1000 $).'},'gebotsschlacht':{legacy:true,title:'Gebotsschlacht',category:'Aktion',image:'Legacy_Gebotsschlacht.png',description:'Erhalte eine Aktie einer Firma, falls verfügbar.',needsStock:true},'zwangsverkauf':{legacy:true,title:'Zwangsverkauf',category:'Aktion',image:'Legacy_Zwangsverkauf.png',description:'Wähle einen Spieler. Er verkauft bis zu 2 zufällige Aktien.',needsTarget:true},'kartenverzicht':{title:'Kartenverzicht',category:'Aktion',image:'Modern/Modern_Action/Action_Modern_Kartenverzicht.jpg',legacyImage:'Legacy_Kartenverzicht.png',description:'Alle anderen Spieler legen 1 Karte ab.'},
  'cashback':{title:'Cashback',category:'Bonus',image:'Modern/Modern_Bonus/Bonus_Modern_Cashback.jpg',legacyImage:'Legacy_Cashback.png',description:'Erhalte 300 $ für jede ausgespielte Karte dieser Runde (max. 1800 $).'},'stiller-teilhaber':{title:'Stiller Teilhaber',category:'Bonus',image:'Modern/Modern_Bonus/Bonus_Modern_Stiller-Teilhaber.jpg',legacyImage:'Legacy_Stiller Teilhaber.png',description:'Du bekommst automatisch 500 $ von dem Spieler mit dem meisten Kapital.'},'dividendenwelle':{title:'Dividendenwelle',category:'Bonus',image:'Modern/Modern_Bonus/Bonus_Modern_Bonus_Dividendenwelle.jpg',legacyImage:'Legacy_Dividendenwelle.png',description:'Erhalte 100 $ für jede Aktie, die du besitzt. Grund: Zinsänderung erhöht Dividenden.'},
  'buyback-bonus':{title:'Buyback oder Bonus',category:'Dual',image:'Modern/Modern_Dual/Dual_Modern_Buyback_oder_Bonus.jpg',legacyImage:'Legacy_Buyback_or_Bonus.webp',description:'Buyback: Erhöhe den Kurs einer Firma, in die du investiert hast, um 10 %. Bonus: Ziehe 2 Karten.',choices:[{id:'buyback',label:'Buyback: Erhöhe den Kurs einer Firma, in die du investiert hast, um 10 %.'},{id:'bonus',label:'Bonus: Ziehe 2 Karten.'}],needsStock:true},'anreiz-audit':{title:'Anreiz oder Audit',category:'Dual',image:'Modern/Modern_Dual/Dual_Modern_Anreiz_oder_Audit.jpg',legacyImage:'Legacy_Anreiz_oder_Bonus.png',description:'Anreiz: Erhalte 800 $. Audit: Wähle einen Spieler, der 1 Karte ablegt.',choices:[{id:'anreiz',label:'Anreiz: Erhalte 800 $.'},{id:'audit',label:'Audit: Wähle einen Spieler, der 1 Karte ablegt.'}],needsTarget:true},'hedge-hebel':{title:'Hedge oder Hebel',category:'Dual',image:'Modern/Modern_Dual/Dual_Modern_Hedge_oder_Hebel.jpg',legacyImage:'Legacy_Hedge_oder_Hebel.png',description:'Hedge: Das nächste Ereignis, das dich Geld kostet, hat keinen Effekt auf dich. Hebel: Erhalte 1000 $ sofort, zahle 500 $ am Rundenende zurück.',choices:[{id:'hedge',label:'Hedge: Das nächste Ereignis, das dich Geld kostet, hat keinen Effekt auf dich.'},{id:'hebel',label:'Hebel: Erhalte 1000 $ sofort, zahle 500 $ am Rundenende zurück.'}]},
  'compliance':{title:'Compliance-Verstoss',category:'Strafe',image:'Modern/Modern_Strafe/Strafe_Modern_ComplianceVerstoss.jpg',description:'Lege 3 Handkarten deiner Wahl ab.'},'liquiditaet':{title:'Liquiditätsengpass',category:'Strafe',image:'Modern/Modern_Strafe/Strafe_Modern_Liquiditätsengpass.jpg',description:'Du darfst die nächsten 3 Runden keine Aktien kaufen.'},'steuer':{title:'Transaktionssteuer',category:'Strafe',image:'Modern/Modern_Strafe/Strafe_Modern_Transaktionssteuer.jpg',description:'Zahle $100 pro Handel der letzten 2 Runden, mindestens $100.'}
};
export const publicCardText:Record<string,string>={
  'block-trade':'{name} verkauft {shares} von {stock} und erhält 2 zufällige Aktien.',
  'kurskorrektur':'{name} setzt den Kurs von {stock} auf den Durchschnitt der letzten drei Kurswerte.',
  'kurssteigerung':'{name} erhöht den Kurs von {stock} um 5 % und kauft {shares}.',
  'panikverkauf':'{name} senkt den Kurs von {stock} um 5 % und verkauft {shares}.',
  'short-squeeze':'Alle anderen geben {name} eine zufällige Aktie, falls vorhanden.',
  'verkaufswelle':'{name} verkauft {shares} von {stock}.',
  'rebalancing':'{name} tauscht eine Aktie von {stock} gegen eine zufällige Aktie.',
  'dividenden-trick':'{name} erhält 200 $ pro eigener Aktie von {stock}, maximal 1000 $.',
  'gebotsschlacht':'{name} erhält eine Aktie von {stock}.',
  'zwangsverkauf':'{target} verkauft bis zu 2 zufällige Aktien.',
  'insider':'{name} sieht die obersten 3 Karten des Nachziehstapels und ordnet sie neu.',
  'stop-loss':'Der nächste Verlust von {name} wird automatisch verhindert.',
  'liquiditaetsspritze':'{name} erhält 1000 $ Sofortkapital aus der Bank.',
  'preisanker':'Nächste Order von {name} in diesem Zug: Kauf -10 % auf den Gesamtpreis (max. 1000 $ Vorteil), Verkauf +10 % auf den Gesamterlös (max. 1000 $).',
  'kartenverzicht':'Alle ausser {name} legen 1 Karte ab.',
  'cashback':'{name} erhält 300 $ für jede ausgespielte Karte dieser Runde (max. 1800 $).',
  'stiller-teilhaber':'{name} bekommt automatisch 500 $ von dem Spieler mit dem meisten Kapital.',
  'dividendenwelle':'{name} erhält 100 $ für jede Aktie im Depot. Grund: Zinsänderung erhöht Dividenden.',
  'bullenmarkt':'Alle Kurse steigen um 10 %. Grund: Optimismus treibt Nachfrage.',
  'baerenmarkt':'Alle Kurse sinken um 10 %. Grund: Angst drückt Bewertungen.',
  'margin-call:discard':'{name} gibt eine Karte auf. Grund: Nachschusspflicht belastet.',
  'margin-call:pay':'{name} zahlt 800 $. Grund: Nachschusspflicht belastet.',
  'margin-call':'{name} muss eine Karte aufgeben oder 800 $ zahlen. Grund: Nachschusspflicht belastet.',
  'grossmutter':'{name} erhält 2 zufällige Aktien. Grund: Geschenk erhöht Vermögen.',
  'zinsentscheid':'Alle Kurse sinken um 5 %. {name} erhält 500 $. Grund: Zinsänderung verändert Kapitalfluss.',
  'luxusuhr':'{name} zahlt 4000 $. Grund: Luxuskauf bindet Kapital.',
  'skandal':'Der Kurs von {stock} sinkt um 20 %. Grund: Vertrauensverlust.',
  'buyback-bonus:buyback':'{name} erhöht den Kurs von {stock} um 10 %.',
  'buyback-bonus:bonus':'{name} zieht 2 Karten.',
  'anreiz-audit:anreiz':'{name} erhält 800 $.',
  'anreiz-audit:audit':'{target} muss 1 Karte ablegen.',
  'hedge-hebel:hedge':'Das nächste Ereignis, das {name} Geld kostet, hat keinen Effekt auf {name}.',
  'hedge-hebel:hebel':'{name} erhält 1000 $ sofort und zahlt 500 $ am Rundenende zurück.',
};
// Dieselben Ansagen für den Spieler, der die Karte spielt oder zieht. Jeder Eintrag oben braucht hier ein Gegenstück.
export const selfCardText:Record<string,string>={
  'block-trade':'Du verkaufst {shares} von {stock} und erhältst 2 zufällige Aktien.',
  'kurskorrektur':'Du setzt den Kurs von {stock} auf den Durchschnitt der letzten drei Kurswerte.',
  'kurssteigerung':'Du erhöhst den Kurs von {stock} um 5 % und kaufst {shares}.',
  'panikverkauf':'Du senkst den Kurs von {stock} um 5 % und verkaufst {shares}.',
  'short-squeeze':'Alle anderen geben dir eine zufällige Aktie, falls vorhanden.',
  'verkaufswelle':'Du verkaufst {shares} von {stock}.',
  'rebalancing':'Du tauschst eine Aktie von {stock} gegen eine zufällige Aktie.',
  'dividenden-trick':'Du erhältst 200 $ pro eigener Aktie von {stock}, maximal 1000 $.',
  'gebotsschlacht':'Du erhältst eine Aktie von {stock}.',
  'zwangsverkauf':'{target} verkauft bis zu 2 zufällige Aktien.',
  'insider':'Du siehst die obersten 3 Karten des Nachziehstapels und ordnest sie neu.',
  'stop-loss':'Dein nächster Verlust wird automatisch verhindert.',
  'liquiditaetsspritze':'Du erhältst 1000 $ Sofortkapital aus der Bank.',
  'preisanker':'Deine nächste Order in diesem Zug: Kauf -10 % auf den Gesamtpreis (max. 1000 $ Vorteil), Verkauf +10 % auf den Gesamterlös (max. 1000 $).',
  'kartenverzicht':'Alle anderen Spieler legen 1 Karte ab.',
  'cashback':'Du erhältst 300 $ für jede Karte, die du diese Runde ausgespielt hast (max. 1800 $).',
  'stiller-teilhaber':'Du bekommst automatisch 500 $ von dem Spieler mit dem meisten Kapital.',
  'dividendenwelle':'Du erhältst 100 $ für jede Aktie in deinem Depot. Grund: Zinsänderung erhöht Dividenden.',
  'bullenmarkt':'Alle Kurse steigen um 10 %. Grund: Optimismus treibt Nachfrage.',
  'baerenmarkt':'Alle Kurse sinken um 10 %. Grund: Angst drückt Bewertungen.',
  'margin-call:discard':'Du gibst eine Karte auf. Grund: Nachschusspflicht belastet.',
  'margin-call:pay':'Du zahlst 800 $. Grund: Nachschusspflicht belastet.',
  'margin-call':'Du musst eine Karte aufgeben oder 800 $ zahlen. Grund: Nachschusspflicht belastet.',
  'grossmutter':'Du erhältst 2 zufällige Aktien. Grund: Geschenk erhöht Vermögen.',
  'zinsentscheid':'Alle Kurse sinken um 5 %. Du erhältst 500 $. Grund: Zinsänderung verändert Kapitalfluss.',
  'luxusuhr':'Du zahlst 4000 $. Grund: Luxuskauf bindet Kapital.',
  'skandal':'Der Kurs von {stock} sinkt um 20 %. Grund: Vertrauensverlust.',
  'buyback-bonus:buyback':'Du erhöhst den Kurs von {stock} um 10 %.',
  'buyback-bonus:bonus':'Du ziehst 2 Karten.',
  'anreiz-audit:anreiz':'Du erhältst 800 $.',
  'anreiz-audit:audit':'{target} muss 1 Karte ablegen.',
  'hedge-hebel:hedge':'Das nächste Ereignis, das dich Geld kostet, hat keinen Effekt auf dich.',
  'hedge-hebel:hebel':'Du erhältst 1000 $ sofort und zahlst 500 $ am Rundenende zurück.',
};
// Ansage für den Spieler, der als Ziel gewählt wurde.
export const targetCardText:Record<string,string>={
  'anreiz-audit:audit':'Du musst 1 Karte ablegen.',
  'zwangsverkauf':'Du verkaufst bis zu 2 zufällige Aktien.',
};
export const penaltyText:Record<string,{self:string;other:string}>={
  compliance:{self:'Du legst 3 Handkarten ab.',other:'{name} legt 3 Handkarten ab.'},
  liquiditaet:{self:'Du darfst die nächsten 3 Runden keine Aktien kaufen.',other:'{name} darf die nächsten 3 Runden keine Aktien kaufen.'},
  steuer:{self:'Du zahlst 100 $ pro Handel der letzten 2 Runden, mindestens 100 $.',other:'{name} zahlt 100 $ pro Handel der letzten 2 Runden, mindestens 100 $.'},
};
// Wirkungs-Chips nennen Spieler beim Namen; der eigene Name wird zu „Du“.
export const chipForViewer=(chip:string,viewerName?:string)=>{
  if(!viewerName)return chip;
  if(chip===`Schutz von ${viewerName} verbraucht`)return 'Dein Schutz ist verbraucht';
  const rest=chip.startsWith(viewerName+' ')?chip.slice(viewerName.length+1):'';
  return /^[+−]/.test(rest)?`Du ${rest}`:chip;
};
const encodePath=(path:string)=>path.split('/').map(encodeURIComponent).join('/');
export const cardImageUrl=(card:CardId)=>`${withBase('/extra-cards/')}${encodePath(cardData[card].image)}`;
export const marketCards:CardId[]=['block-trade','kurskorrektur','kurssteigerung','panikverkauf'];
// Modern-Aktionskarten: ersetzen die bisherigen Extra-Karten im Nachziehstapel
export const actionCards:CardId[]=['insider','stop-loss','liquiditaetsspritze','preisanker','kartenverzicht'];
// Legacy-Aktionskarten: bleiben im Projekt (Daten + Bilder), werden aber nicht mehr gezogen
export const legacyActionCards:CardId[]=['short-squeeze','verkaufswelle','rebalancing','dividenden-trick','gebotsschlacht','zwangsverkauf'];
export const bonusCards:CardId[]=['cashback','stiller-teilhaber','dividendenwelle'];
export const eventCards:CardId[]=['bullenmarkt','baerenmarkt','margin-call','grossmutter','zinsentscheid','luxusuhr','skandal'];
export const dualCards:CardId[]=['buyback-bonus','anreiz-audit','hedge-hebel'];
export const drawCards:CardId[]=[...marketCards,...actionCards,...bonusCards,...eventCards,...dualCards];
export const playableCards:CardId[]=[...drawCards,...legacyActionCards];
export const penaltyCards:CardId[]=['compliance','liquiditaet','steuer'];
export type Player={id:string;token:string;name:string;cash:number;holdings:number[];drawn:boolean;hand?:CardId[];buyBlockedUntil?:number;trades?:{round:number}[];pendingPenalty?:CardId;cardPlays?:{round:number}[];nextOrderBonus?:boolean;hedge?:boolean;hebelDebt?:number;insiderPeek?:boolean;purchaseShares?:number[];purchaseCost?:number[];penaltyRound?:number;lastSides?:Record<string,'buy'|'sell'>;sideSwitches?:Record<string,number>};
export type Stock={symbol:string;name:string;price:number;previous:number;running:boolean;history?:number[];supply?:number};
export const TURN_DURATION_MS=60_000;
// So lange bleibt eine beendete Partie gespeichert, damit alle das Ergebnis erhalten.
export const CLEANUP_DELAY_MS=60_000;
export const EVENT_CHANCE_PER_TURN=.2;
// Strafregeln: Anti-Kartell ab mehr als 40 % an zwei Firmen, Verschleppung ab mehr als 7 Handkarten
// am Zugende, Daytrading beim zweiten Wechsel zwischen Kauf und Verkauf derselben Firma im selben Zug.
export const CARTEL_SHARE=.4;
export const CARTEL_FIRMS=2;
export const HAND_LIMIT=7;
export const DAYTRADING_SWITCHES=2;
export type Game={topCards?:CardId[];surrender?:{player:string;playerId:string;time:number};pin:string;host:string;players:Player[];stocks:Stock[];round:number;turn:number;deck:number;started:boolean;finished:boolean;cancelled?:boolean;winnerIds?:string[];finishedAt?:number;eventDue:boolean;total:number;lastTick:number;turnEndsAt?:number;lastSpin?:number;lastSpinAt?:number;lastCardPlay?:{card:CardId;player:string;playerId:string;choice?:string;auto?:boolean;time:number;summary?:string;selfSummary?:string;targetId?:string;targetSummary?:string;impact?:string[]};lastPenalty?:{card:CardId;player:string;playerId:string;reason?:string;time:number};pendingEvent?:{card:CardId;playerId:string;drawsRemaining:number};pendingMarket?:{card:CardId;playerId:string;drawsRemaining:number};pause?:{reason:'penalty'|'event'|'market';playerId:string;remainingTurnMs?:number;running:boolean[]};log:{text:string;time:number}[]};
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
const record=(s:Stock,price:number)=>{s.previous=s.price;s.price=Math.max(.01,price);s.history=[...(s.history?.length?s.history:[s.previous]),s.price].slice(-30)};
export function fresh(pin:string,name:string,token:string,deck:number):Game {
  const prices=[95.5,145.75,68.3,520.4,105.2,950.6];for(let j=prices.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[prices[j],prices[k]]=[prices[k],prices[j]]}
  const id=crypto.randomUUID();
  return {pin,host:id,players:[{id,token,name,cash:700,holdings:[0,0,0,0,0,0],drawn:false,hand:[],trades:[],purchaseShares:[0,0,0,0,0,0],purchaseCost:[0,0,0,0,0,0]}],stocks:companies.map(([symbol,name],i)=>({symbol,name,price:prices[i],previous:prices[i],running:true,history:[prices[i]]})),round:1,turn:0,deck,started:false,finished:false,eventDue:false,total:30,lastTick:Date.now(),log:[{text:`${name} hat das Spiel erstellt`,time:Date.now()}]};
}
export function publicGame(game:Game,token:string){
  const me=game.players.find(p=>p.token===token);if(!me)throw Error('Zugang ungültig');
  const {topCards,...rest}=game;
  return {...rest,topCards:me.insiderPeek?topCards:undefined,players:game.players.map(({token:_,...p})=>({...p,hand:p.id===me.id?(p.hand||[]):undefined})),me:me.id};
}
export function act(g:Game,token:string,input:Record<string,unknown>){
  const p=g.players.find(p=>p.token===token);if(!p)throw Error('Zugang ungültig');
  const host=p.id===g.host, active=g.started&&!g.finished&&g.players[g.turn]?.id===p.id;
  const type=String(input.type||''),qty=Number(input.qty),i=Number(input.stock),stock=g.stocks[i];
  const log=(text:string)=>{g.log.unshift({text,time:Date.now()});g.log=g.log.slice(0,100)};
  const assertActive=()=>{if(!active)throw Error('Du bist nicht am Zug');if(g.pause)throw Error('Das Spiel ist pausiert');if(g.turnEndsAt&&Date.now()>=g.turnEndsAt)throw Error('Zugzeit abgelaufen');if(g.eventDue)throw Error('Zuerst das Wirtschaftsevent auslösen');if(p.pendingPenalty)throw Error('Zuerst die Strafkarte abschliessen')};
  const startTimer=()=>{if(!g.pause)g.turnEndsAt=Date.now()+TURN_DURATION_MS};
  const resumeMarket=()=>{g.stocks.forEach(s=>s.running=true);g.lastTick=Date.now()};
  const finishGame=()=>{for(const player of g.players)if(player.hebelDebt){player.cash=money(player.cash-player.hebelDebt);log(`${player.name} zahlt $${player.hebelDebt} für Hebel`);player.hebelDebt=undefined}const highest=Math.max(...g.players.map(player=>player.cash));g.winnerIds=g.players.filter(player=>player.cash===highest).map(player=>player.id);g.finished=true;g.finishedAt=Date.now();g.turnEndsAt=undefined;g.stocks.forEach(stock=>stock.running=false);log(`Stapel leer · ${g.players.filter(player=>g.winnerIds!.includes(player.id)).map(player=>player.name).join(' und ')} gewinnt mit $${highest.toFixed(2)} Liquidität`)};
  const nextTurn=(automatic=false)=>{const previous=g.players[g.turn];if(automatic)punishHoarding(previous,true);previous.drawn=false;previous.insiderPeek=undefined;previous.lastSides=undefined;previous.sideSwitches=undefined;g.turnEndsAt=undefined;if(g.deck===0){finishGame();return}g.turn=(g.turn+1)%g.players.length;if(g.turn===0){for(const player of g.players)if(player.hebelDebt){player.cash=money(player.cash-player.hebelDebt);log(`${player.name} zahlt $${player.hebelDebt} für Hebel (Rundenende)`);player.hebelDebt=undefined}g.round++}if(Math.random()<EVENT_CHANCE_PER_TURN)applyEconomicEvent();resumeMarket();drawFor(g.players[g.turn]);startTimer();log(automatic?`Zugzeit abgelaufen: ${previous.name}. Zugwechsel: ${g.players[g.turn].name}`:`Zugwechsel: ${g.players[g.turn].name}`)};
  const halt=()=>{if(g.stocks.some(s=>s.running)){g.stocks.forEach(s=>s.running=false);log('Kurse für die Aktion angehalten')}};
  const drawFor=(player:Player,count=1)=>{for(let draw=0;draw<count&&g.deck>0;draw++){const card=g.topCards?.length?g.topCards.shift()!:random(drawCards);g.deck--;if(eventCards.includes(card)){player.drawn=true;if(activateEventCard(player,card,count-draw-1))return}else player.hand=[...(player.hand||[]),card]}player.drawn=true;log(`${player.name} zieht ${count===1?'eine Karte':count+' Karten'} · ${g.deck} verbleiben`)};
  const applyEconomicEvent=()=>{halt();const n=selectEconomicEvent(),event=eventData[n];g.stocks.forEach((s,j)=>{const raw=s.price*event.changes[j]/100;const delta=event.changes[j]<0?Math.min(raw,event.minimum[j]):Math.max(raw,event.minimum[j]);record(s,s.price+delta)});g.lastSpin=n;g.lastSpinAt=Date.now();g.eventDue=false;log(`Wirtschaftsevent ${n}: ${event.title}`)};
  const validateQty=(n:number,max=10000)=>{if(!Number.isInteger(n)||n<0||n>max)throw Error('Ungültige Stückzahl')};
  const availability=(j:number)=>availableShares(g,j);
  const pauseGame=(reason:'penalty'|'event',player:Player)=>{if(g.pause)return;g.pause={reason,playerId:player.id,remainingTurnMs:g.turnEndsAt===undefined?undefined:Math.max(0,g.turnEndsAt-Date.now()),running:g.stocks.map(stock=>stock.running)};g.turnEndsAt=undefined;g.stocks.forEach(stock=>stock.running=false);log(`Spiel pausiert: ${player.name} muss ${reason==='penalty'?'die Strafkarte abschliessen':'die Ereigniskarte entscheiden'}`)};
  const resumeGame=()=>{const pause=g.pause;if(!pause)return;g.pause=undefined;g.stocks.forEach((stock,index)=>stock.running=Boolean(pause.running[index]));g.lastTick=Date.now();g.turnEndsAt=Date.now()+(pause.remainingTurnMs===undefined?TURN_DURATION_MS:pause.remainingTurnMs);log('Spiel fortgesetzt')};
  const applyPenalty=(target:Player,card:CardId,reason?:string,automatic=false)=>{
    const announcement=`${target.name} wurde mit ${cardData[card].title} bestraft${reason?` · ${reason}`:''}`;
    g.lastPenalty={card,player:target.name,playerId:target.id,reason,time:Date.now()};
    log(`STRAFAKTION · Spieler: ${target.name} · Strafe: ${cardData[card].title} · Grund: ${reason||'Regelverstoss'}`);
    if(target.pendingPenalty)throw Error('Eine Strafkarte ist bereits offen');
    target.penaltyRound=g.round;
    if(!automatic){target.pendingPenalty=card;pauseGame('penalty',target)}
    if(card==='compliance'&&automatic){
      const hand=target.hand||[],count=Math.min(3,hand.length);
      for(let k=0;k<count;k++)hand.splice(Math.floor(Math.random()*hand.length),1);
      log(`${announcement} · ${count} zufällige Handkarten abgelegt`);
    }else if(card==='compliance'){
      log(`${announcement} · drei Handkarten auswählen`);
    }else if(card==='liquiditaet'){
      target.buyBlockedUntil=Math.max(target.buyBlockedUntil||0,g.round+3);
      log(`${announcement} · Kaufverbot in Runde ${g.round}–${target.buyBlockedUntil-1}`);
    }else{
      const count=(target.trades||[]).filter(t=>t.round>=g.round-1&&t.round<=g.round).length,amount=Math.max(100,count*100);
      target.cash=money(target.cash-amount);
      log(`${announcement} · ${count} Handel in 2 Runden, $${amount} bezahlt`);
    }
  };
  // Höchstens eine dieser Strafen pro Spieler und Zug; die 50-%-Regel gilt immer.
  const punish=(target:Player,reason:string,automatic=false)=>{if(target.pendingPenalty||target.penaltyRound===g.round)return false;applyPenalty(target,random(penaltyCards),reason,automatic);return true};
  const cartelFirms=(target:Player)=>g.stocks.filter((s,j)=>target.holdings[j]>(s.supply??g.total)*CARTEL_SHARE);
  const checkCartel=(target:Player,before:number)=>{const firms=cartelFirms(target);if(before<CARTEL_FIRMS&&firms.length>=CARTEL_FIRMS)punish(target,`Anti-Kartell-Regel: über ${CARTEL_SHARE*100} % an ${firms.map(s=>s.name).join(' und ')}`)};
  const noteSide=(target:Player,j:number,side:'buy'|'sell')=>{
    const last=target.lastSides?.[j],switches=(target.sideSwitches?.[j]||0)+(last&&last!==side?1:0);
    target.lastSides={...target.lastSides,[j]:side};target.sideSwitches={...target.sideSwitches,[j]:switches};
    if(last&&last!==side&&switches>=DAYTRADING_SWITCHES)punish(target,`Daytrading: ${g.stocks[j].name} im selben Zug mehrfach gekauft und verkauft`);
  };
  // Im letzten Zug zählt die Hand nicht mehr. Läuft die Zeit ab, wird die Strafe ohne Pause vollzogen.
  const punishHoarding=(target:Player,automatic:boolean)=>{const count=target.hand?.length||0;return g.deck>0&&count>HAND_LIMIT&&punish(target,`Verschleppung: ${count} Handkarten am Zugende, erlaubt sind ${HAND_LIMIT}`,automatic)};
  const grantShare=(target:Player,j:number,reason:string)=>{const supply=g.stocks[j].supply??g.total,wasOver=target.holdings[j]>supply/2,cartelBefore=cartelFirms(target).length;target.holdings[j]++;if(!target.pendingPenalty&&!wasOver&&target.holdings[j]>supply/2)applyPenalty(target,random(penaltyCards),`Mehr als 50 % aller ${g.stocks[j].symbol}-Aktien im Depot (${target.holdings[j]}/${supply}) · ${reason}`);checkCartel(target,cartelBefore)};
  const buy=(j:number,n:number)=>{validateQty(n);const s=g.stocks[j];if(!s)throw Error('Firma wählen');const availableBefore=availability(j),cost=buyCost(n,s.price,p.nextOrderBonus),wasOver=p.holdings[j]>(s.supply??g.total)/2,cartelBefore=cartelFirms(p).length;if(n>availableBefore)throw Error('Nicht genug Aktien am Markt');if(cost>p.cash)throw Error('Nicht genug Geld');if(n&&g.round<(p.buyBlockedUntil||0))throw Error(`Kaufsperre bis Runde ${p.buyBlockedUntil}`);p.cash=money(p.cash-cost);p.holdings[j]+=n;p.purchaseShares=[...(p.purchaseShares||[0,0,0,0,0,0])];p.purchaseCost=[...(p.purchaseCost||[0,0,0,0,0,0])];p.purchaseShares[j]+=n;p.purchaseCost[j]=money(p.purchaseCost[j]+cost);p.nextOrderBonus=false;if(!wasOver&&p.holdings[j]>(s.supply??g.total)/2)applyPenalty(p,random(penaltyCards),`Mehr als 50 % aller ${s.symbol}-Aktien im Depot (${p.holdings[j]}/${s.supply??g.total})`);if(n){checkCartel(p,cartelBefore);noteSide(p,j,'buy')}return cost};
  const sell=(j:number,n:number)=>{validateQty(n);const s=g.stocks[j];if(!s)throw Error('Firma wählen');if(n>p.holdings[j])throw Error('Nicht genug Aktien');const gross=money(n*s.price),amount=money(gross+(p.nextOrderBonus?Math.min(1000,gross*.1):0));p.cash=money(p.cash+amount);p.holdings[j]-=n;p.nextOrderBonus=false;if(n)noteSide(p,j,'sell');return amount};
  const applyAutomaticEvent=(player:Player,card:CardId)=>{
    if(card==='bullenmarkt')g.stocks.forEach(s=>record(s,s.price*1.1));
    else if(card==='baerenmarkt')g.stocks.forEach(s=>record(s,s.price*.9));
    else if(card==='grossmutter'){for(let k=0;k<2;k++){const eligible=g.stocks.map((_,j)=>j).filter(j=>availability(j)>0);if(eligible.length)grantShare(player,random(eligible),'Grossmutter schenkt Portfolio')}}
    else if(card==='zinsentscheid'){g.stocks.forEach(s=>record(s,s.price*.95));player.cash=money(player.cash+500)}
    else if(card==='luxusuhr'){if(player.hedge)player.hedge=false;else player.cash=money(player.cash-4000)}
    else throw Error('Ungültige automatische Ereigniskarte');
  };
  type Snapshot={cash:number[];holdings:number[][];hand:number[];prices:number[];hedge:boolean[]};
  const snapshot=():Snapshot=>({cash:g.players.map(x=>x.cash),holdings:g.players.map(x=>[...x.holdings]),hand:g.players.map(x=>(x.hand||[]).length),prices:g.stocks.map(x=>x.price),hedge:g.players.map(x=>!!x.hedge)});
  const impactSince=(before:Snapshot,actor:Player,playedFromHand:boolean)=>{
    const chips:string[]=[];
    g.stocks.forEach((s,j)=>{const old=before.prices[j];if(old&&Math.abs(s.price-old)>0.004){const pct=(s.price/old-1)*100,rounded=Math.round(Math.abs(pct)*10)/10;chips.push(`${s.symbol} ${pct>0?'+':'−'}${rounded%1===0?rounded.toFixed(0):rounded.toFixed(1)} %`)}});
    g.players.forEach((x,k)=>{
      const diff=money(x.cash-(before.cash[k]??x.cash));if(diff)chips.push(`${x.name} ${diff>0?'+':'−'}${Math.abs(diff).toLocaleString('de-CH')} $`);
      x.holdings.forEach((q,j)=>{const d=q-(before.holdings[k]?.[j]??q);if(d)chips.push(`${x.name} ${d>0?'+':'−'}${Math.abs(d)} ${g.stocks[j].symbol}`)});
      const cards=(x.hand||[]).length-(before.hand[k]??0)+(playedFromHand&&x.id===actor.id?1:0);if(cards)chips.push(`${x.name} ${cards>0?'+':'−'}${Math.abs(cards)} ${Math.abs(cards)===1?'Karte':'Karten'}`);
      if(before.hedge[k]&&!x.hedge)chips.push(`Schutz von ${x.name} verbraucht`);
    });
    return chips;
  };
  const bannerText=(texts:Record<string,string>,card:CardId,player:Player,choice?:string,stockName?:string,targetName?:string,count=0)=>{
    const template=texts[choice?`${card}:${choice}`:card]??texts[card];
    if(!template){const data=cardData[card],label=data.choices?.find(x=>x.id===choice)?.label;return effectTextForViewer(label||data.description,player.name,false)}
    return template.replaceAll('{name}',player.name).replaceAll('{stock}',stockName||'einer Firma').replaceAll('{target}',targetName||'Ein Spieler').replaceAll('{shares}',count===1?'1 Aktie':count?`${count} Aktien`:'keine Aktien');
  };
  const setBanner=(card:CardId,player:Player,before:Snapshot,opts:{choice?:string;auto?:boolean;stockName?:string;target?:Player;count?:number;playedFromHand?:boolean;override?:string;selfOverride?:string}={})=>{
    const impact=impactSince(before,player,!!opts.playedFromHand),text=(texts:Record<string,string>)=>bannerText(texts,card,player,opts.choice,opts.stockName,opts.target?.name,opts.count);
    g.lastCardPlay={card,player:player.name,playerId:player.id,choice:opts.choice||undefined,auto:opts.auto||undefined,time:Date.now(),summary:opts.override??text(publicCardText),selfSummary:opts.selfOverride??text(selfCardText),targetId:opts.target?.id,targetSummary:opts.target&&targetCardText[opts.choice?`${card}:${opts.choice}`:card],impact:impact.length?impact:undefined};
  };
  const activateEventCard=(player:Player,card:CardId,drawsRemaining=0)=>{
    if(!eventCards.includes(card))throw Error('Ungültige Ereigniskarte');
    const before=snapshot();
    if(card==='margin-call'&&!player.hedge){setBanner(card,player,before,{auto:true});g.pendingEvent={card,playerId:player.id,drawsRemaining};pauseGame('event',player);log(`${player.name} zieht ${cardData[card].title} · Entscheidung erforderlich`);return true}
    if(card==='margin-call'&&player.hedge){player.hedge=false;setBanner(card,player,before,{auto:true,override:`Margin Call: Der Schutz von ${player.name} verhindert die Wirkung.`,selfOverride:'Margin Call: Dein Schutz verhindert die Wirkung.'});log(`${player.name} zieht ${cardData[card].title} · Hedge schützt vor der Wirkung`);return false}
    if(card==='skandal'){const j=Math.floor(Math.random()*g.stocks.length),target=g.stocks[j];record(target,target.price*.8);setBanner(card,player,before,{auto:true,stockName:target.name});log(`${player.name} zieht ${cardData[card].title} · ${target.symbol} −20 %`);return Boolean(g.pause)}
    const hedged=card==='luxusuhr'&&player.hedge;
    applyAutomaticEvent(player,card);setBanner(card,player,before,{auto:true,override:hedged?`${player.name} müsste 4000 $ zahlen – der Schutz verhindert die Zahlung.`:undefined,selfOverride:hedged?'Du müsstest 4000 $ zahlen – dein Schutz verhindert die Zahlung.':undefined});log(`${player.name} zieht ${cardData[card].title} · automatisch ausgelöst`);return Boolean(g.pause);
  };
  const migrateLegacyMarket=()=>{if(g.pause?.reason!=='market'||!g.pendingMarket)return false;const pending=g.pendingMarket,owner=g.players.find(player=>player.id===pending.playerId);if(owner)owner.hand=[...(owner.hand||[]),pending.card];g.pendingMarket=undefined;resumeGame();log(`Alte Marktkarte ${cardData[pending.card].title} liegt jetzt in ${owner?.name||'der'} Hand`);return true};
  const migratedLegacyMarket=migrateLegacyMarket();
  if(migratedLegacyMarket&&type==='resolveMarket')return;
  const migrateLegacyHandEvent=()=>{if(!active||g.pause)return false;const card=(p.hand||[]).find(item=>eventCards.includes(item));if(!card)return false;p.hand!.splice(p.hand!.indexOf(card),1);activateEventCard(p,card);log(`Alte Ereigniskarte ${cardData[card].title} automatisch ausgelöst`);return true};
  if(type!=='leave'&&migrateLegacyHandEvent())return;
  if(type==='resolveEvent'){
    const pending=g.pendingEvent;if(!pending||pending.playerId!==p.id||g.pause?.reason!=='event')throw Error('Keine offene Ereigniskarte');if(!eventCards.includes(pending.card))throw Error('Ungültige Ereigniskarte');
    const choice=String(input.choice||''),discardIndex=Number(input.discardIndex),before=snapshot();
    let skandalStock:Stock|undefined;
    if(pending.card==='skandal'){skandalStock=g.stocks[Math.floor(Math.random()*g.stocks.length)];record(skandalStock,skandalStock.price*.8)}
    else if(pending.card==='margin-call'){if(choice==='discard'){const hand=p.hand||[];if(!Number.isInteger(discardIndex)||discardIndex<0||discardIndex>=hand.length)throw Error('Handkarte auswählen');hand.splice(discardIndex,1)}else if(choice==='pay')p.cash=money(p.cash-800);else throw Error('Option wählen')}
    else throw Error('Diese Ereigniskarte benötigt keine Auswahl');
    const card=pending.card,remaining=pending.drawsRemaining;g.pendingEvent=undefined;resumeGame();setBanner(card,p,before,{choice:card==='margin-call'?choice:undefined,auto:true,stockName:skandalStock?.name});log(`${p.name} entscheidet ${cardData[card].title}${card==='skandal'?` · ${skandalStock?.symbol}`:` · ${choice==='pay'?'$800 bezahlt':'Handkarte abgelegt'}`}`);if(remaining&&!g.pause)drawFor(p,remaining);return;
  }
  if(type==='leave'){
    const oldTurn=g.turn,index=g.players.findIndex(player=>player.id===p.id);
    if(g.pause?.playerId===p.id){g.pause=undefined;g.pendingEvent=undefined;g.pendingMarket=undefined;g.turnEndsAt=undefined;g.stocks.forEach(stock=>stock.running=false);log(`Offene Entscheidung von ${p.name} entfällt durch Austritt`)}
    g.players.splice(index,1);log(`${p.name} hat das Spiel verlassen`);
    if(g.players.length<=1){if(g.started&&!g.finished&&g.players.length===1)g.surrender={player:p.name,playerId:p.id,time:Date.now()};g.finished=true;g.cancelled=true;g.winnerIds=[];g.finishedAt=Date.now();g.turnEndsAt=undefined;g.stocks.forEach(s=>s.running=false);log('Spiel abgebrochen: weniger als zwei Spieler verbleiben');return}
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
    assertActive();if(!p.drawn)drawFor(p);if(punishHoarding(p,false))return;nextTurn();return;
  }
  if(type==='playCard'){
    assertActive();if(!p.drawn)drawFor(p);const card=String(input.card) as CardId,choice=String(input.choice||''),target=g.players.find(x=>x.id===String(input.target));
    if(!playableCards.includes(card)||!(p.hand||[]).includes(card))throw Error('Karte nicht auf der Hand');
    if(eventCards.includes(card)){p.hand!.splice(p.hand!.indexOf(card),1);activateEventCard(p,card);return}
    const data=cardData[card];
    if(data.category==='Dual'&&(!data.choices?.some(option=>option.id===choice)))throw Error('Bei Dualkarten genau einen Effekt wählen');
    const needsStock=data.needsStock&&!(card==='buyback-bonus'&&choice==='bonus');
    const needsTarget=data.needsTarget&&!(card==='anreiz-audit'&&choice==='anreiz');
    if(needsStock&&!stock)throw Error('Firma wählen');if(needsTarget&&!target)throw Error('Spieler wählen');validateQty(qty);
    const before=snapshot();
    if(card==='block-trade'){validateQty(qty,5);if(qty>p.holdings[i])throw Error('Nicht genug Aktien für den Block Trade');sell(i,qty);for(let k=0;k<2;k++){const eligible=g.stocks.map((_,j)=>j).filter(j=>availability(j)>0);if(!eligible.length)break;grantShare(p,random(eligible),'Block Trade')}}
    else if(card==='kurskorrektur'){const values=(stock.history?.length?stock.history:[stock.price]).slice(-3),average=Math.round(values.reduce((a,b)=>a+b,0)/values.length);record(stock,average)}
    else if(card==='kurssteigerung'){record(stock,stock.price*1.05);if(qty)buy(i,qty)}
    else if(card==='panikverkauf'){record(stock,stock.price*.95);if(qty)sell(i,qty)}
    else if(card==='bullenmarkt')g.stocks.forEach(s=>record(s,s.price*1.1));
    else if(card==='baerenmarkt')g.stocks.forEach(s=>record(s,s.price*.9));
    else if(card==='margin-call'){if(p.hedge)p.hedge=false;else if(choice==='discard'){const other=(p.hand||[]).find(x=>x!==card);if(!other)throw Error('Keine weitere Karte zum Ablegen');p.hand!.splice(p.hand!.indexOf(other),1)}else if(choice==='pay')p.cash=money(p.cash-800);else throw Error('Option wählen')}
    else if(card==='grossmutter'){for(let k=0;k<2;k++){const eligible=g.stocks.map((_,j)=>j).filter(j=>availability(j)>0);if(eligible.length)grantShare(p,random(eligible),'Grossmutter schenkt Portfolio')}}
    else if(card==='zinsentscheid'){g.stocks.forEach(s=>record(s,s.price*.95));p.cash=money(p.cash+500)}
    else if(card==='luxusuhr'){if(p.hedge)p.hedge=false;else p.cash=money(p.cash-4000)}
    else if(card==='skandal'){const target=g.stocks[Math.floor(Math.random()*g.stocks.length)];record(target,target.price*.8)}
    else if(card==='insider'){const top=[...(g.topCards||[])].slice(0,g.deck);while(top.length<Math.min(3,g.deck))top.push(random(drawCards));g.topCards=top;p.insiderPeek=top.length>0}
    else if(card==='stop-loss')p.hedge=true;
    else if(card==='short-squeeze'){for(const other of g.players.filter(x=>x.id!==p.id)){const eligible=other.holdings.map((q,j)=>q>0?j:-1).filter(j=>j>=0);if(eligible.length){const j=random(eligible);other.holdings[j]--;grantShare(p,j,'Short Squeeze')}}}
    else if(card==='verkaufswelle'){validateQty(qty,10);if(qty>p.holdings[i])throw Error('Nicht genug Aktien');sell(i,qty)}
    else if(card==='rebalancing'){if(p.holdings[i]<=0)throw Error('Keine Aktie dieser Firma');const eligible=g.stocks.map((_,j)=>j).filter(j=>j!==i&&availability(j)>0);if(!eligible.length)throw Error('Keine andere Aktie verfügbar');p.holdings[i]--;grantShare(p,random(eligible),'Rebalancing')}
    else if(card==='dividenden-trick')p.cash=money(p.cash+Math.min(1000,Math.max(0,p.holdings[i])*200));
    else if(card==='liquiditaetsspritze')p.cash=money(p.cash+1000);
    else if(card==='preisanker')p.nextOrderBonus=true;
    else if(card==='gebotsschlacht'){if(availability(i)<1)throw Error('Keine Aktie verfügbar');grantShare(p,i,'Gebotsschlacht')}
    else if(card==='zwangsverkauf'){const eligible=target!.holdings.map((q,j)=>q>0?j:-1).filter(j=>j>=0);for(let k=0;k<2&&eligible.length;k++){target!.holdings[random(eligible)]--}}
    else if(card==='kartenverzicht')g.players.filter(x=>x.id!==p.id).forEach(x=>{if(x.hand?.length)x.hand.splice(Math.floor(Math.random()*x.hand.length),1)});
    else if(card==='cashback'){const count=(p.cardPlays||[]).filter(x=>x.round===g.round).length;p.cash=money(p.cash+Math.min(1800,count*300))}
    else if(card==='stiller-teilhaber'){const richest=[...g.players].filter(x=>x.id!==p.id).sort((a,b)=>b.cash-a.cash)[0];if(richest){const amount=Math.min(500,Math.max(0,richest.cash));richest.cash=money(richest.cash-amount);p.cash=money(p.cash+amount)}}
    else if(card==='dividendenwelle')p.cash=money(p.cash+p.holdings.reduce((sum,value)=>sum+Math.max(0,value),0)*100);
    else if(card==='buyback-bonus'){if(choice==='buyback'){if(p.holdings[i]<=0)throw Error('Du besitzt keine Aktie dieser Firma');record(stock,stock.price*1.1)}else if(choice==='bonus')drawFor(p,2);else throw Error('Option wählen')}
    else if(card==='anreiz-audit'){if(choice==='anreiz')p.cash=money(p.cash+800);else if(choice==='audit'){if(target?.hand?.length)target.hand.splice(Math.floor(Math.random()*target.hand.length),1)}else throw Error('Option wählen')}
    else if(card==='hedge-hebel'){if(choice==='hedge')p.hedge=true;else if(choice==='hebel'){p.cash=money(p.cash+1000);p.hebelDebt=(p.hebelDebt||0)+500}else throw Error('Option wählen')}
    halt();const index=p.hand!.indexOf(card);p.hand!.splice(index,1);p.cardPlays=[...(p.cardPlays||[]),{round:g.round}];setBanner(card,p,before,{choice,stockName:needsStock?stock?.name:undefined,target:needsTarget?target:undefined,count:qty,playedFromHand:true});log(`${p.name} spielt ${cardData[card].title}`);return;
  }
  if(type==='reorderTop'){
    if(!p.insiderPeek||!g.topCards?.length)throw Error('Keine Karten zum Ordnen');
    const order=input.order,top=g.topCards;
    if(!Array.isArray(order)||order.length!==top.length||new Set(order).size!==order.length||order.some(x=>!Number.isInteger(x)||x<0||x>=top.length))throw Error('Ungültige Reihenfolge');
    g.topCards=order.map(x=>top[x as number]);p.insiderPeek=undefined;log(`${p.name} ordnet die obersten ${top.length} Karten neu`);return;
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
    if(input.effect==='cash'){const target=g.players.find(x=>x.id===String(input.target))||p;if(target.cash+change<0)throw Error('Geld kann nicht negativ werden');target.cash=money(target.cash+change);log(`${label}: ${target.name} ${change>=0?'+':''}$${change.toFixed(2)}`)}
    else{if(!stock)throw Error('Firma wählen');record(stock,input.effect==='percent'?stock.price*(1+change/100):stock.price+change);log(`${label}: ${stock.symbol} ${change>=0?'+':''}${change}${input.effect==='percent'?'%':' $'}`)}halt();return;
  }
  if(type==='tick'){
    if(!g.started||g.finished)return;
    if(g.pause)return;
    if(g.eventDue){applyEconomicEvent();resumeMarket();drawFor(g.players[g.turn]);startTimer();return}
    if(!g.eventDue&&!g.turnEndsAt){startTimer();return}
    if(!g.eventDue&&g.turnEndsAt&&Date.now()>=g.turnEndsAt){nextTurn(true);return}
    if(!g.stocks.some(stock=>stock.running)){if(Date.now()-g.lastTick>=3000){resumeMarket();log('Kursüberwachung: eingefrorene Kurse automatisch neu gestartet')}return}
    if(Date.now()-g.lastTick<1950||!g.stocks.some(s=>s.running))return;
    g.lastTick=Date.now();g.stocks.forEach((s,j)=>{if(!s.running)return;const available=Math.max(1,availability(j));const scarcity=Math.min(2,1+Math.log10(30/available));record(s,s.price*(1+(Math.random()*4-2)*scarcity/100))});return;
  }
  throw Error('Unbekannte Aktion');
}
