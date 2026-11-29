'use client';
import {ref,onValue,onDisconnect,set,remove,serverTimestamp} from 'firebase/database';
import {firebase} from './firebase';

/**
 * Eine Sitzung pro Spieler: Dieser Tab trägt sich unter /presence/{pin}/{uid} ein.
 * Öffnet derselbe Spieler die Partie in einem weiteren Tab, übernimmt der neue Tab,
 * und der alte erhält onKicked(). Bei Verbindungsabbruch löscht Firebase den Eintrag.
 * Gibt eine Funktion zurück, die den Eintrag wieder freigibt.
 */
export function claim(pin:string,uid:string,onKicked:()=>void):()=>void{
  const {db}=firebase(),conn=crypto.randomUUID(),me=ref(db,`presence/${pin}/${uid}`);
  let active=true,written=false;  const write=()=>{
    onDisconnect(me).remove().then(()=>{if(!active)return;written=true;return set(me,{conn,at:serverTimestamp()})}).catch(()=>{});
  };
  const stopConnected=onValue(ref(db,'.info/connected'),snap=>{if(snap.val()===true&&active)write()});
  const stopWatching=onValue(me,snap=>{
    const value=snap.val() as {conn?:string}|null;
    if(active&&written&&value&&value.conn!==conn){active=false;stop();onKicked()}
  },()=>{});
  function stop(){stopConnected();stopWatching()}
  return ()=>{
    if(!active)return;
    active=false;stop();
    onDisconnect(me).cancel().catch(()=>{});
    remove(me).catch(()=>{});
  };
}
