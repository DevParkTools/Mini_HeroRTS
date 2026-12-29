function nameOf(e){
if(e.isB&&e.k==='hall'&&e.tier)return rn(e.team,e.tier>=2?'castle':'keep');
if(e.k==='hero'&&e.isU)return heroName(e.team,e.ht);
if(e.isU||e.isB)return rn(e.team,e.k);
return e.isM?'자판기':'책걸상 더미';
}

function bar2(g,x,y,w,h,p,c1,c2,txt){
g.fillStyle='#000';g.fillRect(x,y,w,h);
const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,c1);gr.addColorStop(1,c2);
g.fillStyle=gr;g.fillRect(x+1,y+1,(w-2)*clamp(p,0,1),h-2);
g.fillStyle='#fff';g.font='400 12px '+FONT;g.textAlign='center';g.fillText(txt,x+w/2,y+h-3);g.textAlign='left';
}

const PTC=new Map();
function fitCache(k,r,ht,u){
const key=k+'_'+r+'_'+ht;
let c=PTC.get(key);
if(c!==undefined)return c;
const t=mk(200,200),tg=t.g;
tg.translate(100,176);
const sUA=UA;UA={dir:0,wp:0,mv:false,sw:0};UHT=ht||0;
try{figUnit(tg,k,r,0,false,u||12);}finally{UA=sUA;UHT=0;}
const d=tg.getImageData(0,0,200,200).data;
let x0=200,x1=0,y0=200,y1=0;
for(let y=0;y<200;y++)for(let x=0;x<200;x++){if(d[(y*200+x)*4+3]>150){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
c=x1<x0?null:{c:t.c,x0:x0,y0:y0,bw:x1-x0+1,bh:y1-y0+1};
PTC.set(key,c);
return c;
}
function drawUnitFit(g,e,cx,by,mw,mh,maxs){
if(!e.isU||e.k==='merc'||e.k==='creep'||e.k==='ogre'){drawSpriteIn(e,cx,by,e.isU?2:2);return;}
const r=G.race[e.team],f=fitCache(e.k,r,e.ht||0,e.r);
if(!f){drawSpriteIn(e,cx,by,2);return;}
const s=Math.min(mw/f.bw,mh/f.bh,maxs);
g.drawImage(f.c,f.x0,f.y0,f.bw,f.bh,cx-f.bw*s/2,by-f.bh*s,f.bw*s,f.bh*s);
}
function drawSpriteIn(e,cx,cy,k){
const g=X;
g.save();g.translate(cx,cy);g.scale(k,k);
const sv=T;
if(e.isU){
UHT=e.ht||0;unitBody(g,e.k,e.team,0,false,e.r||10);UHT=0;
}else if(e.isB){g.scale(0.55/k*k,0.55);drawBldSprite({k:e.k,team:e.team,x:0,y:0,r:e.r,race:G.race[e.team]},g);}
else if(e.isM){g.scale(0.7,0.7);mineS(g,0,0);}
else treeS(g,0,0,1.3,e.v);
g.restore();
}

function drawHud(){
buildCmds();
selRects.length=0;
hudBottom(X);
drawHudTop();
}
let mmCv=null,mmT=-9;
function mmCache(){
const w=Math.ceil(MM.w)+4,h=Math.ceil(MM.h)+4;
if(!mmCv||mmCv.c.width!==w||mmCv.c.height!==h){mmCv=mk(w,h);mmT=-9;}
if(T-mmT<0.25&&T>=mmT)return;
mmT=T;
const g=mmCv.g;g.clearRect(0,0,w,h);
g.drawImage(mmImg.c,2,2);
g.strokeStyle='#2b1d1a';g.lineWidth=2;g.strokeRect(1,1,MM.w+2,MM.h+2);
g.fillStyle='#1d4a22';
for(let i=0;i<G.trees.length;i++){const t=G.trees[i];if(t.alive)g.fillRect(2+t.x*MM.s,2+t.y*MM.s,1.6,1.6);}
g.fillStyle='#f7c948';
for(let i=0;i<G.mines.length;i++){const m=G.mines[i];g.fillRect(2+m.x*MM.s-3,2+m.y*MM.s-3,6,6);}
g.imageSmoothingEnabled=true;g.drawImage(mfC,0,0,FW,WH/FC,2,2,MM.w,MM.h);
}
function hudBottom(g){
if(hudBaseW!==(TALL?-W:COMPACT?W+10000:W))hudBaseBuild();
const ex=rex();
g.save();
if(TALL){g.beginPath();g.rect(0,VH,W,180*BK);g.clip();g.translate(0,VH);g.scale(BK,BK);g.translate(0,-540);}
else g.translate(0,VH-540);
g.drawImage(hudBase.c,0,540,1800,180);
mmCache();
g.drawImage(mmCv.c,MM.x-2,MM.y-2);
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team&&!explored(b.x,b.y))continue;g.fillStyle=G.col[b.team];const s=b.k==='hall'?8:5;g.fillRect(MM.x+b.x*MM.s-s/2,MM.y+b.y*MM.s-s/2,s,s);}
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team&&(u.veil||!seen(u.x,u.y)))continue;g.fillStyle=u.team===2?'#e8d27a':G.col[u.team];const s=u.k==='hero'?4:2.4;g.fillRect(MM.x+u.x*MM.s-s/2,MM.y+u.y*MM.s-s/2,s,s);}
if(G.pings){
for(let i=0;i<G.pings.length;i++){const pg=G.pings[i],a=G.time-pg.t;if(a>6)continue;
const rad=4+((a*14)%22);g.strokeStyle='rgba(255,70,50,'+(1-a/6).toFixed(2)+')';g.lineWidth=2;g.beginPath();g.arc(MM.x+pg.x*MM.s,MM.y+pg.y*MM.s,rad,0,7);g.stroke();
g.fillStyle='#ff4a3a';g.fillRect(MM.x+pg.x*MM.s-2,MM.y+pg.y*MM.s-2,4,4);}
}
g.strokeStyle='#fff';g.lineWidth=1.5;
g.strokeRect(MM.x+G.cam.x*MM.s,MM.y+G.cam.y*MM.s,W/ZM*MM.s,VH/ZM*MM.s);

