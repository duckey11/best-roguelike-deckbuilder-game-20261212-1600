'use strict';
/* All rendering: DOM screens, original SVG creatures, cards, map, overlays. */
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function heroSVG(hero,size){const c=hero.color,c2=hero.color2;
 const extra=hero.shape==='knight'
  ?'<path d="M50 6 L58 26 L42 26 Z" fill="'+c+'"/><rect x="70" y="44" width="5" height="42" rx="2" fill="#d9d9d9" transform="rotate(18 72 64)"/><path d="M18 52 L34 46 L34 74 L18 82 Z" fill="'+c2+'" stroke="'+c+'" stroke-width="2"/>'
  :hero.shape==='oracle'
  ?'<circle cx="50" cy="18" r="10" fill="none" stroke="'+c+'" stroke-width="3"/><circle cx="50" cy="18" r="4" fill="'+c+'"/><path d="M22 92 Q50 60 78 92" fill="none" stroke="'+c+'" stroke-width="3"/>'
  :'<path d="M34 24 Q20 4 12 8 Q22 26 32 32Z" fill="'+c+'"/><path d="M66 24 Q80 4 88 8 Q78 26 68 32Z" fill="'+c+'"/><path d="M76 40 Q92 60 84 92" fill="none" stroke="'+c+'" stroke-width="4"/>';
 return '<svg viewBox="0 0 100 110" width="'+size+'" height="'+(size*1.1)+'"><defs><linearGradient id="hg'+hero.id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs>'
 +'<path d="M50 22 C66 22 74 38 74 58 L80 104 L20 104 L26 58 C26 38 34 22 50 22Z" fill="url(#hg'+hero.id+')"/>'
 +'<circle cx="50" cy="40" r="15" fill="#f2d5b8"/><path d="M35 38 Q50 20 65 38 L65 30 Q50 16 35 30Z" fill="'+c2+'"/>'
 +'<circle cx="44" cy="41" r="2.4" fill="#1a1a1a"/><circle cx="56" cy="41" r="2.4" fill="#1a1a1a"/>'
 +'<path d="M44 50 Q50 54 56 50" stroke="#8a5a3a" fill="none" stroke-width="2"/>'
 +'<rect x="38" y="62" width="24" height="6" rx="3" fill="'+c2+'"/><circle cx="50" cy="76" r="6" fill="'+c+'" stroke="#fff3" stroke-width="2"/>'
 +extra+'</svg>'}
