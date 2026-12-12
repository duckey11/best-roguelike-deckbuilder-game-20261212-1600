'use strict';
/* Run state machine: menu -> map -> node (combat/shop/rest/event/treasure)
   -> reward -> map ... -> boss -> next act / victory. Seeded RNG drives
   map generation, encounters, rewards and shuffles. */
let S={screen:'menu',menuHero:'pyre',menuSeed:'ember-1',menuAsc:0,fx:[],act:1,floor:0,
 heroId:null,selectedCard:-1,targetMode:false,potionTarget:-1,stats:{kills:0,floors:0,cardsPlayed:0,time:0}};
const params=new URLSearchParams(location.search);
function potionSlots(){return 2+relicVal('potionSlot')}
function newRun(heroId,seed,asc){
 const hero=HERO_BY_ID[heroId];
 S={screen:'map',menuHero:heroId,menuSeed:seed,menuAsc:asc,fx:[],heroId,seed:String(seed),ascension:asc,
  rng:makeRng(seed+':'+heroId),hp:hero.hp,maxHp:hero.hp,gold:99,
  deck:hero.deck.map(id=>({id,up:false})),relics:[],potions:[],act:1,floor:0,
  map:null,currentNode:null,available:[],combat:null,reward:null,shop:null,event:null,eventResult:null,
  restMode:null,selectedCard:-1,targetMode:false,potionTarget:-1,phoenixUsed:false,removals:0,
  stats:{kills:0,floors:0,cardsPlayed:0,time:0,start:Date.now()},won:false,score:0,staging:false};
 S.map=genMap(S.rng,1);
 S.available=S.map[0].map(n=>n.id);
 localStorage.setItem('pyre-asc',String(asc));
 render();saveRun();
}
function heroPool(rarity){return CARDS.filter(c=>c.hero===S.heroId&&(!rarity||c.rarity===rarity))}
function randomCard(rarity){
 if(!rarity){const r=S.rng.next();rarity=r<0.58?'common':r<0.88?'uncommon':'rare'}
 const pool=heroPool(rarity);return S.rng.pick(pool)}
function cardChoices(n,forceRarity){
 const out=[],seen=new Set();let guard=0;
 while(out.length<n&&guard++<80){const c=randomCard(forceRarity);
  if(seen.has(c.id))continue;seen.add(c.id);out.push({id:c.id,up:false})}
 return out}
function randomRelic(){const pool=RELICS.filter(r=>!S.relics.includes(r.id));
 return pool.length?S.rng.pick(pool).id:null}
function gainRelic(id){if(!id||S.relics.includes(id))return;
 S.relics.push(id);const r=RELIC_BY_ID[id];
 if(r.hook==='maxHp'){S.maxHp+=r.v;S.hp+=r.v}
 clog('Relic gained: '+r.name)}
function gainPotion(id){if(S.potions.length>=potionSlots())return false;S.potions.push(id);return true}
function enterNode(id){
 const node=mapNode(S.map,id);if(!node||!S.available.includes(id))return;
 S.currentNode=id;S.floor=node.floor;node.done=true;S.available=[];
 SFX.play('click');
 if(node.type==='battle'||node.type==='elite'||node.type==='boss'){
  startCombat(encounterFor(node),node.type);
 }else if(node.type==='shop'){S.shop=genShop();S.screen='shop';render();saveRun()}
 else if(node.type==='rest'){S.restMode=null;S.screen='rest';render();saveRun()}
 else if(node.type==='event'){S.event=S.rng.pick(EVENTS);S.eventResult=null;S.screen='event';render();saveRun()}
 else if(node.type==='treasure'){
  const relic=randomRelic();gainRelic(relic);
  const gold=S.rng.range(25,45);S.gold+=gold;
  S.reward={title:'◆ Treasure',gold,cards:[],relic,potion:null,after:'map'};
  S.screen='reward';SFX.play('reward');render();saveRun()}
}
function encounterFor(node){
 const pool=ENEMIES.filter(e=>e.act===S.act&&!e.elite&&!e.boss);
 if(node.type==='boss')return[ENEMIES.find(e=>e.act===S.act&&e.boss).id];
 if(node.type==='elite'){const el=ENEMIES.find(e=>e.act===S.act&&e.elite).id;
  return S.act===3?[el,S.rng.pick(pool).id]:[el]}
 let count=S.act===1?S.rng.range(1,2):node.floor<9?S.rng.range(1,3):S.rng.range(2,3);
 if(S.act===1&&node.floor<2)count=1;
 const ids=[];for(let i=0;i<count;i++)ids.push(S.rng.pick(pool).id);
 return ids}
