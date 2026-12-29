function stomp(u){
u.cq=9;
G.fx.push({k:'ring',x:u.x,y:u.y,t:0,d:0.7,c:'255,90,60',rad:110});
sfx('bhit');
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team!==u.team&&e.hp>0&&d2(u.x,u.y,e.x,e.y)<110*110)hurt(e,55,u,'magic');}
for(let i=0;i<G.blds.length;i++){const e=G.blds[i];if(e.team!==u.team&&e.hp>0&&d2(u.x,u.y,e.x,e.y)<(110+e.r)*(110+e.r))hurt(e,30,u,'magic');}
}

function popQueue(u){
const n=u.oq.shift();u.qrun=true;
if(n.k==='gather'){if(n.t&&(n.t.isM?n.t.gold>0:n.t.alive))startGather(u,n.t);return;}
if(n.k==='build'){if(alive(n.t)&&!n.t.done){u.ord='build';u.tgt=n.t;u.gt=0;u.stuck=0;}return;}
u.fol=null;u.hx=undefined;
if(n.k==='move'){u.ord='move';u.tx=n.x;u.ty=n.y;u.am=false;}
else if(n.k==='amove'){u.ord='amove';u.tx=n.x;u.ty=n.y;u.am=true;}
else if(n.k==='attack'&&alive(n.t)){u.ord='attack';u.tgt=n.t;u.am=false;}
else if(n.k==='patrol'){u.ord='amove';u.am=true;u.pat=[u.x,u.y];u.tx=n.x;u.ty=n.y;while(u.oq.length&&u.oq[0].k==='patrol'){const m=u.oq.shift();u.pat.splice(u.pat.length-2,0,m.x,m.y);}}
u.stuck=0;
}
function updateUnit(u,dt){
if(u.hp<=0)return;
if(u.slow>0)u.slow-=dt;
if(u.sil>0)u.sil-=dt;
if(u.cast>0)u.cast-=dt;
if(u.rc>0)u.rc-=dt;
if(u.pc>0)u.pc-=dt;
if(u.hit){u.hit.d-=dt;if(u.hit.d<=0)applyHit(u);}
if(u.stun>0){u.stun-=dt;u.moving=false;u.acd-=dt;u.flash-=dt;u.swing-=dt;return;}
if(u.rg&&u.hp>0&&u.hp<u.mhp)u.hp=Math.min(u.mhp,u.hp+u.rg*dt);
if(u.oq&&u.oq.length&&u.ord==='idle')popQueue(u);
else if(u.qrun&&u.ord==='idle')u.qrun=false;
u.acd-=dt;u.flash-=dt;u.swing-=dt;u.scd-=dt;
if(u.shield>0)u.shield-=dt;
if(u.buff>0)u.buff-=dt;
if(u.ttl!==undefined){u.ttl-=dt;if(u.ttl<=0){u.hp=0;G.fx.push({k:'puff',x:u.x,y:u.y,t:0,d:0.6});return;}}
if(u.k==='archer'&&u.team<2&&G.race[u.team]===3)veilStep(u,dt);
if(u.k==='mage'&&u.hp>0){
u.mana=Math.min(u.mmana,u.mana+1.6*dt);
u.hcd=(u.hcd||0)-dt;
if(!u.noAuto&&!(u.sil>0)&&u.hcd<=0){
u.hcd=0.8;
if(u.mana>=45&&mageCast(u)){u.mana-=45;u.pc=0.45;u.hcd=8;}
}
}
u.moving=false;
if(u.hidden&&!(u.ord==='gather'&&u.gph===1)&&!(u.ord==='build'&&u.inB)){u.hidden=false;if(u.res&&u.res.users){const ix=u.res.users.indexOf(u);if(ix>=0)u.res.users.splice(ix,1);}}
if(u.k==='hero'){
u.cq-=dt;u.cw-=dt;u.ce-=dt;u.cr-=dt;
if(u.team===1&&!vsNet&&u.pts>0){for(let i=0;i<4&&u.pts>0;i++){const o=[0,2,1,3][i];if(!canLearn(u,o))learnSkill(u,o);}}
if(u.team===0||vsNet){
u.mana=Math.min(u.mmana,u.mana+(1.6+0.4*u.lv)*dt);
u.hp=Math.min(u.mhp,u.hp+0.8*dt);
}else{
u.mana=Math.min(u.mmana,u.mana+(1.6+0.4*u.lv)*dt);
u.aiT-=dt;
if(u.aiT<=0){u.aiT=0.5;aiCast(u);}
if(u.sk[0]+u.sk[1]+u.sk[2]===0&&u.cq<=0){
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team===0&&e.hp>0&&d2(u.x,u.y,e.x,e.y)<100*100){stomp(u);break;}}
}
}
}
if(u.team===2){
const cp=u.camp;
if(u.ord==='idle'||u.ord==='move'){
if(u.scd<=0){u.scd=0.4;const e=findEnemy(u,nightAmt()>0.5?55:170,0);if(e&&d2(u.x,u.y,cp.x,cp.y)<380*380){u.tgt=e;u.ord='attack';u.am=true;}}
if(u.ord==='idle'){
if(d2(u.x,u.y,cp.x,cp.y)>50*50){u.ord='move';u.tx=cp.x;u.ty=cp.y;}
else u.hp=Math.min(u.mhp,u.hp+3*dt);
}
}else if(u.ord==='attack'&&d2(u.x,u.y,cp.x,cp.y)>520*520){u.ord='move';u.tgt=null;u.tx=cp.x;u.ty=cp.y;}
}
if(u.k==='priest'&&u.hp>0){
u.mana=Math.min(u.mmana,u.mana+1.6*dt);
u.hcd=(u.hcd||0)-dt;u.dcd=(u.dcd||0)-dt;u.scdn=(u.scdn||0)-dt;
if(!u.noAuto&&u.scdn<=0&&u.mana>=30){
u.scdn=1;
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team!==u.team&&e.k==='hero'&&e.hp>0&&!(e.sil>0)&&d2(u.x,u.y,e.x,e.y)<280*280){e.sil=5;u.pc=0.45;u.mana-=30;u.scdn=20;G.fx.push({k:'ring',x:e.x,y:e.y,t:0,d:0.8,c:'190,120,255',rad:70});addText(e.x,e.y-e.r*2-10,'침묵','#c9a0ff');if(e.team===meT||u.team===meT)sfx('spell');break;}}
}
if(!u.noAuto&&u.hcd<=0){
u.hcd=0.9;
if(u.mana>=8){
let best=null,bl=0.88;
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team!==u.team||e.hp<=0||e.hidden||e===u)continue;const r=e.hp/e.mhp;if(r<bl&&d2(u.x,u.y,e.x,e.y)<230*230){bl=r;best=e;}}
if(best){u.pc=0.4;u.mana-=8;best.hp=Math.min(best.mhp,best.hp+34);G.fx.push({k:'heal',x:u.x,y:u.y-24,x2:best.x,y2:best.y-16,t:0,d:0.5});addText(best.x,best.y-34,'+34','#7dff8a');if(u.team===meT)sfx('click');}
}
}
}
switch(u.ord){
case 'ground':doGround(u,dt);break;
case 'item':doItem(u,dt);break;
case 'portal':doPortal(u,dt);break;
case 'move':
if(u.fol){
if(alive(u.fol)&&!u.fol.hidden){u.tx=u.fol.x;u.ty=u.fol.y;if(d2(u.x,u.y,u.tx,u.ty)>64*64)stepTo(u,u.tx,u.ty,dt,56);u.stuck=0;break;}
u.fol=null;
}
if(stepTo(u,u.tx,u.ty,dt,6)){u.ord='idle';u.stuck=0;u.rtry=0;}
else if(u.stuck>1.6){
if(d2(u.x,u.y,u.tx,u.ty)<90*90||(u.rtry=(u.rtry||0)+1)>4){u.ord='idle';u.rtry=0;}
else{u.path=null;u.pathCd=0;}
u.stuck=0;
}
break;
case 'hold':{
if(u.veil)break;
if(!alive(u.tgt)||Math.hypot(u.tgt.x-u.x,u.tgt.y-u.y)>u.rng+u.r+u.tgt.r+8)u.tgt=null;
if(!u.tgt&&u.scd<=0){u.scd=0.3;const e=findEnemy(u,u.rng+u.r+14,u.rng+u.r+30);if(e)u.tgt=e;}
if(u.tgt&&u.acd<=0)strike(u,u.tgt);
break;}
case 'amove':
if(u.k!=='worker'&&u.scd<=0){
u.scd=0.35;
const e=findEnemy(u,u.sight,200);
if(e){u.tgt=e;u.ord='attack';u.am=true;break;}
}
const arr=stepTo(u,u.tx,u.ty,dt,10);
let giveUp=arr;
if(!arr&&u.stuck>2){
if(d2(u.x,u.y,u.tx,u.ty)<90*90||(u.rtry=(u.rtry||0)+1)>4)giveUp=true;
else{u.path=null;u.pathCd=0;u.stuck=0;}
}
if(giveUp){
u.rtry=0;
if(u.pat){const p=u.pat,nx=p.shift(),ny=p.shift();p.push(u.tx,u.ty);u.tx=nx;u.ty=ny;u.stuck=0;}else{u.ord='idle';u.stuck=0;}
}
break;
case 'attack':
if(u.stance===1&&!u.am&&u.hx!==undefined&&d2(u.x,u.y,u.hx,u.hy)>300*300){u.tgt=null;u.ord='move';u.fol=null;u.tx=u.hx;u.ty=u.hy;break;}
doAttack(u,dt);
break;
case 'cast':
if(stepTo(u,u.tx,u.ty,dt,300)){
if(canCast(u,u.pend)===''){castAt(u,u.pend,u.tx,u.ty);}
u.ord='idle';
}else if(u.stuck>1.6){u.ord='idle';u.stuck=0;}
break;
case 'gather':
doGather(u,dt);
break;
case 'build':
doBuild(u,dt);
break;
default:
if(u.k!=='worker'&&u.scd<=0){
u.scd=0.4;
const e=findEnemy(u,u.stance?u.rng+70:u.sight*0.85,u.stance?u.rng+40:150);
if(e){u.tgt=e;u.ord='attack';u.am=false;u.hx=u.x;u.hy=u.y;}
}
}
}