function enemySVG(e,size){const d=ENEMY_BY_ID[e.defId],c=d.color,s=d.shape;
 let body='',eyes='<circle cx="42" cy="46" r="3.4" fill="#ffe9a8"/><circle cx="58" cy="46" r="3.4" fill="#ffe9a8"/>';
 if(s==='golem')body='<rect x="24" y="26" width="52" height="58" rx="10" fill="'+c+'"/><rect x="12" y="38" width="14" height="40" rx="6" fill="'+c+'"/><rect x="74" y="38" width="14" height="40" rx="6" fill="'+c+'"/><path d="M30 26 L42 12 L54 24 L66 12 L72 26Z" fill="'+c+'"/>';
 else if(s==='serpent')body='<path d="M20 96 Q14 60 38 52 Q70 42 62 22 Q58 10 70 8 Q86 8 84 24 Q82 44 58 56 Q34 68 40 96Z" fill="'+c+'"/><path d="M84 24 L96 30 L84 34Z" fill="#e63946"/>';
 else if(s==='wraith')body='<path d="M50 10 C70 10 78 30 78 52 L72 96 L60 82 L50 96 L40 82 L28 96 L22 52 C22 30 30 10 50 10Z" fill="'+c+'" opacity="0.92"/>';
 else if(s==='eye')body='<ellipse cx="50" cy="52" rx="38" ry="30" fill="#f4ead5"/><circle cx="50" cy="52" r="17" fill="'+c+'"/><circle cx="50" cy="52" r="8" fill="#141414"/>'; 
 else if(s==='fungus')body='<path d="M14 44 Q50 4 86 44 Q50 58 14 44Z" fill="'+c+'"/><rect x="38" y="46" width="24" height="48" rx="9" fill="#e8dcc8"/><circle cx="34" cy="32" r="5" fill="#fff8"/><circle cx="62" cy="26" r="4" fill="#fff8"/>';
 else if(s==='spider')body='<ellipse cx="50" cy="58" rx="24" ry="28" fill="'+c+'"/><path d="M30 44 L8 28 M28 58 L4 56 M30 72 L10 88 M70 44 L92 28 M72 58 L96 56 M70 72 L90 88" stroke="'+c+'" stroke-width="6" stroke-linecap="round"/>';
 else if(s==='crab')body='<ellipse cx="50" cy="62" rx="34" ry="24" fill="'+c+'"/><circle cx="14" cy="38" r="13" fill="'+c+'"/><circle cx="86" cy="38" r="13" fill="'+c+'"/><path d="M24 84 L12 98 M40 86 L34 100 M60 86 L66 100 M76 84 L88 98" stroke="'+c+'" stroke-width="5"/>';
 else if(s==='knight')body='<path d="M50 8 L68 20 L68 52 L50 66 L32 52 L32 20Z" fill="'+c+'"/><rect x="34" y="58" width="32" height="38" rx="6" fill="'+c+'"/><rect x="76" y="34" width="5" height="52" fill="#d9d9d9" transform="rotate(14 78 60)"/>';
 else if(s==='beast')body='<ellipse cx="50" cy="62" rx="32" ry="22" fill="'+c+'"/><circle cx="76" cy="46" r="15" fill="'+c+'"/><path d="M66 34 L60 18 L74 28 M84 34 L92 20 L94 36Z" fill="'+c+'"/><rect x="28" y="78" width="8" height="20" fill="'+c+'"/><rect x="62" y="78" width="8" height="20" fill="'+c+'"/>';
 else if(s==='cultist')body='<path d="M50 8 C68 8 74 28 74 50 L80 100 L20 100 L26 50 C26 28 32 8 50 8Z" fill="'+c+'"/><circle cx="50" cy="34" r="13" fill="#e8c39e"/><path d="M36 32 Q50 14 64 32 L64 24 Q50 10 36 24Z" fill="#2b2b2b"/>';
 else body='<path d="M50 18 C68 18 76 36 74 58 L78 96 L22 96 L26 58 C24 36 32 18 50 18Z" fill="'+c+'"/><path d="M34 22 Q24 4 14 6 Q24 20 32 30 M66 22 Q76 4 86 6 Q76 20 68 30" fill="'+c+'"/><path d="M74 56 Q92 48 94 34 Q82 40 76 46Z" fill="'+c+'"/>';
 if(s==='eye')eyes='';
 const mouth=s==='eye'?'':'<path d="M40 60 Q50 66 60 60" stroke="#14141488" fill="none" stroke-width="3"/><path d="M44 62 L46 68 L49 62 M54 62 L56 68 L58 62" fill="#fff"/>';
 return '<svg viewBox="0 0 100 110" width="'+size+'" height="'+(size*1.1)+'">'+body+eyes+mouth+'</svg>'}
function statusChips(u,isHero){const p=[];
 const chip=(t,cls,tip)=>'<span class="chip '+cls+'" data-tip="'+esc(tip)+'">'+t+'</span>';
 if(u.block>0)p.push(chip('⬟ '+u.block,'c-block','Block '+u.block));
 if(u.str)p.push(chip('STR '+u.str,'c-buff',KEYWORDS.Strength));
 if(u.dex)p.push(chip('DEX '+u.dex,'c-buff',KEYWORDS.Dexterity));
 if(u.thorns)p.push(chip('✿ '+u.thorns,'c-buff',KEYWORDS.Thorns));
 if(u.burn)p.push(chip('Burn '+u.burn,'c-burn',KEYWORDS.Burn));
 if(u.poison)p.push(chip('Poison '+u.poison,'c-poison',KEYWORDS.Poison));
 if(u.vuln)p.push(chip('Vuln '+u.vuln,'c-debuff',KEYWORDS.Vulnerable));
 if(u.weak)p.push(chip('Weak '+u.weak,'c-debuff',KEYWORDS.Weak));
 if(u.frail)p.push(chip('Frail '+u.frail,'c-debuff',KEYWORDS.Frail));
 return p.length?'<div class="chips">'+p.join('')+'</div>':''}
