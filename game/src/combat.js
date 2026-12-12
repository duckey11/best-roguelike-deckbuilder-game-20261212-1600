'use strict';
/* Turn-based combat engine. Operates on the global run state S (main.js)
   and calls render() after every change so animations stay in sync. */
let UID=1;
function clog(msg){if(S.combat){S.combat.log.push(msg);if(S.combat.log.length>30)S.combat.log.shift()}}
function fxFloat(key,text,cls){const id=UID++;S.fx.push({id,key,text,cls:cls||''});
 setTimeout(()=>{S.fx=S.fx.filter(f=>f.id!==id);const el=document.querySelector('[data-fx="'+id+'"]');if(el)el.remove()},950)}
function hasRelic(id){return S.relics.includes(id)}
function relicVal(hook){let v=0;S.relics.forEach(id=>{const r=RELIC_BY_ID[id];if(r&&r.hook===hook)v+=r.v});return v}
function makeEnemy(defId){
 const d=ENEMY_BY_ID[defId],asc=S.ascension;
 let hp=S.rng.range(d.hp[0],d.hp[1]);
 hp=Math.round(hp*(1+asc*0.08)*(1+(S.act-1)*0.04));
 const e={uid:UID++,defId,name:d.name,hp,maxHp:hp,block:0,str:0,weak:0,vuln:0,burn:0,poison:0,
  thorns:0,intentIdx:S.rng.range(0,d.pattern.length-1),phaseDone:false,elite:!!d.elite,boss:!!d.boss,flash:0};
 e.intent=d.pattern[e.intentIdx%d.pattern.length];
 return e}
function intentText(e){const i=e.intent;if(!i)return'';
 const dmg=v=>Math.max(0,Math.floor((v+e.str)*(e.weak?0.75:1)));
 if(i.k==='atk')return '† '+dmg(i.v)+(i.hits&&i.hits>1?' ×'+i.hits:'');
 if(i.k==='def')return'⬟ '+i.v; if(i.k==='buff')return'⇑ +'+i.str+' STR';
 if(i.k==='debuff')return'☁ debuff'; if(i.k==='summon')return'✚ summon';
 if(i.k==='charge')return'◎ charging…'; if(i.k==='thorns')return'✿ thorns '+i.v;
 if(i.k==='heal')return'♥ heal '+i.v; return i.k}
function intentTip(e){const i=e.intent;if(!i)return'';
 if(i.k==='atk')return'Intends to attack for '+intentText(e).slice(2)+' damage';
 if(i.k==='def')return'Intends to gain '+i.v+' Block';
 if(i.k==='buff')return'Intends to gain '+i.str+' Strength';
 if(i.k==='debuff')return'Intends to weaken you';
 if(i.k==='summon')return'Intends to summon a minion';
 if(i.k==='charge')return'Charging a heavy attack next turn';
 if(i.k==='thorns')return'Intends to grow Thorns';
 if(i.k==='heal')return'Intends to heal '+i.v+' HP';return''}
function startCombat(enemyIds,kind){
 const c={kind:kind||'battle',enemies:enemyIds.map(makeEnemy),hand:[],drawPile:S.rng.shuffle(S.deck.map(d=>({id:d.id,up:d.up}))),
  discard:[],exhaust:[],energy:0,maxEnergy:HERO_BY_ID[S.heroId].energy,block:0,str:0,dex:0,thorns:0,
  weak:0,vuln:0,frail:0,powers:[],turn:0,cardsPlayed:0,firstAttackUsed:false,log:[],busy:false,over:false};
 S.combat=c;S.screen='combat';S.selectedCard=-1;S.targetMode=false;
 c.str+=relicVal('combatStr');c.dex+=relicVal('combatDex');
 c.thorns+=relicVal('combatThorns')+(S.heroId==='thorn'?2:0);
 c.block+=relicVal('combatBlock');
 if(hasRelic('venom_vial')&&c.enemies.length){const t=c.enemies[S.rng.range(0,c.enemies.length-1)];t.poison+=3;clog('Venom Vial poisons '+t.name)}
 if(hasRelic('kindling_box'))c.enemies.forEach(e=>e.burn+=3);
 clog(c.enemies.map(e=>e.name).join(', ')+' appears!');
 startPlayerTurn(true);
}
function drawCards(n){const c=S.combat;
 for(let i=0;i<n;i++){if(c.hand.length>=10){clog('Hand is full');break}
  if(!c.drawPile.length){if(!c.discard.length)break;c.drawPile=S.rng.shuffle(c.discard);c.discard=[];clog('Discard shuffled into draw pile')}
  c.hand.push(c.drawPile.pop())}}
