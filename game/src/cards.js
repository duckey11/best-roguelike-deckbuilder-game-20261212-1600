'use strict';
/* Card pool: 63 cards (21 per hero). fx fields are interpreted by combat.js:
   dmg/hits, block, draw, energy, burn, poison, vuln, weak, str, dex, heal,
   thorns, aoe, exhaust, retain, ethereal, selfDmg, gold, cleanse,
   burnDetonate (damage per Burn stack, consumes half), poisonDouble,
   blockDmg (damage equal to your Block), handDmg (damage per card in hand),
   power:{strTurn,blockTurn,burnAura,drawTurn,thorns,strNow}. */
function C(id,name,hero,type,rarity,cost,art,fx,up,upCost){return{id,name,hero,type,rarity,cost,art,fx,up:up||{},upCost}}
const CARDS=[
/* ---------- PYRE KNIGHT (burn / strength) ---------- */
C('ember_slash','Ember Slash','pyre','attack','common',1,'◆',{dmg:6,burn:1},{dmg:9,burn:2}),
C('ash_guard','Ash Guard','pyre','skill','common',1,'⬟',{block:5},{block:8}),
C('kindle','Kindle','pyre','skill','common',0,'✦',{burn:3},{burn:5}),
C('stoke','Stoke','pyre','skill','common',1,'▲',{str:1,draw:1},{str:2,draw:1}),
C('cinder_jab','Cinder Jab','pyre','attack','common',0,'•',{dmg:4},{dmg:6}),
C('flame_arc','Flame Arc','pyre','attack','common',1,'◠',{dmg:5,aoe:1,burn:1},{dmg:7,burn:2}),
C('molten_shell','Molten Shell','pyre','skill','common',1,'⬢',{block:7,thorns:1},{block:10,thorns:2}),
C('reckless_charge','Reckless Charge','pyre','attack','common',1,'»',{dmg:10,vulnSelf:1},{dmg:14}),
C('temper','Temper','pyre','skill','common',1,'⚒',{block:4,str:1},{block:6,str:2}),
C('searing_blow','Searing Blow','pyre','attack','uncommon',2,'✚',{dmg:14,burn:2},{dmg:19,burn:3}),
C('backdraft','Backdraft','pyre','attack','uncommon',1,'↺',{dmg:4,hits:2,burn:1},{dmg:6,hits:2,burn:2}),
C('pyre_pact','Pyre Pact','pyre','skill','uncommon',0,'☰',{draw:2,energy:1,exhaust:1},{draw:3,energy:1}),
C('ashfall','Ashfall','pyre','skill','uncommon',1,'☁',{weak:2,aoe:1,block:4},{weak:3,block:6}),
C('ember_rain','Ember Rain','pyre','attack','uncommon',2,'⁂',{dmg:3,hits:3,aoe:1},{dmg:4,hits:3}),
C('furnace_heart','Furnace Heart','pyre','power','uncommon',1,'♥',{power:{strTurn:1}},{power:{strTurn:1,strNow:1}}),
C('detonate','Detonate','pyre','attack','uncommon',1,'✸',{burnDetonate:3},{burnDetonate:4}),
C('immolate','Immolate','pyre','attack','rare',2,'♨',{dmg:12,burn:6,selfDmg:3},{dmg:16,burn:8,selfDmg:2}),
C('wildfire','Wildfire','pyre','power','rare',2,'♠',{power:{burnAura:2}},{power:{burnAura:3}}),
C('dragon_breath','Dragon Breath','pyre','attack','rare',3,'Ω',{dmg:18,aoe:1,burn:4},{dmg:24,burn:5}),
C('inferno_form','Inferno Form','pyre','power','rare',3,'♜',{power:{strTurn:2,burnAura:1}},{power:{strTurn:3,burnAura:1}}),
C('last_ember','Last Ember','pyre','attack','rare',1,'✧',{dmg:8,retain:1,burn:3},{dmg:12,burn:4}),
/* ---------- TIDE ORACLE (draw / energy chains) ---------- */
C('tide_lash','Tide Lash','tide','attack','common',1,'〜',{dmg:6,draw:1},{dmg:9,draw:1}),
C('foam_ward','Foam Ward','tide','skill','common',1,'○',{block:5,draw:1},{block:8,draw:1}),
C('foresight','Foresight','tide','skill','common',0,'◉',{draw:2},{draw:3}),
C('undertow','Undertow','tide','attack','common',1,'↧',{dmg:7,weak:1},{dmg:10,weak:2}),
C('rip_current','Rip Current','tide','attack','common',0,'≋',{dmg:3,draw:1},{dmg:5,draw:1}),
C('surf','Surf','tide','attack','common',1,'∿',{dmg:5,block:4},{dmg:8,block:6}),
C('briny_hex','Briny Hex','tide','skill','common',1,'✡',{vuln:2,weak:1},{vuln:3,weak:2}),
C('moonpool','Moonpool','tide','skill','common',1,'☾',{block:6,heal:2},{block:9,heal:3}),
C('wave_crash','Wave Crash','tide','attack','common',2,'≈',{dmg:13},{dmg:18}),
C('deep_dive','Deep Dive','tide','skill','uncommon',1,'▼',{draw:3,ethereal:1},{draw:4}),
C('riptide','Riptide','tide','attack','uncommon',1,'≪',{dmg:3,hits:3},{dmg:4,hits:3}),
C('drown','Drown','tide','skill','uncommon',1,'⬇',{vuln:2,weak:2,exhaust:1},{vuln:3,weak:3}),
C('whirlpool','Whirlpool','tide','attack','uncommon',2,'◎',{dmg:8,aoe:1,weak:1},{dmg:11,weak:2}),
C('clairvoyance','Clairvoyance','tide','skill','uncommon',1,'◐',{draw:2,energy:1,retain:1},{draw:3,energy:1}),
C('still_water','Still Water','tide','power','uncommon',1,'◇',{power:{blockTurn:3}},{power:{blockTurn:5}}),
C('tidal_surge','Tidal Surge','tide','skill','uncommon',0,'⇑',{energy:2,exhaust:1},{energy:3}),
C('prophecy','Prophecy','tide','power','rare',2,'✵',{power:{drawTurn:1}},{power:{drawTurn:2}},1),
C('leviathan','Leviathan','tide','attack','rare',3,'Ψ',{dmg:22,vuln:2},{dmg:30,vuln:3}),
C('mirror_tide','Mirror Tide','tide','attack','rare',1,'▦',{handDmg:3},{handDmg:4}),
C('floodgate','Floodgate','tide','attack','rare',2,'⊞',{dmg:9,aoe:1,draw:2},{dmg:13,draw:2}),
C('second_moon','Second Moon','tide','power','rare',2,'☽',{power:{drawTurn:1,blockTurn:2}},{power:{drawTurn:1,blockTurn:4}},1),
/* ---------- THORN WARDEN (block / poison / thorns) ---------- */
C('briar_strike','Briar Strike','thorn','attack','common',1,'✿',{dmg:6,poison:1},{dmg:9,poison:2}),
C('bark_wall','Bark Wall','thorn','skill','common',1,'▥',{block:7},{block:10}),
C('venom_seed','Venom Seed','thorn','skill','common',0,'❀',{poison:3},{poison:5}),
C('root_snare','Root Snare','thorn','skill','common',1,'⚓',{weak:2,block:4},{weak:3,block:6}),
C('thorn_lash','Thorn Lash','thorn','attack','common',1,'⌇',{dmg:5,thorns:2},{dmg:8,thorns:3}),
C('poison_dart','Poison Dart','thorn','attack','common',0,'➶',{dmg:2,poison:2},{dmg:3,poison:4}),
C('canopy','Canopy','thorn','skill','common',2,'♣',{block:12},{block:16}),
C('regrowth','Regrowth','thorn','skill','common',1,'❧',{heal:4,block:3},{heal:7,block:4}),
C('nettle_rain','Nettle Rain','thorn','attack','common',1,'⁑',{dmg:4,aoe:1,poison:1},{dmg:6,poison:2}),
C('spore_cloud','Spore Cloud','thorn','skill','uncommon',1,'☘',{poison:3,aoe:1},{poison:5}),
C('bramble_armor','Bramble Armor','thorn','power','uncommon',1,'✜',{power:{thorns:2}},{power:{thorns:3}}),
C('wall_of_thorns','Wall of Thorns','thorn','attack','uncommon',1,'▦',{blockDmg:1},{blockDmg:1,block:5}),
C('lash_vines','Lash Vines','thorn','attack','uncommon',1,'≀',{dmg:3,hits:3,poison:1},{dmg:4,hits:3,poison:2}),
C('briar_cage','Briar Cage','thorn','skill','uncommon',1,'⊠',{vuln:2,block:6},{vuln:3,block:9}),
C('photosynth','Photosynth','thorn','skill','uncommon',0,'☀',{energy:1,heal:2,exhaust:1},{energy:2,heal:2}),
C('toxic_bloom','Toxic Bloom','thorn','skill','uncommon',1,'✾',{poisonDouble:1},{poisonDouble:1,poison:3}),
C('ancient_oak','Ancient Oak','thorn','power','rare',2,'♧',{power:{blockTurn:4,thorns:1}},{power:{blockTurn:6,thorns:2}}),
C('deathcap','Deathcap','thorn','skill','rare',1,'☠',{poison:9,exhaust:1},{poison:13}),
C('verdant_might','Verdant Might','thorn','skill','rare',1,'⚘',{str:2,dex:2,exhaust:1},{str:3,dex:3}),
C('world_tree','World Tree','thorn','attack','rare',3,'♆',{dmg:16,aoe:1,block:12,heal:4},{dmg:22,block:16,heal:6}),
C('patient_grove','Patient Grove','thorn','power','rare',2,'❦',{power:{blockTurn:3,drawTurn:1}},{power:{blockTurn:5,drawTurn:1}},1),
/* Curse (event penalty, not in reward pools) */
C('curse_regret','Regret','none','skill','common',1,'☁',{unplayable:1},{unplayable:1})];
const CARD_BY_ID={};CARDS.forEach(c=>CARD_BY_ID[c.id]=c);
function cardFx(card,upgraded){return upgraded?Object.assign({},card.fx,card.up):card.fx}
function cardCost(card,upgraded){return upgraded&&card.upCost!=null?card.upCost:card.cost}
function needsTarget(card,upgraded){const f=cardFx(card,upgraded);return !f.aoe&&(f.dmg||f.burn||f.poison||f.vuln||f.weak||f.burnDetonate||f.poisonDouble||f.blockDmg||f.handDmg)}
function describeFx(f){const p=[];
 if(f.dmg)p.push('Deal '+f.dmg+(f.hits&&f.hits>1?' damage '+f.hits+' times':' damage')+(f.aoe?' to ALL enemies':''));
 if(f.blockDmg)p.push('Deal damage equal to your Block');
 if(f.handDmg)p.push('Deal '+f.handDmg+' damage per card in your hand');
 if(f.burnDetonate)p.push('Deal '+f.burnDetonate+' damage per Burn on the target, then halve its Burn');
 if(f.block)p.push('Gain '+f.block+' Block');
 if(f.burn)p.push('Apply '+f.burn+' Burn'+(f.aoe?' to ALL':''));
 if(f.poison)p.push('Apply '+f.poison+' Poison'+(f.aoe?' to ALL':''));
 if(f.poisonDouble)p.push('Double the target\'s Poison');
 if(f.vuln)p.push('Apply '+f.vuln+' Vulnerable');
 if(f.weak)p.push('Apply '+f.weak+' Weak');
 if(f.str)p.push('Gain '+f.str+' Strength'); if(f.dex)p.push('Gain '+f.dex+' Dexterity');
 if(f.thorns)p.push('Gain '+f.thorns+' Thorns');
 if(f.draw)p.push('Draw '+f.draw+(f.draw>1?' cards':' card'));
 if(f.energy)p.push('Gain '+f.energy+' Energy');
 if(f.heal)p.push('Heal '+f.heal+' HP');
 if(f.selfDmg)p.push('Lose '+f.selfDmg+' HP');
 if(f.vulnSelf)p.push('Gain 1 Vulnerable');
 if(f.cleanse)p.push('Remove all debuffs from yourself');
 if(f.gold)p.push('Gain '+f.gold+' gold');
 if(f.power){const w=f.power;if(w.strTurn)p.push('At the start of your turn, gain '+w.strTurn+' Strength');
  if(w.blockTurn)p.push('At the start of your turn, gain '+w.blockTurn+' Block');
  if(w.burnAura)p.push('At the start of your turn, apply '+w.burnAura+' Burn to ALL enemies');
  if(w.drawTurn)p.push('Draw '+w.drawTurn+' extra card'+(w.drawTurn>1?'s':'')+' each turn');
  if(w.thorns)p.push('Gain '+w.thorns+' Thorns'); if(w.strNow)p.push('Gain '+w.strNow+' Strength now')}
 if(f.unplayable)p.push('Unplayable. A weight you chose to carry');
 if(f.retain)p.push('Retain'); if(f.ethereal)p.push('Ethereal'); if(f.exhaust)p.push('Exhaust');
 return p.join('. ')+'.'}
function cardText(card,upgraded){return describeFx(cardFx(card,upgraded))}
function cardKeywords(card,upgraded){const f=cardFx(card,upgraded),k=[];
 if(f.burn||f.burnDetonate||(f.power&&f.power.burnAura))k.push('Burn');
 if(f.poison||f.poisonDouble)k.push('Poison');
 if(f.vuln||f.vulnSelf)k.push('Vulnerable'); if(f.weak)k.push('Weak');
 if(f.str||(f.power&&f.power.strTurn))k.push('Strength');
 if(f.dex)k.push('Dexterity'); if(f.block||f.blockDmg)k.push('Block');
 if(f.exhaust)k.push('Exhaust'); if(f.retain)k.push('Retain');
 if(f.ethereal)k.push('Ethereal'); if(f.thorns||(f.power&&f.power.thorns))k.push('Thorns');
 return k}
