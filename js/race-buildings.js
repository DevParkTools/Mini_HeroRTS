function skullS(g,x,y,r){
circ(g,x,y,r,'#e6e0c8',1.2);
box(g,x-r*0.5,y+r*0.6,r,r*0.6,'#e6e0c8',1);
g.fillStyle='#1a1424';g.beginPath();g.arc(x-r*0.38,y,r*0.26,0,7);g.arc(x+r*0.38,y,r*0.26,0,7);g.fill();
}
function glowDisc(g,x,y,r,c){
const a=0.28+0.1*Math.sin(T*3+x);
g.fillStyle='rgba('+c+','+a.toFixed(2)+')';g.beginPath();g.arc(x,y,r,0,7);g.fill();
}
function stoneLines(g,x,y,w,h){
g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;
for(let i=1;i*9<h;i++){g.beginPath();g.moveTo(x,y+i*9);g.lineTo(x+w,y+i*9);g.stroke();}
}

function undeadHall(g,x,y){
shadow(g,x+8,y,104);
box(g,x-76,y-28,152,28,'#3a3347',2.4);stoneLines(g,x-76,y-28,152,28);
box(g,x-58,y-56,116,28,'#463d58',2.4);stoneLines(g,x-58,y-56,116,28);
box(g,x-40,y-84,80,28,'#554a6b',2.4);stoneLines(g,x-40,y-84,80,28);
g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x+44,y-27,31,26);g.fillRect(x+30,y-55,27,26);g.fillRect(x+16,y-83,23,26);
g.strokeStyle=OUT;g.lineWidth=6;
for(const sd of [-1,1]){g.beginPath();g.moveTo(x+sd*72,y-28);g.quadraticCurveTo(x+sd*80,y-96,x+sd*30,y-124);g.stroke();}
g.strokeStyle='#e6e0c8';g.lineWidth=3;
for(const sd of [-1,1]){g.beginPath();g.moveTo(x+sd*72,y-28);g.quadraticCurveTo(x+sd*80,y-96,x+sd*30,y-124);g.stroke();}
poly(g,[x-16,y-84,x-6,y-132,x,y-168,x+6,y-132,x+16,y-84],'#2a2438',2.2);
glowDisc(g,x,y-182,22,'150,255,110');
const bb=Math.sin(T*2)*3;
poly(g,[x,y-198+bb,x+8,y-184+bb,x,y-170+bb,x-8,y-184+bb],'#9cff7a',1.6);
g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x-2,y-190+bb,2,6);
g.beginPath();g.moveTo(x-17,y);g.lineTo(x-17,y-22);g.arc(x,y-22,17,Math.PI,0);g.lineTo(x+17,y);g.closePath();P(g,'#0f0b16',2);
const gl=g.createRadialGradient(x,y-12,2,x,y-12,17);gl.addColorStop(0,'rgba(160,255,120,.85)');gl.addColorStop(1,'rgba(80,200,90,0)');
g.fillStyle=gl;g.beginPath();g.arc(x,y-12,17,0,7);g.fill();
for(const sd of [-1,1]){
skullS(g,x+sd*58,y-60,6);skullS(g,x+sd*34,y-4,6);
box(g,x+sd*70-4,y-36,8,8,'#2a2438',1.4);flame(g,x+sd*70,y-36,1.1,'#7dff6a','#e8ffc8');
}
for(let i=0;i<5;i++)skullS(g,x-32+i*16,y-92,0.01+4.2);
}

function undeadRax(g,x,y){
shadow(g,x+8,y,60);
for(let i=-2;i<=2;i++){box(g,x+i*17-2,y-14,4,14,'#2a2438',1);tri(g,x+i*17-3.5,y-14,x+i*17,y-24,x+i*17+3.5,y-14,'#6a6078',1);}
box(g,x-34,y-46,68,46,'#463d58',2.4);stoneLines(g,x-34,y-46,68,46);
g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x+16,y-45,17,44);
poly(g,[x-42,y-46,x-20,y-82,x+20,y-82,x+42,y-46],'#2a2438',2.4);
poly(g,[x-14,y-82,x,y-100,x+14,y-82],'#554a6b',2);
g.strokeStyle='#e6e0c8';g.lineWidth=3;g.beginPath();g.moveTo(x-9,y-70);g.lineTo(x+9,y-54);g.moveTo(x+9,y-70);g.lineTo(x-9,y-54);g.stroke();
g.beginPath();g.moveTo(x-12,y);g.lineTo(x-12,y-22);g.arc(x,y-22,12,Math.PI,0);g.lineTo(x+12,y);g.closePath();P(g,'#0f0b16',2);
glowDisc(g,x,y-12,12,'160,255,120');
box(g,x-60,y-26,12,26,'#6a6078',1.6);g.beginPath();g.arc(x-54,y-26,6,Math.PI,0);P(g,'#6a6078',1.6);
box(g,x+48,y-20,12,20,'#6a6078',1.6);g.beginPath();g.arc(x+54,y-20,6,Math.PI,0);P(g,'#6a6078',1.6);
flame(g,x-34,y-50,0.9,'#7dff6a','#e8ffc8');flame(g,x+34,y-50,0.9,'#7dff6a','#e8ffc8');
}