function powerSum(key){return S.combat.powers.reduce((a,p)=>a+(p[key]||0),0)}
function startPlayerTurn(first){
 const c=S.combat;c.turn++;c.busy=false;
 if(!first)c.block=0;
 c.energy=c.maxEnergy+(first?relicVal('firstEnergy'):0)+(c.turn%3===0?relicVal('energyEvery3'):0);
 if(powerSum('strTurn')){c.str+=powerSum('strTurn');clog('Powers grant +'+powerSum('strTurn')+' Strength')}
 if(powerSum('blockTurn'))gainBlock(powerSum('blockTurn'),true);
 if(powerSum('burnAura'))c.enemies.filter(e=>e.hp>0).forEach(e=>applyBurn(e,powerSum('burnAura')));
 let draw=5+powerSum('drawTurn');
 if(first)draw+=relicVal('firstDraw')+(S.heroId==='tide'?1:0);
 drawCards(draw);
 clog('— Turn '+c.turn+' —');
 SFX.play('turn');render();saveRun();
}
function gainBlock(n,silent){const c=S.combat;
 let amt=n+c.dex;if(c.frail)amt=Math.floor(amt*0.75);
 c.block+=amt;if(!silent){fxFloat('hero','⬟ +'+amt,'block');SFX.play('block')}return amt}
function applyBurn(e,n){if(e.hp<=0)return;let amt=n+(S.heroId==='pyre'?1:0);e.burn+=amt;
 fxFloat('e'+e.uid,'Burn +'+amt,'burn');
 if(S.heroId==='pyre'){S.combat.block+=1;fxFloat('hero','⬟ +1','block')}}
function applyPoison(e,n){if(e.hp<=0)return;let amt=n+(S.heroId==='thorn'?1:0);e.poison+=amt;
 fxFloat('e'+e.uid,'Poison +'+amt,'poison')}
function damageEnemy(e,raw,opts){opts=opts||{};if(e.hp<=0)return 0;
 let dmg=raw;
 if(!opts.pure){dmg=Math.floor(dmg*(S.combat.weak?0.75:1)*(e.vuln?1.5:1))}
 let dealt=dmg;
 if(!opts.ignoreBlock&&e.block>0){const absorbed=Math.min(e.block,dmg);e.block-=absorbed;dmg-=absorbed;
  if(absorbed)fxFloat('e'+e.uid,'⬟ -'+absorbed,'block')}
 e.hp-=dmg;e.flash=Date.now();
 fxFloat('e'+e.uid,'-'+dmg,dmg>=15?'crit':'dmg');
 if(dmg>0)SFX.play(dmg>=15?'bigHit':'hit');else SFX.play('block');
 shake(dmg>=15?7:3);
 if(e.thorns&&opts.fromAttack&&dmg>=0)damagePlayer(e.thorns,true);
 checkBossPhase(e);
 if(e.hp<=0&&!e.counted){e.counted=true;S.stats.kills++;fxFloat('e'+e.uid,'SLAIN','crit');SFX.play('die');clog(e.name+' is slain!')}
 return dealt}
