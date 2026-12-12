'use strict';
/* Input layer: mouse actions (window.act, referenced by inline handlers)
   and full keyboard play. Card play animates a clone flying to its target. */
function flyCard(handIdx,targetUid,done){
 const els=document.querySelectorAll('.hand .card'),el=els[handIdx];
 if(!el){done();return}
 const r=el.getBoundingClientRect(),clone=el.cloneNode(true);
 clone.classList.add('flying');clone.style.left=r.left+'px';clone.style.top=r.top+'px';
 clone.style.width=r.width+'px';clone.style.height=r.height+'px';
 document.body.appendChild(clone);
 let tx=window.innerWidth/2,ty=window.innerHeight*0.32;
 const targetEl=targetUid?document.querySelectorAll('.unit.enemy')[S.combat.enemies.findIndex(e=>e.uid===targetUid)]:null;
 if(targetEl){const tr=targetEl.getBoundingClientRect();tx=tr.left+tr.width/2;ty=tr.top+tr.height/2}
 requestAnimationFrame(()=>{clone.style.transform='translate('+(tx-r.left-r.width/2)+'px,'+(ty-r.top-r.height/2)+'px) scale(0.55) rotate(6deg)';
  clone.style.opacity='0.25'});
 setTimeout(()=>{clone.remove();done()},300);
}
const act={
 pickHero(id){S.menuHero=id;SFX.play('click');render()},
 pickAsc(i){S.menuAsc=i;SFX.play('click');render()},
 dailySeed(){const d=new Date();
  S.menuSeed='daily-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  render()},
 startRun(){const input=document.getElementById('seedInput');
  const seed=(input&&input.value.trim())||S.menuSeed;
  SFX.play('reward');newRun(S.menuHero,seed,S.menuAsc)},
 continueRun(){if(!loadRun()){SFX.play('error');render()}},
 toMenu(){S={screen:'menu',menuHero:S.heroId||'pyre',menuSeed:S.seed||'ember-1',menuAsc:S.ascension||0,
  fx:[],act:1,floor:0,heroId:null,selectedCard:-1,targetMode:false,potionTarget:-1,
  stats:{kills:0,floors:0,cardsPlayed:0,time:0}};render()},
 abandon(){showModal('<h2>Abandon this run?</h2><p class="panel-text">The ledger will keep the page.</p>'
  +'<button class="primary big-btn" onclick="act.abandonYes()">Abandon</button> '
  +'<button class="big-btn" onclick="hideModal()">Keep climbing</button>')},
 abandonYes(){hideModal();localStorage.removeItem('pyre-save');act.toMenu()},
 help(){helpModal()},
 mute(){SFX.toggleMute();render()},
 deck(){if(S.heroId)deckModal('Your deck',S.deck)},
 pile(kind){const c=S.combat;if(!c)return;
  deckModal(kind==='draw'?'Draw pile':kind==='discard'?'Discard pile':'Exhaust pile',
   kind==='draw'?c.drawPile:kind==='discard'?c.discard:c.exhaust)},
 node(id){enterNode(id)},
 card(i){const c=S.combat;if(!c||c.busy||c.over)return;
  const inst=c.hand[i];if(!inst)return;
  const card=CARD_BY_ID[inst.id],f=cardFx(card,inst.up);
  if(f.unplayable){SFX.play('error');shakeCard(i);return}
  if(cardCost(card,inst.up)>c.energy){SFX.play('error');shakeCard(i);clog('Not enough Energy');render();return}
  if(needsTarget(card,inst.up)){
   if(aliveEnemies().length===1){const uid=aliveEnemies()[0].uid;
    flyCard(i,uid,()=>playCard(i,uid))}
   else{S.selectedCard=i;S.targetMode=true;S.potionTarget=-1;SFX.play('click');render()}
  }else flyCard(i,null,()=>playCard(i,null))},
 enemy(uid){
  if(S.potionTarget>=0){usePotion(S.potionTarget,uid);return}
  if(S.targetMode&&S.selectedCard>=0){const i=S.selectedCard;
   S.targetMode=false;flyCard(i,uid,()=>playCard(i,uid))}},
 endTurn(){endTurn()},
 potion(i){if(S.screen!=='combat'){SFX.play('click');return}usePotion(i,null)},
 rewardCard(i){const inst=S.reward.cards[i];if(!inst){act.rewardDone();return}S.deck.push(inst);
  SFX.play('reward');act.rewardDone()},
 rewardSkip(){act.rewardDone()},
 rewardDone(){const after=S.reward.after;
  if(after==='win')gameOver(true);
  else if(after==='nextAct')nextAct();
  else finishNode()},
 buyCard(i){const it=S.shop.cards[i],p=shopPrice(it.price);
  if(it.sold||S.gold<p){SFX.play('error');return}
  S.gold-=p;it.sold=true;S.deck.push(it.inst);SFX.play('reward');render();saveRun()},
 buyRelic(i){const it=S.shop.relics[i],p=shopPrice(it.price);
  if(it.sold||S.gold<p){SFX.play('error');return}
  S.gold-=p;it.sold=true;gainRelic(it.id);SFX.play('reward');render();saveRun()},
 buyPotion(i){const it=S.shop.potions[i],p=shopPrice(it.price);
  if(it.sold||S.gold<p||S.potions.length>=potionSlots()){SFX.play('error');
   if(S.potions.length>=potionSlots())alert('Potion slots full');return}
  S.gold-=p;it.sold=true;gainPotion(it.id);SFX.play('reward');render();saveRun()},
 buyRemoval(){const p=shopPrice(S.shop.removePrice);
  if(S.gold<p){SFX.play('error');return}
  const cards=S.deck.map((inst,i)=>cardHTML(inst,{small:1,onclick:'act.removeCard('+i+')'})).join('');
  showModal('<h2>Remove a card (◎ '+p+')</h2><div class="deck-grid">'+cards+'</div>'
   +'<button class="big-btn" onclick="hideModal()">Cancel</button>')},
 removeCard(i){const p=shopPrice(S.shop.removePrice);
  if(S.gold<p)return;S.gold-=p;S.deck.splice(i,1);S.removals++;
  S.shop.removePrice=50+S.removals*25;hideModal();SFX.play('reward');render();saveRun()},
 leaveShop(){finishNode()},
 restHeal(){healPlayer(Math.floor(S.maxHp*0.3));SFX.play('heal');finishNode()},
 restSmith(){S.restMode='upgrade';render()},
 restBack(){S.restMode=null;render()},
 restUpgrade(i){S.deck[i].up=true;SFX.play('reward');finishNode()},
 eventChoice(i){applyEventChoice(i)},
 eventDone(){finishNode()},
};
document.addEventListener('keydown',e=>{
 if(e.target&&e.target.tagName==='INPUT')return;
 const modal=document.getElementById('modal');
 if(e.key==='Escape'){if(!modal.hidden){hideModal();return}
  S.selectedCard=-1;S.targetMode=false;S.potionTarget=-1;if(S.screen==='combat')render();return}
 if(e.key==='m'||e.key==='M'){act.mute();return}
 if(e.key==='d'||e.key==='D'){act.deck();return}
 if(S.screen==='combat'){
  if(e.key===' '||e.key==='Enter'){e.preventDefault();act.endTurn()}
  else if(/^[1-9]$/.test(e.key))act.card(+e.key-1);
 }else if(S.screen==='menu'&&e.key==='Enter')act.startRun();
});
