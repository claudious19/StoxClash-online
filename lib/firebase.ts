'use client';
import {initializeApp,type FirebaseApp} from 'firebase/app';
import {getAuth,signInAnonymously,type Auth} from 'firebase/auth';
import {getDatabase,ref,onValue,type Database} from 'firebase/database';
import {firebaseConfig} from './firebase-config';

let instance:{app:FirebaseApp;auth:Auth;db:Database}|null=null;
let serverOffset=0;
let offsetReady:Promise<void>=Promise.resolve();
let signingIn:Promise<unknown>|null=null;

/**
 * Initialisiert Firebase einmal pro Tab.
 * Die Spiellogik (lib/game.ts) nutzt Date.now() für Zugzeit und Ticks. Damit alle Geräte
 * dieselbe Uhr haben, wird Date.now global um den Serverzeit-Offset der Realtime Database
 * korrigiert. So bleibt lib/game.ts unverändert.
 */
export function firebase(){
  if(instance)return instance;
  if(!firebaseConfig.apiKey||!firebaseConfig.databaseURL)throw Error('Firebase ist nicht konfiguriert');
  const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getDatabase(app);
  const originalNow=Date.now.bind(Date);
  Date.now=()=>originalNow()+serverOffset;
  offsetReady=new Promise(resolve=>{onValue(ref(db,'.info/serverTimeOffset'),snap=>{serverOffset=Number(snap.val())||0;resolve()})});
  instance={app,auth,db};
  return instance;
}

/** Liefert die UID des angemeldeten Spielers. Ohne Anmeldung wird anonym angemeldet. */
export async function ready():Promise<string>{
  const {auth}=firebase();
  await auth.authStateReady();
  if(!auth.currentUser){
    signingIn??=signInAnonymously(auth).finally(()=>{signingIn=null});
    try{await signingIn}catch{throw Error('Anmeldung fehlgeschlagen. Ist die anonyme Anmeldung in Firebase aktiviert?')}
  }
  await offsetReady;
  return auth.currentUser!.uid;
}
