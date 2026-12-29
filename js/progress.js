const XPT=[0,0,200,500,900,1400,2000,2700,3500,4400,5400];
function upkeep(team){
const u=G.popUsed[team];
return u<=50?1:(u<=80?0.7:0.4);
}
function canLearn(h,i){
if(!alive(h))return '대장이 없습니다';
if(h.pts<=0)return '스킬 포인트가 없습니다';
if(i===3)return h.sk[3]>=1?'이미 습득했습니다':(h.lv<6?'대장 6레벨 이상에서 습득':'');
if(h.sk[i]>=3)return '최대 레벨입니다';
if(h.lv<h.sk[i]*2+1)return '대장 레벨 '+(h.sk[i]*2+1)+' 필요';
return '';
}
function learnSkill(h,i){
const e=canLearn(h,i);
if(e)return e;
h.sk[i]++;h.pts--;
return '';
}
function say(m){if(vsCtx&&meT)return;G.hint=m;G.hintT=2.5;}
function alive(e){return e&&e.hp>0;}
function hvOf(t){return t===0?G.hv:G.hv2;}
function aiSpd(){return vsNet?1:[0.7,0.88,1.1,1.35][G.diff]*G.hc;}
function aiGold(){return vsNet?1:[0.65,0.88,1.15,1.45][G.diff]*G.hc;}

function startGather(u,res){
u.ord='gather';u.res=res;u.ctype=res.isM?'gold':'wood';u.gph=u.carry>0?2:0;u.gt=0;u.tgt=null;
}

function hallFor(u){
let best=null,bd=1e12;
for(let i=0;i<G.blds.length;i++){
const b=G.blds[i];
if(b.team!==u.team||b.k!=='hall'||!b.done||b.hp<=0)continue;
const d=d2(u.x,u.y,b.x,b.y);
if(d<bd){bd=d;best=b;}
}
return best;
}

function nearTree(x,y,maxD){
let best=null,bd=maxD*maxD;
for(let i=0;i<G.trees.length;i++){
const t=G.trees[i];
if(!t.alive)continue;
const d=d2(x,y,t.x,t.y);
if(d<bd){bd=d;best=t;}
}
return best;
}

function mineCap(team){return G.race[team]===3?5:1;}
function nearMine(x,y,team){
let best=null,bd=1e12;
for(let i=0;i<G.mines.length;i++){
const m=G.mines[i];
if(m.gold<=0)continue;
let d=d2(x,y,m.x,m.y);
if(team!==undefined){
if(!ownHallNear(team,m,G.race[team]===3?430:620))continue;
if(m.users&&m.users.length>=mineCap(team))d+=4000000;
}
if(d<bd){bd=d;best=m;}
}
return best;
}
function ownHallNear(team,m,rad){
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===team&&b.k==='hall'&&b.done&&b.hp>0&&d2(b.x,b.y,m.x,m.y)<rad*rad)return true;}
return false;
}

function addText(x,y,s,c,z){G.fx.push({k:'text',x:x,y:y,t:0,d:0.9,s:String(s),c:c,z:z||18});}

const XPR=520;
function giveXp(n,x,y){
let hs=heroList(0).slice();
if(x!==undefined&&hs.length>1){
const near=hs.filter(function(h){return d2(h.x,h.y,x,y)<XPR*XPR;});
if(near.length)hs=near;
n=Math.ceil(n/hs.length);
}
for(let hi=0;hi<hs.length;hi++){
const h=hs[hi];
h.xp+=n;
while(h.lv<10&&h.xp>=XPT[h.lv+1]){
h.lv++;applyLv(h);h.hp=h.mhp;h.mana=h.mmana;h.pts++;
addText(h.x,h.y-50,'레벨 '+h.lv+'!','#9fe3ff');
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:0.8,c:'160,220,255',rad:90});
G.fx.push({k:'pillar',x:h.x,y:h.y,t:0,d:1.2,c:'160,220,255'});
sfx('lvl');
say('대장 레벨 '+h.lv+'! 스킬 포인트 획득 (O)');
}
}
}