const insp=G.inspT>0&&G.insp&&(G.insp.isM?G.insp.gold>0||true:G.insp.hp>0)?G.insp:null;
selSync();
const s0=insp||actSel(),si=selInfo();
g.textBaseline='alphabetic';g.textAlign='left';
const IX=417,IW=300;
g.translate(ex/2,0);
if(!s0){
g.fillStyle='#f5d68a';g.font='400 18px '+FONT;g.textAlign='center';g.fillText('전장 정보',IX+IW/2,574);g.textAlign='left';
g.fillStyle='#d8c79a';g.font='400 14px '+FONT;
const sec=G.time|0;
g.fillText('경과 시간  '+((sec/60)|0)+'분 '+(sec%60)+'초',IX+10,610);
g.fillText('처치  '+G.kills+'    손실  '+G.lost,IX+10,634);
let eb=0;for(let i=0;i<G.blds.length;i++)if(G.blds[i].team===1)eb++;
g.fillText('상대 건물  '+eb+'개 남음',IX+10,658);
g.fillStyle='#bfa77a';g.font='400 12px '+FONT;
g.fillText('상대 건물을 모두 파괴하면 승리',IX+10,690);
}else if(!insp&&G.sel.length>1&&s0.isU){
}else{
const own=s0.team===0,isH=s0.k==='hero';
g.fillStyle=s0.isU||s0.isB?(s0.team===1?'#ff9a8a':(s0.team===2?'#e8d27a':'#f5d68a')):'#e8d27a';
g.font='400 18px '+FONT;g.textAlign='center';g.fillText(nameOf(s0),IX+IW/2,574);g.textAlign='left';
rr(g,IX+4,582,IW-8,18,4);g.fillStyle='#0b0a12';g.fill();
if(isH&&own){
const need=XPT[s0.lv+1]||1,prev=XPT[s0.lv];
const pr=s0.lv>=10?1:clamp((s0.xp-prev)/(need-prev),0,1);
g.save();rr(g,IX+5,583,IW-10,16,3);g.clip();
const xg=g.createLinearGradient(0,583,0,599);xg.addColorStop(0,'#9a4ad8');xg.addColorStop(1,'#4a1f84');
g.fillStyle=xg;g.fillRect(IX+5,583,(IW-10)*pr,16);g.restore();
}
g.strokeStyle='#2b1d1a';g.lineWidth=1.5;rr(g,IX+4,582,IW-8,18,4);g.stroke();
g.fillStyle='#fff3c4';g.font='400 12px '+FONT;g.textAlign='center';
let title='';
if(isH)title='레벨 '+s0.lv+' 대장'+(own&&s0.pts>0?'   (스킬 포인트 '+s0.pts+')':'');
else if(s0.isU)title=(s0.team===2?'동네 꼬마와 교감쌤':(own?'우리 반 친구들':'적 친구들'))+' · '+TYPE_KR[atkTypeOf(s0)]+' / '+TYPE_KR[armTypeOf(s0)];
else if(s0.isB)title=s0.done?(own?'우리 반 건물':'상대 건물'):'건설 중 '+((s0.prog*100)|0)+'%';
else title=s0.isM?'자원':'자원';
g.fillText(title,IX+IW/2,595);g.textAlign='left';
const lab=function(x,y,t,v,bonus){
g.fillStyle='#e8c860';g.font='400 12px '+FONT;g.fillText(t,x,y);
g.fillStyle='#ffffff';g.font='400 13px '+FONT;g.fillText(v,x,y+17);
if(bonus){const w=g.measureText(v).width;g.fillStyle='#5dff6a';g.fillText(bonus,x+w+6,y+17);}
};
if(s0.isU||s0.isB){
let ba=0,bdf=0;
if(isH)for(let q=0;q<6;q++){const id=s0.inv[q];if(id!==null&&id!==undefined){ba+=ITEMS[id].atk||0;bdf+=ITEMS[id].def||0;}}
if(s0.isU){
icon(g,6,IX+6,608,36);lab(IX+50,620,'공격력:',Math.round((s0.atk-ba)*0.9)+' - '+Math.round((s0.atk-ba)*1.1),ba?'+'+ba:'');
icon(g,1,IX+6,654,36);lab(IX+50,666,'방어도:',''+Math.round(s0.def-bdf+upg(0).a),bdf?'+'+bdf:'');
icon(g,4,IX+150,608,36);lab(IX+194,620,'이동 속도:',''+s0.spd,'');
icon(g,9,IX+150,654,36);lab(IX+194,666,'사거리:',''+s0.rng,'');
if(isH&&s0.str!==undefined){g.fillStyle='#d8c79a';g.font='400 12px '+FONT;g.fillText('힘 '+Math.round(s0.str)+'  민첩 '+Math.round(s0.agi)+'  지능 '+Math.round(s0.int)+'  (주 '+HAN[s0.pa]+')',IX+10,704);}
if(s0.k==='worker'&&s0.carry>0){g.fillStyle='#d8c79a';g.font='400 12px '+FONT;g.fillText('운반 중: '+(s0.ctype==='gold'?'동전 ':'책상 ')+s0.carry,IX+150,700);}
}else{
icon(g,1,IX+6,608,36);lab(IX+50,620,'방어도:',''+s0.def,'');
if(s0.k==='hall'){icon(g,10,IX+150,608,36);lab(IX+194,620,'인원 제공:','+10','');}
else if(s0.k==='farm'){icon(g,10,IX+150,608,36);lab(IX+194,620,'인원 제공:','+6','');}
else if(s0.k==='tower'){icon(g,6,IX+150,608,36);lab(IX+194,620,'공격력:','24','');}
}
}else{
g.fillStyle='#d8c79a';g.font='400 14px '+FONT;
g.fillText(s0.isM?'남은 동전  '+s0.gold:'남은 책상  '+s0.wood,IX+10,634);
if(s0.isM){
let wn=0;
for(let q=0;q<G.units.length;q++){const u=G.units[q];if(u.k==='worker'&&u.hp>0&&u.ord==='gather'&&u.res===s0)wn++;}
g.fillText('채집 중 일꾼  '+wn+'   (내부 '+(s0.users?s0.users.length:0)+' / '+mineCap(0)+')',IX+10,660);
const mx=IX+10,my=672,mw=IW-20,pr=clamp(s0.gold/(s0.mg||5000),0,1);
g.fillStyle='#0b0a12';g.fillRect(mx,my,mw,12);g.fillStyle='#e8c860';g.fillRect(mx,my,mw*pr,12);g.strokeStyle='#2b1d1a';g.lineWidth=1;g.strokeRect(mx+.5,my+.5,mw-1,11);
}
}
}