function hpBar(hp,max,cls){const pct=Math.max(0,Math.min(100,hp/max*100));
 return '<div class="hpbar '+(cls||'')+'"><div class="hpfill" style="width:'+pct+'%"></div><span>'+hp+' / '+max+'</span></div>'}
function cardHTML(inst,opts){opts=opts||{};const card=CARD_BY_ID[inst.id],hero=HERO_BY_ID[card.hero];
 const col=hero?hero.color:'#9a8f7a',col2=hero?hero.color2:'#4a4234';
 const cost=cardCost(card,inst.up);
 const cls=['card','rar-'+card.rarity,'type-'+card.type];
 if(opts.unaffordable)cls.push('unaffordable');if(opts.selected)cls.push('selected');
 if(opts.small)cls.push('small');if(opts.big)cls.push('big');
 const kw=cardKeywords(card,inst.up).map(k=>'<span class="kw" data-tip="'+esc(KEYWORDS[k])+'">'+k+'</span>').join('');
 return '<div class="'+cls.join(' ')+'" '+(opts.onclick?'onclick="'+opts.onclick+'"':'')
  +' data-card="'+card.id+'" data-up="'+(inst.up?1:0)+'" style="--cc:'+col+';--cc2:'+col2+'">'
  +'<div class="card-cost">'+cost+'</div>'
  +'<div class="card-name">'+esc(card.name)+(inst.up?'+':'')+'</div>'
  +'<div class="card-art"><span>'+card.art+'</span></div>'
  +'<div class="card-type">'+card.type+' · '+card.rarity+'</div>'
  +'<div class="card-text">'+esc(cardText(card,inst.up))+'</div>'
  +(kw?'<div class="card-kw">'+kw+'</div>':'')+'</div>'}
function topBar(){if(!S.heroId)return'';
 const hero=HERO_BY_ID[S.heroId];
 const relics=S.relics.map(id=>{const r=RELIC_BY_ID[id];
  return '<span class="relic" data-tip="'+esc(r.name+': '+r.text)+'">'+r.art+'</span>'}).join('');
 const potions=S.potions.map((id,i)=>{const p=POTION_BY_ID[id];
  return '<button class="potion" data-tip="'+esc(p.name+': '+p.text+(S.screen==='combat'?' (click to use)':''))+'" onclick="act.potion('+i+')">'+p.art+'</button>'}).join('')
  +Array.from({length:Math.max(0,potionSlots()-S.potions.length)},()=>'<span class="potion empty">·</span>').join('');
 return '<div class="topbar"><span class="tb-hero" style="color:'+hero.color+'">'+hero.name+'</span>'
  +'<span class="tb-hp">♥ '+S.hp+'/'+S.maxHp+'</span><span class="tb-gold">◎ '+S.gold+'</span>'
  +'<span class="tb-act">Act '+S.act+' · Floor '+(S.floor+1)+'/15</span>'
  +'<span class="tb-relics">'+relics+'</span><span class="tb-potions">'+potions+'</span>'
  +'<span class="tb-btns"><button onclick="act.deck()">Deck '+S.deck.length+'</button>'
  +'<button onclick="act.help()" title="Help">?</button>'
  +'<button onclick="act.mute()" title="Mute">'+(SFX.muted?'✕♪':'♪')+'</button>'
  +'<button onclick="act.abandon()" title="Abandon run">✕</button></span></div>'}
function actBg(){const a=ACTS[S.act-1]||ACTS[0];
 return 'background:linear-gradient(180deg,'+a.sky[0]+' 0%,'+a.sky[1]+' 55%,'+a.sky[2]+' 78%,'+a.ground+' 78.2%,'+a.ground+' 100%)'}