function stat(k,n){if(!G.st)G.st={g:0,w:0,razed:0,built:0};G.st[k]+=n;}
function kill(t,src){
t.hp=0;
if(t.isB){
G.fx.push({k:'boom',x:t.x,y:t.y,t:0,d:1.1,rad:t.r});
G.fx.push({k:'rubble',x:t.x,y:t.y,t:0,d:1.6,rad:t.r});
G.fx.push({k:'dust',x:t.x,y:t.y,t:0,d:1.8,rad:t.r});
G.shake=Math.max(G.shake||0,0.6);
sfx('bhit');
if(t.team===1){vsAs(0,function(){giveXp(40,t.x,t.y);});stat('razed',1);}else{G.lost++;if(vsNet)vsAs(1,function(){giveXp(40,t.x,t.y);});}
}else{
G.fx.push({k:'puff',x:t.x,y:t.y,t:0,d:0.5});
G.fx.push({k:'corpse',x:t.x,y:t.y,t:0,d:3.2,kk:t.k,team:t.team,r:t.r,face:t.face,ph:t.ph,rc:G.race[t.team],fd:(src&&src.x!==undefined&&t.x<src.x)?-1:1,fly:t.fly?1:0,hv:(t.k==='hero'||t.k==='ogre'||t.k==='knight'||t.k==='merc')?1:0});
{const rr=G.race[t.team];
if(rr===2){G.fx.push({k:'bones',x:t.x,y:t.y,t:0,d:1.6,s:t.id});if(G.fx.length<240)G.fx.push({k:'souls',x:t.x,y:t.y,t:0,d:1.9,s:t.id,big:t.k==='hero'?1:0});}
else if(rr===3){G.fx.push({k:'leaves',x:t.x,y:t.y,t:0,d:2.0,s:t.id});if(G.fx.length<240)G.fx.push({k:'motes',x:t.x,y:t.y,t:0,d:1.7,s:t.id});}
else if(rr===1){if(t.k==='hero'||t.k==='knight'||t.k==='merc')G.fx.push({k:'ring',x:t.x,y:t.y,t:0,d:0.4,c:'210,170,110',rad:34});if(G.fx.length<240)G.fx.push({k:'blood',x:t.x,y:t.y,t:0,d:5.5,s:t.id,rad:t.r});}}
G.fx.push({k:'shards',x:t.x,y:t.y,t:0,d:0.7,c:t.team===1?'200,60,50':(t.team===2?'200,170,90':'70,130,230'),s:t.id});
sfx('die');
if(src&&src.isU&&src.team<2&&src.hp>0&&G.race[src.team]===1){src.hp=Math.min(src.mhp,src.hp+src.mhp*0.15);G.fx.push({k:'ring',x:src.x,y:src.y,t:0,d:0.4,c:'255,90,60',rad:28});}
if(G.race[t.team]===2&&t.k==='foot'&&t.team<2){
G.fx.push({k:'ring',x:t.x,y:t.y,t:0,d:0.5,c:'176,124,255',rad:72});
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team===t.team||e.hp<=0||e.hidden||e.fly)continue;if(d2(t.x,t.y,e.x,e.y)<60*60)hurt(e,14,null,'magic');}
}
if(t.k==='siege')G.fx.push({k:'dust',x:t.x,y:t.y,t:0,d:1.2,rad:26});
if(t.k==='hero'){G.shake=Math.max(G.shake||0,0.5);if(t.team===meT)say('대장 '+heroName(meT,t.ht)+'이(가) 보건실로 갔습니다! 방송실에서 재등장시킬 수 있습니다');}
if(t.k==='hero'&&(t.team===0||(vsNet&&t.team===1)))hvOf(t.team)[t.ht]={lv:t.lv,xp:t.xp,sk:t.sk.slice(),pts:t.pts,dead:true,inv:t.inv.slice()};
if(t.team===1){
G.kills++;
vsAs(0,function(){giveXp(t.k==='hero'?120:(t.k==='foot'?30:15),t.x,t.y);});
}else if(t.team===2){
if(src&&(src.team===0||(vsNet&&src.team===1)))vsAs(src.team,function(){const og=t.k==='ogre',ct=t.ct||1,gb=(og?60:15)*ct;giveXp((og?90:35)*ct,t.x,t.y);if(og||simR()<0.3+0.1*ct){dropItem(t.x,t.y);if(ct>=3&&og)dropItem(t.x+14,t.y+10);}G.res[0].g+=gb;addText(t.x,t.y-30,'+'+gb,'#ffd24a');});
}else{G.lost++;if(vsNet)vsAs(1,function(){giveXp(t.k==='hero'?120:(t.k==='foot'?30:15),t.x,t.y);});}
}
}