g.translate(-ex/2,0);
g.save();rr(g,206,556,108,112,4);g.clip();
if(s0&&s0.k==='hero'&&s0.team===0&&G.race[0]===0&&!s0.ht&&!blReady)portrait(g,206,556,108,112);
else{
const gp=g.createRadialGradient(260,590,8,260,610,90);gp.addColorStop(0,'#d8f0ff');gp.addColorStop(1,'#7ac0f0');
g.fillStyle=gp;g.fillRect(206,556,108,112);
if(s0){if(s0.k==='hero'&&!s0.ht&&s0.team<2&&uiBig(g,G.race[s0.team],260,668,108));else if(s0.isU)drawUnitFit(g,s0,260,664,96,100,2.6);else drawSpriteIn(s0,260,s0.isB?668:668,s0.isB?1.5:2);}
}
g.restore();
g.strokeStyle='#c9a24a';g.lineWidth=2;rr(g,205,555,110,114,5);g.stroke();
if(s0&&(s0.isU||s0.isB)){
bar2(g,206,674,108,15,s0.hp/s0.mhp,'#6fe08a','#1f8f3a',Math.ceil(s0.hp)+' / '+s0.mhp);
if(s0.k==='hero'&&s0.team===0)bar2(g,206,692,108,15,s0.mana/s0.mmana,'#6fa8ff','#1f4fb8',Math.floor(s0.mana)+' / '+s0.mmana);
}