function undeadFarm(g,x,y){
shadow(g,x,y,70);
ell(g,x,y-6,66,22,'#3a2c3a',2);
for(let r=0;r<4;r++)for(let c=0;c<5-r;c++)skullS(g,x-(4-r)*7+c*14,y-8-r*9,5.2);
box(g,x-5,y-62,10,40,'#2a2438',1.8);tri(g,x-6,y-62,x,y-80,x+6,y-62,'#554a6b',1.6);
glowDisc(g,x,y-68,13,'150,255,110');
for(const sd of [-1,1]){box(g,x+sd*58-2.5,y-30,5,26,'#e6e0c8',1.2);circ(g,x+sd*58,y-32,4,'#e6e0c8',1.2);}
g.strokeStyle='#e6e0c8';g.lineWidth=2.5;g.beginPath();g.moveTo(x-58,y-22);g.lineTo(x-30,y-16);g.moveTo(x+58,y-22);g.lineTo(x+30,y-16);g.stroke();
}

function undeadAltar(g,x,y){
shadow(g,x+6,y,60);
ell(g,x,y-4,60,20,'#3a3347',2.2);
ell(g,x,y-8,44,14,'#2a2438',1.8);
g.strokeStyle='#b07cff';g.lineWidth=1.6;g.beginPath();g.ellipse(x,y-8,32,10,0,0,7);g.stroke();
for(let i=0;i<4;i++){
const a=i*1.5708+0.785,px=x+Math.cos(a)*44,py=y-8+Math.sin(a)*14;
poly(g,[px-6,py,px-3,py-44-(i%2)*10,px+3,py-52-(i%2)*10,px+6,py],'#3a3347',1.8);
g.fillStyle='#b07cff';g.fillRect(px-1,py-30,2,5);g.fillRect(px-1,py-20,2,4);
}
glowDisc(g,x,y-46,26,'176,124,255');
const bb=Math.sin(T*2.4)*3;
skullS(g,x,y-44+bb,9);
flame(g,x,y-56+bb,1.4,'#b07cff','#f0e0ff');
}

function undeadTavern(g,x,y){
shadow(g,x+6,y,58);
box(g,x-40,y-42,80,42,'#4a4458',2.2);stoneLines(g,x-40,y-42,80,42);
g.strokeStyle='#e6e0c8';g.lineWidth=3;
for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(x+i*13,y-42);g.quadraticCurveTo(x+i*13+(i<0?-8:8)*Math.abs(i)/3,y-62,x+i*8,y-80);g.stroke();}
poly(g,[x-48,y-42,x-16,y-76,x+16,y-76,x+48,y-42],'#2a2438',2.2);
g.beginPath();g.moveTo(x-9,y);g.lineTo(x-9,y-20);g.arc(x,y-20,9,Math.PI,0);g.lineTo(x+9,y);g.closePath();P(g,'#0f0b16',1.8);
box(g,x-34,y-34,14,12,'#9cff7a',1.4);box(g,x+20,y-34,14,12,'#9cff7a',1.4);
glowDisc(g,x-27,y-28,14,'150,255,110');glowDisc(g,x+27,y-28,14,'150,255,110');
box(g,x+44,y-60,3,26,'#5a4a3a',1.2);box(g,x+34,y-62,22,3,'#5a4a3a',1.2);skullS(g,x+45,y-48,6);
}

function undeadTower(g,x,y,ph){
shadow(g,x+6,y,30);
poly(g,[x-18,y,x-12,y-70,x-6,y-96,x+6,y-96,x+12,y-70,x+18,y],'#3a3347',2.2);
g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.moveTo(x+4,y);g.lineTo(x+7,y-96);g.lineTo(x+12,y-70);g.lineTo(x+18,y);g.closePath();g.fill();
stoneLines(g,x-16,y-70,32,70);
poly(g,[x-14,y-96,x-8,y-128,x,y-146,x+8,y-128,x+14,y-96],'#2a2438',2);
tri(g,x-14,y-96,x-22,y-112,x-9,y-100,'#e6e0c8',1.2);tri(g,x+14,y-96,x+22,y-112,x+9,y-100,'#e6e0c8',1.2);
glowDisc(g,x,y-116,16,'150,255,110');
const bb=Math.sin(T*3)*2;
circ(g,x,y-116+bb,6,'#9cff7a',1.6);
box(g,x-2.5,y-52,5,10,'#9cff7a',1);
}

