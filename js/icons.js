const ICC={};
const ICBG={atk:['#ff9a8a','#e8553f'],move:['#d8f8c8','#7ac86a'],stop:['#ffb0a8','#e8705a'],hold:['#b8d8ff','#5a9aff'],pat:['#b8f0ec','#5ac0b8'],build:['#ffe9b0','#f0c060'],cancel:['#ffb0a8','#e8705a'],unit:['#d8f0ff','#7ac0f0'],tech:['#e8d0ff','#b08af0'],spell:['#e8d0ff','#a878e8'],gold:['#ffe9b0','#f0c060'],learn:['#ffe9b0','#f0c060'],siege:['#f0e0c8','#c8a070']};
function icFrame(g,cat){
const c=ICBG[cat]||ICBG.unit;
const gr=g.createRadialGradient(24,22,4,32,32,46);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);
rr(g,0,0,64,64,7);g.fillStyle=gr;g.fill();
}
function icBevel(g){
rr(g,1.5,1.5,61,61,6);g.strokeStyle='#2b1d1a';g.lineWidth=3;g.stroke();
rr(g,4.5,4.5,55,55,4);g.strokeStyle='rgba(0,0,0,.65)';g.lineWidth=1.5;g.stroke();
g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.5;g.beginPath();g.moveTo(6,58);g.lineTo(6,6);g.lineTo(58,6);g.stroke();
g.strokeStyle='rgba(0,0,0,.45)';g.beginPath();g.moveTo(58,6);g.lineTo(58,58);g.lineTo(6,58);g.stroke();
}
function icSword(g,x1,y1,x2,y2,w){
limb(g,x1,y1,x2,y2,w,'#e8ecf8');
const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;
const gx=x1+dx*0.22,gy=y1+dy*0.22;
limb(g,gx-nx*7,gy-ny*7,gx+nx*7,gy+ny*7,3.2,'#f0c850');
limb(g,x1,y1,x1-dx*0.1,y1-dy*0.1,4.4,'#7b5230');
}
function icShield(g,cx,cy,w,h,col,rim){
g.beginPath();g.moveTo(cx-w,cy-h);g.lineTo(cx+w,cy-h);g.lineTo(cx+w,cy+h*0.15);g.quadraticCurveTo(cx+w,cy+h*0.8,cx,cy+h);g.quadraticCurveTo(cx-w,cy+h*0.8,cx-w,cy+h*0.15);g.closePath();
P(g,col,2.4);g.strokeStyle=rim;g.lineWidth=2;g.stroke();
g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(cx-w+2,cy-h+2);g.lineTo(cx,cy-h+2);g.lineTo(cx,cy+h*0.8);g.quadraticCurveTo(cx-w+2,cy+h*0.5,cx-w+2,cy+h*0.1);g.closePath();g.fill();
}
function icBust(g,k,r,sc,oy,ht){
const t=mk(160,160),tg=t.g;
tg.translate(80,142);
UA={dir:0,wp:0,mv:false,sw:0};UHT=ht||0;
try{figUnit(tg,k,r,0,false,12);}finally{UA=null;UHT=0;}
const d=tg.getImageData(0,0,160,160).data;
let x0=160,x1=0,y0=160,y1=0;
for(let y=0;y<160;y++)for(let x=0;x<160;x++){if(d[(y*160+x)*4+3]>150){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
if(x1<x0)return;
const bw=x1-x0+1,bh=y1-y0+1,s=Math.min(48/bw,44/bh,2.4);
g.save();g.beginPath();g.rect(5,5,54,54);g.clip();
g.drawImage(t.c,x0,y0,bw,bh,32-bw*s/2,(k==='flyer'?36:54)-bh*s+(k==='flyer'?bh*s*0.5:0),bw*s,bh*s);
g.restore();
}
function icPaint(g,id,r){
const col=RACES[r]?RACES[r].col:'#c9c9c9';
const unitMap={tm:'mage',tw:'worker',tf:'foot',ta:'archer',tk:'knight',tp:'priest',ts:'siege',tg:'flyer',th:'hero',th1:'hero',th2:'hero'};
if(unitMap[id]){
icFrame(g,id==='ts'?'siege':'unit');
const k=unitMap[id];
g.fillStyle='rgba(255,255,255,.06)';g.beginPath();g.ellipse(32,30,26,26,0,0,7);g.fill();
if(k==='siege')icBust(g,k,r,1.7,50);
else if(k==='hero'){const hs=(figSpec('hero',r)||{}).sc||1.3;icBust(g,k,r,clamp(1.25/hs,0.55,1.2),70,id==='th1'?1:id==='th2'?2:0);}
else if(k==='flyer')icBust(g,k,r,1.5,44);
else icBust(g,k,r,k==='knight'?1.55:1.85,k==='knight'?64:68);
g.fillStyle=col;g.fillRect(5,52,54,3);
icBevel(g);return;
}
const bi={bhall:'b_hall_',tup:'b_hall_',brax:'b_rax_',bfarm:'b_farm_',baltar:'b_altar_',btavern:'b_tavern_',btower:'b_tower_'}[id],ba=bi&&BLS[bi+r];
if(ba){
icFrame(g,id==='tup'?'tech':'build');
const q=ba.f[0],s=Math.min(54/q[2],52/q[3]);
g.drawImage(ba.im,q[0],q[1],q[2],q[3],32-q[2]*s/2,58-q[3]*s,q[2]*s,q[3]*s);
if(id==='tup'){g.beginPath();g.moveTo(46,6);g.lineTo(58,20);g.lineTo(51,20);g.lineTo(51,32);g.lineTo(41,32);g.lineTo(41,20);g.lineTo(34,20);g.closePath();P(g,'#7be08a',2);}
icBevel(g);return;
}
switch(id){
case 'atk':icFrame(g,'atk');icSword(g,14,52,50,14,4);icSword(g,50,52,14,14,4);circ(g,32,32,4,'#f0c850',1.2);break;
case 'move':{icFrame(g,'move');
g.beginPath();g.moveTo(10,26);g.lineTo(34,26);g.lineTo(34,14);g.lineTo(56,32);g.lineTo(34,50);g.lineTo(34,38);g.lineTo(10,38);g.closePath();P(g,'#7be08a',2.2);
g.fillStyle='rgba(255,255,255,.35)';g.fillRect(12,27,20,4);break;}
case 'stop':{icFrame(g,'stop');
g.beginPath();for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;g.lineTo(32+Math.cos(a)*23,32+Math.sin(a)*23);}g.closePath();P(g,'#d83a3a',2.4);
g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.ellipse(26,22,12,6,-0.5,0,7);g.fill();
rr(g,21,21,22,22,3);g.fillStyle='#f4e8cc';g.fill();g.strokeStyle=OUT;g.lineWidth=2;g.stroke();break;}
case 'stance':{icFrame(g,'hold');g.strokeStyle='#e8d27a';g.lineWidth=3.5;g.lineCap='round';g.beginPath();g.moveTo(14,50);g.lineTo(50,14);g.moveTo(50,50);g.lineTo(14,14);g.stroke();circ(g,32,32,7,'#4f86e8',1.6);break;}
case 'auto':{icFrame(g,'pat');g.strokeStyle='#9fe3a0';g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(32,32,17,0.4,5.4);g.stroke();g.beginPath();g.moveTo(44,12);g.lineTo(50,24);g.lineTo(37,24);g.closePath();g.fillStyle='#9fe3a0';g.fill();circ(g,32,32,4,'#ffffff',1);break;}
case 'dispel':{icFrame(g,'spell');g.strokeStyle='#ffffff';g.lineWidth=4;g.lineCap='round';for(let a=0;a<8;a++){const t=a*Math.PI/4;g.beginPath();g.moveTo(32+Math.cos(t)*8,32+Math.sin(t)*8);g.lineTo(32+Math.cos(t)*22,32+Math.sin(t)*22);g.stroke();}circ(g,32,32,7,'#ffe9a0',1.6);break;}
case 'hold':icFrame(g,'hold');icShield(g,32,32,17,20,'#4f86e8','#e8d27a');circ(g,32,30,4,'#f0c850',1.2);break;
case 'pat':{icFrame(g,'pat');
g.lineCap='round';
for(let i=0;i<2;i++){const a0=i*Math.PI+0.5;g.strokeStyle=OUT;g.lineWidth=8;g.beginPath();g.arc(32,32,16,a0,a0+2.2);g.stroke();g.strokeStyle='#9fe8e0';g.lineWidth=5;g.stroke();
const ea=a0+2.2,ex=32+Math.cos(ea)*16,ey=32+Math.sin(ea)*16;
tri(g,ex+Math.cos(ea+1.57)*8,ey+Math.sin(ea+1.57)*8,ex+Math.cos(ea)*9,ey+Math.sin(ea)*9,ex-Math.cos(ea+1.57)*8,ey-Math.sin(ea+1.57)*8,'#9fe8e0',1.6);}
break;}
case 'build':{icFrame(g,'build');
limb(g,14,50,44,20,5,'#8a6038');box(g,34,8,22,14,'#aeb4c0',2);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(36,10,6,10);
limb(g,50,50,20,24,3.6,'#8a6038');g.beginPath();g.moveTo(12,14);g.lineTo(28,10);g.lineTo(26,24);g.lineTo(12,26);g.closePath();P(g,'#c4c9d4',1.6);break;}
case 'bcancel':case 'ccancel':{icFrame(g,'cancel');limb(g,16,16,48,48,7,'#e03a3a');limb(g,48,16,16,48,7,'#e03a3a');break;}
case 'learn':case 'lq':case 'lw':case 'le':case 'lr':{icFrame(g,'learn');
g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rd=k%2?10:24;g.lineTo(32+Math.cos(a)*rd,33+Math.sin(a)*rd);}g.closePath();P(g,'#ffd24a',2.2);
g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(26,22,3,0,7);g.fill();break;}
case 'bfarm':{icFrame(g,'build');
box(g,12,30,40,22,'#c9a36a',2.2);poly(g,[8,32,32,10,56,32],'#b23a2a',2.4);box(g,26,38,12,14,'#5a3a1a',1.6);
g.strokeStyle='#e8c850';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(46+i*4,52);g.lineTo(46+i*4,44);g.stroke();}break;}
case 'brax':{icFrame(g,'build');
box(g,10,28,44,24,'#8a7a6a',2.2);poly(g,[6,30,32,10,58,30],'#3b6fd8',2.4);icSword(g,18,50,46,22,3);icSword(g,46,50,18,22,3);break;}
case 'btavern':{icFrame(g,'build');
box(g,12,30,40,22,'#a67a4a',2.2);poly(g,[8,32,32,10,56,32],'#b23a2a',2.4);box(g,28,38,10,14,'#3a2210',1.6);box(g,16,36,8,8,'#f2d27a',1.4);box(g,42,36,8,8,'#f2d27a',1.4);break;}
case 'baltar':{icFrame(g,'build');
box(g,12,38,40,14,'#8a8f99',2.2);box(g,18,30,28,10,'#aab0ba',2);
g.fillStyle='#ffb040';g.beginPath();g.moveTo(24,30);g.quadraticCurveTo(26,12,32,8);g.quadraticCurveTo(38,14,40,30);g.closePath();g.fill();g.strokeStyle=OUT;g.lineWidth=1.6;g.stroke();
g.fillStyle='#fff3a0';g.beginPath();g.moveTo(28,30);g.quadraticCurveTo(30,20,32,17);g.quadraticCurveTo(35,22,36,30);g.closePath();g.fill();break;}
case 'bhall':case 'tup':{icFrame(g,id==='tup'?'tech':'build');
box(g,14,26,36,26,'#a8adb8',2.2);box(g,8,20,12,32,'#8a8f99',2);box(g,44,20,12,32,'#8a8f99',2);box(g,26,10,12,20,'#8a8f99',2);
poly(g,[6,20,14,8,22,20],'#3b6fd8',1.8);poly(g,[42,20,50,8,58,20],'#3b6fd8',1.8);poly(g,[24,10,32,-2,40,10],'#3b6fd8',1.8);
box(g,27,38,10,14,'#4a3320',1.6);
if(id==='tup'){g.beginPath();g.moveTo(32,6);g.lineTo(46,22);g.lineTo(38,22);g.lineTo(38,34);g.lineTo(26,34);g.lineTo(26,22);g.lineTo(18,22);g.closePath();P(g,'#7be08a',2);}
break;}
case 'btower':{icFrame(g,'build');
box(g,22,18,20,36,'#a8adb8',2.2);
for(let i=0;i<3;i++)box(g,20+i*8,10,6,8,'#a8adb8',1.8);
box(g,29,28,6,10,'#1a1420',1.4);poly(g,[18,12,32,-2,46,12],'#b23a2a',1.6);
break;}
case 'rw':{icFrame(g,'tech');icSword(g,14,52,48,18,4);rr(g,38,38,22,22,5);g.fillStyle='#2a1a0c';g.fill();g.strokeStyle='#2b1d1a';g.lineWidth=2;g.stroke();limb(g,43,49,55,49,3,'#7be08a');limb(g,49,43,49,55,3,'#7be08a');break;}
case 'ra':{icFrame(g,'tech');icShield(g,28,28,16,19,'#4f86e8','#e8d27a');rr(g,38,38,22,22,5);g.fillStyle='#2a1a0c';g.fill();g.strokeStyle='#2b1d1a';g.lineWidth=2;g.stroke();limb(g,43,49,55,49,3,'#7be08a');limb(g,49,43,49,55,3,'#7be08a');break;}
case 'q':{icFrame(g,'spell');
g.beginPath();g.moveTo(38,6);g.lineTo(18,34);g.lineTo(30,34);g.lineTo(24,58);g.lineTo(46,26);g.lineTo(33,26);g.closePath();P(g,'#ffe27a',2.4);
g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(32,32,24,0,7);g.globalAlpha=0.12;g.fill();g.globalAlpha=1;break;}
case 'w':{icFrame(g,'spell');icShield(g,32,32,19,22,'#6fb0ff','#f0e6a0');g.strokeStyle='rgba(180,230,255,.9)';g.lineWidth=2;g.beginPath();g.arc(32,32,26,0,7);g.stroke();break;}
case 'e':{icFrame(g,'spell');
g.fillStyle='#f0c850';g.beginPath();g.moveTo(10,28);g.lineTo(26,28);g.lineTo(42,16);g.lineTo(42,48);g.lineTo(26,36);g.lineTo(10,36);g.closePath();g.fill();g.strokeStyle=OUT;g.lineWidth=2;g.stroke();
g.strokeStyle='#ffb347';g.lineWidth=3;g.lineCap='round';for(let k=1;k<=3;k++){g.beginPath();g.arc(42,32,k*7,-0.9,0.9);g.stroke();}break;}
case 'r':{icFrame(g,'spell');
g.fillStyle='rgba(255,240,150,.55)';g.beginPath();g.moveTo(24,0);g.lineTo(40,0);g.lineTo(46,38);g.lineTo(18,38);g.closePath();g.fill();
limb(g,32,60,32,26,5,'#8a6038');box(g,18,10,28,18,'#f0c850',2.4);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(20,12,6,14);break;}
case 'q1':{icFrame(g,'spell');
g.strokeStyle='#d8b070';g.lineWidth=4;g.lineCap='round';for(const a of [-0.9,-0.3,0.3,0.9]){g.beginPath();g.moveTo(32,44);g.lineTo(32+Math.sin(a)*26,44-Math.cos(a)*22);g.stroke();}
box(g,22,16,20,16,'#9a8a7a',2.2);box(g,26,30,12,10,'#c9b8a0',2);g.fillStyle='rgba(255,220,120,.5)';g.beginPath();g.ellipse(32,48,22,7,0,0,7);g.fill();break;}
case 'q2':{icFrame(g,'spell');
g.strokeStyle='#9fd8ff';g.lineWidth=3;g.beginPath();g.moveTo(12,48);g.lineTo(28,28);g.lineTo(38,38);g.lineTo(54,14);g.stroke();
circ(g,12,48,6,'#7fb8ff',1.6);circ(g,28,28,6,'#a8d4ff',1.6);circ(g,38,38,5,'#7fb8ff',1.6);circ(g,54,14,7,'#d0ecff',1.6);break;}
case 'w1':{icFrame(g,'spell');
icShield(g,32,32,19,22,'#c84a3a','#f0e6a0');g.fillStyle='#fff3c4';g.font='400 24px sans-serif';g.textAlign='center';g.fillText('!',32,41);g.textAlign='left';break;}
case 'w2':{icFrame(g,'spell');
g.beginPath();g.moveTo(32,8);g.quadraticCurveTo(52,32,32,54);g.quadraticCurveTo(12,32,32,8);g.closePath();P(g,'#6fa8ff',2.2);
g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(26,28,4,9,0.4,0,7);g.fill();circ(g,48,14,3,'#ffffff',1);circ(g,16,46,2.5,'#ffffff',1);break;}
case 'e1':{icFrame(g,'spell');
icShield(g,32,32,17,20,'#4aa0e8','#f0e6a0');g.strokeStyle='rgba(180,230,255,.9)';g.lineWidth=2.5;for(const k of [24,29]){g.beginPath();g.arc(32,32,k,0,7);g.stroke();}break;}
case 'e2':{icFrame(g,'spell');
g.strokeStyle='#bfe8ff';g.lineWidth=3.5;g.lineCap='round';for(let a=0;a<3;a++){const t=a*Math.PI/3;g.beginPath();g.moveTo(32-Math.cos(t)*22,32-Math.sin(t)*22);g.lineTo(32+Math.cos(t)*22,32+Math.sin(t)*22);g.stroke();}
circ(g,32,32,4,'#ffffff',1.2);break;}
case 'r1':{icFrame(g,'spell');
g.fillStyle='rgba(120,90,50,.6)';g.beginPath();g.ellipse(32,44,26,10,0,0,7);g.fill();
g.strokeStyle='#ffb347';g.lineWidth=3.5;g.lineCap='round';g.beginPath();g.moveTo(14,22);g.lineTo(26,34);g.lineTo(22,44);g.lineTo(34,52);g.moveTo(50,18);g.lineTo(40,32);g.lineTo(46,44);g.stroke();
g.strokeStyle='#fff3a0';g.lineWidth=2;g.beginPath();g.arc(32,44,20,3.4,6.0);g.stroke();break;}
case 'r2':{icFrame(g,'spell');
for(const p of [[18,22,7],[38,34,9],[50,14,6]]){g.strokeStyle='rgba(255,160,60,.7)';g.lineWidth=4;g.beginPath();g.moveTo(p[0]-12,p[1]-14);g.lineTo(p[0],p[1]);g.stroke();circ(g,p[0],p[1],p[2],'#ff8a3a',1.8);circ(g,p[0]-1,p[1]-1,p[2]*0.5,'#ffe08a',0);}break;}
default:return false;
}
icBevel(g);return true;
}
function iconArt(id,r){
const key=id+'_'+(r===undefined?'n':r);
let c=ICC[key];
if(c===undefined){
const m=mk(64,64);
let ok=true;
try{ok=icPaint(m.g,id,r)!==false;}catch(e){ok=false;}
c=ok?m.c:null;ICC[key]=c;
}
return c;
}
function drawCmdIcon(g,id,r,x,y,s,fallback){
const c=iconArt(id,r);
if(c){g.drawImage(c,x,y,s,s);return;}
g.save();g.translate(x,y);g.scale(s/46,s/46);icon(g,fallback,0,0,46);g.restore();
}