function decor(){const a=ACTS[S.act-1]||ACTS[0];
 let shapes='';
 if(S.act===1)shapes='<path d="M0 560 L180 380 L320 560Z" fill="#0006"/><path d="M900 560 L1080 350 L1280 560Z" fill="#0007"/><circle cx="1080" cy="110" r="40" fill="#ffb37a2e"/><path d="M180 380 L210 430 L150 430Z" fill="#ff7a3c66"/>';
 else if(S.act===2)shapes='<path d="M60 560 L60 240 Q110 180 160 240 L160 560Z" fill="#0007"/><path d="M1120 560 L1120 240 Q1170 180 1220 240 L1220 560Z" fill="#0007"/><circle cx="200" cy="120" r="5" fill="#9be7ff88"/><circle cx="1050" cy="180" r="7" fill="#9be7ff66"/><circle cx="640" cy="80" r="4" fill="#9be7ff77"/><path d="M0 500 Q320 470 640 500 T1280 500 L1280 560 L0 560Z" fill="#35c4d822"/>';
 else shapes='<path d="M80 560 Q60 300 130 140 Q110 340 160 560Z" fill="#0008"/><path d="M1150 560 Q1180 280 1100 120 Q1140 340 1080 560Z" fill="#0008"/><path d="M400 560 L460 300 L520 560Z" fill="#0005"/><path d="M760 560 L820 320 L880 560Z" fill="#0005"/><circle cx="640" cy="96" r="34" fill="#d8ffb055"/>';
 return '<svg class="decor" viewBox="0 0 1280 720" preserveAspectRatio="none">'+shapes+'</svg>'}
function fxHTML(key){return S.fx.filter(f=>f.key===key)
 .map((f,i)=>'<div class="floatfx '+f.cls+(f.persist?' persist':'')+'" data-fx="'+f.id+'" style="left:'+(38+i*14)+'%">'+esc(f.text)+'</div>').join('')}
/* ---------------- screens ---------------- */
function render(){
 const app=document.getElementById('app');
 let html='';
 if(S.screen==='menu')html=menuHTML();
 else if(S.screen==='map')html=topBar()+'<div class="stage" style="'+actBg()+'">'+decor()+mapHTML()+'</div>';
 else if(S.screen==='combat')html=topBar()+'<div class="stage" style="'+actBg()+'">'+decor()+combatHTML()+'</div>';
 else if(S.screen==='reward')html=topBar()+'<div class="stage" style="'+actBg()+'">'+decor()+rewardHTML()+'</div>';
 else if(S.screen==='shop')html=topBar()+'<div class="stage" style="'+actBg()+'">'+decor()+shopHTML()+'</div>';
 else if(S.screen==='rest')html=topBar()+'<div class="stage" style="'+actBg()+'">'+decor()+restHTML()+'</div>';
 else if(S.screen==='event')html=topBar()+'<div class="stage" style="'+actBg()+'">'+decor()+eventHTML()+'</div>';
 else if(S.screen==='end')html=endHTML();
 app.innerHTML=html;
 bindTooltips();
}
function menuHTML(){
 const heroes=HEROES.map(h=>'<div class="hero-card'+(S.menuHero===h.id?' selected':'')+'" onclick="act.pickHero(\''+h.id+'\')" style="--cc:'+h.color+';--cc2:'+h.color2+'">'
  +heroSVG(h,104)+'<h3>'+h.name+'</h3><div class="hero-title">'+h.title+'</div>'
  +'<div class="hero-stats">♥ '+h.hp+' HP · ◆ '+h.energy+' Energy · 10-card deck</div>'
  +'<p>'+h.blurb+'</p><div class="passive"><b>'+h.passive+'</b> — '+h.passiveText+'</div></div>').join('');
 const asc=Array.from({length:6},(_,i)=>'<button class="asc'+(S.menuAsc===i?' on':'')+'" onclick="act.pickAsc('+i+')" data-tip="Ascension '+i+': enemies +'+(i*8)+'% HP and +'+i+' damage, rewards +'+(i*15)+'% gold">'+i+'</button>').join('');
 const hasSave=!!localStorage.getItem('pyre-save');
 return '<div class="stage menu-stage">'+decor()
 +'<div class="menu"><h1 class="title">PYRE <span>LEDGER</span></h1>'
 +'<div class="subtitle">Every debt is written in ash. Climb, draft, and burn the book.</div>'
 +'<div class="catalog"><span><b>64</b> cards</span><span><b>3</b> heroes</span><span><b>21</b> enemy kinds</span>'
 +'<span><b>18</b> relics</span><span><b>6</b> potions</span><span><b>10</b> events</span>'
 +'<span><b>3</b> acts × <b>15</b> floors</span></div>'
 +'<div class="hero-row">'+heroes+'</div>'
 +'<div class="menu-controls"><label>Seed <input id="seedInput" value="'+esc(S.menuSeed)+'" maxlength="24"></label>'
 +'<button onclick="act.dailySeed()">Daily seed</button>'
 +'<span class="asc-label">Ascension</span>'+asc
 +'<button class="primary big-btn" onclick="act.startRun()">▶ Begin the climb</button>'
 +(hasSave?'<button class="big-btn" onclick="act.continueRun()">Continue run</button>':'')
 +'<button class="big-btn" onclick="act.help()">? How to play</button></div>'
 +'<div class="menu-foot">Keyboard: 1–9 play card · Space/Enter end turn · Esc cancel · M mute. Progress and ascension are saved locally.</div>'
 +'</div></div>'}