function checkBossPhase(e){const d=ENEMY_BY_ID[e.defId];
 if(!d.boss||e.phaseDone||e.hp<=0||e.hp>e.maxHp/2)return;
 e.phaseDone=true;clog('⚠ '+d.phase);fxFloat('e'+e.uid,'ENRAGED!','crit');SFX.play('bigHit');
 if(e.defId==='ledger_keeper'){e.str+=3}
 if(e.defId==='drowned_queen'){e.block+=30;e.str+=2}
 if(e.defId==='thorn_god'){e.str+=4;e.hp=Math.min(e.maxHp,e.hp+30);e.thorns+=3}}
function damagePlayer(raw,ignoreBlock){const c=S.combat;if(S.hp<=0)return;
 let dmg=raw;
 if(!ignoreBlock){dmg=Math.floor(dmg*(c.vuln?1.5:1));
  if(c.block>0){const absorbed=Math.min(c.block,dmg);c.block-=absorbed;dmg-=absorbed;
   if(absorbed)fxFloat('hero','⬟ -'+absorbed,'block')}}
 S.hp-=dmg;fxFloat('hero','-'+dmg,'pdmg');shake(dmg>=12?8:4);
 if(dmg>0)SFX.play('hit');
 if(S.hp<=0){if(hasRelic('ash_phoenix')&&!S.phoenixUsed){S.phoenixUsed=true;S.hp=1+15;
   clog('The Ash Phoenix burns: you rise at '+S.hp+' HP!');fxFloat('hero','REBORN','heal');SFX.play('reward')}
  else{S.hp=0;gameOver(false)}}}
function shake(px){const st=document.querySelector('.stage');if(!st)return;
 st.style.transform='translate('+(Math.random()*px-px/2)+'px,'+(Math.random()*px-px/2)+'px)';
 setTimeout(()=>{st.style.transform=''},90)}
function aliveEnemies(){return S.combat.enemies.filter(e=>e.hp>0)}
function checkCombatEnd(){if(!S.combat||S.combat.over)return true;
 if(S.hp<=0)return true;
 if(!aliveEnemies().length){S.combat.over=true;setTimeout(()=>combatWon(),650);return true}
 return false}
function playCard(handIdx,targetUid){
 const c=S.combat;if(!c||c.busy||c.over)return false;
 const inst=c.hand[handIdx];if(!inst)return false;
 const card=CARD_BY_ID[inst.id],f=cardFx(card,inst.up),cost=cardCost(card,inst.up);
 if(f.unplayable){SFX.play('error');clog(card.name+' is unplayable');render();return false}
 if(cost>c.energy){SFX.play('error');shakeCard(handIdx);clog('Not enough Energy for '+card.name);return false}
 let target=null;
 if(needsTarget(card,inst.up)){target=c.enemies.find(e=>e.uid===targetUid&&e.hp>0)||aliveEnemies()[0];
  if(!target)return false}
 c.energy-=cost;c.hand.splice(handIdx,1);c.cardsPlayed++;S.stats.cardsPlayed++;
 if(S.heroId==='tide'&&c.cardsPlayed%8===0){c.energy+=1;clog('Second Sight: +1 Energy')}
 SFX.play('card');clog('You play '+card.name+(inst.up?'+':'')+(target?' on '+target.name:''));
 const targets=f.aoe?aliveEnemies():(target?[target]:[]);
 /* damage first so on-kill effects read naturally */
 let baseDmg=f.dmg||0;
 if(f.blockDmg)baseDmg=c.block;
 if(f.handDmg)baseDmg=f.handDmg*(c.hand.length+1);
 if(f.burnDetonate&&target){const det=f.burnDetonate*target.burn;target.burn=Math.floor(target.burn/2);
  damageEnemy(target,det,{pure:true,fromAttack:true});clog('Detonation deals '+det)}
 if(baseDmg||f.dmg===0&&f.blockDmg){const hits=f.hits||1;
  for(let h=0;h<hits;h++)targets.forEach(e=>{
   let d=baseDmg+c.str;
   if(card.type==='attack'&&!c.firstAttackUsed&&hasRelic('glass_dagger')){d+=6;c.firstAttackUsed=true;clog('Glass Dagger +6')}
   damageEnemy(e,d,{fromAttack:true})});
  if(card.type==='attack')c.firstAttackUsed=true}
 if(f.poisonDouble&&target){target.poison*=2;fxFloat('e'+target.uid,'Poison ×2','poison')}
 targets.forEach(e=>{if(f.burn)applyBurn(e,f.burn);if(f.poison)applyPoison(e,f.poison);
  if(f.vuln){e.vuln+=f.vuln;fxFloat('e'+e.uid,'Vulnerable +'+f.vuln,'debuff')}
  if(f.weak){e.weak+=f.weak;fxFloat('e'+e.uid,'Weak +'+f.weak,'debuff')}});
 if(f.block)gainBlock(f.block);
 if(f.str){c.str+=f.str;fxFloat('hero','STR +'+f.str,'buff')}
 if(f.dex){c.dex+=f.dex;fxFloat('hero','DEX +'+f.dex,'buff')}
 if(f.thorns){c.thorns+=f.thorns;fxFloat('hero','Thorns +'+f.thorns,'buff')}
 if(f.heal)healPlayer(f.heal);
 if(f.energy){c.energy+=f.energy;fxFloat('hero','Energy +'+f.energy,'buff')}
 if(f.draw)drawCards(f.draw);
 if(f.selfDmg)damagePlayer(f.selfDmg,true);
 if(f.vulnSelf){c.vuln+=1;fxFloat('hero','Vulnerable +1','debuff')}
 if(f.cleanse){c.weak=c.vuln=c.frail=0}
 if(f.power){c.powers.push(Object.assign({name:card.name},f.power));
  if(f.power.thorns)c.thorns+=f.power.thorns;
  if(f.power.strNow)c.str+=f.power.strNow;
  fxFloat('hero',card.name,'buff')}
 if(f.exhaust||card.type==='power')c.exhaust.push(inst);else c.discard.push(inst);
 S.selectedCard=-1;S.targetMode=false;
 render();
 if(!checkCombatEnd())saveRun();
 return true}
