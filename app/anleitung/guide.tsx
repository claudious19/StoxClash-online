'use client';
import {useEffect,useState} from 'react';
import {SpinnerWheel} from '@/components/spinner-wheel';
import {guideImageUrl,preloadGuideImages} from '@/lib/guide-images';
import {withBase} from '@/lib/base-path';
import {CARTEL_SHARE,EVENT_CHANCE_PER_TURN,HAND_LIMIT,TURN_DURATION_MS,actionCards,bonusCards,cardData,companies,dualCards,eventCards,eventData,marketCards,penaltyCards,type CardId} from '@/lib/game';

const groups:{id:string;label:string;when:string;cards:CardId[]}[]=[
  {id:'markt',label:'Markt',when:'Aus der Hand spielen',cards:marketCards},
  {id:'aktion',label:'Aktion',when:'Aus der Hand spielen',cards:actionCards},
  {id:'bonus',label:'Bonus',when:'Aus der Hand spielen',cards:bonusCards},
  {id:'dual',label:'Dual',when:'Aus der Hand spielen, einen Effekt wählen',cards:dualCards},
  {id:'ereignis',label:'Ereignis',when:'Wirkt sofort beim Ziehen',cards:eventCards},
  {id:'strafe',label:'Strafe',when:'Zufällig gezogen, wenn du eine Regel verletzt',cards:penaltyCards},
];
// Kurzform der Karteneffekte, passend zu act() in lib/game.ts. Fehlt eine Karte, erscheint ihr Kartentext.
type Effect={value:string;name?:string;text:string;tone?:'up'|'down'};
type Effects={list:Effect[];either?:boolean;note?:string};
const protection:Effect={value:'1× Schutz',text:'vor Margin Call oder Luxusuhr'};
const effects:Partial<Record<CardId,Effects>>={
  'block-trade':{list:[{value:'Bis zu 5',text:'Aktien einer Firma verkaufen'},{value:'+2 Aktien',text:'von zufälligen Firmen erhalten',tone:'up'}]},
  kurskorrektur:{list:[{value:'Ø 3 Werte',text:'Kurs einer Firma wird zum Schnitt der letzten drei'}]},
  kurssteigerung:{list:[{value:'+5 %',text:'auf den Kurs einer Firma',tone:'up'},{value:'Dann kaufen',text:'zum neuen Kurs der Firma'}]},
  panikverkauf:{list:[{value:'−5 %',text:'auf den Kurs einer Firma',tone:'down'},{value:'Dann verkaufen',text:'zum neuen Kurs der Firma'}]},
  insider:{list:[{value:'3 Karten',text:'oben im Stapel ansehen und neu ordnen'}]},
  'stop-loss':{list:[protection]},
  liquiditaetsspritze:{list:[{value:'+$1’000',text:'für dich aus der Bank',tone:'up'}]},
  preisanker:{list:[{value:'−10 %',text:'auf deinen nächsten Kauf',tone:'up'},{value:'+10 %',text:'auf deinen nächsten Verkauf',tone:'up'}],either:true,note:'In diesem Zug, max. $1’000 Vorteil'},
  kartenverzicht:{list:[{value:'−1 Karte',text:'für alle anderen Spieler',tone:'down'}]},
  cashback:{list:[{value:'+$300',text:'je Karte, die du diese Runde gespielt hast',tone:'up'}],note:'Höchstens $1’800'},
  'stiller-teilhaber':{list:[{value:'+$500',text:'vom Mitspieler mit dem meisten Bargeld',tone:'up'}]},
  dividendenwelle:{list:[{value:'+$100',text:'für jede Aktie in deinem Depot',tone:'up'}]},
  'buyback-bonus':{list:[{name:'Buyback',value:'+10 %',text:'auf den Kurs einer Firma in deinem Depot',tone:'up'},{name:'Bonus',value:'+2 Karten',text:'vom Stapel ziehen',tone:'up'}],either:true},
  'anreiz-audit':{list:[{name:'Anreiz',value:'+$800',text:'für dich aus der Bank',tone:'up'},{name:'Audit',value:'−1 Karte',text:'für einen Spieler deiner Wahl',tone:'down'}],either:true},
  'hedge-hebel':{list:[{...protection,name:'Hedge'},{name:'Hebel',value:'+$1’000',text:'sofort, dafür −$500 am Rundenende',tone:'up'}],either:true},
  bullenmarkt:{list:[{value:'+10 %',text:'auf die Kurse aller Firmen',tone:'up'}]},
  baerenmarkt:{list:[{value:'−10 %',text:'auf die Kurse aller Firmen',tone:'down'}]},
  'margin-call':{list:[{value:'−1 Karte',text:'aus deiner Hand, du wählst',tone:'down'},{value:'−$800',text:'von deinem Bargeld',tone:'down'}],either:true},
  grossmutter:{list:[{value:'+2 Aktien',text:'von zufälligen Firmen erhalten',tone:'up'}]},
  zinsentscheid:{list:[{value:'−5 %',text:'auf die Kurse aller Firmen',tone:'down'},{value:'+$500',text:'für dich aus der Bank',tone:'up'}]},
  luxusuhr:{list:[{value:'−$4’000',text:'von deinem Bargeld',tone:'down'}]},
  skandal:{list:[{value:'−20 %',text:'auf den Kurs einer zufälligen Firma',tone:'down'}]},
  compliance:{list:[{value:'−3 Karten',text:'aus deiner Hand, du wählst',tone:'down'}]},
  liquiditaet:{list:[{value:'3 Runden',text:'darfst du keine Aktien kaufen',tone:'down'}]},
  steuer:{list:[{value:'−$100',text:'je Handel der letzten zwei Runden',tone:'down'}],note:'Mindestens $100'},
};
// Zahl und Einheit bleiben zusammen, damit kein einzelnes Zeichen umbricht.
const glue=(text:string)=>text.replace(/(\S*\d\S*) (?=\S)/g,'$1\u00a0').replace(/−\$/g,'−\u2060$$');
const wheelCenters=[0,52.5,105,157.5,210,262.5,300,322.5];
// Bewusst ohne toLocaleString: Server und Browser liefern für de-CH verschiedene Apostrophe.
const usd=(n:number)=>'$'+String(n).replace(/\B(?=(\d{3})+$)/g,'’');
const oneDecimal=(n:number)=>String(Math.round(n*10)/10);
const jumps=[['ziel','Ziel'],['zug','Spielzug'],['markt','Markt'],['strafen','Strafen'],['karten','Karten'],['events','Events'],['ende','Spielende']];