function elfCanopy(g,x,y,rx,ry,seed){
const cols=['#2f7a3a','#3f9a4a','#5fc060'];
for(let L=0;L<3;L++){
for(let i=0;i<7;i++){
const a=i*0.9+seed+L*0.7,cx=x+Math.cos(a)*rx*(0.55-L*0.12),cy=y+Math.sin(a)*ry*(0.5-L*0.1)-L*6;
g.beginPath();g.ellipse(cx,cy,rx*0.42-L*4,ry*0.5-L*3,0,0,7);P(g,cols[L],L===0?2:1.2);
}
}
}
function elfLantern(g,x,y,r){
g.strokeStyle='#4a301c';g.lineWidth=1.4;g.beginPath();g.moveTo(x,y-14);g.lineTo(x,y-r);g.stroke();
glowDisc(g,x,y,r*2.2,'200,235,255');
circ(g,x,y,r,'#e9f6ff',1.2);
}
function elfHall(g,x,y){
shadow(g,x+8,y,92);
for(const sd of [-1,1]){
g.beginPath();g.moveTo(x+sd*30,y-20);g.quadraticCurveTo(x+sd*60,y-6,x+sd*84,y+2);g.quadraticCurveTo(x+sd*58,y-2,x+sd*24,y-4);g.closePath();P(g,'#5a3c24',2);
}
g.beginPath();g.moveTo(x-42,y);g.quadraticCurveTo(x-48,y-50,x-26,y-96);g.lineTo(x+26,y-96);g.quadraticCurveTo(x+48,y-50,x+42,y);g.closePath();P(g,'#6b4a2e',2.4);
g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(x+10,y-2);g.quadraticCurveTo(x+34,y-50,x+22,y-94);g.lineTo(x+26,y-96);g.quadraticCurveTo(x+48,y-50,x+42,y);g.closePath();g.fill();
g.strokeStyle='rgba(30,16,6,.45)';g.lineWidth=1.4;
for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*13,y-4);g.quadraticCurveTo(x+i*11+4,y-50,x+i*8,y-92);g.stroke();}
g.beginPath();g.moveTo(x-15,y);g.lineTo(x-15,y-24);g.quadraticCurveTo(x,y-46,x+15,y-24);g.lineTo(x+15,y);g.closePath();P(g,'#2a1608',2);
const gl=g.createRadialGradient(x,y-14,2,x,y-14,18);gl.addColorStop(0,'rgba(255,225,140,.95)');gl.addColorStop(1,'rgba(255,200,90,0)');
g.fillStyle=gl;g.beginPath();g.arc(x,y-14,18,0,7);g.fill();
for(const sd of [-1,1]){const wx=x+sd*26,wy=y-60;ell(g,wx,wy,6,8,'#ffe9a0',1.6);glowDisc(g,wx,wy,12,'255,225,140');}
elfCanopy(g,x,y-116,78,44,0.3);
for(const p of [[-52,-104],[48,-100],[-20,-84],[30,-82]])elfLantern(g,x+p[0],y+p[1]+Math.sin(T*1.6+p[0])*1.5,4);
g.strokeStyle='#2f7a3a';g.lineWidth=2.4;
for(const p of [[-60,-96],[54,-92]]){g.beginPath();g.moveTo(x+p[0],y+p[1]);g.quadraticCurveTo(x+p[0]+5,y+p[1]+22,x+p[0]-2,y+p[1]+40);g.stroke();}
g.fillStyle='rgba(220,255,200,.8)';
for(let i=0;i<5;i++){g.beginPath();g.arc(x+Math.cos(T*0.8+i*1.9)*62,y-70+Math.sin(T*1.1+i*2.3)*34,1.4,0,7);g.fill();}
}

