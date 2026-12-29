const AURA_T=['공격 오라: 주변 우리 반 공격력 증가','방어 오라: 주변 우리 반 받는 피해 감소','회복 오라: 주변 우리 반 체력 회복'];
const TOWER_R=290;
function sysTick(){
for(let i=0;i<G.mines.length;i++){
const m=G.mines[i];
if(!m.warn&&m.gold>0&&m.gold<=1000&&ownHallNear(meT,m,700)){m.warn=1;say('자판기가 곧 고갈됩니다 (남은 동전 '+Math.max(0,m.gold|0)+')');sfx('alert');}
}
for(let i=0;i<G.units.length;i++){const u=G.units[i];u.aa=1;u.ad=0;}
for(let i=0;i<G.units.length;i++){
const h=G.units[i];
if(h.k!=='hero'||h.hp<=0)continue;
const ht=h.ht||0,rg=330*330;
for(let j=0;j<G.units.length;j++){
const u=G.units[j];
if(u.team!==h.team||u.hp<=0||d2(h.x,h.y,u.x,u.y)>rg)continue;
if(ht===0){const v=1+0.04+0.01*h.lv;if(v>u.aa)u.aa=v;}
else if(ht===1){const v=0.05+0.01*h.lv;if(v>u.ad)u.ad=v;}
else if(u.hp<u.mhp)u.hp=Math.min(u.mhp,u.hp+(1+0.25*h.lv)*0.5);
}
}
for(let i=0;i<G.blds.length;i++){
const b=G.blds[i];
if(!b.done||b.hp<=0||!b.mhp)continue;
const r=b.hp/b.mhp;
if(r<0.5&&G.fx.length<240){
G.fx.push({k:'puff',x:b.x+rnd(-b.r*0.6,b.r*0.6),y:b.y-b.r*0.6,t:0,d:0.9});
if(r<0.25)G.fx.push({k:'spark',x:b.x+rnd(-b.r*0.5,b.r*0.5),y:b.y-rnd(b.r*0.3,b.r*0.9),t:0,d:0.35,c:'255,150,60'});
}
}
}
