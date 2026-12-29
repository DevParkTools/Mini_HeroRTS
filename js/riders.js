function atkOf(sw){return sw>0?1-sw/0.25:-1;}
function legS(g,x,y,ph,len,w,col,hoof){
const a=Math.sin(ph);
limb(g,x,y,x+a*6,y+len-Math.max(0,-a)*2.5,w,col);
if(hoof)circ(g,x+a*6,y+len+0.5-Math.max(0,-a)*2.5,w*0.5,hoof,0.8);
}
function riderS(g,sp,dir,x,y,atk,casting){
g.save();g.translate(x,y);
const bw=sp.bw*0.82;
box(g,-bw/2,-14,bw,14,sp.armor,1.5);
if(dir===0){g.fillStyle=sp.trim;g.fillRect(-1,-13,2,11);}
circ(g,-bw/2-1,-13,3.4,sp.trim,1.1);circ(g,bw/2+1,-13,3.4,sp.trim,1.1);
if(sp.cape&&dir!==0){g.beginPath();g.moveTo(-bw/2,-14);g.lineTo(bw/2,-14);g.lineTo(bw*0.6,-2);g.lineTo(-bw*0.6,-2);g.closePath();P(g,sp.cape,1.3);}
headDraw(g,sp,dir===2?2:(dir===1?1:0),-21);
const ap=atk>=0?atkPose(sp.weapon,atk):null;
const ang=casting?-0.6:(ap?ap.a-0.5:-0.3+Math.sin(T*3)*0.05);
const hx=dir===1?bw/2+4:bw/2+3;
limb(g,dir===1?1:bw/2,-12,hx+(ap?ap.e*0.5:0),dir===1?-6:-5,3.6,sp.armor);
wpn(g,sp,hx+(ap?ap.e*0.5:0),dir===1?-6:-5,ang,0);
g.restore();
}
function d3a(g,dir){g.save();g.transform(0.9,0,-0.12,1,0,0);return dir===3?0:2;}
function quadD(g,dir,wp,bob,atk,o,casting){
const back=dir===4,s1=Math.sin(wp),lunge=atk>=0?Math.sin(Math.min(1,atk)*3.14)*3:0;
legS(g,-6+s1*2,-13+bob,wp+3.14,13,3.4,o.dk,o.hoof);legS(g,5-s1*2,-13+bob,wp,13,3.4,o.dk,o.hoof);
if(back){if(o.tailUp)limb(g,-3,-19+bob,-7,-29+bob+Math.sin(T*5)*1.5,3.4,o.col);else limb(g,-3,-17+bob,-8,-8+bob,3.6,o.col);}
else{if(o.tailUp)limb(g,-9,-21+bob,-17,-28+bob+Math.sin(T*5)*1.5,3.4,o.col);else limb(g,-9,-19+bob,-18,-17+bob+Math.sin(T*6)*2,3.6,o.col);}
g.beginPath();g.ellipse(0,-18+bob,12.6,8.6,0,0,7);P(g,o.col,1.7);
g.fillStyle=o.hi;g.beginPath();g.ellipse(-1,-15+bob,8,3,0,0,7);g.fill();
legS(g,-9-s1*2,-12+bob,wp,12,3.8,o.col,o.hoof);legS(g,8+s1*2,-12+bob,wp+3.14,12,3.8,o.col,o.hoof);
if(!back){
const hx=9+lunge,hy=-23+bob;
if(o.long)limb(g,5,-21+bob,hx,hy,5,o.col);
circ(g,hx,hy,5.6,o.col,1.6);
if(o.snout)tri(g,hx+0.5,hy+1,hx+9,hy+5,hx+0.5,hy+6,o.col,1.3);else box(g,hx+1,hy+1,6,4.4,o.col,1.1);
tri(g,hx-4,hy-3,hx-6,hy-10,hx,hy-5,o.col,1.1);tri(g,hx+3,hy-4,hx+6,hy-10,hx+7,hy-2,o.col,1.1);
g.fillStyle=o.eye;g.fillRect(hx-1.6,hy-2,2,2);g.fillRect(hx+3,hy-1.6,2,2);
if(o.fang)tri(g,hx+5,hy+5,hx+6,hy+8,hx+7.6,hy+5,'#f3eedd',0.8);
if(o.antler){g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(hx-3,hy-5);g.quadraticCurveTo(hx-8,hy-12,hx-5,hy-19);g.moveTo(hx+3,hy-5);g.quadraticCurveTo(hx+8,hy-11,hx+7,hy-18);g.stroke();g.strokeStyle='#d8c890';g.lineWidth=2;g.stroke();}
}
if(o.rider){HTN=true;riderS(g,o.rider,back?2:0,back?1:2.4,-24+bob,atk,casting);HTN=false;}
}
function quadS(g,dir,wp,mv,sw,ph,o){
const atk=atkOf(sw),s1=Math.sin(wp),bob=mv?-Math.abs(s1)*2.2:Math.sin(T*2.6+ph)*0.5;
const casting=UA&&UA.cs;
g.save();g.scale(o.sc,o.sc);
shadow(g,0,0,17);
if(dir>2){quadD(g,dir,wp,bob,atk,o,casting);g.restore();return;}
if(dir===1){
const lx=atk>=0?Math.sin(Math.min(1,atk)*3.14)*5:0;
legS(g,-11,-12+bob,wp+3.14,12,3.4,o.dk,o.hoof);legS(g,9,-12+bob,wp,12,3.4,o.dk,o.hoof);
if(o.tailUp){limb(g,-14,-19+bob,-23,-27+bob+Math.sin(T*5)*1.5,3.4,o.col);}
else limb(g,-14,-19+bob,-23,-17+bob+Math.sin(T*6)*2,3.6,o.col);
g.beginPath();g.ellipse(0,-18+bob,16,8.4,0,0,7);P(g,o.col,1.7);
g.fillStyle=o.hi;g.beginPath();g.ellipse(-1,-15+bob,11,3.2,0,0,7);g.fill();
if(o.spots){g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<4;i++){g.beginPath();g.arc(-8+i*5,-21+bob+(i%2)*3,1.2,0,7);g.fill();}}
legS(g,-9,-12+bob,wp,12,3.8,o.col,o.hoof);legS(g,11,-12+bob,wp+3.14,12,3.8,o.col,o.hoof);
const hx=16+lx,hy=-24+bob;
if(o.long){limb(g,12,-21+bob,hx+3,hy,5,o.col);}
circ(g,hx+2,hy,5.6,o.col,1.6);
if(o.snout)tri(g,hx+6,hy-2,hx+15,hy+2,hx+6,hy+4,o.col,1.3);
else{box(g,hx+6,hy-1.5,5,4,o.col,1.1);}
tri(g,hx-1,hy-4,hx-3,hy-11,hx+3,hy-5,o.col,1.1);
g.fillStyle=o.eye;g.fillRect(hx+3,hy-2,2,2);
if(o.fang){tri(g,hx+9,hy+3,hx+10,hy+7,hx+12,hy+3,'#f3eedd',0.8);}
if(o.antler){g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(hx+1,hy-5);g.quadraticCurveTo(hx-2,hy-13,hx+2,hy-20);g.moveTo(hx,hy-11);g.lineTo(hx-5,hy-14);g.moveTo(hx+1,hy-15);g.lineTo(hx+6,hy-18);g.stroke();g.strokeStyle='#d8c890';g.lineWidth=2;g.stroke();}
if(o.rider)riderS(g,o.rider,1,0,-24+bob,atk,casting);
}else{
const back=dir===2;
legS(g,-9,-13+bob,wp,13,3.6,o.dk,o.hoof);legS(g,9,-13+bob,wp+3.14,13,3.6,o.dk,o.hoof);
if(back){if(o.tailUp)limb(g,0,-18+bob,2,-30+bob,3.4,o.col);else limb(g,0,-17+bob,3,-8+bob,3.6,o.col);}
g.beginPath();g.ellipse(0,-17+bob,12,9,0,0,7);P(g,o.col,1.7);
if(o.rider)riderS(g,o.rider,dir,0,-24+bob,atk,casting);
if(!back){
legS(g,-7,-12+bob,wp+3.14,13,3.8,o.col,o.hoof);legS(g,7,-12+bob,wp,13,3.8,o.col,o.hoof);
circ(g,0,-12+bob,6.2,o.col,1.6);
tri(g,-4,-16+bob,-6,-23+bob,-1,-17+bob,o.col,1.1);tri(g,4,-16+bob,6,-23+bob,1,-17+bob,o.col,1.1);
if(o.snout)ell(g,0,-8+bob,3.2,2.4,o.dk,1);
g.fillStyle=o.eye;g.fillRect(-3.4,-13+bob,2,2);g.fillRect(1.4,-13+bob,2,2);
if(o.antler){g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(-3,-17+bob);g.quadraticCurveTo(-9,-22+bob,-7,-29+bob);g.moveTo(3,-17+bob);g.quadraticCurveTo(9,-22+bob,7,-29+bob);g.stroke();g.strokeStyle='#d8c890';g.lineWidth=2;g.stroke();}
}else{
legS(g,-7,-12+bob,wp,13,3.8,o.col,o.hoof);legS(g,7,-12+bob,wp+3.14,13,3.8,o.col,o.hoof);
}
}
g.restore();
}
function wolfRider(g,dir,wp,mv,sw,ph){
const sp=figSpec('foot',1);
quadS(g,dir,wp,mv,sw,ph,{sc:1.08,col:'#6a6a72',dk:'#3e3e46',hi:'rgba(255,255,255,.14)',eye:'#ff5a3a',snout:1,fang:1,tailUp:0,rider:sp,hoof:'#2a2a30'});
}
function stagRider(g,dir,wp,mv,sw,ph){
const sp=figSpec('knight',3);
quadS(g,dir,wp,mv,sw,ph,{sc:1.1,col:'#b08a58',dk:'#7a5a38',hi:'rgba(255,255,255,.22)',eye:'#2a1a0a',long:1,spots:1,antler:1,rider:sp,hoof:'#3a2a1a',tailUp:1});
}
function dryadS(g,dir,wp,mv,sw,ph){
const sp=figSpec('priest',3);
quadS(g,dir,wp,mv,sw,ph,{sc:0.98,col:'#d8c8a0',dk:'#a8946a',hi:'rgba(255,255,255,.3)',eye:'#2a1a0a',long:1,spots:1,antler:0,rider:sp,hoof:'#5a4028',tailUp:1});
}

