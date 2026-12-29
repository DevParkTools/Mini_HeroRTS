function castQ(h,x,y){
const L=h.sk[0],S=sk(h.team,0,h.ht);
h.mana-=S.mana[L];h.cq=S.cd*(h.cdm||1);h.cast=0.5;
if(S.kind==='slam'){
G.fx.push({k:'beam',rc:G.race[h.team],x:x,y:y,t:0,d:0.7,hit:false,team:h.team,dmg:S.dmg[L]+h.lv*4,src:h,rad:110});
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team!==h.team&&u.hp>0&&d2(u.x,u.y,x,y)<110*110)u.stun=S.stun[L]*(u.k==='hero'?0.5:1);}
}else if(S.kind==='chain'){
const used=[];
for(let n=0;n<3;n++){
let best=null,bd=380*380;
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===h.team||u.hp<=0||u.hidden||u.veil||used.indexOf(u)>=0)continue;const d=d2(u.x,u.y,x,y);if(d<bd){bd=d;best=u;}}
if(!best)break;
used.push(best);
G.fx.push({k:'beam',rc:G.race[h.team],x:best.x,y:best.y,t:0,d:0.7,hit:false,team:h.team,dmg:S.dmg[L]+h.lv*4,src:h,rad:45});
}
if(!used.length)G.fx.push({k:'beam',rc:G.race[h.team],x:x,y:y,t:0,d:0.7,hit:false,team:h.team,dmg:S.dmg[L]+h.lv*4,src:h,rad:60});
}else{
G.fx.push({k:'beam',rc:G.race[h.team],x:x,y:y,t:0,d:0.7,hit:false,team:h.team,dmg:S.dmg[L]+h.lv*4,src:h,rad:95});
}
sfx('beam');
}
function castR(h,x,y){
const L=h.sk[3],S=sk(h.team,3,h.ht);
h.mana-=S.mana[L];h.cr=S.cd*(h.cdm||1);h.cast=0.5;
if(S.kind==='quake'){
G.fx.push({k:'beam',rc:G.race[h.team],x:x,y:y,t:0,d:1.0,hit:false,team:h.team,dmg:S.dmg[L],src:h,rad:230});
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team!==h.team&&u.hp>0&&d2(u.x,u.y,x,y)<230*230)u.stun=S.stun[L]*(u.k==='hero'?0.5:1);}
}else if(S.kind==='meteor'){
for(let n=0;n<5;n++){const a=simR()*6.283,d=simR()*190;G.fx.push({k:'beam',rc:G.race[h.team],x:x+Math.cos(a)*d,y:y+Math.sin(a)*d*0.7,t:0,d:1.0,hit:false,team:h.team,dmg:S.dmg[L]+h.lv*3,src:h,rad:95});}
}else{
G.fx.push({k:'beam',rc:G.race[h.team],x:x,y:y,t:0,d:1.0,hit:false,team:h.team,dmg:S.dmg[L],src:h,rad:220});
}
sfx('beam');
}
function castAt(h,s,x,y){if(s==='r')castR(h,x,y);else castQ(h,x,y);}
function castW(h){
const L=h.sk[1],S=sk(h.team,1,h.ht),rc=RING[G.race[h.team]];
h.mana-=S.mana[L];h.cw=S.cd*(h.cdm||1);h.cast=0.5;
if(S.kind==='taunt'){
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team!==h.team&&u.hp>0&&!u.hidden&&u.k!=='worker'&&u.k!=='hero'&&d2(u.x,u.y,h.x,h.y)<240*240&&canHit(u,h)){u.tgt=h;u.ord='attack';u.am=true;u.taunt=4;}}
h.shield=6;h.smul=S.mul[L];
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:0.9,c:rc,rad:240});
sfx('shield');
}else if(S.kind==='mana'){
h.mana=Math.min(h.mmana,h.mana+S.mv[L]);h.hp=Math.min(h.mhp,h.hp+S.mv[L]*0.8);
addText(h.x,h.y-44,'+'+S.mv[L],'#8fb4ff');
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:0.9,c:'120,160,255',rad:120});
sfx('shield');
}else if(S.kind==='drain'){
let tot=0;
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team!==h.team&&u.hp>0&&d2(u.x,u.y,h.x,h.y)<190*190){tot+=S.dd[L];hurt(u,S.dd[L]+h.lv*2,h,'magic');}}
h.hp=Math.min(h.mhp,h.hp+tot*0.6);
if(tot>0)addText(h.x,h.y-44,'+'+Math.round(tot*0.6),'#c9a0ff');
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:0.8,c:rc,rad:190});
sfx('shield');
}else if(S.kind==='heal'){
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===h.team&&u.hp>0&&d2(u.x,u.y,h.x,h.y)<230*230){u.hp=Math.min(u.mhp,u.hp+S.hv[L]);addText(u.x,u.y-34,'+'+S.hv[L],'#7dff8a');}}
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:0.9,c:rc,rad:230});
sfx('shield');
}else{
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===h.team&&u.hp>0&&d2(u.x,u.y,h.x,h.y)<150*150){u.shield=6;u.smul=S.mul[L];}}
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:0.8,c:rc,rad:150});
sfx('shield');
}
}
function castE(h){
const L=h.sk[2],S=sk(h.team,2,h.ht);
h.mana-=S.mana[L];h.ce=S.cd*(h.cdm||1);h.cast=0.5;
if(S.kind==='ward'){
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===h.team&&u.hp>0&&d2(u.x,u.y,h.x,h.y)<300*300){u.shield=8;u.smul=S.mul[L];}}
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:1,c:'140,200,255',rad:300});
}else if(S.kind==='slow'){
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team!==h.team&&u.hp>0&&d2(u.x,u.y,h.x,h.y)<280*280)u.slow=S.sl[L];}
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:1,c:'150,220,255',rad:280});
}else{
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team===h.team&&u.hp>0&&d2(u.x,u.y,h.x,h.y)<280*280){u.buff=8;u.batk=S.atk[L];}}
G.fx.push({k:'ring',x:h.x,y:h.y,t:0,d:1,c:'255,190,80',rad:280});
}
sfx('shout');
}
function canCast(h,s){
if(!alive(h))return '대장이 없습니다';
if(h.stun>0)return '기절 상태입니다';
if(h.sil>0)return '침묵 상태입니다 (보건 담당의 정화로 해제)';
const i='qwer'.indexOf(s),L=h.sk[i];
if(!L)return '아직 배우지 않은 스킬입니다';
if([h.cq,h.cw,h.ce,h.cr][i]>0)return '재사용 대기 중';
if(h.mana<sk(h.team,i,h.ht).mana[L])return '집중력 부족';
return '';
}

