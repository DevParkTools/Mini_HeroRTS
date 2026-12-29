function nearMerc(){
const mc=G.merc;
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===0&&u.hp>0&&!u.hidden&&d2(u.x,u.y,mc.x,mc.y)<230*230)return true;}
return false;
}
function hireMerc(){
if(vsNet&&!vsCtx){vsPush({f:'hm'});return;}
const mc=G.merc,d=ud(0,'merc'),r=G.res[0];
if(!nearMerc()){say('우리 반 유닛이 복학생 텐트 가까이 있어야 합니다');sfx('err');return;}
if(mc.stock<=0){say('복학생 형이 모두 고용되었습니다');sfx('err');return;}
if(r.g<d.cost[0]){say('동전이 부족합니다');sfx('err');return;}
if(G.popUsed[0]+d.food>G.popCap[0]){say('돗자리가 필요합니다 (인원 한도)');sfx('err');return;}
r.g-=d.cost[0];mc.stock--;if(mc.stock===2)mc.cd=60;
const u=addUnit('merc',0,mc.x+simD(-30,30),mc.y+mc.r+20);
G.fx.push({k:'spawn',x:u.x,y:u.y,t:0,d:0.7,c:'255,210,120'});
{const hp=vsSwap?EH:PH;u.ord='move';u.tx=hp.x+120;u.ty=hp.y-40;}
sfx('train');say('복학생 형을 고용했습니다');
}
function cancelBld(b){
if(!b||b.done||b.team!==0)return;
const c=bd(b.team,b.k).cost,r=G.res[0];
r.g+=Math.floor(c[0]*0.75);r.w+=Math.floor(c[1]*0.75);
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.ord==='build'&&u.tgt===b){u.ord='idle';u.tgt=null;u.inB=false;}}
if(b.auto&&G.race[0]>=2){const w=addUnit('worker',0,b.x,b.y+b.r+14);w.ord='idle';}
b.hp=0;
G.sel=G.sel.filter(function(e){return e!==b;});
sfx('click');
}

function hasBld(team,k){
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===team&&b.k===k&&b.done)return true;}
return false;
}

function cancelQ(b,i){
const it=b.q[i];
if(!it)return;
const r=G.res[b.team];
r.g+=it.cost[0];r.w+=it.cost[1];if(it.fr)G.hfree[b.team]=true;
b.q.splice(i,1);
}

function placeBuild(k,x,y,workers,q){
const d=bd(0,k),r=G.res[0];
if(k==='tower'&&!hasBld(0,'rax')){say('훈련소가 필요합니다');sfx('err');return false;}
if(k==='tavern'&&!hasBld(0,'altar')){say('방송실이 필요합니다');sfx('err');return false;}
if(r.g<d.cost[0]||r.w<d.cost[1]){say(r.g<d.cost[0]?'동전이 부족합니다':'책상이 부족합니다');sfx('err');return false;}
const sp=snapPos(k,x,y);x=sp.x;y=sp.y;
if(!bldFree(k,x,y)){say('이곳에는 지을 수 없습니다');sfx('err');return false;}
if(G.race[0]===2&&k!=='hall'&&!blighted(0,x,y)){say('이불을 깐 땅 위에만 지을 수 있습니다 (교실·돗자리 주변)');sfx('err');return false;}
r.g-=d.cost[0];r.w-=d.cost[1];
const b=addBld(k,0,x,y,false);
const n=consumes(0,k)?1:workers.length;
for(let i=0;i<n;i++){const w=workers[i];if(q&&(w.ord==='build'||(w.oq&&w.oq.length))){(w.oq||(w.oq=[])).push({k:'build',t:b});}else{w.ord='build';w.tgt=b;w.gt=0;w.carry=0;w.oq=null;}}
sfx('build');
return b;
}