function ghoulS(g,dir,wp,mv,sw,ph){
const atk=atkOf(sw),s1=Math.sin(wp),bob=mv?-Math.abs(s1)*2.4:Math.sin(T*3+ph)*0.8;
const sk='#8aa87a',dk='#5a7a52',cl='#e8e4cf';
const lunge=atk>=0?Math.sin(Math.min(1,atk)*3.14)*6:0;
g.save();g.scale(0.98,0.98);shadow(g,0,0,12);
if(dir>2){
const back=dir===4,ts=2.4;
limb(g,-3+ts,-12,-5+ts+s1*4,-1,4.4,dk);limb(g,5+ts,-12,7+ts-s1*4,-1,4.4,dk);
limb(g,-5+ts,-21+bob,-10+ts,-9+bob,3.6,sk);
g.beginPath();g.ellipse(ts,-18+bob,8,9,0,0,7);P(g,sk,1.6);
if(back){for(let i=0;i<4;i++)tri(g,-4+ts+i*2.4,-26+bob,-3+ts+i*2.4,-31+bob,-1.6+ts+i*2.4,-26+bob,cl,0.7);}
else{g.strokeStyle='rgba(30,50,30,.55)';g.lineWidth=1.2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-2+ts,-21+bob+i*3);g.lineTo(6+ts,-21+bob+i*3);g.stroke();}}
const sw3=atk>=0?Math.sin(Math.min(1,atk)*3.14)*8:Math.sin(wp)*2.5;
limb(g,7+ts,-22+bob,14+ts+(back?0:sw3*0.6),-8+bob-(back?0:sw3*0.5),4,sk);
if(!back)for(let i=0;i<3;i++)tri(g,13+ts+i*1.7+sw3*0.6,-8+bob-sw3*0.5,14.5+ts+i*1.7+sw3*0.6,-3+bob-sw3*0.5,12+ts+i*1.7+sw3*0.6,-7+bob-sw3*0.5,cl,0.6);
if(!back){circ(g,ts+3,-14+bob,6,sk,1.5);box(g,ts+1,-12+bob,7,3.4,'#3a2a2a',1);g.fillStyle='#d8ff7a';g.fillRect(ts+0.6,-16.5+bob,1.8,2);g.fillRect(ts+4.6,-16.5+bob,2,2);tri(g,ts-1,-18+bob,ts-4,-22+bob,ts+2,-19+bob,sk,0.9);tri(g,ts+7,-18+bob,ts+10,-21+bob,ts+4,-19+bob,sk,0.9);}
else circ(g,ts+1,-26+bob,5,sk,1.5);
g.restore();
return;
}
if(dir===1){
limb(g,-3,-12,-7+s1*5,-1,4.4,dk);limb(g,2,-12,3-s1*5,-1,4.4,dk);
limb(g,-6,-17+bob,-12,-9,3.6,sk);
g.beginPath();g.moveTo(-9,-12+bob);g.quadraticCurveTo(-8,-26+bob,2,-27+bob);g.quadraticCurveTo(10+lunge,-24+bob,9+lunge,-14+bob);g.closePath();P(g,sk,1.6);
g.strokeStyle='rgba(30,50,30,.55)';g.lineWidth=1.2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-4,-23+bob+i*3);g.lineTo(5+lunge*0.5,-22+bob+i*3);g.stroke();}
for(let i=0;i<4;i++)tri(g,-8+i*4,-26+bob+i*0.5,-6.5+i*4,-31+bob,-5+i*4,-26+bob,cl,0.8);
const ax=lunge+(atk>=0?Math.sin(Math.min(1,atk)*3.14)*9:Math.sin(wp)*3),ay=atk>=0?-13+Math.sin(Math.min(1,atk)*3.14)*6:-6;
limb(g,4+lunge*0.5,-22+bob,13+ax,ay+bob,3.8,sk);
for(let i=0;i<3;i++)tri(g,13+ax+i*1.6,ay+bob-2,16+ax+i*1.6,ay+bob+3,12+ax+i*1.6,ay+bob+1,cl,0.7);
limb(g,5+lunge*0.5,-20+bob,11-s1*3,-7+bob,3.8,dk);
circ(g,10+lunge,-25+bob,5.4,sk,1.5);
box(g,11+lunge,-23.4+bob,6,3.6,'#3a2a2a',1);
for(let i=0;i<3;i++)tri(g,12+lunge+i*1.8,-23.4+bob,12.8+lunge+i*1.8,-20.5+bob,13.6+lunge+i*1.8,-23.4+bob,cl,0.4);
g.fillStyle='#d8ff7a';g.fillRect(11.4+lunge,-28+bob,2.2,2);
tri(g,8+lunge,-29+bob,6+lunge,-33+bob,11+lunge,-29.5+bob,sk,0.9);
}else{
const back=dir===2;
limb(g,-4,-12,-6+s1*3,-1,4.4,dk);limb(g,4,-12,6-s1*3,-1,4.4,dk);
g.beginPath();g.ellipse(0,-18+bob,10,9,0,0,7);P(g,sk,1.6);
if(back){for(let i=0;i<4;i++)tri(g,-4+i*2.6,-26+bob,-3+i*2.6,-31+bob,-1.6+i*2.6,-26+bob,cl,0.7);}
else{g.strokeStyle='rgba(30,50,30,.55)';g.lineWidth=1.2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-5,-21+bob+i*3);g.lineTo(5,-21+bob+i*3);g.stroke();}}
const sw2=atk>=0?Math.sin(Math.min(1,atk)*3.14)*7:Math.sin(wp)*2;
limb(g,-9,-22+bob,-14,-7+bob+(back?0:sw2),4,sk);limb(g,9,-22+bob,14,-7+bob+(back?0:-sw2),4,sk);
if(!back){for(const sd of [-1,1])for(let i=0;i<3;i++)tri(g,sd*14+(i-1)*1.8,-7+bob,sd*14+(i-1)*1.8+1,-2+bob,sd*14+(i-1)*1.8-1,-6+bob,cl,0.6);}
if(!back){circ(g,0,-14+bob,6,sk,1.5);box(g,-3.2,-12+bob,6.4,3.4,'#3a2a2a',1);g.fillStyle='#d8ff7a';g.fillRect(-3.6,-16.5+bob,2,2);g.fillRect(1.6,-16.5+bob,2,2);tri(g,-5,-18+bob,-8,-22+bob,-2,-19+bob,sk,0.9);tri(g,5,-18+bob,8,-22+bob,2,-19+bob,sk,0.9);}
else circ(g,0,-26+bob,5,sk,1.5);
}
g.restore();
}

