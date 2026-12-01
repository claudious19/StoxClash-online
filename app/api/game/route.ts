import { NextRequest,NextResponse } from 'next/server';
import { env } from 'cloudflare:workers';
import { CLEANUP_DELAY_MS,fresh,publicGame,act, type Game } from '@/lib/game';
export const runtime='edge';
export const dynamic='force-dynamic';
const json=(value:unknown,status=200)=>NextResponse.json(value,{status,headers:{'Cache-Control':'private, no-store, max-age=0'}});
function view(game:Game,token:string,revision:number){const result=publicGame(game,token);return {...result,revision,isMyTurn:game.started&&!game.finished&&game.players[game.turn]?.id===result.me};}
const db=()=>{if(!env.DB)throw Error('Datenbank nicht verfügbar');return env.DB};
const error=(message:string,status=400)=>json({error:message},status);
// Räumt beendete Partien auf, deren Spieler den Tab vor Ablauf der Frist geschlossen haben.
async function sweep(){try{await db().prepare("DELETE FROM games WHERE json_extract(state,'$.finished') = 1 AND updated_at < ?").bind(Date.now()-CLEANUP_DELAY_MS).run()}catch{}}
async function row(pin:string){return db().prepare('SELECT state, revision FROM games WHERE pin = ?').bind(pin).first<{state:string;revision:number}>()}
export async function GET(req:NextRequest){try{const pin=req.nextUrl.searchParams.get('pin')||'',token=req.nextUrl.searchParams.get('token')||'';const found=await row(pin);if(!found)return error('Spiel nicht gefunden',404);return json(view(JSON.parse(found.state),token,found.revision));}catch(e){return error(e instanceof Error?e.message:'Fehler')}}
export async function POST(req:NextRequest){
  try{
    const body=await req.json() as Record<string,unknown>,type=String(body.type||'');
    const name=String(body.name||'').trim().slice(0,32),token=String(body.token||''),pin=String(body.pin||'').trim();
    if(type==='create'){
      if(!name) return error('Name eingeben');
      const deck=Number(body.deck);if(!Number.isInteger(deck)||deck<6||deck>500)return error('Stapelgrösse 6 bis 500');
      await sweep();
      for(let attempt=0;attempt<10;attempt++){
        const generated=String(Math.floor(100000+Math.random()*900000)),secret=crypto.randomUUID(),game=fresh(generated,name,secret,deck);
        try{await db().prepare('INSERT INTO games (pin,state,revision,updated_at) VALUES (?,?,0,?)').bind(generated,JSON.stringify(game),Date.now()).run();return json({game:view(game,secret,0),token:secret});}catch{continue}
      }return error('PIN konnte nicht erstellt werden',503);
    }
    if(!/^\d{6}$/.test(pin))return error('Sechsstellige PIN eingeben');
    if(type==='cleanup'){
      const found=await row(pin);if(!found)return json({deleted:true});
      const game=JSON.parse(found.state) as Game;
      if(!game.finished||!game.players.some(p=>p.token===token))return error('Partie kann nicht gelöscht werden',403);
      await db().prepare("DELETE FROM games WHERE pin = ? AND json_extract(state,'$.finished') = 1").bind(pin).run();
      return json({deleted:true});
    }
    for(let attempt=0;attempt<5;attempt++){
      const found=await row(pin);if(!found)return error('Spiel nicht gefunden',404);
      const game=JSON.parse(found.state) as Game;let secret=token;
      if(type==='join'){
        if(game.finished)return error('Diese Partie ist beendet');if(game.started) return error('Spiel läuft bereits');if(!name)return error('Name eingeben');if(game.players.some(p=>p.name.toLocaleLowerCase('de-CH')===name.toLocaleLowerCase('de-CH')))return error('Dieser Spielername ist bereits vergeben');if(game.players.length>=12)return error('Lobby ist voll');
        secret=crypto.randomUUID();game.players.push({id:crypto.randomUUID(),token:secret,name,cash:700,holdings:[0,0,0,0,0,0],drawn:false,hand:[],trades:[]});game.log.unshift({text:`${name} ist beigetreten`,time:Date.now()});
      } else {
        if(type==='tick'&&(!game.started||game.finished||!!game.pause||(!game.eventDue&&!!game.turnEndsAt&&Date.now()<game.turnEndsAt&&((game.stocks.some(s=>s.running)&&Date.now()-game.lastTick<1950)||(!game.stocks.some(s=>s.running)&&Date.now()-game.lastTick<3000)))))return json({game:view(game,secret,found.revision)});
        act(game,secret,body);
      }
      const updated=await db().prepare('UPDATE games SET state=?, revision=revision+1, updated_at=? WHERE pin=? AND revision=?').bind(JSON.stringify(game),Date.now(),pin,found.revision).run();
      if(updated.meta.changes===1)return type==='leave'?json({left:true}):json({game:view(game,secret,found.revision+1),token:secret});
      continue;
    }return error('Gleichzeitige Aktion. Bitte erneut versuchen',409);
  }catch(e){return error(e instanceof Error?e.message:'Aktion fehlgeschlagen')}
}
