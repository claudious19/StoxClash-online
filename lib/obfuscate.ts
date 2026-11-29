import {compressToUint8Array,decompressFromUint8Array} from 'lz-string';
import type {Game} from './game';

/*
 * VERSCHLEIERUNG, KEINE SICHERHEIT.
 * Der Spielstand wird komprimiert und mit einem aus der PIN abgeleiteten Schlüsselstrom
 * verknüpft, damit Handkarten und Stapel nicht im Klartext im Netzwerk-Tab oder in der
 * Firebase-Konsole stehen. Wer den Code analysiert, kann es rückgängig machen.
 */
const parts=['Sx','7c','Kq','!m','2v','Lp'];

function keystream(pin:string,length:number){
  let hash=2166136261;
  for(const char of parts.join('')+pin+parts.slice().reverse().join(''))hash=Math.imul(hash^char.charCodeAt(0),16777619);
  let x=(hash>>>0)||1;
  const out=new Uint8Array(length);
  for(let i=0;i<length;i++){x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;out[i]=x&255}
  return out;
}

function xor(bytes:Uint8Array,pin:string){
  const key=keystream(pin,bytes.length),out=new Uint8Array(bytes.length);
  for(let i=0;i<bytes.length;i++)out[i]=bytes[i]^key[i];
  return out;
}

function toBase64(bytes:Uint8Array){
  let binary='';
  for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
  return btoa(binary);
}

function fromBase64(text:string){
  const binary=atob(text),bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  return bytes;
}

export function encode(game:Game,pin:string):string{
  return toBase64(xor(compressToUint8Array(JSON.stringify(game)),pin));
}

export function decode(text:string,pin:string):Game{
  const json=decompressFromUint8Array(xor(fromBase64(text),pin));
  if(!json)throw Error('Spielstand beschädigt');
  return JSON.parse(json) as Game;
}