function mapHTML(){
 const a=ACTS[S.act-1],W=860,H=596;
 const pos=n=>({x:60+n.col*(W-120),y:H-34-n.floor*((H-70)/14)});
 let edges='',nodes='';
 S.map.forEach(fl=>fl.forEach(n=>{const p=pos(n);
  n.next.forEach(id=>{const m=mapNode(S.map,id),q=pos(m);
   const active=S.available.includes(id)&&S.currentNode===n.id;
   edges+='<line x1="'+p.x+'" y1="'+p.y+'" x2="'+q.x+'" y2="'+q.y+'" class="edge'+(n.done&&m.done?' done':active?' active':'')+'"/>'});}));
 S.map.forEach(fl=>fl.forEach(n=>{const p=pos(n);
  const avail=S.available.includes(n.id);
  nodes+='<g class="map-node '+n.type+(avail?' avail':'')+(n.done?' done':'')+(S.currentNode===n.id?' current':'')
   +'" transform="translate('+p.x+','+p.y+')" '+(avail?'onclick="act.node(\''+n.id+'\')"':'')
   +'><title>'+NODE_NAMES[n.type]+' — floor '+(n.floor+1)+'</title>'
   +'<circle r="'+(n.type==='boss'?21:16)+'"/><text y="6">'+(n.done&&S.currentNode!==n.id?'✓':NODE_ICONS[n.type])+'</text></g>'}));
 return '<div class="map-wrap"><div class="map-head"><h2>Act '+S.act+' — '+a.name+'</h2>'
  +'<span>Floor '+(S.floor+1)+' of 15 · '+S.stats.floors+' rooms cleared this run · choose a glowing node</span></div>'
  +'<svg class="map-svg" viewBox="0 0 '+W+' '+H+'">'+edges+nodes+'</svg>'
  +'<div class="map-legend">'+Object.keys(NODE_ICONS).map(k=>'<span>'+NODE_ICONS[k]+' '+NODE_NAMES[k]+'</span>').join('')+'</div></div>'}