function Goal(){
  const [sold,setSold]=useState(false);
  const rows=[{name:'Mia',cash:2400,shares:1100},{name:'Leo',cash:sold?4500:900,shares:sold?0:3600}];
  const winner=rows[0].cash>rows[1].cash?0:1;
  return <section id="ziel" className="g-section"><h2>Am Ende zählt nur dein Bargeld</h2>
    <div className="g-panel">
      <div className="g-key"><span><i className="g-cash"/>Bargeld</span><span><i className="g-shares"/>Aktien (zählen nicht)</span></div>
      <div aria-live="polite">{rows.map((row,index)=><div className="g-player" key={row.name}><b>{row.name}</b><div className="g-bar"><div className="g-cash" style={{width:`${row.cash/45}%`}}>{usd(row.cash)}</div>{row.shares>0&&<div className="g-shares" style={{width:`${row.shares/45}%`}}>{usd(row.shares)}</div>}</div><strong>{index===winner?'Gewinnt':''}</strong></div>)}</div>
      <button type="button" className="g-button" onClick={()=>setSold(!sold)}>{sold?'Verkauf zurücknehmen':'Leo verkauft seine Aktien'}</button>
    </div>
  </section>;
}

function Turn(){
  const steps:[string,string][]=[['Karte ziehen','automatisch'],['Karten spielen','so viele du willst'],['Aktien handeln','kaufen oder verkaufen'],['Zug beenden','nächster Spieler']];
  return <section id="zug" className="g-section"><h2>Dein Zug</h2>
    <ol className="g-steps">{steps.map(([title,detail],index)=><li key={title}><span>{index+1}</span><b>{title}</b><small>{detail}</small>{(index===1||index===2)&&<em>beliebige Reihenfolge</em>}</li>)}</ol>
    <div className="g-timer"><div className="g-timeline"><span/></div><b>{TURN_DURATION_MS/1000} Sekunden</b><small>Danach ist automatisch der nächste Spieler dran</small></div>
  </section>;
}

