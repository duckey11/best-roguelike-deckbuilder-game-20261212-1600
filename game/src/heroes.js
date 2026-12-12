'use strict';
/* The three playable heroes. Each has its own 10-card starting deck,
   health / energy profile and a passive that shapes its synergies. */
const HEROES=[
 {id:'pyre',name:'Pyre Knight',title:'the Ashen Duelist',hp:78,energy:3,color:'#ff7a3c',color2:'#8c1d12',shape:'knight',
  passive:'Ember Heart',passiveText:'Whenever you apply Burn, gain 1 Block. Burn you apply is +1.',
  blurb:'Stacks Burn, then cashes it in with detonation attacks. Aggressive, forgiving, loud.',
  deck:['ember_slash','ember_slash','ember_slash','ember_slash','ash_guard','ash_guard','ash_guard','ash_guard','kindle','stoke']},
 {id:'tide',name:'Tide Oracle',title:'the Drowned Seer',hp:64,energy:3,color:'#35c4d8',color2:'#123a6e',shape:'oracle',
  passive:'Second Sight',passiveText:'Draw 1 extra card on turn 1. Every 8th card you play each combat costs 0 refund: gain 1 Energy.',
  blurb:'Draws deep, scries the future, chains cheap cards into one huge turn.',
  deck:['tide_lash','tide_lash','tide_lash','tide_lash','foam_ward','foam_ward','foam_ward','foam_ward','foresight','undertow']},
 {id:'thorn',name:'Thorn Warden',title:'the Patient Grove',hp:86,energy:3,color:'#7ed957',color2:'#1d4a22',shape:'warden',
  passive:'Barkskin',passiveText:'Start each combat with 2 Thorns. Poison you apply is +1.',
  blurb:'Walls up behind Block and Thorns while Poison quietly does the arithmetic.',
  deck:['briar_strike','briar_strike','briar_strike','briar_strike','bark_wall','bark_wall','bark_wall','bark_wall','venom_seed','root_snare']}];
const HERO_BY_ID={};HEROES.forEach(h=>HERO_BY_ID[h.id]=h);