function abomS(g,dir,wp,mv,sw,ph,pal){
const atk=atkOf(sw),s1=Math.sin(wp),bob=mv?-Math.abs(s1)*1.6:Math.sin(T*1.8+ph)*0.8;
const sk=pal?pal.sk:'#9aa27a',dk=pal?pal.dk:'#6a7258',st='#2a2a20';
const ap=atk>=0?atkPose('axe',atk):null;
g.save();g.scale(pal&&pal.sc||1.18,pal&&pal.sc||1.18);shadow(g,0,0,18);
const dg=dir>2,back=dir===2||dir===4;
const lw=dg?s1*4:0;
limb(g,-6,-14,-8+s1*4-lw*0.4+lw,-1,7,dk);limb(g,6,-14,8-s1*4+lw*0.4-lw,-1,7,dk);
box(g,-12+s1*4,-5,9,5,'#2a2a20',1);box(g,3-s1*4,-5,9,5,'#2a2a20',1);
g.beginPath();g.ellipse(dg?2:0,-24+bob,dg?13.4:17,15,0,0,7);P(g,sk,2);
g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(-5,-28+bob,8,7,0,0,7);g.fill();
g.strokeStyle=st;g.lineWidth=1.4;
if(!back){g.beginPath();g.moveTo(-9,-30+bob);g.lineTo(-4,-18+bob);g.moveTo(5,-34+bob);g.lineTo(9,-21+bob);g.stroke();for(let i=0;i<4;i++){g.beginPath();g.moveTo(-6.5+i*0.9,-27+bob+i*2.6);g.lineTo(-3,-26.5+bob+i*2.6);g.stroke();}
g.fillStyle='#d8dcc4';for(let i=0;i<3;i++){g.fillRect(3,-30+bob+i*4,8,2);}
g.fillStyle='rgba(120,200,90,.55)';g.beginPath();g.arc(-8,-16+bob,2.6,0,7);g.arc(10,-26+bob,2,0,7);g.fill();}
else{g.beginPath();g.moveTo(0,-37+bob);g.lineTo(0,-12+bob);g.stroke();for(let i=0;i<5;i++)tri(g,-3,-34+bob+i*5,0,-37+bob+i*5,3,-34+bob+i*5,'#d8dcc4',0.6);}
const hx=dir===1?5:(dg?3.4:0);
circ(g,hx,-40+bob,6,sk,1.7);
g.fillStyle='#1a1a14';if(!back){g.fillRect(hx-3,-42+bob,2.4,2.4);g.fillRect(hx+1.2,-41+bob,3,3);g.strokeStyle=st;g.lineWidth=1;g.beginPath();g.moveTo(hx-4,-37+bob);g.lineTo(hx+4,-37+bob);g.stroke();g.beginPath();g.moveTo(hx-2,-38+bob);g.lineTo(hx-2,-35.6+bob);g.moveTo(hx+1,-38+bob);g.lineTo(hx+1,-35.6+bob);g.stroke();}
if(pal&&pal.tusk&&!back){tri(g,hx-4,-37+bob,hx-3,-43+bob,hx-1.4,-37+bob,'#f3eedd',0.8);tri(g,hx+4,-37+bob,hx+3,-43+bob,hx+1.4,-37+bob,'#f3eedd',0.8);}
const hookX=dir===1?-14:(dg?-12:-18);
limb(g,-13,-30+bob,hookX-1,-17+bob,8,dk);circ(g,hookX-1,-14+bob,5.4,sk,1.4);
g.strokeStyle='#8a8a92';g.lineWidth=2;g.beginPath();g.moveTo(hookX-1,-14+bob);g.lineTo(hookX-4,-6+bob+Math.sin(T*3)*1.5);g.stroke();
tri(g,hookX-6,-6+bob,hookX-4,-1+bob,hookX-1,-6+bob,'#cfd4de',1);
const rx=dir===1?10:(dg?12:15),ry=-30+bob;
limb(g,12,-31+bob,rx+(ap?ap.e*0.6:0),ry+10,7,dk);
g.save();g.translate(rx+(ap?ap.e*0.6:0),ry+10);g.rotate(ap?ap.a-0.4:-0.15+Math.sin(T*2)*0.05);
if(pal&&pal.club){limb(g,0,8,0,-16,4,'#5a3a22');circ(g,0,-21,7,'#6a6a72',1.8);for(let i=0;i<6;i++){const q=i*1.05;tri(g,Math.cos(q-0.25)*7,-21+Math.sin(q-0.25)*7,Math.cos(q)*13,-21+Math.sin(q)*13,Math.cos(q+0.25)*7,-21+Math.sin(q+0.25)*7,'#cfd4de',0.8);}}
else{limb(g,0,6,0,-12,3.2,'#5a3a22');
g.beginPath();g.moveTo(-1,-8);g.lineTo(13,-14);g.lineTo(13,-1);g.lineTo(-1,-3);g.closePath();P(g,'#a8aeb8',1.6);
g.fillStyle='rgba(120,30,30,.5)';g.fillRect(6,-10,6,4);}
g.restore();
g.restore();
}

