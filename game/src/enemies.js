'use strict';
/* 15 regular enemies (5 per act), 3 elites, 3 bosses. Intent patterns cycle;
   'charge' telegraphs a heavy hit next turn, 'summon' adds a minion,
   bosses gain phase mechanics at half health (see combat.js). */
function E(id,name,act,hp,color,shape,pattern,extra){return Object.assign({id,name,act,hp,color,shape,pattern},extra||{})}
const ENEMIES=[
/* Act 1 — The Ashen Steps */
E('cinder_imp','Cinder Imp',1,[26,32],'#e25822','imp',[{k:'atk',v:6},{k:'atk',v:4,hits:2},{k:'buff',str:1}]),
E('ash_hound','Ash Hound',1,[30,38],'#9c6644','beast',[{k:'atk',v:8},{k:'atk',v:5,hits:2},{k:'debuff',weak:1}]),
E('slag_golem','Slag Golem',1,[44,54],'#6b705c','golem',[{k:'def',v:10},{k:'atk',v:11},{k:'charge',v:0},{k:'atk',v:17}]),
E('soot_wraith','Soot Wraith',1,[24,30],'#5a4a72','wraith',[{k:'debuff',frail:1},{k:'atk',v:7},{k:'atk',v:9}]),
E('ember_cultist','Ember Cultist',1,[32,40],'#b23a48','cultist',[{k:'buff',str:2},{k:'atk',v:6},{k:'atk',v:8}]),
/* Act 2 — The Drowned Vaults */
E('brine_serpent','Brine Serpent',2,[52,64],'#2a9d8f','serpent',[{k:'atk',v:9},{k:'atk',v:5,hits:3},{k:'debuff',vuln:1}]),
E('vault_crab','Vault Crab',2,[62,76],'#e76f51','crab',[{k:'def',v:14},{k:'atk',v:13},{k:'thorns',v:3}]),
E('drowned_choir','Drowned Choir',2,[44,54],'#457b9d','wraith',[{k:'debuff',weak:2},{k:'atk',v:10},{k:'summon',id:'cinder_imp'}]),
E('glass_eel','Glass Eel',2,[40,50],'#90e0c8','serpent',[{k:'atk',v:6,hits:2},{k:'buff',str:2},{k:'atk',v:12}]),
E('tide_witch','Tide Witch',2,[48,58],'#7b5ea7','cultist',[{k:'debuff',frail:1,vuln:1},{k:'atk',v:11},{k:'def',v:9}]),
/* Act 3 — The Thorn Cathedral */
E('briar_knight','Briar Knight',3,[78,94],'#4a7c59','knight',[{k:'atk',v:14},{k:'def',v:16},{k:'atk',v:8,hits:2}]),
E('cathedral_eye','Cathedral Eye',3,[66,80],'#c9a227','eye',[{k:'debuff',weak:1,vuln:1},{k:'charge',v:0},{k:'atk',v:24}]),
E('spore_mother','Spore Mother',3,[84,100],'#8a5a44','fungus',[{k:'summon',id:'soot_wraith'},{k:'atk',v:12},{k:'heal',v:10}]),
E('thorn_spider','Thorn Spider',3,[58,72],'#3d405b','spider',[{k:'atk',v:7,hits:3},{k:'debuff',weak:2},{k:'atk',v:15}]),
E('gilded_revenant','Gilded Revenant',3,[72,88],'#d4af37','wraith',[{k:'buff',str:3},{k:'atk',v:16},{k:'def',v:12}]),
/* Elites */
E('pyre_colossus','Pyre Colossus',1,[92,104],'#c1440e','golem',[{k:'atk',v:13},{k:'charge',v:0},{k:'atk',v:22},{k:'buff',str:2}],{elite:1}),
E('abyssal_leviathan','Abyssal Leviathan',2,[128,144],'#1d3557','serpent',[{k:'atk',v:8,hits:3},{k:'debuff',vuln:2},{k:'atk',v:20}],{elite:1}),
E('rose_inquisitor','Rose Inquisitor',3,[160,180],'#9d2c4a','knight',[{k:'atk',v:18},{k:'thorns',v:4},{k:'atk',v:10,hits:2},{k:'heal',v:14}],{elite:1}),
/* Bosses — phase mechanic at <=50% HP: enrage (+Strength, new pattern) */
E('ledger_keeper','The Ledger Keeper',1,[150,150],'#8c1d12','cultist',[{k:'atk',v:12},{k:'summon',id:'cinder_imp'},{k:'debuff',weak:1,frail:1},{k:'atk',v:9,hits:2}],{boss:1,phase:'The Keeper burns the page: +3 Strength, attacks twice as often.'}),
E('drowned_queen','The Drowned Queen',2,[220,220],'#123a6e','wraith',[{k:'atk',v:16},{k:'def',v:20},{k:'debuff',vuln:2},{k:'atk',v:8,hits:3}],{boss:1,phase:'The Queen floods the vault: gains 30 Block and +2 Strength.'}),
E('thorn_god','The Thorn God',3,[320,320],'#1d4a22','fungus',[{k:'atk',v:20},{k:'summon',id:'thorn_spider'},{k:'thorns',v:5},{k:'charge',v:0},{k:'atk',v:34}],{boss:1,phase:'The Thorn God blooms: +4 Strength, heals 30, Thorns +3.'})];
const ENEMY_BY_ID={};ENEMIES.forEach(e=>ENEMY_BY_ID[e.id]=e);
const ACTS=[{n:1,name:'The Ashen Steps',sky:['#2b0f0a','#571f10','#8c3a17'],accent:'#ff7a3c',ground:'#3a1c10'},
 {n:2,name:'The Drowned Vaults',sky:['#04121f','#0a2c44','#14506e'],accent:'#35c4d8',ground:'#0b2a3a'},
 {n:3,name:'The Thorn Cathedral',sky:['#0a1a0c','#173a1e','#2c5a2e'],accent:'#7ed957',ground:'#142e16'}];