function updateBld(b,dt){
b.flash-=dt;
if(!b.done&&!b.auto&&consumes(b.team,b.k)){
b.wt=(b.wt||0)+dt;
if(b.wt>1){
b.wt=0;
let has=false;
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.hp>0&&((u.ord==='build'&&u.tgt===b)||(u.oq&&u.oq.some(function(o){return o.t===b;})))){has=true;break;}}
b.orph=has?0:(b.orph||0)+1;
if(b.orph>=3){const c=bd(b.team,b.k).cost;G.res[b.team].g+=c[0];G.res[b.team].w+=c[1];b.hp=0;}
}
}
if(b.auto&&!b.done){
b.prog=Math.min(1,b.prog+dt/bd(b.team,b.k).time*(b.team?aiSpd():1));
b.hp=Math.min(b.mhp,b.mhp*(0.1+0.9*b.prog));
if(b.prog>=1)finishBld(b);
}
if(b.k==='tower'&&b.done){
b.acd-=dt;
if(b.acd<=0){
let best=null,bd=TOWER_R*TOWER_R;
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team===b.team||e.hp<=0||e.hidden||e.veil)continue;const d=d2(b.x,b.y,e.x,e.y);if(d<bd){bd=d;best=e;}}
if(best){b.acd=1.1;hurt(best,24,b);G.fx.push({k:'bolt',x:b.x,y:b.y-b.r*1.7,x2:best.x,y2:best.y-10,t:0,d:0.15});sfx('hit');}
else b.acd=0.25;
}
}
if(b.rs){
b.rs.t+=dt*(b.team?aiSpd():1);
if(b.rs.t>=b.rs.time){finishTech(b.team,b.rs.k);if(b.team===meT){say(TECH[b.rs.k]?TECH[b.rs.k].n+' 연구 완료':(b.rs.k==='w'?'도구':'체육복')+' 강화 Lv'+upg(meT)[b.rs.k]+' 완료');sfx('train');}b.rs=null;}
}
if(b.upT>0){
b.upT-=dt*(b.team?aiSpd():1);
if(b.upT<=0){b.upT=0;b.tier++;b.mhp+=600;b.hp+=600;G.fx.push({k:'pillar',x:b.x,y:b.y,t:0,d:1.4,c:'255,220,120'});if(b.team===meT){say(rn(meT,b.tier===1?'keep':'castle')+'(으)로 업그레이드되었습니다');sfx('train');}}
}
if(!b.done||!b.q.length)return;
const it=b.q[0];
it.t+=dt*(b.team?aiSpd():1);
if(it.t>=it.time){
b.q.shift();
const u=addUnit(it.k,b.team,b.x+simD(-20,20),b.y+b.r+16,it.ht);
u.home=b;
G.fx.push({k:'spawn',x:u.x,y:u.y,t:0,d:0.6,c:RING[G.race[b.team]]||'255,255,255'});
if(it.k==='hero'){G.fx.push({k:'pillar',x:u.x,y:u.y,t:0,d:1.2,c:'255,240,170'});}
if(it.k==='hero'&&(b.team===0||vsNet)&&hvOf(b.team)[it.ht]){const hd=hvOf(b.team)[it.ht];for(let l=2;l<=hd.lv;l++){applyLv(u);}u.lv=hd.lv;u.xp=hd.xp;u.sk=hd.sk.slice();u.pts=hd.pts;for(let q=0;q<6;q++)if(hd.inv&&hd.inv[q]!==null&&hd.inv[q]!==undefined)giveItem(u,hd.inv[q]);u.hp=u.mhp;u.mana=u.mmana;hd.dead=false;}
if(b.rt&&b.rt.isU){
if(alive(b.rt)){u.ord='move';u.fol=b.rt;u.tx=b.rt.x;u.ty=b.rt.y;}
else{b.rt=null;u.ord='move';u.tx=b.rx;u.ty=b.ry;}
}else if(it.k==='worker'){
if(b.rt){
let rr=b.rt.isM?(b.rt.gold>0?b.rt:nearMine(b.rt.x,b.rt.y,b.team)):(b.rt.alive?b.rt:nearTree(b.rt.x,b.rt.y,600));
if(rr){b.rt=rr;startGather(u,rr);}else{u.ord='move';u.tx=b.rx;u.ty=b.ry;}
}
}else{
u.ord='move';u.tx=b.rx;u.ty=b.ry;
}
if(b.team===meT){sfx('train');say(rn(meT,it.k)+' 합류');}
}
}