function Market(){
  const [players,setPlayers]=useState(4),[owned,setOwned]=useState(8);
  const supply=30+Math.max(0,players-4)*7,count=Math.min(owned,supply),percent=count/supply*100,over=count>supply/2;
  const swing=2*Math.min(2,1+Math.log10(30/Math.max(1,supply-count)));
  return <section id="markt" className="g-section"><h2>Der Markt</h2>
    <div className="g-facts"><div><strong>{companies.length}</strong><span>Firmen</span></div><div><strong>$700</strong><span>Startgeld</span></div><div><strong>2 s</strong><span>bis zum nächsten Kurs</span></div></div>
    <div className="g-panel">
      <h3>Je knapper, desto wilder</h3>
      <div className="g-sliders">
        <label><span>Spieler <b>{players}</b></span><input type="range" min={2} max={8} value={players} onChange={e=>setPlayers(Number(e.target.value))}/></label>
        <label><span>Deine Aktien einer Firma <b>{count} von {supply}</b></span><input type="range" min={0} max={supply} value={count} onChange={e=>setOwned(Number(e.target.value))}/></label>
      </div>
      <div className={over?'g-meter over':'g-meter'}><div style={{width:`${percent}%`}}/><span>50 %</span></div>
      <dl className="g-results" aria-live="polite"><div><dt>Noch am Markt</dt><dd>{supply-count}</dd></div><div><dt>Kurs schwankt um bis zu</dt><dd>±{oneDecimal(swing)} %</dd></div><div className={over?'bad':''}><dt>Strafkarte ab</dt><dd>{Math.floor(supply/2)+1} Aktien</dd></div></dl>
      <p className={over?'g-note bad':'g-note'} aria-live="polite">{over?'Grenze überschritten: einmal Strafe, weitere Käufe kosten keine neue.':'Unter der Grenze: keine Strafe.'}</p>
    </div>
  </section>;
}

function Penalties(){
  const bar=(label:string,share:number,limit:number)=><div className="g-rule-bar" key={label}><span>{label}</span><div><i style={{width:`${share}%`}}/><em style={{left:`${limit}%`}}/></div><b>{share}&nbsp;%</b></div>;
  return <section id="strafen" className="g-section"><h2>Dafür gibt es eine Strafkarte</h2>
    <ul className="g-rules">
      <li><h3>Übermacht</h3><div className="g-rule-art" aria-hidden="true">{bar('CHIP',57,50)}</div><b className="g-rule-limit">Über 50&nbsp;% an einer Firma</b><p>Nur beim Überschreiten</p></li>
      <li><h3>Anti-Kartell-Regel</h3><div className="g-rule-art" aria-hidden="true">{bar('MEDI',43,CARTEL_SHARE*100)}{bar('AUTO',43,CARTEL_SHARE*100)}</div><b className="g-rule-limit">Über {CARTEL_SHARE*100}&nbsp;% an zwei Firmen</b><p>Sobald die zweite dazukommt</p></li>
      <li><h3>Verschleppung</h3><div className="g-rule-art g-rule-hand" aria-hidden="true">{Array.from({length:HAND_LIMIT+1},(_,index)=><i key={index} className={index>=HAND_LIMIT?'over':''}/>)}</div><b className="g-rule-limit">Über {HAND_LIMIT} Karten am Zugende</b><p>Im letzten Zug ohne Folgen</p></li>
      <li><h3>Daytrading</h3><div className="g-rule-art g-rule-flow" aria-hidden="true"><span>Kauf</span><span>Verkauf</span><span className="over">Kauf</span></div><b className="g-rule-limit">Zweimal hin und her wechseln</b><p>Gleiche Firma, gleicher Zug</p></li>
    </ul>
    <p className="g-note">Anti-Kartell, Verschleppung und Daytrading zusammen: höchstens eine Strafe pro Zug.</p>
  </section>;
}

