'use strict';
/* 18 relics and 6 potions. Every effect is wired in combat.js / main.js
   via the `hook` field — none of these are flavor text. */
const RELICS=[
 {id:'ember_crown',name:'Ember Crown',art:'♛',text:'Start each combat with 1 Strength.',hook:'combatStr',v:1},
 {id:'tide_pearl',name:'Tide Pearl',art:'●',text:'Draw 1 extra card on turn 1.',hook:'firstDraw',v:1},
 {id:'bark_plate',name:'Bark Plate',art:'▥',text:'Start each combat with 8 Block.',hook:'combatBlock',v:8},
 {id:'blood_ink',name:'Blood Ink',art:'✒',text:'Heal 2 HP after every combat.',hook:'healAfter',v:2},
 {id:'golden_ledger',name:'Golden Ledger',art:'▤',text:'Gain 25% more gold from battles.',hook:'goldBonus',v:0.25},
 {id:'vial_belt',name:'Vial Belt',art:'⚗',text:'+1 potion slot.',hook:'potionSlot',v:1},
 {id:'war_drum',name:'War Drum',art:'◍',text:'Gain 1 Energy on turn 1.',hook:'firstEnergy',v:1},
 {id:'thorn_charm',name:'Thorn Charm',art:'✿',text:'Start each combat with 2 Thorns.',hook:'combatThorns',v:2},
 {id:'ash_phoenix',name:'Ash Phoenix',art:'♨',text:'Once per run, survive lethal damage at 1 HP and heal 15.',hook:'revive',v:15},
 {id:'merchants_seal',name:"Merchant's Seal",art:'◎',text:'Shop prices are 20% lower.',hook:'shopDiscount',v:0.2},
 {id:'heavy_boots',name:'Heavy Boots',art:'⬢',text:'+6 Max HP now, and heal 6.',hook:'maxHp',v:6},
 {id:'glass_dagger',name:'Glass Dagger',art:'➶',text:'Your first attack each combat deals +6 damage.',hook:'firstAttack',v:6},
 {id:'calm_stone',name:'Calm Stone',art:'◇',text:'Retain 1 random card at end of turn (it is not discarded).',hook:'retainOne',v:1},
 {id:'venom_vial',name:'Venom Vial',art:'☠',text:'Apply 3 Poison to a random enemy at combat start.',hook:'startPoison',v:3},
 {id:'kindling_box',name:'Kindling Box',art:'✦',text:'Apply 3 Burn to ALL enemies at combat start.',hook:'startBurn',v:3},
 {id:'second_wind',name:'Second Wind',art:'↺',text:'Every 3rd turn, gain 1 Energy.',hook:'energyEvery3',v:1},
 {id:'iron_heart',name:'Iron Heart',art:'♥',text:'Gain 1 Dexterity at combat start.',hook:'combatDex',v:1},
 {id:'lucky_coin',name:'Lucky Coin',art:'◉',text:'Card rewards offer 4 choices instead of 3.',hook:'rewardChoice',v:1}];
const RELIC_BY_ID={};RELICS.forEach(r=>RELIC_BY_ID[r.id]=r);
const POTIONS=[
 {id:'fire_flask',name:'Fire Flask',art:'♨',text:'Deal 20 damage to an enemy.',target:1},
 {id:'block_brew',name:'Block Brew',art:'⬟',text:'Gain 12 Block.'},
 {id:'energy_tonic',name:'Energy Tonic',art:'⇑',text:'Gain 2 Energy.'},
 {id:'healing_draught',name:'Healing Draught',art:'♥',text:'Heal 15 HP.'},
 {id:'venom_flask',name:'Venom Flask',art:'☠',text:'Apply 8 Poison to an enemy.',target:1},
 {id:'swift_elixir',name:'Swift Elixir',art:'»',text:'Draw 3 cards.'}];
const POTION_BY_ID={};POTIONS.forEach(p=>POTION_BY_ID[p.id]=p);