function banshS(g,dir,wp,mv,sw,ph){
let dgf=false;if(dir>2){dgf=true;dir=d3a(g,dir);}
const bob=-12+Math.sin(T*2.6+ph)*2.4+(mv?Math.sin(wp)*1:0);
const cast=UA&&UA.cs,back=dir===2;
g.save();g.scale(0.98,0.98);
g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(0,2,10,4,0,0,7);g.fill();
glowDisc(g,0,bob-12,24,'150,255,140');
g.globalAlpha=0.9;
const sway=Math.sin(T*3+ph)*3+(dir===1?-3:0);
g.beginPath();g.moveTo(-8,bob-22);g.quadraticCurveTo(-13,bob-6,-6+sway,bob+10);g.lineTo(-2+sway*0.6,bob+4);g.lineTo(2+sway*0.4,bob+14);g.lineTo(5+sway,bob+6);g.lineTo(9+sway,bob+12);g.quadraticCurveTo(13,bob-6,8,bob-22);g.closePath();P(g,'#5a5a7a',1.6);
g.fillStyle='rgba(180,255,170,.22)';g.fillRect(-4,bob-18,8,14);
const armY=cast?bob-30:bob-14+Math.sin(T*3)*2;
g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();g.moveTo(-6,bob-20);g.lineTo(-15,armY);g.moveTo(6,bob-20);g.lineTo(15,armY);g.stroke();
g.strokeStyle='#8a8aa8';g.lineWidth=2.6;g.stroke();
for(const sd of [-1,1])for(let i=0;i<3;i++)tri(g,sd*15+(i-1)*2.2,armY,sd*15+(i-1)*2.2+sd*1.5,armY-6,sd*15+(i-1)*2.2+sd*3,armY,'#d8dcc4',0.6);
circ(g,0,bob-26,7.4,'#3a3a52',1.6);
circ(g,0,bob-25,5.2,'#e6ecef',1.2);
if(!back){g.fillStyle='#1a1a24';g.beginPath();g.ellipse(0,bob-22.4,2.4,3.4,0,0,7);g.fill();g.fillStyle='#9cff7a';g.fillRect(-3.4,bob-27,2.2,2.2);g.fillRect(1.2,bob-27,2.2,2.2);}
if(cast){circ(g,0,armY-8,4.6,'#b07cff',1);glowDisc(g,0,armY-8,12,'176,124,255');}
g.globalAlpha=1;
g.restore();
if(dgf)g.restore();
}