function healPlayer(n){const before=S.hp;S.hp=Math.min(S.maxHp,S.hp+n);
 const got=S.hp-before;if(got>0){fxFloat('hero','+'+got+' HP','heal');SFX.play('heal')}return got}
function shakeCard(idx){const el=document.querySelectorAll('.hand .card')[idx];
 if(el){el.classList.add('deny');setTimeout(()=>el.classList.remove('deny'),350)}}
function endTurn(){
 const c=S.combat;if(!c||c.busy||c.over)return;
 c.busy=true;S.selectedCard=-1;S.targetMode=false;
 let retainIdx=-1;
 if(hasRelic('calm_stone')&&c.hand.length)retainIdx=S.rng.range(0,c.hand.length-1);
 const kept=[];
 c.hand.forEach((inst,i)=>{const f=cardFx(CARD_BY_ID[inst.id],inst.up);
  if(f.retain||i===retainIdx)kept.push(inst);
  else if(f.ethereal){c.exhaust.push(inst);clog(CARD_BY_ID[inst.id].name+' fades (Ethereal)')}
  else c.discard.push(inst)});
 c.hand=kept;
 if(c.weak>0)c.weak--;
 render();SFX.play('turn');
 setTimeout(enemyTurn,420);
}
function enemyTurn(){
 const c=S.combat;if(!c||c.over)return;
 const queue=aliveEnemies().slice();let i=0;
 function step(){
  if(S.hp<=0||c.over||S.combat!==c)return;
  if(i>=queue.length){
   c.enemies.forEach(e=>{if(e.weak>0)e.weak--;if(e.vuln>0)e.vuln--});
   if(c.vuln>0)c.vuln--;if(c.frail>0)c.frail--;
   if(!checkCombatEnd())startPlayerTurn(false);
   return}
  const e=queue[i++];
  if(e.hp<=0){step();return}
  /* status ticks at start of the enemy's turn, ignoring Block */
  if(e.burn>0){const b=e.burn;e.burn=Math.floor(e.burn/2);clog(e.name+' burns for '+b);
   e.hp-=b;fxFloat('e'+e.uid,'Burn -'+b,'burn');if(e.hp<=0){killByStatus(e);render();setTimeout(step,420);return}}
  if(e.poison>0){const p=e.poison;e.poison--;clog(e.name+' takes '+p+' Poison');
   e.hp-=p;fxFloat('e'+e.uid,'Poison -'+p,'poison');if(e.hp<=0){killByStatus(e);render();setTimeout(step,420);return}}
  e.block=0;
  const intent=e.intent,d=ENEMY_BY_ID[e.defId];
  e.intentIdx++;e.intent=d.pattern[e.intentIdx%d.pattern.length];
  if(intent.k==='atk'){const hits=intent.hits||1;
   for(let h=0;h<hits;h++){const raw=Math.floor((intent.v+e.str+S.ascension)*(e.weak?0.75:1));
    clog(e.name+' attacks for '+raw);damagePlayer(raw,false);
    if(c.thorns>0&&e.hp>0){e.hp-=c.thorns;fxFloat('e'+e.uid,'Thorns -'+c.thorns,'poison');
     if(e.hp<=0)killByStatus(e)}}}
  else if(intent.k==='def'){e.block+=intent.v;fxFloat('e'+e.uid,'⬟ +'+intent.v,'block');clog(e.name+' gains '+intent.v+' Block');SFX.play('block')}
  else if(intent.k==='buff'){e.str+=intent.str;fxFloat('e'+e.uid,'STR +'+intent.str,'buff');clog(e.name+' grows stronger')}
  else if(intent.k==='debuff'){if(intent.weak)c.weak+=intent.weak;if(intent.vuln)c.vuln+=intent.vuln;
   if(intent.frail)c.frail+=intent.frail;fxFloat('hero','debuffed','debuff');clog(e.name+' afflicts you')}
  else if(intent.k==='summon'){if(aliveEnemies().length<3){const m=makeEnemy(intent.id);c.enemies.push(m);
    clog(e.name+' summons '+m.name+'!')}else clog(e.name+' tries to summon, but the field is full')}
  else if(intent.k==='charge'){fxFloat('e'+e.uid,'CHARGING','crit');clog(e.name+' is charging a heavy attack…')}
  else if(intent.k==='thorns'){e.thorns+=intent.v;fxFloat('e'+e.uid,'Thorns +'+intent.v,'buff');clog(e.name+' grows thorns')}
  else if(intent.k==='heal'){e.hp=Math.min(e.maxHp,e.hp+intent.v);fxFloat('e'+e.uid,'+'+intent.v+' HP','heal');clog(e.name+' heals '+intent.v)}
  render();
  if(checkCombatEnd())return;
  setTimeout(step,560);
 }
 step();
}
function killByStatus(e){if(!e.counted){e.counted=true;S.stats.kills++}
 fxFloat('e'+e.uid,'SLAIN','crit');SFX.play('die');clog(e.name+' dies to status effects');checkBossPhase(e)}
function usePotion(idx,targetUid){
 const c=S.combat;if(!c||c.busy||c.over)return;
 const id=S.potions[idx];if(!id)return;
 const p=POTION_BY_ID[id];
 if(p.target&&!targetUid){S.potionTarget=idx;clog('Choose a target for '+p.name);render();return}
 S.potions.splice(idx,1);S.potionTarget=-1;SFX.play('card');
 clog('You use '+p.name);
 if(id==='fire_flask'){const t=c.enemies.find(e=>e.uid===targetUid);if(t)damageEnemy(t,20,{pure:true})}
 if(id==='venom_flask'){const t=c.enemies.find(e=>e.uid===targetUid);if(t)applyPoison(t,8)}
 if(id==='block_brew')gainBlock(12);
 if(id==='energy_tonic'){c.energy+=2;fxFloat('hero','Energy +2','buff')}
 if(id==='healing_draught')healPlayer(15);
 if(id==='swift_elixir')drawCards(3);
 render();if(!checkCombatEnd())saveRun();
}