function dispel(u){
if(!u||u.k!=='priest'||u.hp<=0)return '보건 담당이 아닙니다';
if(u.stun>0)return '기절 상태입니다';
if(u.dcd>0)return '정화 재사용 대기 중 ('+Math.ceil(u.dcd)+'초)';
if(u.mana<25)return '집중력 부족';
u.mana-=25;u.dcd=15;u.cast=0.5;
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.hp<=0||d2(u.x,u.y,e.x,e.y)>210*210)continue;if(e.team===u.team){e.stun=0;e.slow=0;e.sil=0;}else{e.shield=0;e.buff=0;e.batk=1;}}
G.fx.push({k:'ring',x:u.x,y:u.y,t:0,d:0.9,c:'255,255,255',rad:210});
sfx('shield');
return '';
}
function mageCast(u){
const r=G.race[u.team];
let foe=null,bd=250*250;
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team===u.team||e.hp<=0||e.hidden||e.veil)continue;const d=d2(u.x,u.y,e.x,e.y);if(d<bd){bd=d;foe=e;}}
if(!foe)return false;
if(r===0){
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team!==u.team&&e.hp>0&&!e.hidden&&d2(foe.x,foe.y,e.x,e.y)<80*80)e.slow=e.k==='hero'?3:6;}
G.fx.push({k:'ring',x:foe.x,y:foe.y,t:0,d:0.8,c:'150,220,255',rad:80});addText(foe.x,foe.y-foe.r*2-10,'둔화','#9fdcff');
}else if(r===1){
let n=0;
for(let i=0;i<G.units.length&&n<4;i++){const e=G.units[i];if(e.team!==u.team||e===u||e.hp<=0||e.hidden||e.k==='worker'||e.buff>0||d2(u.x,u.y,e.x,e.y)>220*220)continue;e.buff=8;n++;G.fx.push({k:'ring',x:e.x,y:e.y,t:0,d:0.6,c:'255,90,60',rad:34});}
if(!n)return false;
}else if(r===2){
let have=0;
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team===u.team&&e.summon&&e.hp>0)have++;}
let n=0;
for(let i=0;i<G.fx.length&&n<2&&have+n<8;i++){
const f=G.fx[i];
if(f.k!=='corpse'||f.used||d2(u.x,u.y,f.x,f.y)>260*260)continue;
f.used=true;n++;
const m=addUnit('foot',u.team,f.x,f.y);
m.summon=true;m.ttl=30;m.mhp=m.hp=Math.round(m.mhp*0.6);m.ord='amove';m.am=true;m.tx=foe.x;m.ty=foe.y;
G.fx.push({k:'spawn',x:m.x,y:m.y,t:0,d:0.7,c:'120,255,140'});
}
if(!n)return false;
}else{
if(foe.stun>0)return false;
foe.stun=foe.k==='hero'?1.5:3;
G.fx.push({k:'ring',x:foe.x,y:foe.y,t:0,d:1.0,c:'120,230,110',rad:46});addText(foe.x,foe.y-foe.r*2-10,'붕대 묶기','#a8f08a');
}
if(u.team===meT||foe.team===meT)sfx('spell');
return true;
}
function detected(u){
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team!==u.team&&b.done&&(b.k==='tower'||b.k==='hall')&&d2(u.x,u.y,b.x,b.y)<(TOWER_R+10)*(TOWER_R+10))return true;}
for(let i=0;i<G.units.length;i++){const e=G.units[i];if(e.team!==u.team&&e.fly&&e.hp>0&&d2(u.x,u.y,e.x,e.y)<220*220)return true;}
return false;
}
function veilStep(u,dt){
if(u.rv>0)u.rv-=dt;
u.vt=(u.vt||0)-dt;
if(u.vt>0)return;
u.vt=0.25;
u.veil=nightAmt()>0.5&&!u.moving&&!(u.rv>0)&&(u.ord==='idle'||u.ord==='hold')&&!detected(u);
}
function aiCast(u){
if(u.sil>0)return;
if(u.hp<u.mhp*0.4){const q=u.inv.indexOf(0);if(q>=0)useItem(u,q);}
let n=0,n2=0,best=null,bd=450*450;
for(let i=0;i<G.units.length;i++){
const e=G.units[i];
if(e.team!==0||e.hp<=0||e.veil)continue;
const d=d2(u.x,u.y,e.x,e.y);
if(d<bd){bd=d;best=e;}
if(d<280*280)n++;
if(d<190*190)n2++;
}
if(!best)return;
const S=sk(u.team,1,u.ht);
if(u.sk[3]&&n>=3&&canCast(u,'r')==='')castR(u,best.x,best.y);
else if(u.sk[0]&&canCast(u,'q')==='')castQ(u,best.x,best.y);
if(u.sk[2]&&n>=2&&canCast(u,'e')==='')castE(u);
if(u.sk[1]&&canCast(u,'w')===''){
if(S.kind==='drain'?n2>=1:S.kind==='mana'?u.mana<u.mmana*0.4:S.kind==='taunt'?n2>=2:(u.hp<u.mhp*0.65||(S.kind!=='heal'&&n>=3)))castW(u);
}
}