function treantS(g,dir,wp,mv,sw,ph,big){
const atk=atkOf(sw),s1=Math.sin(wp),bob=mv?-Math.abs(s1)*1.2:Math.sin(T*1.6+ph)*0.6;
const ap=atk>=0?Math.sin(Math.min(1,atk)*3.14):0;
g.save();g.scale(big?1.7:1.12,big?1.7:1.12);shadow(g,0,0,15);
const bk=big?'#5a4a34':'#6b4a2e',dk='#4a301c';
limb(g,-6,-10,-8+s1*5,0,6,dk);limb(g,6,-10,8-s1*5,0,6,dk);
g.beginPath();g.moveTo(-11,-8+bob);g.quadraticCurveTo(-13,-26+bob,-8,-40+bob);g.lineTo(8,-40+bob);g.quadraticCurveTo(13,-26+bob,11,-8+bob);g.closePath();P(g,bk,2);
g.strokeStyle='rgba(30,16,6,.5)';g.lineWidth=1.3;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*5,-10+bob);g.quadraticCurveTo(i*5+3,-26+bob,i*3,-38+bob);g.stroke();}
g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.moveTo(3,-9+bob);g.quadraticCurveTo(11,-26+bob,8,-40+bob);g.lineTo(11,-40+bob);g.quadraticCurveTo(13,-26+bob,11,-8+bob);g.closePath();g.fill();
const dg=dir>2,hx=dir===1?3:(dg?2.6:0);
if(dir!==2&&dir!==4){
ell(g,hx-4,-30+bob,2.4,1.8,'#1a1008',0);ell(g,hx+4,-30+bob,2.4,1.8,'#1a1008',0);
g.fillStyle='#ffe066';g.fillRect(hx-5,-30.6+bob,2,1.6);g.fillRect(hx+3,-30.6+bob,2,1.6);
g.strokeStyle='#1a1008';g.lineWidth=1.6;g.beginPath();g.arc(hx,-24+bob,3.4,0.2,2.9);g.stroke();
}
const ax=dir===1?12:(dg?13:15);
limb(g,-9,-34+bob,-17,-24+bob+s1*2,5,bk);
for(let i=0;i<3;i++)limb(g,-17,-24+bob+s1*2,-20+i*0.5,-18+bob+i*2.6,1.6,bk);
limb(g,9,-34+bob,ax+ap*5,-26+bob+ap*12,5.4,bk);
for(let i=0;i<3;i++)limb(g,ax+ap*5,-26+bob+ap*12,ax+ap*5+3+i,-20+bob+ap*12+i*2,1.8,bk);
const cols=['#2f7a3a','#3f9a4a','#5fc060'];
for(let L=0;L<3;L++)for(let i=0;i<5;i++){const a=i*1.3+L*0.9,cx=Math.cos(a)*(11-L*2.4),cy=-47+bob-L*3+Math.sin(a)*4;g.beginPath();g.ellipse(cx,cy,8-L*1.4,6-L,0,0,7);P(g,cols[L],L?1:1.8);}
if(big){g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(-5,-54+bob);g.quadraticCurveTo(-12,-62+bob,-9,-72+bob);g.moveTo(5,-54+bob);g.quadraticCurveTo(12,-62+bob,9,-72+bob);g.stroke();g.strokeStyle='#d8c890';g.lineWidth=2;g.stroke();glowDisc(g,0,-30+bob,10,'255,224,102');g.fillStyle='#8aa86a';for(let i=0;i<5;i++){g.beginPath();g.ellipse(-8+i*4,-12+bob-(i%2)*8,2.2,1.4,0,0,7);g.fill();}}
g.restore();
}