function elfRax(g,x,y){
shadow(g,x+8,y,52);
for(const px of [-26,26]){box(g,x+px-4,y-34,8,34,'#5a3c24',1.6);}
box(g,x-36,y-40,72,6,'#7a5636',1.8);
box(g,x-28,y-72,56,32,'#8a6a40',2);
g.strokeStyle='rgba(40,24,10,.5)';g.lineWidth=1.2;for(let i=1;i<5;i++){g.beginPath();g.moveTo(x-28+i*11.2,y-72);g.lineTo(x-28+i*11.2,y-40);g.stroke();}
const rc=['#2f7a3a','#3f9a4a','#5fc060'];
for(let r=0;r<3;r++)for(let c=0;c<5-r;c++){g.beginPath();g.ellipse(x-28+r*8+c*13+(r?4:0),y-70-r*9,9,7,0,0,7);P(g,rc[r],1.4);}
box(g,x-8,y-62,16,22,'#2a1608',1.6);
box(g,x-6,y-60,5,18,'#3a2410',0.6);
g.strokeStyle='#5a3c24';g.lineWidth=3;g.beginPath();g.moveTo(x-12,y-36);g.lineTo(x-16,y);g.moveTo(x+12,y-36);g.lineTo(x+16,y);g.stroke();
for(let i=0;i<4;i++){g.beginPath();g.moveTo(x-14+i*0.2,y-30+i*8);g.lineTo(x+14,y-30+i*8);g.strokeStyle='#5a3c24';g.lineWidth=2;g.stroke();}
ell(g,x+52,y-30,13,13,'#e8dcb0',1.6);ell(g,x+52,y-30,8,8,'#c04a3a',1.2);ell(g,x+52,y-30,3,3,'#e8dcb0',1);
g.strokeStyle='#e8dcb0';g.lineWidth=2;g.beginPath();g.moveTo(x+52,y-30);g.lineTo(x+38,y-36);g.stroke();
box(g,x+49,y-17,6,17,'#5a3c24',1.4);
elfLantern(g,x-40,y-48,3.6);
}

function elfFarm(g,x,y){
shadow(g,x,y,70);
ell(g,x,y-8,66,22,'#4a7a3a',2);ell(g,x,y-8,48,14,'#5a9a46',1.2);
const fc=['#ffd0e8','#cfe6ff','#fff0a0','#e0c8ff'];
for(let i=0;i<14;i++){const a=i*0.45,fx=x+Math.cos(a)*(34+(i%3)*8),fy=y-8+Math.sin(a)*(10+(i%3)*3);g.strokeStyle='#2f7a3a';g.lineWidth=1.4;g.beginPath();g.moveTo(fx,fy);g.lineTo(fx,fy-9);g.stroke();circ(g,fx,fy-11,3.2,fc[i%4],1);}
box(g,x-5,y-36,10,28,'#6b4a2e',1.6);
g.beginPath();g.ellipse(x,y-42,28,16,0,Math.PI,0);P(g,'#38b0a0',2);
g.fillStyle='#e9f6ff';for(const p of [[-14,-48],[2,-54],[14,-46],[-4,-44]]){g.beginPath();g.arc(x+p[0],y+p[1],3,0,7);g.fill();}
glowDisc(g,x,y-36,22,'180,255,230');
ell(g,x+56,y-24,9,12,'#e8dcb0',1.4);ell(g,x-56,y-24,9,12,'#e8dcb0',1.4);
}

function elfAltar(g,x,y){
shadow(g,x+6,y,56);
ell(g,x,y-6,52,18,'#8a96a0',2.2);
ell(g,x,y-12,40,13,'#6a7680',1.6);
const wg=g.createRadialGradient(x,y-13,2,x,y-13,38);wg.addColorStop(0,'#eafcff');wg.addColorStop(1,'#6ac0e8');
g.beginPath();g.ellipse(x,y-13,34,10,0,0,7);g.fillStyle=wg;g.fill();
g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1;g.beginPath();g.ellipse(x,y-13,16+Math.sin(T*2)*4,5,0,0,7);g.stroke();
for(const sd of [-1,1]){
g.strokeStyle=OUT;g.lineWidth=9;g.beginPath();g.moveTo(x+sd*38,y-8);g.quadraticCurveTo(x+sd*46,y-70,x+sd*6,y-82);g.stroke();
g.strokeStyle='#b8c6d0';g.lineWidth=6;g.stroke();
}
glowDisc(g,x,y-70,22,'200,235,255');
g.beginPath();g.arc(x,y-72,11,0.5,5.8);g.arc(x+5,y-72,9,5.6,0.7,true);g.closePath();P(g,'#fff6c8',1.6);
g.fillStyle='rgba(220,250,255,.9)';
for(let i=0;i<5;i++){g.beginPath();g.arc(x+Math.cos(T*1.1+i*1.7)*26,y-30-((T*18+i*17)%40),1.4,0,7);g.fill();}
}

