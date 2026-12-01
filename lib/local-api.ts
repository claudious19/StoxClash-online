'use client';
/*
 * Ersatz für die frühere Server-API app/api/game/route.ts.
 * Läuft im Browser und spricht direkt mit der Firebase Realtime Database.
 * apiFetch() verhält sich wie fetch('/api/game...'): gleiche Anfragen, gleiche Antworten,
 * gleiche Fehlermeldungen. Deshalb mussten die Komponenten kaum angepasst werden.
 *
 * Datenmodell:  /games/{pin} = { meta: {revision, updatedAt, started, finished, players},
 *                                members: {uid: true}, state: verschleierter Spielstand }
 */
import {ref,onValue,onDisconnect,runTransaction,type Unsubscribe} from 'firebase/database';
import {fresh,publicGame,act,type Game} from './game';
import {firebase,ready} from './firebase';
import {encode,decode} from './obfuscate';
import {claim} from './presence';

type Meta={revision:number;updatedAt:number;started:boolean;finished:boolean;players:number};
type GameNode={meta:Meta;members?:Record<string,boolean>;state:string};
type Watch={pin:string;uid:string;stop:Unsubscribe;loaded:Promise<void>;node:GameNode|null;error?:ApiError;release?:()=>void};

class ApiError extends Error{constructor(message:string,public status=400){super(message)}}

const KICKED='Diese Partie ist jetzt in einem anderen Tab oder Gerät geöffnet';
const kicked=new Set<string>();
let watch:Watch|null=null;

/*
 * Versteckter Testbefehl für die Browser-Konsole: stox.deck = 2 setzt die Stapelgrösse der nächsten
 * Partien, die dieser Tab erstellt (auch unter dem Minimum von 6). stox.deck = null oder Neuladen hebt es auf.
 */
let deckOverride:number|null=null;
if(typeof window!=='undefined'){
  Object.defineProperty(window,'stox',{configurable:true,enumerable:false,value:Object.freeze({
    get deck(){return deckOverride},
    set deck(value:number|null){
      if(value===null||value===undefined){deckOverride=null;console.info('Stapelgrösse: wieder wie im Formular');return}
      const number=Number(value);
      if(!Number.isInteger(number)||number<1||number>500){console.warn('Stapelgrösse: ganze Zahl von 1 bis 500, oder null zum Aufheben');return}
      deckOverride=number;console.info(`Stapelgrösse für neue Partien: ${number} (gilt bis zum Neuladen)`);
    },
  })});
}

function view(game:Game,uid:string,revision:number){
  const result=publicGame(game,uid);
  return {...result,revision,isMyTurn:game.started&&!game.finished&&game.players[game.turn]?.id===result.me};
}

function meta(game:Game,revision:number):Meta{
  return {revision,updatedAt:Date.now(),started:game.started,finished:game.finished,players:game.players.length};
}

/** Gleiche Drosselung wie bisher auf dem Server: Ticks ohne Wirkung werden nicht geschrieben. */
function tickNotDue(game:Game){
  const now=Date.now(),running=game.stocks.some(s=>s.running);
  return !game.started||game.finished||!!game.pause||(!game.eventDue&&!!game.turnEndsAt&&now<game.turnEndsAt&&((running&&now-game.lastTick<1950)||(!running&&now-game.lastTick<3000)));
}

function stopWatch(){
  if(!watch)return;
  watch.stop();watch.release?.();watch=null;
}

/** Hält genau eine Partie per Echtzeit-Abo aktuell. Alle Abfragen lesen aus diesem Stand. */
function watchGame(pin:string,uid:string):Watch{
  if(watch&&watch.pin===pin&&watch.uid===uid)return watch;
  stopWatch();
  let resolve!:()=>void;
  const current:Watch={pin,uid,stop:()=>{},loaded:new Promise<void>(r=>{resolve=r}),node:null};
  current.stop=onValue(ref(firebase().db,'games/'+pin),snap=>{
    const value=snap.val() as GameNode|null;
    // Wurde die beendete Partie schon gelöscht (oder die PIN neu vergeben), bleibt hier das Ergebnis stehen.
    if(current.node?.meta.finished&&!value?.meta.finished){current.release?.();current.release=undefined;return}
    current.node=value;current.error=undefined;resolve();
    if(value?.meta.finished&&value.members?.[uid])deleteOnDisconnect(pin);
    if(!current.release&&current.node?.members?.[uid])current.release=claim(pin,uid,()=>{
      kicked.add(pin);current.release=undefined;if(watch===current)stopWatch();
    });
  },()=>{
    current.error=new ApiError('Spiel nicht gefunden',404);resolve();
    if(watch===current){current.release?.();watch=null}
  });
  watch=current;
  return current;
}

/** Schliessen alle den Tab vor Ablauf der Frist, löscht Firebase die beendete Partie beim Verbindungsende. */
const armed=new Set<string>();
function deleteOnDisconnect(pin:string){
  if(armed.has(pin))return;
  armed.add(pin);
  onDisconnect(ref(firebase().db,'games/'+pin)).remove().catch(()=>{armed.delete(pin)});
}

/** Löscht eine beendete Partie. Die Security Rules erlauben das nur Mitgliedern und nur nach Spielende. */
async function cleanup(pin:string){
  try{
    const result=await runTransaction(ref(firebase().db,'games/'+pin),(current:GameNode|null)=>current===null||current.meta.finished?null:undefined,{applyLocally:false});
    if(!result.committed)return {deleted:false};
  }catch{
    // Abgelehnt heisst meist: ein anderer war schneller und die Partie ist schon weg.
  }
  if(armed.delete(pin))onDisconnect(ref(firebase().db,'games/'+pin)).cancel().catch(()=>{});
  if(watch?.pin===pin)stopWatch();
  return {deleted:true};
}

