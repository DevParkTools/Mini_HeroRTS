function mercS(g,x,y){
shadow(g,x,y+4,60);
if(!blDraw(g,'merc',0,x,y,1)){
tri(g,x-52,y,x-26,y-52,x,y,'#8a6a3a',2.2);
tri(g,x-4,y+4,x+26,y-60,x+56,y+4,'#a07a3e',2.2);
box(g,x-8,y-22,16,22,'#3a2410',1.6);
g.strokeStyle='#4a3320';g.lineWidth=3;g.beginPath();g.moveTo(x+26,y-60);g.lineTo(x+26,y-86);g.stroke();
tri(g,x+26,y-86,x+48,y-80,x+26,y-72,'#c9433a',1.6);
}
g.fillStyle='#ffe9a8';g.font='400 13px '+FONT;g.textAlign='center';g.fillText('복학생 텐트',x,y+22);g.fillText('재고 '+G.merc.stock,x,y+38);g.textAlign='left';
}
function fountainS(g,x,y){
shadow(g,x,y+4,42);
if(blDraw(g,'fountain',0,x,y,1)){
g.fillStyle='rgba(190,240,255,.85)';
for(let i=0;i<5;i++){const a=T*3+i*1.26,h=(Math.sin(a)*0.5+0.5)*14;g.beginPath();g.arc(x+Math.cos(a)*12,y-42-h+Math.abs(Math.sin(a))*10,2,0,6.283);g.fill();}
return;
}
g.fillStyle='#8a8f99';g.strokeStyle='#2a2d33';g.lineWidth=2.2;
g.beginPath();g.ellipse(x,y,40,17,0,0,6.283);g.fill();g.stroke();
g.fillStyle='#3aa8e8';g.beginPath();g.ellipse(x,y-2,32,12,0,0,6.283);g.fill();
g.fillStyle='#a9a9b3';g.fillRect(x-5,y-34,10,32);g.strokeRect(x-5,y-34,10,32);
g.fillStyle='rgba(150,220,255,.8)';
for(let i=0;i<5;i++){const a=T*3+i*1.26,h=(Math.sin(a)*0.5+0.5)*14;g.beginPath();g.arc(x+Math.cos(a)*12,y-34-h+Math.abs(Math.sin(a))*10,2.4,0,6.283);g.fill();}
}

function shopS(g,x,y){
shadow(g,x+6,y,52);
if(blDraw(g,'shop',0,x,y,1))return;
box(g,x-38,y-34,76,34,'#7a5636',2.2);
poly(g,[x-48,y-34,x,y-80,x+48,y-34],'#c9433a',2.4);
poly(g,[x-14,y-34,x,y-80,x+14,y-34],'#f0e2bd',1.5);
circ(g,x,y-18,8,'#f5c542',1.6);
g.font='400 14px '+FONT;g.textAlign='center';g.lineWidth=4;g.strokeStyle='#1a0d05';g.lineJoin='round';
g.textAlign='left';
}