function wispS(g,dir,wp,mv,sw,ph){
let dgf=false;if(dir>2){dgf=true;dir=d3a(g,dir);}
const bob=-15+Math.sin(T*3+ph)*3;
g.save();
g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(0,2,6,2.4,0,0,7);g.fill();
const gr=g.createRadialGradient(0,bob,1,0,bob,17);gr.addColorStop(0,'rgba(220,255,240,.95)');gr.addColorStop(0.4,'rgba(120,255,200,.55)');gr.addColorStop(1,'rgba(80,220,170,0)');
g.fillStyle=gr;g.beginPath();g.arc(0,bob,17,0,7);g.fill();
const fl=Math.sin(T*18+ph)*0.5;
g.fillStyle='rgba(230,255,250,.75)';g.beginPath();g.ellipse(-8,bob-4,7,3,-0.6-fl,0,7);g.ellipse(8,bob-4,7,3,0.6+fl,0,7);g.fill();
g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=0.8;g.beginPath();g.ellipse(-8,bob-4,7,3,-0.6-fl,0,7);g.ellipse(8,bob-4,7,3,0.6+fl,0,7);g.stroke();
circ(g,0,bob,6,'#e8fff4',1.2);
if(dir!==2){g.fillStyle='#2a5a46';g.fillRect(-3.2,bob-1.4,1.8,2.4);g.fillRect(1.4,bob-1.4,1.8,2.4);}
g.fillStyle='rgba(200,255,230,.7)';
for(let i=0;i<3;i++){g.beginPath();g.arc(Math.sin(T*2+i*2)*5,bob+8+i*4+((T*14+i*5)%6),1.2-i*0.2,0,7);g.fill();}
g.restore();
if(dgf)g.restore();
}