function combatHTML(){
 const c=S.combat,hero=HERO_BY_ID[S.heroId];
 const enemies=c.enemies.map(e=>{
  const dead=e.hp<=0;
  const targetable=!dead&&(S.targetMode||S.potionTarget>=0);
  return '<div class="unit enemy'+(dead?' dead':'')+(targetable?' targetable':'')+(Date.now()-e.flash<260?' hitflash':'')
   +'" onclick="act.enemy('+e.uid+')">'+fxHTML('e'+e.uid)
   +(!dead?'<div class="intent" data-tip="'+esc(intentTip(e))+'">'+intentText(e)+'</div>':'')
   +enemySVG(e,e.boss?150:e.elite?128:112)
   +'<div class="unit-name">'+esc(e.name)+(e.elite?' ♜':e.boss?' ♛':'')+'</div>'
   +hpBar(Math.max(0,e.hp),e.maxHp,'enemy-hp')+statusChips(e)+'</div>'}).join('');
 const hand=c.hand.map((inst,i)=>{
  const card=CARD_BY_ID[inst.id],cost=cardCost(card,inst.up);
  return '<div class="hand-slot" style="--i:'+i+';--n:'+c.hand.length+'">'
   +cardHTML(inst,{unaffordable:cost>c.energy||!!cardFx(card,inst.up).unplayable,
    selected:S.selectedCard===i,onclick:'act.card('+i+')'})+'</div>'}).join('');
 const powers=c.powers.length?'<div class="powers">'+c.powers.map(p=>'<span class="chip c-buff">'+esc(p.name)+'</span>').join('')+'</div>':'';
 return '<div class="battlefield"><div class="unit hero-unit">'+fxHTML('hero')
  +heroSVG(hero,132)+'<div class="unit-name">'+hero.name+'</div>'
  +hpBar(S.hp,S.maxHp,'hero-hp')+statusChips({block:c.block,str:c.str,dex:c.dex,thorns:c.thorns,weak:c.weak,vuln:c.vuln,frail:c.frail},true)
  +powers+'</div>'
  +'<div class="enemies">'+enemies+'</div></div>'
  +'<div class="combat-log">'+c.log.slice(-5).map(l=>'<div>'+esc(l)+'</div>').join('')+'</div>'
  +'<div class="pile pile-draw" onclick="act.pile(\'draw\')" data-tip="Draw pile — click to view">▤<b>'+c.drawPile.length+'</b><span>draw</span></div>'
  +'<div class="pile pile-discard" onclick="act.pile(\'discard\')" data-tip="Discard pile — click to view">▦<b>'+c.discard.length+'</b><span>discard</span></div>'
  +'<div class="pile pile-exhaust" onclick="act.pile(\'exhaust\')" data-tip="Exhaust pile — click to view">✕<b>'+c.exhaust.length+'</b><span>exhaust</span></div>'
  +'<div class="energy-orb" data-tip="Energy: spend it to play cards. Refills each turn.">'+c.energy+'<small>/'+c.maxEnergy+'</small></div>'
  +'<div class="turn-label">Turn '+c.turn+(S.targetMode?' · choose a target':S.potionTarget>=0?' · choose a potion target':'')+'</div>'
  +'<button class="end-turn" onclick="act.endTurn()" '+(c.busy?'disabled':'')+'>End Turn ⏎</button>'
  +'<div class="hand">'+hand+'</div>'}
function rewardHTML(){
 const r=S.reward;
 const cards=r.cards.map((inst,i)=>cardHTML(inst,{big:1,onclick:'act.rewardCard('+i+')'})).join('');
 return '<div class="panel reward-panel"><h2>'+esc(r.title)+'</h2>'
  +'<div class="reward-line">◎ +'+r.gold+' gold'+(r.potion?' · potion: '+POTION_BY_ID[r.potion].name:'')
  +(r.relic?' · relic: <b>'+RELIC_BY_ID[r.relic].name+'</b> — '+RELIC_BY_ID[r.relic].text:'')+'</div>'
  +(r.cards.length?'<div class="reward-sub">Choose a card for your deck</div><div class="reward-cards">'+cards+'</div>'
   +'<button class="big-btn" onclick="act.rewardSkip()">Skip card</button>'
   :'<button class="primary big-btn" onclick="act.rewardSkip()">Continue</button>')
  +'</div>'}
