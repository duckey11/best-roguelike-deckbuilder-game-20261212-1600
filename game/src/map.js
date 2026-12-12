'use strict';
/* Branching act map: 15 floors. Floor 14 is the boss, 13 a rest,
   8 a treasure; the rest mix battles, elites, events, shops and rests.
   Edges connect each node to 1-2 nodes on the next floor (nearest columns),
   and every node is guaranteed reachable from the floor below. */
const NODE_ICONS={battle:'†',elite:'♜',event:'?',shop:'◎',rest:'☾',treasure:'◆',boss:'♛'};
const NODE_NAMES={battle:'Battle',elite:'Elite',event:'Event',shop:'Shop',rest:'Rest',treasure:'Treasure',boss:'Boss'};
function genMap(rng,act){
 const floors=[];
 for(let f=0;f<15;f++){
  let count,type=null;
  if(f===14){count=1;type='boss'}else if(f===13){count=2;type='rest'}
  else if(f===8){count=2;type='treasure'}else if(f===0){count=3;type='battle'}
  else count=rng.range(2,4);
  const nodes=[];
  for(let i=0;i<count;i++){
   let t=type;
   if(!t){const r=rng.next();
    t=f>=3&&r<0.14?'elite':r<0.30?'event':r<0.42?'shop':r<0.52?'rest':'battle'}
   nodes.push({id:act+'-'+f+'-'+i,floor:f,col:count===1?0.5:(i+0.5)/count,type:t,next:[],done:false});
  }
  floors.push(nodes);
 }
 for(let f=0;f<14;f++){
  const cur=floors[f],nxt=floors[f+1];
  cur.forEach(n=>{
   const sorted=nxt.slice().sort((a,b)=>Math.abs(a.col-n.col)-Math.abs(b.col-n.col));
   n.next.push(sorted[0].id);
   if(sorted[1]&&rng.chance(0.55)&&Math.abs(sorted[1].col-n.col)<0.45)n.next.push(sorted[1].id);
  });
  /* guarantee every next-floor node has an incoming edge */
  nxt.forEach(m=>{
   if(!cur.some(n=>n.next.includes(m.id))){
    const near=cur.slice().sort((a,b)=>Math.abs(a.col-m.col)-Math.abs(b.col-m.col))[0];
    near.next.push(m.id);
   }
  });
 }
 return floors;
}
function mapNode(map,id){for(const fl of map)for(const n of fl)if(n.id===id)return n;return null}