async function loadedGame(pin:string,uid:string){
  if(kicked.has(pin))throw new ApiError(KICKED,409);
  const current=watchGame(pin,uid);
  await current.loaded;
  if(current.error)throw current.error;
  if(!current.node)throw new ApiError('Spiel nicht gefunden',404);
  return current.node;
}

async function getGame(pin:string){
  const uid=await ready();
  if(!/^\d{6}$/.test(pin))throw new ApiError('Spiel nicht gefunden',404);
  const node=await loadedGame(pin,uid).catch(error=>{
    throw error instanceof ApiError&&error.status===404?new ApiError('Diese Partie ist beendet.',404):error;
  });
  return view(decode(node.state,pin),uid,node.meta.revision);
}

async function createGame(name:string,formDeck:number,uid:string){
  if(!name)throw new ApiError('Name eingeben');
  const deck=deckOverride??formDeck;
  if(deckOverride===null&&(!Number.isInteger(deck)||deck<6||deck>500))throw new ApiError('Stapelgrösse 6 bis 500');
  const {db}=firebase();
  for(let attempt=0;attempt<10;attempt++){
    const pin=String(Math.floor(100000+Math.random()*900000)),game=fresh(pin,name,uid,deck);
    try{
      const result=await runTransaction(ref(db,'games/'+pin),(current:GameNode|null)=>{
        if(current!==null)return;
        return {meta:meta(game,0),members:{[uid]:true},state:encode(game,pin)};
      },{applyLocally:false});
      if(result.committed){kicked.delete(pin);watchGame(pin,uid);return {game:view(game,uid,0),token:uid}}
    }catch{continue}
  }
  throw new ApiError('PIN konnte nicht erstellt werden',503);
}

function join(game:Game,name:string,uid:string){
  if(game.finished)throw new ApiError('Diese Partie ist beendet');
  if(game.started)throw new ApiError('Spiel läuft bereits');
  if(!name)throw new ApiError('Name eingeben');
  if(game.players.some(p=>p.token===uid))throw new ApiError('Du bist bereits in dieser Partie');
  if(game.players.some(p=>p.name.toLocaleLowerCase('de-CH')===name.toLocaleLowerCase('de-CH')))throw new ApiError('Dieser Spielername ist bereits vergeben');
  if(game.players.length>=12)throw new ApiError('Lobby ist voll');
  game.players.push({id:crypto.randomUUID(),token:uid,name,cash:700,holdings:[0,0,0,0,0,0],drawn:false,hand:[],trades:[]});
  game.log.unshift({text:`${name} ist beigetreten`,time:Date.now()});
}

async function postAction(body:Record<string,unknown>){
  const uid=await ready(),type=String(body.type||''),name=String(body.name||'').trim().slice(0,32),pin=String(body.pin||'').trim();
  if(type==='create')return createGame(name,Number(body.deck),uid);
  if(!/^\d{6}$/.test(pin))throw new ApiError('Sechsstellige PIN eingeben');
  if(type==='cleanup')return cleanup(pin);
  const node=await loadedGame(pin,uid);
  if(type==='tick'){const game=decode(node.state,pin);if(tickNotDue(game))return {game:view(game,uid,node.meta.revision)}}

  let failure:unknown=null,skipped=false,updated:Game|null=null,revision=0;
  let result;
  try{
    result=await runTransaction(ref(firebase().db,'games/'+pin),(current:GameNode|null)=>{
      failure=null;skipped=false;updated=null;
      if(current===null){failure=new ApiError('Spiel nicht gefunden',404);return}
      try{
        const game=decode(current.state,pin),members={...(current.members||{})};
        if(type==='join'){join(game,name,uid);members[uid]=true}
        else{
          if(type==='tick'&&tickNotDue(game)){skipped=true;return}
          act(game,uid,body);
        }
        if(!game.players.some(p=>p.token===uid))delete members[uid];
        updated=game;revision=current.meta.revision+1;
        if(game.players.length===0)return null;
        return {meta:meta(game,revision),members,state:encode(game,pin)};
      }catch(error){failure=error;return}
    });
  }catch{
    throw new ApiError('Aktion von der Datenbank abgelehnt. Bitte neu laden.',403);
  }
  if(failure)throw failure;
  if(skipped){const latest=await loadedGame(pin,uid);return {game:view(decode(latest.state,pin),uid,latest.meta.revision)}}
  if(!result.committed||!updated)throw new ApiError('Gleichzeitige Aktion. Bitte erneut versuchen',409);
  if(type==='leave'){if(watch?.pin===pin)stopWatch();return {left:true}}
  return {game:view(updated,uid,revision),token:uid};
}

function respond(data:unknown,status=200){
  return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json'}});
}

/** Drop-in-Ersatz für fetch('/api/game?pin=…') und fetch('/api/game',{method:'POST',…}). */
export async function apiFetch(input:string,init?:RequestInit):Promise<Response>{
  try{
    if((init?.method||'GET').toUpperCase()==='GET'){
      const url=new URL(input,'http://local');
      return respond(await getGame(url.searchParams.get('pin')||''));
    }
    return respond(await postAction(JSON.parse(String(init?.body||'{}')) as Record<string,unknown>));
  }catch(error){
    const status=error instanceof ApiError?error.status:400;
    return respond({error:error instanceof Error?error.message:'Aktion fehlgeschlagen'},status);
  }
}