function shopHTML(){
 const sh=S.shop,disc=1-relicVal('shopDiscount');
 const price=p=>Math.round(p*disc);
 const cards=sh.cards.map((it,i)=>it.sold?'<div class="shop-sold">sold</div>'
  :'<div class="shop-item">'+cardHTML(it.inst,{small:1,onclick:'act.buyCard('+i+')'})
   +'<button class="price" onclick="act.buyCard('+i+')">◎ '+price(it.price)+'</button></div>').join('');
 const relics=sh.relics.map((it,i)=>it.sold?'<div class="shop-sold">sold</div>'
  :'<div class="shop-item relic-item"><div class="relic-big">'+RELIC_BY_ID[it.id].art+'</div><b>'+RELIC_BY_ID[it.id].name+'</b>'
   +'<p>'+RELIC_BY_ID[it.id].text+'</p><button class="price" onclick="act.buyRelic('+i+')">◎ '+price(it.price)+'</button></div>').join('');
 const potions=sh.potions.map((it,i)=>it.sold?'<div class="shop-sold">sold</div>'
  :'<div class="shop-item relic-item"><div class="relic-big">'+POTION_BY_ID[it.id].art+'</div><b>'+POTION_BY_ID[it.id].name+'</b>'
   +'<p>'+POTION_BY_ID[it.id].text+'</p><button class="price" onclick="act.buyPotion('+i+')">◎ '+price(it.price)+'</button></div>').join('');
 return '<div class="panel shop-panel"><h2>The Ash Merchant</h2><div class="reward-sub">You have ◎ '+S.gold+' gold'
  +(disc<1?' · Merchant\'s Seal: 20% off':'')+'</div>'
  +'<div class="shop-row">'+cards+'</div><div class="shop-row">'+relics+potions
  +'<div class="shop-item relic-item"><div class="relic-big">✕</div><b>Card Removal</b><p>Remove a card from your deck. Price rises each use.</p>'
  +'<button class="price" onclick="act.buyRemoval()">◎ '+price(sh.removePrice)+'</button></div></div>'
  +'<button class="primary big-btn" onclick="act.leaveShop()">Leave shop</button></div>'}
function restHTML(){
 if(S.restMode==='upgrade'){
  const cards=S.deck.map((inst,i)=>inst.up?'':cardHTML(inst,{small:1,onclick:'act.restUpgrade('+i+')'})).join('');
  return '<div class="panel wide-panel"><h2>Upgrade a card</h2><div class="deck-grid">'+cards+'</div>'
   +'<button class="big-btn" onclick="act.restBack()">Back</button></div>'}
 return '<div class="panel"><h2>☾ A Quiet Rest</h2><p class="panel-text">The fire is small and honest. Choose one:</p>'
  +'<div class="choice-row"><button class="choice" onclick="act.restHeal()"><b>Rest</b><span>Heal '+Math.floor(S.maxHp*0.3)+' HP (30% of max)</span></button>'
  +'<button class="choice" onclick="act.restSmith()"><b>Smith</b><span>Upgrade a card in your deck</span></button></div></div>'}
function eventHTML(){
 const ev=S.event;
 if(S.eventResult)return '<div class="panel"><div class="event-art">'+ev.art+'</div><h2>'+esc(ev.title)+'</h2>'
  +'<p class="panel-text">'+esc(S.eventResult)+'</p>'
  +'<button class="primary big-btn" onclick="act.eventDone()">Continue</button></div>';
 const canAfford=fx=>!(fx.gold&&fx.gold<0&&S.gold<-fx.gold);
 return '<div class="panel"><div class="event-art">'+ev.art+'</div><h2>'+esc(ev.title)+'</h2>'
  +'<p class="panel-text">'+esc(ev.text)+'</p><div class="choice-col">'
  +ev.choices.map((ch,i)=>'<button class="choice" '+(canAfford(ch.fx)?'':'disabled')
   +' onclick="act.eventChoice('+i+')">'+esc(ch.label)+(canAfford(ch.fx)?'':' (not enough gold)')+'</button>').join('')
  +'</div></div>'}
function endHTML(){
 const mins=Math.floor(S.stats.time/60),secs=S.stats.time%60;
 return '<div class="stage menu-stage">'+decor()+'<div class="panel end-panel">'
  +'<h1 class="'+(S.won?'win-title':'lose-title')+'">'+(S.won?'THE LEDGER BURNS':'THE LEDGER CLAIMS YOU')+'</h1>'
  +'<p class="panel-text">'+(S.won?'Three acts, one bonfire. Your debt is ash, and ash owes nothing.'
   :'Your name is written, underlined, and filed under "later".')+'</p>'
  +'<div class="end-stats"><span>Hero<b>'+HERO_BY_ID[S.heroId].name+'</b></span>'
  +'<span>Reached<b>Act '+S.act+', floor '+(S.floor+1)+'</b></span>'
  +'<span>Rooms cleared<b>'+S.stats.floors+'</b></span><span>Enemies slain<b>'+S.stats.kills+'</b></span>'
  +'<span>Cards played<b>'+S.stats.cardsPlayed+'</b></span><span>Deck size<b>'+S.deck.length+'</b></span>'
  +'<span>Relics<b>'+S.relics.length+'</b></span><span>Gold<b>'+S.gold+'</b></span>'
  +'<span>Time<b>'+mins+'m '+secs+'s</b></span><span>Seed<b>'+esc(S.seed)+'</b></span>'
  +'<span>Ascension<b>'+S.ascension+'</b></span><span>Score<b>'+S.score+'</b></span></div>'
  +'<button class="primary big-btn" onclick="act.toMenu()">Back to menu</button></div></div>'}