g.translate(ex/2,0);
if(!insp&&G.sel.length>1&&s0&&s0.isU){
for(let i=0;i<G.sel.length&&i<12;i++){
const e=G.sel[i],x=404+(i%6)*56,y=562+((i/6)|0)*74;
rr(g,x,y,46,66,5);g.fillStyle='#1f4a3a';g.fill();g.strokeStyle=e.k==='hero'?'#f0c850':'#4a6fb8';g.lineWidth=2;g.stroke();
g.save();rr(g,x,y,46,50,5);g.clip();drawSpriteIn(e,x+23,y+46,e.k==='hero'?0.8:0.95);g.restore();
if(subRank(e)===subRank(s0)){g.strokeStyle='#ffffff';g.lineWidth=3;rr(g,x-1,y-1,48,68,6);g.stroke();}else{g.fillStyle='rgba(0,0,0,.35)';rr(g,x,y,46,66,5);g.fill();}
g.fillStyle='#000';g.fillRect(x+3,y+54,40,6);g.fillStyle='#3fbf5a';g.fillRect(x+3,y+54,40*clamp(e.hp/e.mhp,0,1),6);
selRects.push({x:x,y:y,w:46,h:66,e:e});
}
}else if(si.bld){
const b=si.bld;
if(b.done&&b.k!=='farm'&&!insp){
for(let i=0;i<7;i++){
const x=(TALL?408:417)+i*55,y=652;
rr(g,x,y,50,54,5);g.fillStyle='#1f4a3a';g.fill();g.strokeStyle='#6b5a2e';g.lineWidth=2;g.stroke();
const it=b.q[i];
if(it){
g.save();rr(g,x,y,50,54,5);g.clip();
drawUnitFit(g,{isU:true,k:it.k,team:0,ht:it.ht||0,r:ud(0,it.k).r},x+25,y+50,42,46,1.6);
g.restore();
if(i===0){g.fillStyle='#000';g.fillRect(x+3,y+45,44,6);g.fillStyle='#ffd24a';g.fillRect(x+3,y+45,44*clamp(it.t/it.time,0,1),6);}
selRects.push({x:x,y:y,w:50,h:54,q:i,b:b});
}
}
}
}
g.restore();
if(TALL)return;
g.save();
if(COMPACT){g.translate(W,H);g.scale(1.6,1.6);g.translate(-1280,-720);g.drawImage(cardBase.c,934,540,346,180);}
else g.translate(ex,VH-540);
for(let i=0;i<cmds.length;i++){
const c=cmds[i];
chPath(g,c.x,c.y,78,50,8);g.fillStyle='#1f4a3a';g.fill();g.strokeStyle=c.on?'#a98536':'#4a3d1c';g.lineWidth=2;g.stroke();
drawCmdIcon(g,c.ico||c.id,G.race[0],c.x+17,c.y+3,44,c.ic);
g.fillStyle='#fff2c0';g.strokeStyle='rgba(0,0,0,.85)';g.lineWidth=3;g.font='400 12px '+FONT;g.strokeText(c.key,c.x+5,c.y+15);g.fillText(c.key,c.x+5,c.y+15);
if(c.lm){for(let j=0;j<c.lm;j++){g.fillStyle='#000';g.fillRect(c.x+39-c.lm*5+j*10,c.y+41,9,7);g.fillStyle=j<c.lv?'#ffd24a':'#5a4a30';g.fillRect(c.x+40-c.lm*5+j*10,c.y+42,7,5);}}
if(!c.on||c.poor||c.cd>0){
g.save();chPath(g,c.x,c.y,78,50,8);g.clip();
g.fillStyle='rgba(0,0,0,.55)';
if(c.cd>0){g.fillRect(c.x,c.y,78,50*clamp(c.cd,0,1));}else g.fillRect(c.x,c.y,78,50);
g.restore();
}
if(c.lp>=0){g.beginPath();g.arc(c.x+66,c.y+11,9,0,6.2832);g.fillStyle='#2fbf4a';g.fill();g.strokeStyle='#eaffea';g.lineWidth=1.5;g.stroke();g.fillStyle='#fff';g.font='400 15px '+FONT;g.textAlign='center';g.fillText('+',c.x+66,c.y+16.5);g.textAlign='left';}
}
g.restore();
}
function resK(){return TALL?2.1:COMPACT?1.35:1;}
function topK(){return TALL?2.3:COMPACT?1.5:1;}
const TOPW=[[6,4,100],[112,4,92],[210,4,84]],TOPT=[[6,4,100],[6,40,92],[104,40,84]];
function topBtns(){return TALL?TOPT:TOPW;}
const HCD={k:1,y:0};
function heroCard(){HCD.k=TALL?1.9:1;HCD.y=TALL?90:COMPACT?20:0;return HCD;}
function drawHudTop(){
const g=X;
if(G.pings){
for(let i=0;i<G.pings.length;i++){const pg=G.pings[i],a=G.time-pg.t;if(a>5)continue;
const sx=(pg.x-G.cam.x)*ZM,sy=(pg.y-G.cam.y)*ZM;
if(sx>=0&&sx<=W&&sy>=0&&sy<=VH)continue;
const cx=clamp(sx,24,W-24),cy=clamp(sy,60,VH-24),ang=Math.atan2(sy-VH/2,sx-W/2);
g.save();g.translate(cx,cy);g.rotate(ang);g.globalAlpha=0.5+0.5*Math.sin(G.time*10);
g.fillStyle='#ff4a3a';g.strokeStyle='#300';g.lineWidth=2;g.beginPath();g.moveTo(14,0);g.lineTo(-8,-10);g.lineTo(-8,10);g.closePath();g.fill();g.stroke();
g.restore();}
g.globalAlpha=1;
}
let tipCmd=null;
if(ms.inside&&!ms.touch&&ms.y>=VH){const hp=hudPt(ms.x,ms.y);tipCmd=cmdAt(hp.x,hp.y);}
if(tipCmd){
g.font='400 13px '+FONT;
const body=wrapLines(g,tipCmd.tip||'',300),head=tipCmd.label+'  ['+tipCmd.key+']';
const bh=34+(tipCmd.sub?20:0)+body.length*18,tx=W-328,ty=VH-6-bh;
g.fillStyle='rgba(23,58,46,.96)';g.fillRect(tx,ty,320,bh);g.strokeStyle=GOLD;g.lineWidth=2;g.strokeRect(tx,ty,320,bh);
g.fillStyle=GOLD;g.font='400 15px '+TITLEF;g.fillText(head,tx+10,ty+21);
let ly=ty+41;
if(tipCmd.sub){g.fillStyle='#f5c542';g.font='400 13px '+FONT;g.fillText(tipCmd.sub,tx+10,ly);ly+=20;}
g.fillStyle='#f1deae';g.font='400 13px '+FONT;
for(let i=0;i<body.length;i++)g.fillText(body[i],tx+10,ly+i*18);
}
g.save();{const k=resK();g.translate(W-1280*k,0);g.scale(k,k);}
g.beginPath();g.moveTo(874,0);g.lineTo(1278,0);g.lineTo(1262,38);g.lineTo(890,38);g.closePath();g.fillStyle=stoneFill(g);g.fill();g.fillStyle=GOLD;g.fillRect(890,36,372,3);
g.fillStyle=MUT;g.font='400 12px '+FONT;g.fillText('동전',912,21);g.fillText('책상',1032,21);g.fillText('인원',1156,21);g.font='400 17px '+FONT;
g.textBaseline='middle';g.font='400 16px '+FONT;
g.fillStyle='#f7c948';g.beginPath();g.arc(902,20,9,0,7);g.fill();g.strokeStyle='#a8801f';g.lineWidth=2;g.stroke();
const hd=G.hd||(G.hd={g:{l:undefined,a:0,u:0},w:{l:undefined,a:0,u:0}});
const dG=hudDelta(hd.g,G.res[0].g|0),dW=hudDelta(hd.w,G.res[0].w|0);
g.fillStyle=dG>0?'#c8ffc0':'#fff3c4';g.fillText(String(G.res[0].g|0),938,21);
if(dG!==0){g.save();g.translate(0,29);hudDeltaDraw(g,hd.g,dG,932);g.restore();}
g.fillStyle='#e8b070';g.fillRect(1004,12,24,6);g.fillStyle='#c8d0da';g.fillRect(1007,18,3,11);g.fillRect(1022,18,3,11);
g.fillStyle=dW>0?'#c8ffc0':'#fff3c4';g.fillText(String(G.res[0].w|0),1064,21);
if(dW!==0){g.save();g.translate(0,29);hudDeltaDraw(g,hd.w,dW,1064);g.restore();}
g.fillStyle='#ffd9b8';g.beginPath();g.arc(1143,21,9,0,7);g.fill();g.fillStyle='#2b1d1a';g.beginPath();g.arc(1143,19,9.5,3.3,6.1);g.fill();g.fillRect(1139,20,2,3);g.fillRect(1145,20,2,3);
g.fillStyle=G.popUsed[0]>=G.popCap[0]?'#ff8a7a':'#fff3c4';g.fillText(G.popUsed[0]+' / '+G.popCap[0],1188,21);{const um=upkeep(0);if(um<1){g.font='400 11px '+FONT;g.fillStyle='#ffb36b';g.fillText('간식비 수입 '+Math.round(um*100)+'%',1150,50);}}
g.restore();
const TS=topK(),tb=topBtns();
g.save();g.scale(TS,TS);
uiBtn(g,tb[0][0],tb[0][1],tb[0][2],30,'sub',IS_TOUCH?'메뉴':'메뉴 (Esc)',14);
uiBtn(g,tb[1][0],tb[1][1],tb[1][2],30,ms.boxMode?'on':'sub','박스선택',14);
uiBtn(g,tb[2][0],tb[2][1],tb[2][2],30,(ms.qm||keys.Shift)?'on':'sub',IS_TOUCH?'예약':'예약(Shift)',14);
g.restore();
const bxs=[[300,58,'일꾼',false],[362,50,'지정',ms.grpAssign]];
for(let i=0;i<5;i++)bxs.push([416+i*36,32,String(i+1),false]);
g.font='400 13px '+FONT;g.textBaseline='middle';
if(ms.touch&&!TALL){
g.save();g.scale(TS,TS);
for(let i=0;i<bxs.length;i++){
const q=bxs[i],has=i>=2&&G.groups[i-1]&&G.groups[i-1].length>0;
rr(g,q[0],4,q[1],ms.touch?38:30,6);g.fillStyle=q[3]?'rgba(40,110,50,.9)':'rgba(23,58,46,.92)';g.fill();g.strokeStyle=has?'#d8b45a':'#2b1d1a';g.lineWidth=2;g.stroke();
g.fillStyle=has||i<2?'#f1deae':'#8a8070';g.textAlign='center';g.fillText(q[2],q[0]+q[1]/2,ms.touch?24:20);
}
{const ic=idleCount();if(ic>0)drawBadge(g,300+58-4,12,ic,9);}
g.restore();
}else if(!TALL){
const ic=idleCount();
if(ic>0){rr(g,8,VH-46,56,40,6);g.fillStyle='rgba(23,58,46,.92)';g.fill();g.strokeStyle='#d8b45a';g.lineWidth=2;g.stroke();g.fillStyle='#f1deae';g.textAlign='center';g.fillText('일꾼',36,VH-26);drawBadge(g,60,VH-42,ic,9);}
}
g.textBaseline='middle';
if(autoShow>T){g.globalAlpha=Math.min(1,(autoShow-T)/0.6);g.fillStyle='#bfa77a';g.font='400 '+(TALL?28:13)+'px '+FONT;g.textAlign='right';g.fillText('자동 저장됨',W-12,TALL?180:58);g.globalAlpha=1;}
g.textAlign='left';
const sec=G.time|0;
g.fillStyle='#fff3c4';g.font='400 '+(TALL?38:COMPACT?22:15)+'px '+FONT;g.textAlign='center';
g.fillText(((sec/60)|0)+':'+(sec%60<10?'0':'')+(sec%60)+(opt.spd!==1?'  x'+opt.spd:''),TALL?W-110:W/2,TALL?126:COMPACT?84:21);
g.textAlign='left';g.textBaseline='alphabetic';
if(G.tut>=0&&G.tut<TUT.length){
const ts=TUT[G.tut];g.font='400 15px '+FONT;const lines=wrapLines(g,IS_TOUCH&&ts.tt?ts.tt:ts.t,536),n=lines.length,bw=560,bx=W/2-bw/2,by=COMPACT?100:44,bh=26+n*22;
g.save();
rr(g,bx,by,bw,bh,8);g.fillStyle='rgba(10,8,6,.82)';g.fill();g.strokeStyle=G.tutFlash>0?'#4dff6a':'#d8b45a';g.lineWidth=2.5;g.stroke();
g.fillStyle='#ffe08a';g.font='400 13px '+FONT;g.textAlign='left';g.fillText('튜토리얼 '+(G.tut+1)+'/'+TUT.length,bx+12,by+17);
g.fillStyle='#bfa77a';g.font='400 12px '+FONT;g.textAlign='right';g.fillText('[건너뛰기]',bx+bw-12,by+17);
g.fillStyle='#fff3c4';g.font='400 15px '+FONT;g.textAlign='left';
for(let i=0;i<n;i++)g.fillText(lines[i],bx+12,by+40+i*22);
g.restore();
G.tutBox={x:bx,y:by,w:bw,h:bh};
}else G.tutBox=null;

const h=heroOf(0);
g.save();{const q=heroCard();g.translate(0,q.y);g.scale(q.k,q.k);}
rr(g,6,48,78,96,5);g.fillStyle='#1f4a3a';g.fill();g.strokeStyle=h&&G.sel.indexOf(h)>=0?'#4dff6a':'#2b1d1a';g.lineWidth=3;g.stroke();
if(h){
g.save();rr(g,10,52,70,70,4);g.clip();if(G.race[0]===0&&!h.ht&&!blReady)portrait(g,10,52,70,70);else{g.fillStyle='#a8d8f0';g.fillRect(10,52,70,70);drawUnitFit(g,h,45,120,64,64,2);}g.restore();
g.fillStyle='#000';g.fillRect(10,126,70,7);g.fillStyle='#3fbf5a';g.fillRect(11,127,68*clamp(h.hp/h.mhp,0,1),5);
g.fillStyle='#000';g.fillRect(10,135,70,6);g.fillStyle='#3a78e8';g.fillRect(11,136,68*clamp(h.mana/h.mmana,0,1),4);
g.fillStyle='#f5d68a';g.font='400 13px '+FONT;g.textAlign='center';g.fillText('Lv'+h.lv,66,114);g.textAlign='left';
}else{
g.fillStyle='#8a8070';g.font='400 13px '+FONT;g.textAlign='center';g.fillText('대장 없음',45,100);g.textAlign='left';
}
{const hs=heroList(0);for(let i=0;i<3;i++){let on=false,sl=false;for(let j=0;j<hs.length;j++)if(hs[j].ht===i){on=true;sl=G.sel.indexOf(hs[j])>=0;}g.fillStyle=sl?'#4dff6a':on?'#3fbf5a':(G.hv[i]&&G.hv[i].dead?'#a04030':'#3a3a40');g.fillRect(8+i*26,148,24,6);}}
g.restore();
if(G.hintT>0){
g.globalAlpha=Math.min(1,G.hintT);
g.font='400 '+(TALL?44:COMPACT?30:22)+'px '+FONT;g.textAlign='center';g.lineWidth=TALL?9:5;g.strokeStyle='#1a0d05';g.lineJoin='round';
const hy=G.tutBox?G.tutBox.y+G.tutBox.h+30:(TALL?380:COMPACT?125:90);g.strokeText(G.hint,W/2,hy,W-60);g.fillStyle='#ffe9a8';g.fillText(G.hint,W/2,hy,W-60);
g.globalAlpha=1;g.textAlign='left';
}
}
