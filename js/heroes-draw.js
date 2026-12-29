function spiderS(g,dir,wp,mv,sw,ph){
let dgf=false;if(dir>2){dgf=true;g.save();g.rotate(dir===3?0.5:-0.5);dir=dir===3?0:2;}
const atk=atkOf(sw),bob=mv?-Math.abs(Math.sin(wp))*1.4:Math.sin(T*2+ph)*0.6;
const rise=atk>=0?Math.sin(Math.min(1,atk)*3.14):0;
g.save();g.scale(1.45,1.45);shadow(g,0,0,18);
const dk='#2a2038',lg='#3a2a4a';
for(let side=-1;side<=1;side+=2){
for(let i=0;i<4;i++){
const ph2=wp*1+i*1.6+(side>0?3.14:0),sx=side*(4+i*0.6),f=Math.sin(ph2),front=i===0;
const kx=sx+side*(10+(front?3:0)),ky=-18+bob-(front?rise*8:0)-Math.max(0,f)*3;
const fx=side*(18+i*3-(front?0:0))+f*3,fy=-1-(front?rise*4:0);
g.strokeStyle=OUT;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(sx,-12+bob);g.lineTo(kx,ky);g.lineTo(fx,fy);g.stroke();
g.strokeStyle=lg;g.lineWidth=2.2;g.stroke();
if(dgf)g.restore();
}
}
g.beginPath();g.ellipse(0,-14+bob,10,7.6,0,0,7);P(g,lg,1.6);
g.beginPath();g.ellipse(-1,-24+bob-0,12,10,0,0,7);P(g,dk,1.8);
g.fillStyle='rgba(156,255,122,.85)';g.beginPath();g.ellipse(-1,-24+bob,3,4.6,0,0,7);g.fill();g.fillStyle=dk;g.fillRect(-2.2,-26+bob,1.2,1.6);g.fillRect(0.4,-26+bob,1.2,1.6);
glowDisc(g,-1,-24+bob,16,'150,255,110');
if(dir!==2){
circ(g,0,-10+bob,5.2,lg,1.4);
g.fillStyle='#9cff7a';for(const p of [[-3,-13],[0,-14],[3,-13],[-2,-10.5],[2,-10.5]]){g.fillRect(p[0]-0.8,p[1]+bob-0.8,1.8,1.8);}
tri(g,-3,-6+bob,-2,0+bob,-0.6,-6+bob,'#e8e4cf',0.8);tri(g,3,-6+bob,2,0+bob,0.6,-6+bob,'#e8e4cf',0.8);
}
g.restore();
}
function lichS(g,dir,wp,mv,sw,ph){
let dgf=false;if(dir>2){dgf=true;dir=d3a(g,dir);}
const bob=-10+Math.sin(T*2.2+ph)*2.6+(mv?Math.sin(wp)*0.8:0),back=dir===2,cast=UA&&UA.cs;
g.save();g.scale(1.45,1.45);
g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,2,12,4.5,0,0,7);g.fill();
glowDisc(g,0,bob-12,28,'176,124,255');
const sway=Math.sin(T*2.6+ph)*3;
g.beginPath();g.moveTo(-9,bob-22);g.quadraticCurveTo(-15,bob-4,-8+sway,bob+10);g.lineTo(-3+sway*0.5,bob+5);g.lineTo(1+sway*0.4,bob+13);g.lineTo(5+sway,bob+6);g.lineTo(10+sway,bob+11);g.quadraticCurveTo(15,bob-4,9,bob-22);g.closePath();P(g,'#2a2036',1.8);
g.strokeStyle='rgba(232,228,200,.8)';g.lineWidth=1.3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-5,bob-19+i*3.6);g.lineTo(5,bob-19+i*3.6);g.stroke();}
box(g,-9,bob-22,18,3.4,'#b07cff',1.2);
const armY=cast?bob-32:bob-14;
g.strokeStyle=OUT;g.lineWidth=4.6;g.beginPath();g.moveTo(-7,bob-20);g.lineTo(-13,armY+4);g.stroke();g.strokeStyle='#e8e4cf';g.lineWidth=2.4;g.stroke();
const sx=dir===1?12:14;
g.strokeStyle=OUT;g.lineWidth=4.6;g.beginPath();g.moveTo(7,bob-20);g.lineTo(sx,armY);g.stroke();g.strokeStyle='#e8e4cf';g.lineWidth=2.4;g.stroke();
limb(g,sx,bob+4,sx,bob-30,2.8,'#5a4a38');
glowDisc(g,sx,bob-34,12,'176,124,255');circ(g,sx,bob-34,4.6,'#b07cff',1.2);
for(let i=0;i<3;i++){const q=T*2+i*2.1;g.fillStyle='rgba(176,124,255,.8)';g.beginPath();g.arc(sx+Math.cos(q)*8,bob-34+Math.sin(q)*3.4,1.4,0,7);g.fill();}
circ(g,0,bob-27,7.6,'#e8e4cf',1.7);
if(!back){g.fillStyle='#1a1424';g.beginPath();g.arc(-2.8,bob-27.6,1.9,0,7);g.arc(2.8,bob-27.6,1.9,0,7);g.fill();g.fillStyle='#b07cff';g.fillRect(-3.4,bob-28,1.4,1.4);g.fillRect(2,bob-28,1.4,1.4);box(g,-3.2,bob-23,6.4,2,'#e8e4cf',0.9);}
g.beginPath();g.moveTo(-7,bob-32);g.lineTo(-7,bob-38);g.lineTo(-3.4,bob-34);g.lineTo(0,bob-40);g.lineTo(3.4,bob-34);g.lineTo(7,bob-38);g.lineTo(7,bob-32);g.closePath();P(g,'#f0c850',1.2);
g.restore();
if(dgf)g.restore();
}
function sageS(g,dir,wp,mv,sw,ph){
let dgf=false;if(dir>2){dgf=true;dir=d3a(g,dir);}
const bob=-14+Math.sin(T*2.4+ph)*2.6,back=dir===2,cast=UA&&UA.cs;
g.save();g.scale(1.4,1.4);
g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(0,2,9,3.4,0,0,7);g.fill();
glowDisc(g,0,bob-12,28,'180,230,255');
g.beginPath();g.moveTo(-8,bob-22);g.quadraticCurveTo(-14,bob-4,-5,bob+10);g.lineTo(0,bob+4);g.lineTo(5,bob+10);g.quadraticCurveTo(14,bob-4,8,bob-22);g.closePath();P(g,'#1f2a5a',1.8);
g.fillStyle='rgba(255,246,200,.95)';for(let i=0;i<7;i++){g.beginPath();g.arc(-5+((i*7)%11),bob-18+i*3.2,0.9+(i%2)*0.4,0,7);g.fill();}
const armY=cast?bob-32:bob-15;
g.strokeStyle=OUT;g.lineWidth=4.4;g.beginPath();g.moveTo(-6,bob-20);g.lineTo(-12,armY+3);g.moveTo(6,bob-20);g.lineTo(12,armY);g.stroke();g.strokeStyle='#cfd8f0';g.lineWidth=2.2;g.stroke();
g.save();g.translate(12,armY-6);g.rotate(0.15);
limb(g,0,10,0,-8,2.4,'#8a5a30');
g.beginPath();g.arc(0,-13,6,0.6,5.7);g.arc(2.6,-13,4.8,5.5,0.8,true);g.closePath();P(g,'#fff6c8',1.2);
g.restore();
glowDisc(g,12,armY-19,12,'255,246,200');
for(let i=0;i<4;i++){const q=T*1.8+i*1.57;g.fillStyle='rgba(255,246,200,.9)';g.beginPath();g.arc(Math.cos(q)*15,bob-14+Math.sin(q)*5,1.3,0,7);g.fill();}
g.beginPath();g.arc(0,bob-25,8.4,Math.PI,0);g.lineTo(8.4,bob-18);g.lineTo(-8.4,bob-18);g.closePath();P(g,'#2a3a7a',1.6);
circ(g,0,bob-23,5.4,'#f0d3b0',1.3);
if(!back){g.fillStyle='#7ad4ff';g.fillRect(-3.4,bob-23.4,2,1.8);g.fillRect(1.6,bob-23.4,2,1.8);tri(g,-5,bob-24,-9,bob-26,-5,bob-21,'#f0d3b0',0.8);tri(g,5,bob-24,9,bob-26,5,bob-21,'#f0d3b0',0.8);}
g.beginPath();g.arc(0,bob-32,3.6,0.6,5.7);g.arc(1.6,bob-32,2.8,5.5,0.8,true);g.closePath();P(g,'#fff6c8',1);
g.restore();
if(dgf)g.restore();
}
function mageS(g,dir,wp,mv,sw,ph){
let dgf=false;if(dir>2){dgf=true;dir=d3a(g,dir);}
const bob=-9+Math.sin(T*2.4+ph)*2.2+(mv?Math.sin(wp)*0.6:0),back=dir===2,cast=UA&&UA.cs;
g.save();g.scale(1.38,1.38);
g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(0,2,9,3.4,0,0,7);g.fill();
glowDisc(g,0,bob-14,28,'255,236,150');
g.beginPath();g.moveTo(-8,bob-22);g.quadraticCurveTo(-14,bob-4,-7,bob+8);g.lineTo(-2,bob+3);g.lineTo(2,bob+9);g.lineTo(7,bob+8);g.quadraticCurveTo(14,bob-4,8,bob-22);g.closePath();P(g,'#e8e4d0',1.8);
g.fillStyle='#3a5ab0';g.fillRect(-9,bob-12,18,3);g.fillStyle='#f0c850';g.fillRect(-9,bob-12,18,1);
if(!back){g.fillStyle='#3a5ab0';g.fillRect(-1.5,bob-22,3,12);}
const armY=cast?bob-32:bob-15;
g.strokeStyle=OUT;g.lineWidth=4.4;g.beginPath();g.moveTo(-6,bob-20);g.lineTo(-11,armY+4);g.moveTo(6,bob-20);g.lineTo(12,armY);g.stroke();g.strokeStyle='#e8e4d0';g.lineWidth=2.2;g.stroke();
limb(g,12,bob+6,12,bob-28,2.6,'#7a5230');
glowDisc(g,12,bob-31,12,'255,226,120');circ(g,12,bob-31,3.8,'#fff0a0',1.2);
for(let i=0;i<3;i++){const q=T*1.7+i*2.09;const ox=Math.cos(q)*14,oy=bob-14+Math.sin(q)*4;glowDisc(g,ox,oy,7,'255,226,120');circ(g,ox,oy,2.2,'#fff0a0',0.8);}
circ(g,0,bob-23,5.6,'#f0d3b0',1.3);
if(!back){g.fillStyle='#3a4a6a';g.fillRect(-2.8,bob-23.6,1.8,1.6);g.fillRect(1.2,bob-23.6,1.8,1.6);g.beginPath();g.moveTo(-5,bob-21);g.quadraticCurveTo(0,bob-9,5,bob-21);g.quadraticCurveTo(0,bob-17,-5,bob-21);g.closePath();P(g,'#f4f4f4',1.1);}
else{g.beginPath();g.moveTo(-5,bob-22);g.quadraticCurveTo(0,bob-10,5,bob-22);g.closePath();P(g,'#f4f4f4',1.1);}
g.beginPath();g.ellipse(0,bob-26,10,2.6,0,0,7);P(g,'#3a5ab0',1.4);
g.beginPath();g.moveTo(-6,bob-26);g.lineTo(0,bob-44);g.lineTo(6,bob-26);g.closePath();P(g,'#3a5ab0',1.5);
g.fillStyle='#f0c850';g.fillRect(-6,bob-29,12,2);
circ(g,0,bob-37,1.6,'#fff0a0',0.6);
g.restore();
if(dgf)g.restore();
}
function heroRace(g,r,ht,a,ph){
if(r===0){
if(ht===0){glowDisc(g,0,-30,30,'255,240,170');quadS(g,a.dir,a.wp,a.mv,a.sw,ph,{sc:1.5,col:'#f4f2ec',dk:'#c8c4b8',hi:'rgba(0,0,0,.07)',eye:'#3a2a1a',long:1,tailUp:0,rider:figSpec('hero',0),hoof:'#7a6a50'});return true;}
if(ht===2){mageS(g,a.dir,a.wp,a.mv,a.sw,ph);return true;}
}else if(r===1){
if(ht===1){abomS(g,a.dir,a.wp,a.mv,a.sw,ph,{sk:'#6f9a4a',dk:'#4a6a32',sc:1.45,club:1,tusk:1});return true;}
if(ht===2){quadS(g,a.dir,a.wp,a.mv,a.sw,ph,{sc:1.45,col:'#6a4a3a',dk:'#3e2a22',hi:'rgba(255,255,255,.12)',eye:'#ff5a3a',snout:1,fang:1,tailUp:0,rider:figSpecH('hero',1,2),hoof:'#2a1a12'});return true;}
}else if(r===2){
if(ht===0){lichS(g,a.dir,a.wp,a.mv,a.sw,ph);return true;}
if(ht===1){quadS(g,a.dir,a.wp,a.mv,a.sw,ph,{sc:1.5,col:'#d8d4bc',dk:'#8a866e',hi:'rgba(0,0,0,.12)',eye:'#9cff7a',long:1,tailUp:1,rider:figSpecH('hero',2,1),hoof:'#3a3347'});return true;}
if(ht===2){spiderS(g,a.dir,a.wp,a.mv,a.sw,ph);return true;}
}else if(r===3){
if(ht===0){quadS(g,a.dir,a.wp,a.mv,a.sw,ph,{sc:1.5,col:'#3a3a4a',dk:'#22222e',hi:'rgba(180,255,230,.18)',eye:'#7affd8',snout:1,fang:1,tailUp:0,rider:figSpec('hero',3),hoof:'#1a1a22'});return true;}
if(ht===1){treantS(g,a.dir,a.wp,a.mv,a.sw,ph,1);return true;}
if(ht===2){sageS(g,a.dir,a.wp,a.mv,a.sw,ph);return true;}
}
return false;
}
