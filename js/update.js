function updateFx(dt){
if(G.shake>0)G.shake=Math.max(0,G.shake-dt*1.6);
for(let i=G.fx.length-1;i>=0;i--){
const f=G.fx[i];
f.t+=dt;
if(f.k==='beam'&&!f.hit&&f.t>=0.4){
f.hit=true;
for(let j=0;j<G.units.length;j++){const e=G.units[j];if(e.team!==f.team&&e.hp>0&&d2(f.x,f.y,e.x,e.y)<(f.rad||95)*(f.rad||95))hurt(e,f.dmg,f.src,'magic');}
for(let j=0;j<G.blds.length;j++){const e=G.blds[j];if(e.team!==f.team&&e.hp>0&&d2(f.x,f.y,e.x,e.y)<((f.rad||95)+e.r*0.6)*((f.rad||95)+e.r*0.6))hurt(e,f.dmg*0.7,f.src);}
}
if(f.k==='rock'&&!f.hit&&f.t>=f.d){
f.hit=true;G.shake=Math.max(G.shake||0,0.35);
G.fx.push({k:'boom',x:f.x2,y:f.y2,t:0,d:0.7,rad:22});
G.fx.push({k:'ring',x:f.x2,y:f.y2,t:0,d:0.5,c:f.rc===2?'150,255,120':(f.rc===3?'170,255,200':(f.rc===1?'255,110,50':'255,190,100')),rad:70});
if(f.rc===2&&G.fx.length<240)G.fx.push({k:'souls',x:f.x2,y:f.y2,t:0,d:1.2,s:7,big:0});
if(f.rc===3&&G.fx.length<240)G.fx.push({k:'motes',x:f.x2,y:f.y2,t:0,d:1.2,s:5});
for(let j=0;j<G.units.length;j++){const e=G.units[j];if(e.team!==f.src.team&&e.hp>0&&d2(f.x2,f.y2,e.x,e.y)<70*70)hurt(e,f.dmg*(f.area||e===f.tgt?1:0.5),f.src,'siege');}
for(let j=0;j<G.blds.length;j++){const e=G.blds[j];if(e.team!==f.src.team&&e.hp>0&&d2(f.x2,f.y2,e.x,e.y)<(50+e.r)*(50+e.r))hurt(e,f.dmg*(f.area||e===f.tgt?1:0.5),f.src,'siege');}
}
if(f.t>=f.d)G.fx.splice(i,1);
}
}

function separate(){
const us=G.units;
for(let i=0;i<us.length;i++){
const a=us[i];
if(a.hp<=0)continue;
for(let j=i+1;j<us.length;j++){
const b=us[j];
if(b.hp<=0)continue;
const dx=b.x-a.x,dy=b.y-a.y;
const m=(a.r+b.r)*0.85;
if(dx>m||dx<-m||dy>m||dy<-m)continue;
const dd=dx*dx+dy*dy;
if(dd<m*m){
const d=Math.sqrt(dd)||0.1,k=(m-d)/d*0.5;
const wa=a.moving?0.3:0.7,wb=b.moving?0.3:0.7,s=wa+wb;
a.x-=dx*k*wa/s*2;a.y-=dy*k*wa/s*2;
b.x+=dx*k*wb/s*2;b.y+=dy*k*wb/s*2;
}
}
}
}

