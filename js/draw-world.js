function ringFor(e,col){
const g=X,r=e.isB?e.r*1.1:(e.isM?e.r*1.1:e.r*1.5);
g.strokeStyle=col;g.lineWidth=2.5;
g.beginPath();g.ellipse(e.x,e.y+2,r,r*0.45,0,0,7);g.stroke();
}

function entBar(e){
const g=X;
let y,w;
if(e.isB){y=e.y-e.r*1.5-34;w=e.r*1.5;}
else if(e.k==='worker'){y=e.y-46;w=26;}
else if(e.k==='foot'||e.k==='archer'||e.k==='knight'){y=e.y-(fam(e.team)?64:52);w=30;}
else if(e.k==='flyer'){y=e.y-86;w=30;}
else if(e.k==='creep'){y=e.y-44;w=24;}
else if(e.k==='ogre'){y=e.y-70;w=38;}
else{y=e.y-(fam(e.team)?96:72);w=44;}
hpBar(g,e.x,y,w,clamp(e.hp/e.mhp,0,1),e.team===0?'#3fbf5a':'#e0523a');
if(e.isB&&!e.done)hpBar(g,e.x,y-8,w,e.prog,'#ffd24a');
}

function mineFx(g,m){
const rc=G.race[m.users[0].team],n=m.users.length,tt=T;
for(let i=0;i<n+2;i++){
const ph=(tt*0.9+i*0.37)%1,sx=m.x+Math.sin(i*2.3+tt*0.5)*m.r*0.5,sy=m.y-m.r*0.2-ph*m.r*1.1;
g.globalAlpha=(1-ph)*0.8;
if(rc===1){g.fillStyle=i%2?'#ff9a3c':'#ffd25a';g.fillRect(sx,sy,3,3);}
else if(rc===2){g.fillStyle='#7affb0';g.beginPath();g.arc(sx,sy,2.6*(1-ph)+1,0,6.283);g.fill();}
else if(rc===3){g.fillStyle='#b8ff8a';g.beginPath();g.arc(sx,sy,2.2,0,6.283);g.fill();}
else{g.fillStyle='#ffe08a';g.fillRect(sx,sy,2,2);}
}
g.globalAlpha=0.35+0.2*Math.sin(tt*6);g.fillStyle=rc===2?'#40ff90':(rc===1?'#ff8a30':(rc===3?'#a0ff70':'#ffd870'));
g.beginPath();g.ellipse(m.x,m.y+m.r*0.3,m.r*0.7,m.r*0.25,0,0,6.283);g.fill();
g.globalAlpha=1;
}
let lakeFlow=null,lakeMap=null,shadeC=null;
function drawAirFx(g,cx,cy){
if(LAKE.x+LAKE.rx<cx||LAKE.x-LAKE.rx>cx+W/ZM||LAKE.y+LAKE.ry<cy||LAKE.y-LAKE.ry>cy+VH/ZM)return;
const MP=MAPS[opt.map]||MAPS[0];
if(lakeMap!==MP){lakeMap=MP;lakeFlow=new DPGfx.Flow(100,50,(x,y)=>{const u=(x-50)/50,v=(y-25)/25;return [-v*0.8+0.25,u*0.45];},[MP.w1,MP.w0,'#ffffff']);}
g.save();g.beginPath();g.ellipse(LAKE.x,LAKE.y,LAKE.rx-1,LAKE.ry-1,0,0,7);g.clip();
g.globalAlpha=0.7;g.drawImage(lakeFlow.draw(T),LAKE.x-LAKE.rx,LAKE.y-LAKE.ry,LAKE.rx*2,LAKE.ry*2);
g.restore();
}
function drawCloudShade(g,cx,cy){
if(!shadeC)shadeC=[DPGfx.cloud(6,'#14203c','#14203c'),DPGfx.cloud(15,'#14203c','#14203c')];
g.globalAlpha=0.2;
for(let i=0;i<4;i++){
const w=620+i*90,h=w*0.55,x=(T*16+i*WW*0.31)%(WW+w)-w,y=(i*0.27+0.04)*WH;
if(x+w<cx||x>cx+W/ZM||y+h<cy||y>cy+VH/ZM)continue;
g.drawImage(shadeC[i&1],x,y,w,h);
}
g.globalAlpha=1;
}
function drawWorld(){
const g=X,cx=G.cam.x,cy=G.cam.y;
g.save();
g.beginPath();g.rect(0,0,W,VH);g.clip();
g.drawImage(terr.c,cx*terrS,cy*terrS,W/ZM*terrS,VH/ZM*terrS,0,0,W,VH);
g.scale(ZM,ZM);g.translate(-cx,-cy);
if(G.shake>0&&opt.shake)g.translate((Math.random()-0.5)*G.shake*14,(Math.random()-0.5)*G.shake*14);
if(G.rg)for(let i=0;i<G.rg.length;i++){const q=G.rg[i];if(q.x+640>cx&&q.x<cx+W/ZM&&q.y+440>cy&&q.y<cy+VH/ZM)g.drawImage(q.c,q.x,q.y);}
if(DPGfx.on)drawAirFx(g,cx,cy);
g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1.5;
for(let i=0;i<4;i++){
g.globalAlpha=0.2+0.2*Math.sin(T*2+i*1.3);
g.beginPath();g.ellipse(LAKE.x-60+i*40,LAKE.y-20+(i%2)*28,22+i*4,4,0,0,7);g.stroke();
}
g.globalAlpha=1;
for(let i=0;i<G.sel.length;i++){
const e=G.sel[i];
ringFor(e,e.isM||e.alive!==undefined&&!e.isU&&!e.isB?'#e8d27a':(e.team===0?'#4dff6a':'#ff5a4a'));
if(e.isB&&e.team===0&&(e.rx!==undefined)&&e.done){
let frx=e.rx,fry=e.ry;
if(e.rt&&e.rt.isU){if(alive(e.rt)){frx=e.rt.x;fry=e.rt.y;}else e.rt=null;}
if(e.rt&&e.rt.isM){const ddx=e.x-e.rt.x,ddy=e.y-e.rt.y,dl=Math.hypot(ddx,ddy)||1;frx=e.rt.x+ddx/dl*(e.rt.r+34);fry=e.rt.y+ddy/dl*(e.rt.r+34)+12;}
g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2;g.setLineDash([8,6]);g.lineDashOffset=-T*24;g.beginPath();g.moveTo(e.x,e.y);g.lineTo(frx,fry);g.stroke();g.setLineDash([]);g.lineDashOffset=0;
const pu=0.5+0.5*Math.sin(T*5);
g.strokeStyle='rgba(255,255,255,'+(0.5+0.4*pu).toFixed(2)+')';g.lineWidth=2;g.beginPath();g.ellipse(frx,fry,9+pu*3,(9+pu*3)*0.5,0,0,7);g.stroke();
g.fillStyle='rgba(77,255,106,.35)';g.beginPath();g.ellipse(frx,fry,7,3.5,0,0,7);g.fill();
g.save();g.translate(frx,fry);g.scale(0.8,0.8);flagDraw(g,0,0,'#4dff6a',0);g.restore();
if(e.rt){g.strokeStyle='#ffd24a';g.lineWidth=3;g.beginPath();g.ellipse(e.rt.x,e.rt.y,(e.rt.r||20)+8,((e.rt.r||20)+8)*0.5,0,0,7);g.stroke();}
}
}
if(G.sel.length<=15){
g.lineWidth=1.5;g.setLineDash([7,6]);g.lineDashOffset=-T*18;
for(let i=0;i<G.sel.length;i++){
const e=G.sel[i];
if(e.team!==0||e.hp<=0)continue;
if(G.sel.length<=6){
let rr=0;
if(e.isU&&e.rng>=100)rr=e.rng+e.r;else if(e.isB&&e.k==='tower'&&e.done)rr=TOWER_R;
if(rr>0){g.strokeStyle='rgba(255,255,255,.45)';g.fillStyle='rgba(255,255,255,.04)';g.beginPath();g.arc(e.x,e.y,rr,0,6.2832);g.fill();g.stroke();}
}
if(!e.isU)continue;
let px=e.x,py=e.y,any=false;
let dx,dy,col;
if(e.ord==='move'||e.ord==='amove'||e.ord==='patrol'){dx=e.tx;dy=e.ty;col=e.ord==='move'?'#7dff8a':'#ff7a6a';}
else if(e.ord==='attack'&&e.tgt&&e.tgt.hp>0){dx=e.tgt.x;dy=e.tgt.y;col='#ff7a6a';}
else if(e.ord==='gather'&&e.res&&e.oq&&e.oq.length){dx=e.res.x;dy=e.res.y;col='#ffd24a';}
else if(e.ord==='build'&&e.tgt&&e.oq&&e.oq.length){dx=e.tgt.x;dy=e.tgt.y;col='#8fb4ff';}
if(dx!==undefined&&(G.sel.length<=8||(e.oq&&e.oq.length))){
g.strokeStyle=col;g.globalAlpha=0.75;g.beginPath();g.moveTo(px,py);g.lineTo(dx,dy);g.stroke();
g.fillStyle=col;g.beginPath();g.ellipse(dx,dy,5,2.5,0,0,6.2832);g.fill();g.globalAlpha=1;px=dx;py=dy;any=true;
}
if(e.oq){
for(let q=0;q<e.oq.length;q++){
const o=e.oq[q],qx=o.t&&o.t.x!==undefined?o.t.x:o.x,qy=o.t&&o.t.y!==undefined?o.t.y:o.y;
const qc=o.k==='move'?'#7dff8a':(o.k==='gather'?'#ffd24a':(o.k==='build'?'#8fb4ff':'#ff7a6a'));
g.strokeStyle=qc;g.globalAlpha=0.7;g.beginPath();g.moveTo(px,py);g.lineTo(qx,qy);g.stroke();
g.fillStyle=qc;g.beginPath();g.ellipse(qx,qy,5,2.5,0,0,6.2832);g.fill();
g.fillStyle='#fff';g.font='400 11px '+FONT;g.textAlign='center';g.fillText(String(q+1),qx,qy-6);g.textAlign='left';
g.globalAlpha=1;px=qx;py=qy;
}
}
}
g.setLineDash([]);
}
for(let t=0;t<2;t++){if(G.race[t]!==2)continue;g.fillStyle='rgba(78,36,108,.3)';for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team!==t||!b.done||(t&&!explored(b.x,b.y)))continue;const br=b.k==='hall'?320:(b.k==='farm'?210:0);if(!br||b.x<cx-br||b.x>cx+W+br||b.y<cy-br||b.y>cy+VH+br)continue;g.beginPath();g.ellipse(b.x,b.y+8,br,br*0.62,0,0,7);g.fill();}}
dl.length=0;
const x0=cx-100,x1=cx+W/ZM+100,y0=cy-150,y1=cy+VH/ZM+150;
for(let i=0;i<G.trees.length;i++){const t=G.trees[i];if(t.alive&&t.x>x0&&t.x<x1&&t.y>y0&&t.y<y1)dl.push(t);}
for(let i=0;i<G.mines.length;i++){const t=G.mines[i];if(t.x>x0&&t.x<x1&&t.y>y0&&t.y<y1)dl.push(t);}
for(let i=0;i<G.blds.length;i++){const t=G.blds[i];if(t.x>x0&&t.x<x1&&t.y>y0&&t.y<y1&&(t.team===0||explored(t.x,t.y)))dl.push(t);}
if(G.shop.x>x0&&G.shop.x<x1&&G.shop.y>y0&&G.shop.y<y1)dl.push(G.shop);
if(G.merc.x>x0&&G.merc.x<x1&&G.merc.y>y0&&G.merc.y<y1&&explored(G.merc.x,G.merc.y))dl.push(G.merc);
if(G.fountain.x>x0&&G.fountain.x<x1&&G.fountain.y>y0&&G.fountain.y<y1&&explored(G.fountain.x,G.fountain.y))dl.push(G.fountain);
for(let i=0;i<G.units.length;i++){const t=G.units[i];if(t.x>x0&&t.x<x1&&t.y>y0&&t.y<y1&&!t.hidden&&(t.team===0||seen(t.x,t.y)))dl.push(t);}
dl.sort(byY);
if(DPGfx.on)for(let i=0;i<dl.length;i++){const e=dl[i];if(e.isB)DPGfx.contact(g,e.x,e.y+e.r*0.28,e.r*1.5,e.r*0.72,0.5);else if(e.isM)DPGfx.contact(g,e.x,e.y+e.r*0.3,e.r*1.35,e.r*0.6,0.45);}
for(let i=0;i<dl.length;i++){
const e=dl[i];
if(e.isU)drawUnit(e);
else if(e.isB)drawBld(e);
else if(e.isM){mineS(g,e.x,e.y);if(e.users&&e.users.length)mineFx(g,e);}
else if(e===G.shop)shopS(g,e.x,e.y);
else if(e===G.fountain)fountainS(g,e.x,e.y);
else if(e===G.merc)mercS(g,e.x,e.y);
else treeS(g,e.x,e.y,e.s,e.v);
}
for(let i=0;i<G.mines.length;i++){
const m=G.mines[i];
if(m.x<x0||m.x>x1||m.y<y0||m.y>y1||!explored(m.x,m.y))continue;
let n=0;
for(let j=0;j<G.units.length;j++){const u=G.units[j];if(u.team===0&&u.k==='worker'&&u.hp>0&&u.ord==='gather'&&u.res===m)n++;}
let ins=0;
for(let j=0;j<G.units.length;j++){const u=G.units[j];if(u.hidden&&u.k==='worker'&&u.ord==='gather'&&u.gph===1&&u.res===m)ins++;}
if(ins>0&&seen(m.x,m.y)){
g.save();g.translate(m.x+24,m.y-2);g.rotate(Math.sin(T*8)*0.75-0.2);
g.strokeStyle='#2a1a0c';g.lineWidth=5;g.beginPath();g.moveTo(0,6);g.lineTo(0,-18);g.stroke();g.strokeStyle='#8a6038';g.lineWidth=2.6;g.stroke();
g.strokeStyle='#2a2e36';g.lineWidth=5;g.beginPath();g.moveTo(-8,-17);g.lineTo(8,-17);g.stroke();g.strokeStyle='#c4c9d4';g.lineWidth=2.6;g.stroke();
g.restore();
const ph=(T*8)%6.2832;
if(Math.sin(ph)>0.6){g.fillStyle='#ffe38a';for(let q=0;q<5;q++){g.fillRect(m.x+10+q*5+Math.cos(q*2.1+T*20)*3,m.y-14-q*2+Math.sin(q*1.7+T*18)*4,2.4,2.4);}}
}
const tx='일꾼 '+n+'/5 · 동전 '+m.gold;
g.font='400 '+(TALL?18:13)+'px '+FONT;g.textAlign='center';
const tw=g.measureText(tx).width+16,px=m.x,py=m.y-m.r-26,th=TALL?28:22;
g.fillStyle='rgba(43,29,26,.75)';g.fillRect(px-tw/2,py-th/2,tw,th);
g.strokeStyle=n>5?'#ff5a4a':(n>0?'#e8d27a':'#8a7a55');g.lineWidth=1;g.strokeRect(px-tw/2+.5,py-th/2+.5,tw-1,th-1);
g.fillStyle=n>5?'#ff5a4a':(n>0?'#ffe9a8':'#b8a880');g.fillText(tx,px,py+5);g.textAlign='left';
}
for(let i=0;i<G.items.length;i++){const it=G.items[i];if(it.x>x0&&it.x<x1&&it.y>y0&&it.y<y1&&seen(it.x,it.y)){const bob=Math.sin(T*3+it.x)*3;g.fillStyle='rgba(255,230,140,.25)';g.beginPath();g.ellipse(it.x,it.y,14,6,0,0,7);g.fill();circ(g,it.x,it.y-12+bob,7,ITEMS[it.id].col,1.6);}}
for(let i=0;i<G.units.length;i++){const u=G.units[i];if(u.team!==0&&!seen(u.x,u.y))continue;if(keys.Alt||u.hp<u.mhp*0.999||G.sel.indexOf(u)>=0)if(!u.hidden&&!(u.veil&&u.team!==0)&&u.x>x0&&u.x<x1&&u.y>y0&&u.y<y1)entBar(u);}
for(let i=0;i<G.blds.length;i++){const b=G.blds[i];if(b.team===1&&!explored(b.x,b.y))continue;if(keys.Alt||b.hp<b.mhp*0.999||!b.done||G.sel.indexOf(b)>=0)entBar(b);}
if(hovE&&!ms.touch&&ms.inside&&ms.y<VH&&!G.build&&(hovE.isU||hovE.isB||hovE.isM||hovE.alive))ringFor(hovE,hovE.team===0?'rgba(90,255,110,.75)':(hovE.team===undefined?'rgba(255,225,90,.75)':'rgba(255,80,60,.8)'));
if(!G.build&&G.bpend)G.bpend=null;
if(G.build&&(ms.inside||G.bpend)){
const bpp=ms.touch&&G.bpend?G.bpend:null;
const d=bd(0,G.build),sp=snapPos(G.build,bpp?bpp.x:ms.wx,bpp?bpp.y:ms.wy),bh=bHalf(G.build);
const ok=bldFree(G.build,sp.x,sp.y)&&(G.race[0]!==2||G.build==='hall'||blighted(0,sp.x,sp.y));
const gx0=Math.floor((sp.x-bh)/GRID)-3,gy0=Math.floor((sp.y-bh)/GRID)-3,gn=Math.round(bh*2/GRID)+6;
g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=1;g.beginPath();
for(let i=0;i<=gn;i++){g.moveTo((gx0+i)*GRID,gy0*GRID);g.lineTo((gx0+i)*GRID,(gy0+gn)*GRID);g.moveTo(gx0*GRID,(gy0+i)*GRID);g.lineTo((gx0+gn)*GRID,(gy0+i)*GRID);}
g.stroke();
g.fillStyle=ok?'rgba(77,255,106,.28)':'rgba(255,74,58,.32)';g.fillRect(sp.x-bh,sp.y-bh,bh*2,bh*2);
g.globalAlpha=0.6;
drawBldSprite({k:G.build,team:0,x:sp.x,y:sp.y,r:d.r},g);
g.globalAlpha=1;
g.strokeStyle=ok?'#4dff6a':'#ff4a3a';g.lineWidth=2.5;g.strokeRect(sp.x-bh,sp.y-bh,bh*2,bh*2);
if(G.build==='tower'){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.5;g.setLineDash([7,6]);g.beginPath();g.arc(sp.x,sp.y,TOWER_R,0,6.2832);g.stroke();g.setLineDash([]);}
if(bpp){g.fillStyle='rgba(20,14,6,.82)';g.fillRect(sp.x-62,sp.y-bh-34,124,24);g.fillStyle=ok?'#9fe3a0':'#ff9a8a';g.font='400 13px '+FONT;g.textAlign='center';g.fillText(ok?'한 번 더 탭: 건설':'여기엔 지을 수 없음',sp.x,sp.y-bh-17);g.textAlign='left';}
}
if(G.cmdMode==='q'&&ms.inside){
g.strokeStyle='rgba(255,225,120,.9)';g.lineWidth=2.5;
g.beginPath();g.ellipse(ms.wx,ms.wy,95,47,0,0,7);g.stroke();
}
const shOn=shiftOn()&&ms.inside&&ms.y<VH;
for(let i=0;i<G.sel.length&&i<12;i++){const q=G.sel[i];
if(!q.isU||q.team!==0)continue;
const hasQ=q.oq&&q.oq.length>0;
if(!hasQ&&!q.qrun)continue;
let cx0=q.x,cy0=q.y,has=false;
g.strokeStyle='rgba(140,255,160,.9)';g.lineWidth=2;g.setLineDash([7,6]);g.lineDashOffset=-T*30;g.lineCap='round';g.beginPath();g.moveTo(q.x,q.y);
if(q.ord==='move'||q.ord==='amove'){cx0=q.tx;cy0=q.ty;has=true;}
else if(q.tgt&&q.tgt.x!==undefined&&q.ord!=='idle'){cx0=q.tgt.x;cy0=q.tgt.y;has=true;}
if(has)g.lineTo(cx0,cy0);
if(hasQ)for(let j=0;j<q.oq.length;j++){const o=q.oq[j],ox=o.t&&o.t.x!==undefined?o.t.x:o.x,oy=o.t&&o.t.y!==undefined?o.t.y:o.y;g.lineTo(ox,oy);cx0=ox;cy0=oy;has=true;}
if(shOn&&i===0){g.lineTo(ms.wx,ms.wy);}
g.stroke();g.setLineDash([]);g.lineDashOffset=0;g.lineCap='butt';
if(has){
g.fillStyle='#7dff8a';g.beginPath();g.arc(q.ord==='move'||q.ord==='amove'?q.tx:(q.tgt&&q.tgt.x!==undefined?q.tgt.x:q.x),q.ord==='move'||q.ord==='amove'?q.ty:(q.tgt&&q.tgt.y!==undefined?q.tgt.y:q.y),4,0,7);g.fill();
if(hasQ)for(let j=0;j<q.oq.length;j++){const o=q.oq[j],ox=o.t&&o.t.x!==undefined?o.t.x:o.x,oy=o.t&&o.t.y!==undefined?o.t.y:o.y;g.fillStyle=o.k==='attack'?'#ff6a5a':(o.k==='build'?'#ffd24a':'#7dff8a');g.beginPath();g.arc(ox,oy,5,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=1;g.stroke();}
}
}
for(let i=0;i<G.fx.length;i++)drawFx(G.fx[i]);
if(DPGfx.on)drawCloudShade(g,cx,cy);
drawFog(g);
g.restore();
drawNight(g);
g.drawImage(vig.c,0,0,W,VH);
if(ms.boxing&&ms.drag){
g.strokeStyle='#4dff6a';g.lineWidth=1.5;g.fillStyle='rgba(77,255,106,.12)';
const bx=Math.min(ms.sx,ms.x),by=Math.min(ms.sy,ms.y);
g.fillRect(bx,by,Math.abs(ms.x-ms.sx),Math.abs(ms.y-ms.sy));
g.strokeRect(bx,by,Math.abs(ms.x-ms.sx),Math.abs(ms.y-ms.sy));
}
if(G.cmdMode==='amove'&&ms.touch&&ms.inside&&ms.y<VH){
g.strokeStyle='#ff5a4a';g.lineWidth=2.5;
g.beginPath();g.arc(ms.x,ms.y,12,0,7);g.moveTo(ms.x-18,ms.y);g.lineTo(ms.x+18,ms.y);g.moveTo(ms.x,ms.y-18);g.lineTo(ms.x,ms.y+18);g.stroke();
}
}