function combatWon(){
 const kind=S.combat.kind;
 const heal=relicVal('healAfter');if(heal)S.hp=Math.min(S.maxHp,S.hp+heal);
 let gold=kind==='boss'?S.rng.range(70,90):kind==='elite'?S.rng.range(35,55):S.rng.range(12,26);
 gold=Math.round(gold*(1+S.ascension*0.15)*(1+relicVal('goldBonus')));
 S.gold+=gold;
 let relic=null;
 if(kind==='elite'||kind==='boss'||S.rng.chance(0.07)){relic=randomRelic();gainRelic(relic)}
 let potion=null;
 if(S.rng.chance(0.32)&&S.potions.length<potionSlots()){potion=S.rng.pick(POTIONS).id;gainPotion(potion)}
 const n=3+relicVal('rewardChoice');
 S.reward={title:kind==='boss'?'♛ Boss slain!':kind==='elite'?'♜ Elite slain!':'Victory',
  gold,cards:cardChoices(n,kind==='boss'?'rare':null),relic,potion,
  after:kind==='boss'?(S.act>=3?'win':'nextAct'):'map'};
 S.combat=null;S.screen='reward';SFX.play('reward');render();saveRun();
}
function finishNode(){
 S.stats.floors++;
 const node=S.currentNode?mapNode(S.map,S.currentNode):null;
 S.available=node?node.next.slice():[];
 S.screen='map';S.reward=null;S.shop=null;S.event=null;S.eventResult=null;S.restMode=null;
 render();saveRun();
}
function nextAct(){
 S.stats.floors++;S.act++;S.floor=0;S.currentNode=null;
 S.map=genMap(S.rng,S.act);S.available=S.map[0].map(n=>n.id);
 S.hp=Math.min(S.maxHp,S.hp+Math.floor(S.maxHp*0.25));
 S.screen='map';S.reward=null;render();saveRun();
}
function genShop(){
 const priceFor=c=>c.rarity==='rare'?110:c.rarity==='uncommon'?72:45;
 return{cards:cardChoices(4).map(inst=>({inst,price:priceFor(CARD_BY_ID[inst.id]),sold:false})),
  relics:[randomRelic(),randomRelic()].filter((v,i,a)=>v&&a.indexOf(v)===i)
   .map(id=>({id,price:150,sold:false})),
  potions:[S.rng.pick(POTIONS).id,S.rng.pick(POTIONS).id].map(id=>({id,price:50,sold:false})),
  removePrice:50+S.removals*25}}
function shopPrice(p){return Math.round(p*(1-relicVal('shopDiscount')))}
function applyEventChoice(i){
 const ch=S.event.choices[i],fx=Object.assign({},ch.fx),notes=[];
 if(fx.gamble){if(S.rng.chance(0.5)){fx.gold=fx.gamble.gold;notes.push('You win the game!')}
  else{fx.hp=fx.gamble.hp;notes.push('The briar wins this time.')}delete fx.gamble}
 if(fx.gold){S.gold=Math.max(0,S.gold+fx.gold);notes.push((fx.gold>0?'+':'')+fx.gold+' gold')}
 if(fx.hp){S.hp+=fx.hp;notes.push(fx.hp+' HP')}
 if(fx.heal){const g=Math.min(S.maxHp-S.hp,fx.heal);S.hp+=g;notes.push('+'+g+' HP')}
 if(fx.maxHp){S.maxHp+=fx.maxHp;S.hp+=fx.maxHp;notes.push('+'+fx.maxHp+' Max HP')}
 if(fx.card){const c=randomCard(fx.card==='any'?null:fx.card);S.deck.push({id:c.id,up:false});
  notes.push('Card gained: '+c.name)}
 if(fx.relic){const r=randomRelic();gainRelic(r);notes.push(r?'Relic gained: '+RELIC_BY_ID[r].name:'No relic left to gain')}
 if(fx.potion){const p=S.rng.pick(POTIONS).id;
  notes.push(gainPotion(p)?'Potion gained: '+POTION_BY_ID[p].name:'Potion slots full')}
 if(fx.upgradeRandom){let done=0;for(let k=0;k<fx.upgradeRandom;k++){
   const pool=S.deck.filter(d=>!d.up);if(!pool.length)break;
   const d=S.rng.pick(pool);d.up=true;done++;notes.push('Upgraded: '+CARD_BY_ID[d.id].name)}}
 if(fx.removeRandom&&S.deck.length>5){const idx=S.rng.range(0,S.deck.length-1);
  notes.push('Removed: '+CARD_BY_ID[S.deck[idx].id].name);S.deck.splice(idx,1)}
 if(fx.curse){S.deck.push({id:'curse_regret',up:false});notes.push('Curse added: Regret')}
 S.eventResult=ch.result+(notes.length?' ('+notes.join(', ')+')':'');
 SFX.play('reward');
 if(S.hp<=0){S.hp=0;gameOver(false);return}
 render();saveRun();
}
function gameOver(won){
 S.won=won;S.screen='end';S.combat=null;
 S.stats.time=Math.floor((Date.now()-(S.stats.start||Date.now()))/1000);
 S.score=Math.max(0,S.stats.floors*50+S.stats.kills*20+S.gold+S.relics.length*100
  +S.deck.filter(d=>d.up).length*25+S.ascension*200+(won?1000:0)-Math.floor(S.stats.time/10));
 localStorage.removeItem('pyre-save');
 if(won){const unlocked=Math.min(5,Math.max(S.ascension+1,+(localStorage.getItem('pyre-asc-unlocked')||0)));
  localStorage.setItem('pyre-asc-unlocked',String(unlocked))}
 SFX.play(won?'reward':'die');render();
}
/* ---- save / continue (whole run incl. combat and RNG state) ---- */
function saveRun(){
 if(S.staging||!S.heroId||S.screen==='menu'||S.screen==='end')return;
 try{const data=Object.assign({},S,{fx:[],rngState:S.rng.state()});delete data.rng;
  localStorage.setItem('pyre-save',JSON.stringify(data))}catch(e){}}
