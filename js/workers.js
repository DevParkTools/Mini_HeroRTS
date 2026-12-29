function doGather(u,dt){
let res=u.res;
const valid=res&&(res.isM?res.gold>0:res.alive);
if(u.gph===0||u.gph===1){
if(!valid){
const nr=u.ctype==='gold'?nearMine(u.x,u.y,u.team):nearTree(u.x,u.y,500);
if(!nr){u.ord='idle';return;}
u.res=res=nr;u.gph=0;
}
}
if(u.gph===0){
if(stepTo(u,res.x,res.y,dt,res.r+u.r+10)||u.stuck>2.5){
if(res.isM&&G.race[u.team]===3&&!entangled(u.team,res)){u.ord='idle';if(u.team===meT)say('자판기가 필요합니다: 근처에 교실을 지으세요');return;}
u.gph=1;u.gt=0;u.stuck=0;
}
}else if(u.gph===1){
if(res.isM){
if(!res.users)res.users=[];
if(res.users.indexOf(u)<0){
if(res.users.length>=MCAP[G.race[u.team]]){u.gt=0;return;}
res.users.push(u);
}
u.hidden=true;
}
u.gt+=dt;
if(u.gt>=(res.isM?MTIME[G.race[u.team]]:(G.race[u.team]===3?7.5:3.6))){
if(res.isM&&G.race[u.team]>=2){
const n=Math.min(G.race[u.team]===3?10:8,res.gold),bn=(u.team?aiGold():1)*upkeep(u.team);res.gold-=n;G.res[u.team].g+=n*bn;u.gt=0;
if(u.team===meT){stat('g',n);sfx('gold');addText(res.x+rnd(-14,14),res.y-res.r-10,'+'+Math.round(n*bn)+'원','#ffd24a',16);}
if(res.gold<=0){const ix=res.users.indexOf(u);if(ix>=0)res.users.splice(ix,1);u.hidden=false;rebuildGrid();}
return;
}
if(!res.isM&&G.race[u.team]===3){
const n=Math.min(5,res.wood);res.wood-=n;G.res[u.team].w+=n*(u.team?aiGold():1);u.gt=0;
if(res.wood<=0){res.alive=false;rebuildGrid();}
if(u.team===meT){sfx('wood');addText(u.x,u.y-34,'+'+n+'개','#9be36a',16);}
return;
}
if(res.isM){const n=Math.min(10,res.gold);res.gold-=n;u.carry=n;{const ix=res.users.indexOf(u);if(ix>=0)res.users.splice(ix,1);}u.hidden=false;if(res.gold<=0)rebuildGrid();}
else{res.wood-=10;u.carry=10;if(res.wood<=0){res.alive=false;rebuildGrid();}}
u.gph=2;
if(u.team===meT&&!res.isM)sfx('wood');
}
}else{
const h=hallFor(u);
if(!h){u.ord='idle';return;}
u.rtT=(u.rtT||0)+dt;
if(stepTo(u,h.x,h.y,dt,h.r*0.85+u.r+8+Math.min(46,u.rtT*5))||u.stuck>2.5){
u.rtT=0;
const bonus=(u.team?aiGold():1)*(u.ctype==='gold'?upkeep(u.team):1);
if(u.ctype==='gold')G.res[u.team].g+=u.carry*bonus;else G.res[u.team].w+=u.carry*bonus;
if(u.team===meT)stat(u.ctype==='gold'?'g':'w',u.carry);
if(u.team===meT){addText(h.x+rnd(-16,16),h.y-h.r-6,'+'+Math.round(u.carry*bonus)+(u.ctype==='gold'?'원':'개'),u.ctype==='gold'?'#ffd24a':'#9be36a',16);}
if(u.team===meT&&u.ctype==='gold')sfx('gold');
u.carry=0;u.gph=0;u.stuck=0;
}
}
}

const MCAP=[1,2,2,5],MTIME=[1.4,2.4,2.1,4.2];
function entangled(team,m){return ownHallNear(team,m,430);}
function consumes(team,k){const r=G.race[team];return r===2||(r===3&&(k==='rax'||k==='tower'||k==='altar'));}
function hides(team){const r=G.race[team];return r===1||r===3;}
function blighted(team,x,y){
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team!==team||!b.done)continue;const r=b.k==='hall'?320:(b.k==='farm'?210:0);if(r&&d2(x,y,b.x,b.y)<r*r)return true;}
return false;
}
function finishBld(b){
b.done=true;b.hp=b.mhp;
if(b.team===meT){stat('built',1);sfx('done');say(b.k==='farm'?rn(meT,'farm')+' 완공! 인원 한도 +6':'건설 완료');}
G.fx.push({k:'puff',x:b.x,y:b.y,t:0,d:0.6});
}

