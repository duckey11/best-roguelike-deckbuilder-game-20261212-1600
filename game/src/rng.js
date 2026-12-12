'use strict';
/* Deterministic seeded RNG (mulberry32) + helpers. One stream drives map,
   rewards and shuffles so a seed fully reproduces a run. */
function hashSeed(str){let h=2166136261;str=String(str);for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function makeRng(seed){let a=hashSeed(seed)||1;const next=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 return{next,range:(lo,hi)=>lo+Math.floor(next()*(hi-lo+1)),pick:arr=>arr[Math.floor(next()*arr.length)],
 shuffle:arr=>{const a2=arr.slice();for(let i=a2.length-1;i>0;i--){const j=Math.floor(next()*(i+1));[a2[i],a2[j]]=[a2[j],a2[i]]}return a2},
 chance:p=>next()<p,state:()=>a,setState:v=>{a=v|0}}}
/* Keyword glossary shown in tooltips and the help overlay. */
const KEYWORDS={
 Burn:'At the start of its turn the bearer takes damage equal to Burn, then Burn halves (rounded down).',
 Poison:'At the start of its turn the bearer takes damage equal to Poison, then Poison drops by 1. Ignores Block.',
 Vulnerable:'Takes 50% more damage from attacks. Drops by 1 each turn.',
 Weak:'Deals 25% less attack damage. Drops by 1 each turn.',
 Strength:'Each point adds 1 damage to every attack hit.',
 Dexterity:'Each point adds 1 Block to cards that grant Block.',
 Block:'Absorbs attack damage. Removed at the start of your turn.',
 Exhaust:'Removed for the rest of this combat when played (or when Ethereal triggers).',
 Retain:'Not discarded at end of turn.',
 Ethereal:'Exhausted if still in hand at end of turn.',
 Thorns:'Attackers take this much damage back per hit.',
 Frail:'Block gained from cards is reduced by 25%. Drops by 1 each turn.'};