function loadRun(){
 try{const data=JSON.parse(localStorage.getItem('pyre-save'));if(!data)return false;
  S=data;S.fx=[];S.rng=makeRng(S.seed);S.rng.setState(data.rngState);
  if(S.combat)S.combat.busy=false;
  render();return true}catch(e){return false}}
/* ---- screenshot staging: real game state, arranged ---- */
function stageShot(kind){
 const seed=params.get('seed')||'7';
 if(kind==='menu'){S.menuSeed=seed;render();return}
 if(kind==='combat'){
  newRun('pyre',seed,2);S.staging=true;S.act=2;S.floor=9;S.hp=54;S.gold=213;
  S.map=genMap(S.rng,2);
  S.deck.push({id:'dragon_breath',up:false},{id:'detonate',up:true},{id:'wildfire',up:false});
  ['ember_crown','tide_pearl','golden_ledger','thorn_charm','war_drum'].forEach(gainRelic);
  S.potions=['fire_flask','energy_tonic','healing_draught'];
  startCombat(['brine_serpent','vault_crab','tide_witch'],'elite');
  const c=S.combat;
  c.hand=[{id:'flame_arc',up:false},{id:'searing_blow',up:true},{id:'kindle',up:false},
   {id:'molten_shell',up:false},{id:'detonate',up:true},{id:'pyre_pact',up:false},{id:'dragon_breath',up:false}];
  c.energy=3;c.block=9;c.str=2;c.turn=4;
  c.enemies[0].hp=31;c.enemies[0].burn=6;c.enemies[0].vuln=2;
  c.enemies[1].hp=58;c.enemies[1].block=14;c.enemies[1].thorns=3;
  c.enemies[2].hp=40;c.enemies[2].weak=1;
  c.enemies[0].intent={k:'atk',v:5,hits:3};
  c.enemies[1].intent={k:'atk',v:13};
  c.enemies[2].intent={k:'debuff',frail:1,vuln:1};
  c.log=['You play Flame Arc','Brine Serpent burns for 6','— Turn 4 —'];
  S.fx.push({id:9001,key:'e'+c.enemies[0].uid,text:'-18',cls:'crit',persist:1});
  S.fx.push({id:9002,key:'hero',text:'⬟ +9',cls:'block',persist:1});
  render();return}
 if(kind==='map'){
  newRun('tide',seed,1);S.staging=true;S.act=2;S.gold=176;S.hp=48;
  S.map=genMap(S.rng,2);
  ['tide_pearl','lucky_coin','calm_stone'].forEach(gainRelic);
  S.potions=['swift_elixir'];
  S.stats.floors=7;
  for(let f=0;f<7;f++)S.map[f].forEach(n=>n.done=true);
  const cur=S.map[7].find(n=>n.next.length>=2)||S.map[7][0];
  cur.done=true;S.currentNode=cur.id;S.floor=7;
  S.available=cur.next.slice();S.screen='map';render();return}
 if(kind==='reward'){
  newRun('thorn',seed,0);S.staging=true;S.act=3;S.floor=6;S.hp=61;S.gold=248;
  S.map=genMap(S.rng,3);
  ['bark_plate','thorn_charm'].forEach(gainRelic);
  gainRelic('iron_heart');
  S.reward={title:'♜ Elite slain!',gold:52,
   cards:[{id:'world_tree',up:false},{id:'ancient_oak',up:false},{id:'deathcap',up:false}],
   relic:'iron_heart',potion:'venom_flask',after:'map'};
  S.potions=['venom_flask'];
  S.screen='reward';render();return}
 render();
}
/* ---- boot ---- */
(function boot(){
 S.menuAsc=+(localStorage.getItem('pyre-asc')||0);
 S.menuSeed=params.get('seed')||('ember-'+Math.floor(Math.random()*9000+1000));
 const shot=params.get('shot');
 if(shot)stageShot(shot);else render();
 document.addEventListener('pointerdown',()=>SFX.ensure(),{once:true});
})();