function elfTavern(g,x,y){
shadow(g,x+6,y,56);
g.beginPath();g.ellipse(x,y-24,36,26,0,0,7);P(g,'#8a6a40',2.2);
g.strokeStyle='rgba(40,24,10,.45)';g.lineWidth=1.2;for(let i=-2;i<=2;i++){g.beginPath();g.ellipse(x,y-24,36-Math.abs(i)*4,26,0,-1.4,1.4);}
g.beginPath();g.ellipse(x,y-52,54,24,0,Math.PI,0);P(g,'#3f9a4a',2.4);
g.beginPath();g.ellipse(x,y-52,54,8,0,0,Math.PI);P(g,'#2f7a3a',1.8);
for(let i=-3;i<=3;i++){g.strokeStyle='rgba(20,60,20,.5)';g.lineWidth=1.2;g.beginPath();g.moveTo(x+i*8,y-52);g.quadraticCurveTo(x+i*13,y-68,x+i*17,y-74);g.stroke();}
g.beginPath();g.moveTo(x-9,y);g.lineTo(x-9,y-18);g.arc(x,y-18,9,Math.PI,0);g.lineTo(x+9,y);g.closePath();P(g,'#2a1608',1.8);
ell(g,x-24,y-28,6,7,'#ffe9a0',1.4);ell(g,x+24,y-28,6,7,'#ffe9a0',1.4);glowDisc(g,x-24,y-28,12,'255,225,140');glowDisc(g,x+24,y-28,12,'255,225,140');
elfLantern(g,x-44,y-44,3.4);elfLantern(g,x+44,y-44,3.4);
for(const sd of [-1,1]){box(g,x+sd*48-5,y-16,10,16,'#7a5636',1.4);box(g,x+sd*48-5,y-11,10,2,'#d8c890',0.8);}
}

function elfTower(g,x,y,ph){
shadow(g,x+6,y,30);
g.beginPath();g.moveTo(x-14,y);g.quadraticCurveTo(x-12,y-50,x-9,y-100);g.lineTo(x+9,y-100);g.quadraticCurveTo(x+12,y-50,x+14,y);g.closePath();P(g,'#6b4a2e',2.2);
g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(x+3,y);g.lineTo(x+4,y-100);g.lineTo(x+9,y-100);g.quadraticCurveTo(x+12,y-50,x+14,y);g.closePath();g.fill();
for(const sd of [-1,1]){g.strokeStyle='#5a3c24';g.lineWidth=3;g.beginPath();g.moveTo(x+sd*14,y-4);g.quadraticCurveTo(x+sd*22,y-8,x+sd*28,y);g.stroke();}
box(g,x-22,y-106,44,8,'#7a5636',1.8);
box(g,x-18,y-124,36,18,'#8a6a40',1.8);
box(g,x-5,y-120,10,12,'#2a1608',1.2);glowDisc(g,x,y-114,10,'255,225,140');
elfCanopy(g,x,y-138,48,26,0.9);
glowDisc(g,x,y-166,12,'200,235,255');
g.beginPath();g.arc(x,y-164,7,0.5,5.8);g.arc(x+3.4,y-164,5.6,5.6,0.7,true);g.closePath();P(g,'#fff6c8',1.4);
}

function orcTavern(g,x,y){
shadow(g,x+6,y,58);
poly(g,[x-46,y,x-34,y-34,x-10,y-70,x+10,y-70,x+34,y-34,x+46,y],'#8a5a3a',2.4);
g.strokeStyle='rgba(30,14,6,.5)';g.lineWidth=1.4;
for(const dx of [-26,-12,0,12,26]){g.beginPath();g.moveTo(x+dx*0.5,y-70);g.lineTo(x+dx*1.4,y);g.stroke();}
poly(g,[x-8,y,x-4,y-26,x+4,y-26,x+8,y],'#2a1208',1.8);
for(const sd of [-1,1]){g.strokeStyle='#d9ccaa';g.lineWidth=3;g.beginPath();g.moveTo(x+sd*6,y-70);g.lineTo(x+sd*20,y-92);g.stroke();}
skullS(g,x,y-78,7);tri(g,x-5,y-84,x-9,y-96,x-2,y-84,'#d9ccaa',1);tri(g,x+5,y-84,x+9,y-96,x+2,y-84,'#d9ccaa',1);
box(g,x+50,y-26,12,26,'#5a3a1e',1.6);box(g,x+50,y-18,12,3,'#c9a24a',1);
for(let i=0;i<3;i++)tri(g,x-44+i*7,y-18,x-40+i*7,y-34,x-36+i*7,y-18,'#d9ccaa',1);
flame(g,x-54,y-6,1,'#ff9a3a','#fff0a0');
}