function doBuild(u,dt){
const b=u.tgt;
if(alive(b)&&b.auto&&!b.done){u.ord='idle';u.tgt=null;return;}
if(alive(b)&&b.done&&b.hp<b.mhp){
if(stepTo(u,b.x,b.y,dt,b.r*0.85+u.r+6)||u.stuck>2){
const B=bd(b.team,b.k),heal=Math.min(b.mhp-b.hp,b.mhp/(Math.max(B.time,20)*1.5)*dt),f=heal/b.mhp,r=G.res[u.team];
if(r.g<B.cost[0]*0.35*f||r.w<B.cost[1]*0.35*f){u.ord='idle';u.tgt=null;if(u.team===meT)say('수리할 자원이 부족합니다');return;}
r.g-=B.cost[0]*0.35*f;r.w-=B.cost[1]*0.35*f;b.hp+=heal;u.swing=0.1;u.gt+=dt;
if(u.gt>0.6){u.gt=0;if(u.team===meT)sfx('build');}
}
return;
}
if(!alive(b)||b.done){
u.ord='idle';u.tgt=null;u.inB=false;
if(u.team===1&&!vsNet&&u.home){const m=nearMine(u.x,u.y,1);if(m)startGather(u,m);}
return;
}
if(stepTo(u,b.x,b.y,dt,b.r*0.85+u.r+6)||u.stuck>2){
if(consumes(u.team,b.k)){
b.auto=true;u.hp=0;u.tgt=null;
G.fx.push({k:'puff',x:u.x,y:u.y,t:0,d:0.6});
G.fx.push({k:'ring',x:b.x,y:b.y,t:0,d:0.9,c:RING[G.race[u.team]],rad:b.r+30});
if(u.team===meT){sfx('build');G.sel=G.sel.filter(function(e){return e!==u;});}
return;
}
if(hides(u.team)){u.hidden=true;u.inB=true;}
u.gt+=dt;u.swing=0.1;
b.prog=Math.min(1,b.prog+dt/bd(b.team,b.k).time*(u.team?aiSpd():1));
b.hp=Math.min(b.mhp,b.mhp*(0.1+0.9*b.prog));
if(u.gt>0.5){u.gt=0;if(u.team===meT)sfx('build');if(G.fx.length<260)G.fx.push({k:'spark',x:b.x+rnd(-b.r*0.6,b.r*0.6),y:b.y-rnd(0,b.r*0.8),t:0,d:0.3,c:'255,220,140'});if(Math.random()<0.5)G.fx.push({k:'puff',x:b.x+rnd(-b.r,b.r),y:b.y+b.r*0.3,t:0,d:0.5});}
if(b.prog>=1)finishBld(b);
}
}

function enqueue(b,k,ht){
const team=b.team,d=ud(team,k),r=G.res[team];
ht=ht||0;
let cost=d.cost,tm=d.time;
const hvd=k==='hero'&&(team===0||vsNet)?hvOf(team)[ht]:null;
if(hvd&&hvd.dead){const l=hvd.lv;cost=[100+l*40,0];tm=20+l*5;}else if(k==='hero'&&ht>0){cost=[cost[0]+40*ht,cost[1]+10*ht];}
const fr=k==='hero'&&ht===0&&!(hvd&&hvd.dead)&&G.hfree[team];if(fr)cost=[0,0];
if(!b.done)return '건설 중입니다';
if(b.q.length>=7)return '대기열이 가득 찼습니다';
if(r.g<cost[0]||r.w<cost[1])return r.g<cost[0]?'동전이 부족합니다':'책상이 부족합니다';
if(G.popUsed[team]+d.food>G.popCap[team])return '돗자리가 필요합니다 (인원 한도)';
if((k==='knight'||k==='priest'||k==='mage'||k==='flyer')&&maxTier(team)<1)return '교실 확장이 필요합니다';
if(k==='siege'&&maxTier(team)<2)return '최종 확장이 필요합니다';
if(k==='hero'){
let cnt=0;
for(let i=0;i<G.units.length;i++){const o=G.units[i];if(o.k==='hero'&&o.team===team&&o.hp>0){if(o.ht===ht)return '이미 같은 대장이 있습니다';cnt++;}}
for(let i=0;i<G.blds.length;i++){const o=G.blds[i];if(o.team===team)for(let j=0;j<o.q.length;j++)if(o.q[j].k==='hero'){if(o.q[j].ht===ht)return '이미 대장을 소환 중입니다';cnt++;}}
if(cnt>=heroCap(team))return heroCap(team)>1?'대장은 최대 3명까지 둘 수 있습니다':'상담실이 있어야 대장을 더 둘 수 있습니다';
}
r.g-=cost[0];r.w-=cost[1];
if(fr)G.hfree[team]=false;
b.q.push({k:k,t:0,cost:cost,time:tm,ht:ht,fr:fr});
return '';
}