/* ---------------- overlays ---------------- */
function showModal(html){const m=document.getElementById('modal');
 m.innerHTML='<div class="modal-box">'+html+'</div>';m.hidden=false;
 m.onclick=e=>{if(e.target===m)hideModal()};bindTooltips()}
function hideModal(){document.getElementById('modal').hidden=true}
function deckModal(title,cards){
 const sorted=cards.slice().sort((a,b)=>CARD_BY_ID[a.id].name.localeCompare(CARD_BY_ID[b.id].name));
 showModal('<h2>'+esc(title)+' ('+cards.length+')</h2><div class="deck-grid">'
  +(sorted.map(inst=>cardHTML(inst,{small:1})).join('')||'<p>Empty.</p>')
  +'</div><button class="primary big-btn" onclick="hideModal()">Close</button>')}
function helpModal(){
 const kw=Object.keys(KEYWORDS).map(k=>'<div><b>'+k+'</b> — '+KEYWORDS[k]+'</div>').join('');
 showModal('<h2>How to play PYRE LEDGER</h2><div class="help-cols"><div>'
  +'<p><b>Goal:</b> climb 3 acts of 15 floors. Beat each act boss; kill the Thorn God to win.</p>'
  +'<p><b>Combat:</b> you have 3 Energy and draw 5 cards each turn. Click a card to play it; '
  +'single-target cards then ask you to click an enemy. The icon above each enemy is its intent: hover it to read, in plain words, exactly what it will do after you end your turn — a sword number is incoming damage, so play Block first when that number is big. '
  +'Block absorbs attack damage and resets each turn. When you are done (or out of Energy), press End Turn, Space or Enter and the enemies act on those intents.</p>'
  +'<p><b>Deckbuilding:</b> after battles, draft 1 of 3 cards (or skip — a lean deck is a strong deck). '
  +'Shops sell cards, relics and potions and remove cards. Rests heal or upgrade. Elites and bosses drop relics.</p>'
  +'<p><b>Keys:</b> 1–9 select/play hand cards, Space/Enter end turn, Esc cancel, M mute, D deck.</p></div>'
  +'<div class="help-kw">'+kw+'</div></div>'
  +'<button class="primary big-btn" onclick="hideModal()">Close</button>')}
function bindTooltips(){
 const tip=document.getElementById('tooltip');
 document.querySelectorAll('[data-tip]').forEach(el=>{
  el.onmouseenter=e=>{tip.textContent=el.getAttribute('data-tip');tip.hidden=false;moveTip(e)};
  el.onmousemove=moveTip;el.onmouseleave=()=>{tip.hidden=true}});
 document.querySelectorAll('.card[data-card]').forEach(el=>{
  el.onmouseenter=e=>{const card=CARD_BY_ID[el.getAttribute('data-card')];
   const up=el.getAttribute('data-up')==='1';
   const kws=cardKeywords(card,up);
   if(!kws.length)return;
   tip.innerHTML=kws.map(k=>'<b>'+k+'</b>: '+esc(KEYWORDS[k])).join('<br>');
   tip.hidden=false;moveTip(e)};
  el.onmousemove=moveTip;el.onmouseleave=()=>{tip.hidden=true}});
 function moveTip(e){tip.style.left=Math.min(window.innerWidth-280,e.clientX+14)+'px';
  tip.style.top=Math.max(8,e.clientY-10)+'px'}}