function Cards(){
  const [active,setActive]=useState(groups[0].id),group=groups.find(item=>item.id===active)!;
  return <section id="karten" className="g-section"><h2>Die Karten</h2>
    <div className="g-tabs" role="group" aria-label="Kartenart">{groups.map(item=><button type="button" key={item.id} aria-pressed={item.id===active} onClick={()=>setActive(item.id)}>{item.label}</button>)}</div>
    <p className="g-when" aria-live="polite">{group.when}</p>
    <ul className="g-cards">{group.cards.map(card=>{const info=effects[card];return <li key={card}><img src={guideImageUrl(card)} alt="" width={200} height={200}/><h3>{cardData[card].title}</h3><div className="g-effects">{info?info.list.map((item,index)=><div className="g-effect" key={item.value}>{index>0&&info.either&&<em>oder</em>}<div><b className={item.tone}>{glue(item.value)}</b>{item.name&&<strong>{item.name}</strong>}</div><span>{glue(item.text)}</span></div>):<p>{cardData[card].description}</p>}{info?.note&&<small>{glue(info.note)}</small>}</div></li>})}</ul>
  </section>;
}

function Events(){
  const [spin,setSpin]=useState(1),[rotation,setRotation]=useState(0);
  const pick=(number:number)=>{setSpin(number);setRotation(previous=>previous+720+((360-wheelCenters[number-1]-(previous%360)+360)%360))};
  const event=eventData[spin];
  return <section id="events" className="g-section"><h2>Wirtschaftsevents</h2>
    <div className="g-facts"><div><strong>{EVENT_CHANCE_PER_TURN*100} %</strong><span>Chance bei jedem Zugwechsel</span></div><div><strong>1–6</strong><span>Skandale, je {oneDecimal(52.5/3.6)} %</span></div><div><strong>7, 8</strong><span>Boom und Crash, je {oneDecimal(22.5/3.6)} %</span></div></div>
    <div className="g-panel g-event">
      <div><SpinnerWheel rotation={rotation} result={spin}/>
      <div className="g-numbers" role="group" aria-label="Event wählen">{wheelCenters.map((_,index)=><button type="button" key={index} aria-label={`Event ${index+1}: ${eventData[index+1].title}`} aria-pressed={spin===index+1} onClick={()=>pick(index+1)}>{index+1}</button>)}</div></div>
      <div aria-live="polite"><h3>{event.title}</h3><ul className="g-changes">{companies.map(([symbol,name],index)=>{const change=event.changes[index];return <li key={symbol}><span title={name}>{symbol}</span><div><i className={change<0?'down':'up'} style={{width:`${Math.abs(change)/45*50}%`}}/></div><b>{change>0?'+':'−'}{Math.abs(change)} %</b></li>})}</ul><p className="g-note">Bei tiefen Kursen gilt ein Mindestbetrag in Dollar.</p></div>
    </div>
  </section>;
}

function Finish(){
  const cases=[['Nachziehstapel leer','Letzter Zug fertig, höchstes Bargeld gewinnt'],['Gleich viel Bargeld','Alle mit dem Höchstbetrag gewinnen'],['Nur noch ein Spieler','Abbruch ohne Sieger'],['Spielleitung geht','Nächster Spieler übernimmt']];
  return <section id="ende" className="g-section"><h2>Spielende und Sonderfälle</h2><dl className="g-cases">{cases.map(([title,result])=><div key={title}><dt>{title}</dt><dd>{result}</dd></div>)}</dl></section>;
}

export function Guide(){
  useEffect(preloadGuideImages,[]);
  return <main className="app guide"><header className="topbar"><a className="brand" href={withBase('/')}><img className="brandmark" src={withBase('/logo-mark.png')} alt=""/><span>STOX <strong>CLASH</strong></span></a><a className="g-back" href={withBase('/')}>Zur Startseite</a></header>
    <div className="g-page"><h1>So spielst du Stox Clash</h1><nav className="g-nav" aria-label="Abschnitte">{jumps.map(([id,label])=><a key={id} href={`#${id}`}>{label}</a>)}</nav>
    <Goal/><Turn/><Market/><Penalties/><Cards/><Events/><Finish/>
    <a className="g-start" href={withBase('/')}>Partie eröffnen oder beitreten</a></div></main>;
}