function itemPick(tm){
vsAs(tm,function(){
const hs=heroList(0);for(let qi=0;qi<hs.length;qi++){const hh=hs[qi];for(let i=G.items.length-1;i>=0;i--){const it=G.items[i];if((it.skip!==hh.id||(d2(hh.x,hh.y,it.x,it.y)>80*80&&!(it.skip=0)))&&d2(hh.x,hh.y,it.x,it.y)<42*42&&giveItem(hh,it.id)){addText(hh.x,hh.y-50,ITEMS[it.id].n+' 획득','#ffe08a');sfx('train');G.items.splice(i,1);}}}
});
}
function updateGame(dt){
if(G.paused||G.over&&G.overT>3.4)return;
if(dt>0.05)dt=0.05;
if(G.over){dt*=0.45;const tg=G.over===1?EH:PH;G.cam.x+=(clamp(tg.x-W/ZM/2,0,WW-W/ZM)-G.cam.x)*Math.min(1,dt*4);G.cam.y+=(clamp(tg.y-VH/ZM/2,0,WH-VH/ZM)-G.cam.y)*Math.min(1,dt*4);G.cx=(G.cx||0)+dt;if(G.cx>0.18){G.cx=0;const lb=G.over===1?G.blds.filter(function(b){return b.team===1&&b.hp>0;}):G.blds.filter(function(b){return b.team===0&&b.hp>0;});for(let i=0;i<lb.length&&i<2;i++){const b=lb[(Math.random()*lb.length)|0];G.fx.push({k:'boom',x:b.x+rnd(-b.r,b.r),y:b.y+rnd(-b.r,b.r),t:0,d:0.9,rad:b.r*0.6});}if(Math.random()<0.4)G.shake=Math.max(G.shake||0,0.4);}}
G.time+=dt;
fogUpdate(dt);
tutUpdate(dt);
if(!vsNet&&!G.hgSeen&&((G.tk=(G.tk||0)+1)%20)===0){for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team===0&&e.k!=='worker'&&!e.fly&&inHG(e.x,e.y)){G.hgSeen=true;say('고지대: 시야 +25%, 아래에서 쏘는 원거리 공격은 25% 빗나감');break;}}}
if(G.items.length){itemPick(0);if(vsNet)itemPick(1);}
if(G.hintT>0)G.hintT-=dt;
if(G.inspT>0)G.inspT-=dt;
const mc=G.merc;
if(mc.stock<3){mc.cd-=dt;if(mc.cd<=0){mc.stock++;mc.cd=60;}}
G.sysT=(G.sysT||0)-dt;if(G.sysT<=0){G.sysT=0.5;sysTick();}
G.fT=(G.fT||0)+dt;
if(G.fT>0.5){
const fo=G.fountain,fdt=G.fT;G.fT=0;
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team<2&&e.hp>0&&!e.hidden&&d2(e.x,e.y,fo.x,fo.y)<130*130){e.hp=Math.min(e.mhp,e.hp+e.mhp*0.05*fdt);if(e.mmana)e.mana=Math.min(e.mmana,e.mana+e.mmana*0.03*fdt);}}
}
if(G.alertT>0)G.alertT-=dt;
G.popCap=[0,0];G.popUsed=[0,0];
for(let i=0;i<G.blds.length;i++){
const b=G.blds[i];
if(b.done)G.popCap[b.team]+=bd(b.team,b.k).food;
for(let j=0;j<b.q.length;j++)G.popUsed[b.team]+=ud(b.team,b.q[j].k).food;
}
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team<2&&!u.summon)G.popUsed[u.team]+=ud(u.team,u.k).food;}
G.popCap[0]=Math.min(100,G.popCap[0]);G.popCap[1]=Math.min(100,G.popCap[1]);
for(let i=0;i<G.units.length;i++)updateUnit(G.units[i],dt);
for(let i=0;i<G.blds.length;i++)updateBld(G.blds[i],dt);
separate();
let dead=false;
for(let i=G.units.length-1;i>=0;i--)if(G.units[i].hp<=0)G.units.splice(i,1);
for(let i=G.blds.length-1;i>=0;i--)if(G.blds[i].hp<=0){const q=G.blds[i].q;while(q&&q.length)cancelQ(G.blds[i],0);G.blds.splice(i,1);dead=true;}
if(dead)rebuildGrid();
for(let i=0;i<G.mines.length;i++){const m=G.mines[i];if(m.users&&m.users.length)m.users=m.users.filter(function(x){return x.hp>0&&x.hidden;});}
for(let i=G.mines.length-1;i>=0;i--)if(G.mines[i].gold<=0){
const dm=G.mines[i];
const mine0=ownHallNear(meT,dm,700);
G.fx.push({k:'boom',x:dm.x,y:dm.y,t:0,d:1.1,rad:dm.r});
G.mines.splice(i,1);rebuildGrid();
if(mine0){
sfx('alert');
say(nearMine(dm.x,dm.y,meT)?'자판기가 고갈되었습니다. 일꾼이 다른 자판기로 이동합니다':'자판기가 고갈되었습니다! 새 자판기 근처에 교실을 지으세요');
}
}
for(let i=G.sel.length-1;i>=0;i--)if(G.sel[i].hp<=0)G.sel.splice(i,1);
updateFx(dt);
if(!vsNet)aiGo(dt);
if(G.over){G.overT+=dt;}
else{
let p=0,e=0;
for(let i=0;i<G.blds.length;i++){if(G.blds[i].team===0)p++;else e++;}
if(!e){G.over=1;G.overT=0;sfx(meT?'lose':'win');}
else if(!p){G.over=2;G.overT=0;sfx(meT?'win':'lose');}
}
}
