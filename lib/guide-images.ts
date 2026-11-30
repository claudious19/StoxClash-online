import {drawCards,penaltyCards,type CardId} from '@/lib/game';
import {withBase} from '@/lib/base-path';

// Verkleinerte Kartenbilder (480 px) nur für die Anleitung; die Originale bleiben im Spiel.
export const guideImageUrl=(card:CardId)=>withBase(`/guide-cards/${card}.webp`);

const cards=[...drawCards,...penaltyCards];
let loaded:HTMLImageElement[]=[];

// Lädt die Bilder im Hintergrund, sobald die Seite fertig und der Browser frei ist.
export function preloadGuideImages(){
  if((navigator as Navigator&{connection?:{saveData?:boolean}}).connection?.saveData)return()=>{};
  let timer=0,cancelled=false;
  const load=()=>{if(cancelled||loaded.length)return;loaded=cards.map(card=>{const image=new Image();image.fetchPriority='low';image.src=guideImageUrl(card);return image})};
  const schedule=()=>{timer=window.setTimeout(load,300)};
  if(document.readyState==='complete')schedule();else window.addEventListener('load',schedule,{once:true});
  return()=>{cancelled=true;window.clearTimeout(timer);window.removeEventListener('load',schedule)};
}
