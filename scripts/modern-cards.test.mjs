import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {act,fresh,publicGame,cardData,drawCards,marketCards,penaltyCards,buyCost} from '../lib/game.ts';

function game(hand=[]){
  const g=fresh('123456','Anna','anna',12);
  g.players.push({...structuredClone(g.players[0]),id:'ben',token:'ben',name:'Ben'});
  g.started=true;g.players[0].drawn=true;g.players[0].hand=hand;g.drawPile=Array(12).fill('cashback');
  g.turnEndsAt=Date.now()+60000;g.stocks.forEach(stock=>{stock.price=100;stock.previous=100});
  return g;
}
const play=(g,card,extra={})=>act(g,'anna',{type:'playCard',card,qty:0,...extra});
function noEvents(run){const previous=Math.random;Math.random=()=>.99;try{run()}finally{Math.random=previous}}

test('18 moderne Zusatzkarten und vollständige Bilddateien',()=>{
  assert.equal(drawCards.length-marketCards.length,18);
  for(const card of [...drawCards,...penaltyCards]){
    const data=cardData[card],path=['Markt','Strafe'].includes(data.category)?`public/cards/${data.image}.webp`:`public/extra-cards/${data.image}`;
    assert.ok(existsSync(path),path);
    if(!['Markt','Strafe'].includes(data.category))assert.ok(data.image.startsWith('Modern/'));
  }
});
test('Insider zeigt nur dem Besitzer Karten und verändert die nächste Ziehung',()=>{
  const g=game(['insider']);g.drawPile.splice(0,3,'cashback','preisanker','kartenverzicht');
  play(g,'insider');
  assert.equal(g.deck,12);assert.equal(g.pause.reason,'insider');assert.deepEqual(g.players[0].hand,[]);
  assert.equal('drawPile' in publicGame(g,'anna'),false);
  assert.equal('drawPile' in publicGame(g,'ben'),false);
  assert.equal(publicGame(g,'anna').pendingInsider.cards.length,3);
  assert.deepEqual(publicGame(g,'ben').pendingInsider.cards,[]);
  assert.throws(()=>act(g,'ben',{type:'resolveInsider',order:[2,1,0]}));
  assert.throws(()=>act(g,'anna',{type:'resolveInsider',order:[0,0,1]}));
  act(g,'anna',{type:'resolveInsider',order:[2,0,1]});assert.equal(g.pause,undefined);
  noEvents(()=>act(g,'anna',{type:'end'}));assert.deepEqual(g.players[1].hand,['kartenverzicht']);assert.equal(g.deck,11);
});
test('Insider funktioniert mit weniger als drei verbleibenden Karten',()=>{
  const g=game(['insider']);g.deck=1;g.drawPile=['preisanker'];play(g,'insider');
  act(g,'anna',{type:'resolveInsider',order:[0]});assert.equal(g.deck,1);assert.equal(g.drawPile[0],'preisanker');
});
test('Cashback zählt sich selbst, nur die aktuelle Runde und höchstens 1800 Dollar',()=>{
  const g=game(['cashback','cashback']);g.players[0].cardPlays=[{round:0}];play(g,'cashback');assert.equal(g.players[0].cash,1000);
  g.players[0].cardPlays=Array(8).fill({round:1});play(g,'cashback');assert.equal(g.players[0].cash,2800);
});
test('Hebel wird erst nach dem letzten Spieler der Runde zurückgezahlt',()=>{
  const g=game(['hedge-hebel']);play(g,'hedge-hebel',{choice:'hebel'});assert.equal(g.players[0].cash,1700);
  noEvents(()=>{act(g,'anna',{type:'end'});assert.equal(g.players[0].cash,1700);act(g,'ben',{type:'end'})});
  assert.equal(g.round,2);assert.equal(g.players[0].cash,1200);assert.equal(g.players[0].hebelDebt,undefined);
});
test('Preisanker ist begrenzt und verfällt beim Zugwechsel',()=>{
  assert.equal(buyCost(200,100,true),19000);
  const g=game(['preisanker']);play(g,'preisanker');noEvents(()=>act(g,'anna',{type:'end'}));assert.equal(g.players[0].nextOrderBonus,false);
});
test('Preisanker gilt genau einmal beim Verkauf',()=>{
  const g=game(['preisanker']);g.players[0].holdings[0]=20;play(g,'preisanker');
  act(g,'anna',{type:'trade',side:'sell',stock:0,qty:10});assert.equal(g.players[0].cash,1800);
  act(g,'anna',{type:'trade',side:'sell',stock:0,qty:1});assert.equal(g.players[0].cash,1900);
});
test('Stop-Loss verhindert den nächsten automatischen Geldverlust einmal',()=>{
  const g=game(['stop-loss']);play(g,'stop-loss');
  g.drawPile[0]='luxusuhr';g.players[0].drawn=false;act(g,'anna',{type:'draw'});
  assert.equal(g.players[0].cash,700);assert.equal(g.players[0].stopLoss,false);
  g.drawPile[0]='luxusuhr';g.players[0].drawn=false;act(g,'anna',{type:'draw'});assert.equal(g.players[0].cash,-3300);
});
test('Hedge bleibt bei normalen Kursschwankungen erhalten; Stop-Loss gleicht Depotverlust aus',()=>{
  const g=game();g.players[0].hedge=true;g.players[0].stopLoss=true;g.players[0].holdings[0]=1;g.lastTick=0;
  const previous=Math.random;Math.random=()=>0;try{act(g,'anna',{type:'tick'})}finally{Math.random=previous}
  assert.equal(g.players[0].hedge,true);assert.equal(g.players[0].stopLoss,false);
  assert.equal(Math.round((g.players[0].cash+g.stocks[0].price)*100),80000);
});
test('Hedge schützt vor Margin Call ohne Pause oder Kartenverlust',()=>{
  const g=game(['preisanker']);g.players[0].hedge=true;g.players[0].drawn=false;g.drawPile[0]='margin-call';
  act(g,'anna',{type:'draw'});assert.equal(g.pause,undefined);assert.equal(g.players[0].cash,700);assert.equal(g.players[0].hedge,false);assert.deepEqual(g.players[0].hand,['preisanker']);
});
test('Stiller Teilhaber überträgt 500 Dollar vom reichsten Mitspieler',()=>{
  const g=game(['stiller-teilhaber']);g.players[1].cash=200;play(g,'stiller-teilhaber');assert.equal(g.players[0].cash,1200);assert.equal(g.players[1].cash,-300);
});
test('Buyback verlangt eigene Aktien und Bonus zieht genau zwei Karten',()=>{
  const g=game(['buyback-bonus']);assert.throws(()=>play(g,'buyback-bonus',{choice:'buyback',stock:0}));
  play(g,'buyback-bonus',{choice:'bonus'});assert.equal(g.players[0].hand.length,2);assert.equal(g.deck,10);
});
test('Stop-Loss verhindert einen Verlust durch Stiller Teilhaber',()=>{
  const g=game(['stiller-teilhaber']);g.players[1].stopLoss=true;play(g,'stiller-teilhaber');
  assert.equal(g.players[1].cash,700);assert.equal(g.players[1].stopLoss,false);assert.equal(g.players[0].cash,1200);
});
test('Hedge und Stop-Loss werden bei einem Ereignis nicht doppelt verbraucht',()=>{
  const g=game();g.players[0].hedge=true;g.players[0].stopLoss=true;g.players[0].drawn=false;g.drawPile[0]='luxusuhr';
  act(g,'anna',{type:'draw'});assert.equal(g.players[0].cash,700);assert.equal(g.players[0].hedge,false);assert.equal(g.players[0].stopLoss,true);
});