const invRects=[],shopRects=[];
function drawInvShop(){
const g=X;
invRects.length=0;shopRects.length=0;
const h=curHero(),wk=winK(),ww=W/wk,wh=VH/wk;
g.save();g.scale(wk,wk);
if(nearMerc()){
const ok=G.merc.stock>0&&G.res[0].g>=ud(0,'merc').cost[0],mx=ww/2-75,my=wh-52;
rr(g,mx,my,150,44,6);g.fillStyle=ok?'#2a2210':'#1a1612';g.fill();g.strokeStyle='#2b1d1a';g.lineWidth=2;g.stroke();
g.fillStyle=ok?'#ffe9a8':'#8a7a5a';g.font='400 14px '+FONT;g.textAlign='center';g.fillText('복학생 형 고용 '+ud(0,'merc').cost[0]+'원',mx+75,my+19);g.font='400 11px '+FONT;g.fillText('복학생 형 · 재고 '+G.merc.stock,mx+75,my+36);g.textAlign='left';
shopRects.push({x:mx,y:my,w:150,h:44,merc:true});
}
g.restore();
let tip=null;
const hp=(ms.inside&&!ms.touch&&(ms.y>=VH||TALL))?hudPt(ms.x,ms.y):null;
if(h&&G.sel.length===1&&G.sel[0]===h){
hudPass(rex(),function(g){
g.fillStyle=GOLD;g.font='400 12px '+FONT;g.textAlign='center';g.fillText('소지품',874,569);g.textAlign='left';
for(let i=0;i<6;i++){
const x=828+(i%2)*50,y=578+((i/2)|0)*44,id=h.inv[i];
g.fillStyle='#1f4a3a';g.fillRect(x,y,42,42);g.beginPath();g.rect(x,y,42,42);g.strokeStyle='#7c612a';g.lineWidth=2;g.stroke();
if(id!==null&&id!==undefined){
g.drawImage(itemArt(id),x+2,y+2,38,38);
g.fillStyle='#fff2c0';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=3;g.font='400 11px '+FONT;g.textAlign='center';g.strokeText('ZXCVFG'.charAt(i),x+9,y+13);g.fillText('ZXCVFG'.charAt(i),x+9,y+13);g.textAlign='left';
if(hp&&hp.x>=x&&hp.x<x+42&&hp.y>=y&&hp.y<y+42)tip=ITEMS[id];
}
invRects.push({x:x,y:y,w:42,h:42,i:i});
}
});
}
if(tip){
const tx=clamp(ms.x-115,4,W-234),ty=ms.y-54;
rr(g,tx,ty,230,44,5);g.fillStyle='rgba(10,10,24,.95)';g.fill();g.strokeStyle='#2b1d1a';g.lineWidth=2;g.stroke();
g.fillStyle='#ffe9a8';g.font='400 14px '+FONT;g.fillText(tip.n,tx+10,ty+20);
g.fillStyle='#d8c79a';g.font='400 12px '+FONT;g.fillText(tip.t,tx+10,ty+38);
}
if(!G.shopOpen)return;
if(!nearShop(h)){G.shopOpen=false;G.shopDrag=null;return;}
shopWin();
g.save();g.scale(wk,wk);
const sx=SW.x,sy=SW.y,sw=SW.w,sh=SW.h,ly=SW.ly,lh=SW.lh,mx=Math.max(0,ITEMS.length*SW.rh-lh);
G.shopScroll=clamp(G.shopScroll||0,0,mx);
uiFrame(g,sx-8,sy-8,sw+16,sh+16,true);
g.fillStyle=GOLD;g.font='400 20px '+TITLEF;g.fillText('학교 매점',sx+16,sy+28);
g.fillStyle='#f5c542';g.font='400 14px '+FONT;g.textAlign='right';g.fillText('보유 동전  '+(G.res[0].g|0),sx+sw-52,sy+28);g.textAlign='left';
uiBtn(g,sx+sw-38,sy+8,26,26,'red','X',14);
shopRects.push({x:sx+sw-46,y:sy,w:46,h:42,close:true});
g.save();g.beginPath();g.rect(sx+6,ly,sw-12,lh);g.clip();
const r0=Math.max(0,Math.floor(G.shopScroll/SW.rh)),r1=Math.min(ITEMS.length,Math.ceil((G.shopScroll+lh)/SW.rh));
for(let i=r0;i<r1;i++){
const it=ITEMS[i],ok=G.res[0].g>=it.c,y=ly+i*SW.rh-G.shopScroll;
chPath(g,sx+10,y+2,sw-32,SW.rh-6,8);g.fillStyle=ok?'#1f4a3a':'#fff3d0';g.fill();g.strokeStyle=ok?'#7c612a':'#3a3226';g.lineWidth=1.5;g.stroke();
g.drawImage(itemArt(i),sx+16,y+6,40,40);
g.fillStyle='#ffe9a8';g.font='400 14px '+FONT;g.fillText(it.n,sx+64,y+22);
g.fillStyle='#d8c79a';g.font='400 11px '+FONT;g.fillText(it.t,sx+64,y+40);
g.fillStyle=ok?'#f5c542':'#8a6a3a';g.font='400 14px '+FONT;g.textAlign='right';g.fillText(it.c+'원',sx+sw-30,y+30);g.textAlign='left';
}
g.restore();
if(mx>0){const th=Math.max(24,lh*lh/(ITEMS.length*SW.rh));g.fillStyle='rgba(160,125,56,.7)';g.fillRect(sx+sw-14,ly+(lh-th)*G.shopScroll/mx,5,th);}
g.restore();
}
const SW={x:0,y:0,w:460,h:324,ly:0,lh:0,rh:54};
function shopWin(){const k=winK();SW.x=Math.round(W/k/2-SW.w/2);SW.y=Math.round(VH/k/2-SW.h/2);SW.ly=SW.y+44;SW.lh=SW.h-54;return SW;}
function invShopClick(ox,oy,ev){
const k=winK();
let x=ox/k,y=oy/k;
for(let i=0;i<shopRects.length;i++){
const r=shopRects[i];
if(x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h){
if(r.close){G.shopOpen=false;G.shopDrag=null;}
else if(r.merc)hireMerc();
return true;
}
}
if(G.shopOpen){
shopWin();
if(x>=SW.x&&x<SW.x+SW.w&&y>=SW.y&&y<SW.y+SW.h){
if(y>=SW.ly&&y<SW.ly+SW.lh&&x<SW.x+SW.w-16){const ri=Math.floor((y-SW.ly+(G.shopScroll||0))/SW.rh);G.shopDrag={sy:y,s:G.shopScroll||0,m:false,row:ri<ITEMS.length?ri:-1};}
return true;
}
G.shopOpen=false;G.shopDrag=null;
}
x=ox;y=oy;
const hq=hudPt(x,y);
for(let i=0;i<invRects.length;i++){
const r=invRects[i];
if((y>=VH||hq.inv)&&hq.x>=r.x&&hq.x<r.x+r.w&&hq.y>=r.y&&hq.y<r.y+r.h){
const h=curHero();
if(h){
if(ev&&ev.button===2)holdItem(h,r.i);
else if(ev&&ev.pointerType==='touch')G.ipress={h:h,i:r.i,t:performance.now(),p:ev.pointerId};
else useItem(h,r.i);
}
return true;
}
}
return hq.inv===true;
}