function logWall(g,x0,x1,y,h,n){
for(let i=0;i<n;i++){const px=x0+(x1-x0)*(i+0.5)/n,w=(x1-x0)/n;box(g,px-w/2+0.6,y-h-(i%2)*4,w-1.2,h+(i%2)*4,'#6b4a2e',1.6);tri(g,px-w/2+0.6,y-h-(i%2)*4,px,y-h-(i%2)*4-10,px+w/2-0.6,y-h-(i%2)*4,'#d9ccaa',1.2);}
}
function orcHall(g,x,y){
shadow(g,x+8,y,100);
logWall(g,x-96,x-30,y-6,34,5);logWall(g,x+30,x+96,y-6,34,5);
box(g,x-36,y-70,72,70,'#5e4230',2.4);
g.strokeStyle='rgba(20,10,4,.5)';g.lineWidth=1.4;for(let i=1;i<6;i++){g.beginPath();g.moveTo(x-36+i*12,y-70);g.lineTo(x-36+i*12,y);g.stroke();}
poly(g,[x-50,y-70,x-30,y-112,x+30,y-112,x+50,y-70],'#8a3a24',2.4);
g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.3;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x-50+i*5,y-70-i*10);g.lineTo(x+50-i*5,y-70-i*10);g.stroke();}
for(const sd of [-1,1]){g.strokeStyle=OUT;g.lineWidth=8;g.beginPath();g.moveTo(x+sd*32,y-108);g.quadraticCurveTo(x+sd*58,y-112,x+sd*52,y-146);g.stroke();g.strokeStyle='#efe9d6';g.lineWidth=5;g.stroke();}
skullS(g,x,y-96,9);
g.beginPath();g.moveTo(x-13,y);g.lineTo(x-13,y-30);g.lineTo(x,y-40);g.lineTo(x+13,y-30);g.lineTo(x+13,y);g.closePath();P(g,'#1f0e06',2);
const gl=g.createRadialGradient(x,y-12,2,x,y-12,14);gl.addColorStop(0,'rgba(255,170,60,.8)');gl.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=gl;g.beginPath();g.arc(x,y-12,14,0,7);g.fill();
for(const sd of [-1,1]){box(g,x+sd*66-3,y-52,6,52,'#4a301c',1.6);skullS(g,x+sd*66,y-60,6);tri(g,x+sd*66-6,y-66,x+sd*66-12,y-82,x+sd*66-2,y-66,'#c4412f',1);tri(g,x+sd*66+6,y-66,x+sd*66+12,y-82,x+sd*66+2,y-66,'#c4412f',1);}
flame(g,x-24,y-4,1.3,'#ff9a3a','#fff0a0');flame(g,x+24,y-4,1.3,'#ff9a3a','#fff0a0');
g.fillStyle='rgba(120,110,100,.35)';for(let i=0;i<3;i++){g.beginPath();g.arc(x+8+Math.sin(T+i)*5,y-120-i*14-((T*14)%14),5+i*2,0,7);g.fill();}
}
function orcRax(g,x,y){
shadow(g,x+8,y,64);
poly(g,[x-46,y,x-34,y-48,x,y-82,x+34,y-48,x+46,y],'#7a4a30',2.4);
g.strokeStyle='rgba(20,10,4,.5)';g.lineWidth=1.4;for(const dx of [-24,-10,0,10,24]){g.beginPath();g.moveTo(x+dx*0.4,y-80);g.lineTo(x+dx*1.2,y);g.stroke();}
poly(g,[x-10,y,x-6,y-26,x+6,y-26,x+10,y],'#1f0e06',1.8);
box(g,x-58,y-40,5,40,'#4a301c',1.4);box(g,x+53,y-40,5,40,'#4a301c',1.4);
g.strokeStyle='#8a8a92';g.lineWidth=2.6;g.beginPath();g.moveTo(x-72,y-34);g.lineTo(x-60,y-48);g.moveTo(x-74,y-24);g.lineTo(x-60,y-36);g.stroke();
tri(g,x-64,y-48,x-60,y-58,x-56,y-48,'#cfd4de',1);
g.strokeStyle='#5a3a1e';g.lineWidth=3;g.beginPath();g.moveTo(x+60,y-30);g.lineTo(x+70,y-58);g.stroke();
g.beginPath();g.moveTo(x+70,y-58);g.lineTo(x+80,y-62);g.lineTo(x+78,y-48);g.lineTo(x+68,y-50);g.closePath();P(g,'#a8aeb8',1.4);
skullS(g,x,y-70,6.5);
for(const sd of [-1,1])tri(g,x+sd*6,y-82,x+sd*9,y-96,x+sd*2,y-82,'#efe9d6',1);
for(let i=0;i<6;i++)tri(g,x-40+i*14-4,y-8,x-40+i*14,y-24,x-40+i*14+4,y-8,'#d9ccaa',1);
}
function orcFarm(g,x,y){
shadow(g,x,y,70);
ell(g,x-26,y-6,36,14,'#5a4630',1.8);
for(let i=0;i<5;i++){box(g,x-56+i*6,y-18,2.4,10,'#d9ccaa',0.6);}
for(const sd of [-1,1]){box(g,x-52+sd*0-3,y-44,4,38,'#4a301c',1.4);}
box(g,x-58,y-46,64,4,'#4a301c',1.4);
for(let i=0;i<4;i++){ell(g,x-50+i*14,y-34,4.4,9,'#c46a5a',1.2);box(g,x-51+i*14,y-46,2,6,'#4a301c',0.8);}
poly(g,[x+16,y,x+20,y-34,x+44,y-52,x+68,y-34,x+72,y],'#7a4a30',2.2);
poly(g,[x+36,y,x+38,y-20,x+50,y-20,x+52,y],'#1f0e06',1.6);
skullS(g,x+44,y-44,5);
for(let i=0;i<6;i++)tri(g,x-8+i*14,y+2,x-4+i*14,y-12,x+i*14,y+2,'#d9ccaa',0.8);
}
function orcAltar(g,x,y){
shadow(g,x+6,y,58);
for(let i=0;i<7;i++)skullS(g,x-36+i*12,y-6+((i%2)*-3),5);
box(g,x-34,y-30,68,22,'#3a2a22',2.2);
g.fillStyle='rgba(255,90,60,.45)';g.fillRect(x-26,y-24,52,3);
g.beginPath();g.ellipse(x,y-34,22,8,0,0,7);P(g,'#2a1a14',1.8);
const f=0.8+0.2*Math.sin(T*3);
g.fillStyle='rgba(255,90,40,'+(0.4*f).toFixed(2)+')';g.beginPath();g.arc(x,y-44,28*f,0,7);g.fill();
flame(g,x-8,y-36,1.5,'#ff5a3a','#ffd08a');flame(g,x+7,y-36,1.8,'#ff7a3a','#fff0a0');flame(g,x,y-38,1.4,'#ff9a3a','#ffffc0');
for(const sd of [-1,1]){box(g,x+sd*46-2.5,y-62,5,58,'#4a301c',1.4);skullS(g,x+sd*46,y-66,6);tri(g,x+sd*46-6,y-72,x+sd*46-12,y-90,x+sd*46-2,y-72,'#c4412f',1);tri(g,x+sd*46+6,y-72,x+sd*46+12,y-90,x+sd*46+2,y-72,'#c4412f',1);}
}
function orcTower(g,x,y,ph){
shadow(g,x+6,y,34);
for(const dx of [-16,-5,5,16]){box(g,x+dx-3,y-70,6,70,'#6b4a2e',1.4);}
box(g,x-22,y-72,44,8,'#4a301c',1.8);
box(g,x-18,y-92,36,20,'#5e4230',1.8);
for(let i=0;i<4;i++)tri(g,x-18+i*9,y-92,x-13.5+i*9,y-104,x-9+i*9,y-92,'#d9ccaa',1);
box(g,x-6,y-86,12,10,'#1f0e06',1.2);
box(g,x-10,y-112,20,8,'#2a1a14',1.4);flame(g,x,y-112,1.3,'#ff9a3a','#fff0a0');
for(const sd of [-1,1]){tri(g,x+sd*22,y-72,x+sd*30,y-82,x+sd*22,y-86,'#efe9d6',1);}
skullS(g,x,y-60,5.5);
}
