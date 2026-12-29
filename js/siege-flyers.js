function wheelS(g,x,y,r,kind,wp){
if(kind==='bone'){
g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.strokeStyle='#e6e0c8';g.lineWidth=2.6;g.stroke();
g.lineWidth=1.8;for(let i=0;i<4;i++){const a=wp*1.2+i*1.57;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.stroke();}
circ(g,x,y,2.4,'#9cff7a',1);return;
}
if(kind==='log'){
circ(g,x,y,r,'#8a6a40',1.8);g.strokeStyle='rgba(60,36,14,.6)';g.lineWidth=1.2;g.beginPath();g.arc(x,y,r*0.6,0,7);g.stroke();g.beginPath();g.arc(x,y,r*0.3,0,7);g.stroke();
return;
}
circ(g,x,y,r,'#4a3320',1.8);
g.strokeStyle='#8a6a40';g.lineWidth=1.6;for(let i=0;i<4;i++){const a=wp*1.2+i*1.57;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*0.85,y+Math.sin(a)*r*0.85);g.stroke();}
if(kind==='spike'){for(let i=0;i<8;i++){const a=wp*1.2+i*0.785;tri(g,x+Math.cos(a-0.2)*r,y+Math.sin(a-0.2)*r,x+Math.cos(a)*(r+5),y+Math.sin(a)*(r+5),x+Math.cos(a+0.2)*r,y+Math.sin(a+0.2)*r,'#cfd4de',0.8);}}
}

function siegeRace(g,r,dir,wp,mv,sw){
const fire=sw>0?1-sw/0.25:0;
g.save();g.scale(1.08,1.08);
shadow(g,0,0,20);
const kind=r===1?'spike':(r===2?'bone':'log');
if(dir===1){
if(r===1){
const rm=Math.sin(Math.min(1,fire*1.4)*3.14)*10;
box(g,-22,-16,44,10,'#5a3a22',1.8);
g.strokeStyle='#8a8a92';g.lineWidth=2.4;g.beginPath();g.moveTo(-10,-16);g.lineTo(-10,-6);g.moveTo(8,-16);g.lineTo(8,-6);g.stroke();
wheelS(g,-14,-4,8,kind,wp);wheelS(g,14,-4,8,kind,wp);
box(g,-18,-34,36,4,'#4a3320',1.4);box(g,-16,-34,3,18,'#4a3320',1.2);box(g,13,-34,3,18,'#4a3320',1.2);
g.save();g.translate(rm,0);
limb(g,-26,-26,16,-26,8,'#7a5230');
poly(g,[16,-33,28,-30,30,-26,28,-22,16,-19],'#8a8a92',1.8);
tri(g,28,-30,38,-26,28,-22,'#cfd4de',1.4);
skullS(g,20,-26,3.6);
g.restore();
g.strokeStyle='#c4412f';g.lineWidth=2;g.beginPath();g.moveTo(-18,-34);g.lineTo(-18,-50);g.stroke();
tri(g,-18,-50,-6,-46,-18,-42,'#c4412f',1.2);
}else if(r===2){
box(g,-22,-14,44,8,'#3a3347',1.8);
wheelS(g,-13,-5,8,kind,wp);wheelS(g,13,-5,8,kind,wp);
g.strokeStyle=OUT;g.lineWidth=5;for(const dx of [-12,12]){g.beginPath();g.moveTo(dx,-14);g.quadraticCurveTo(dx+(dx<0?-6:6),-30,0,-38);g.stroke();}
g.strokeStyle='#e6e0c8';g.lineWidth=2.6;for(const dx of [-12,12]){g.beginPath();g.moveTo(dx,-14);g.quadraticCurveTo(dx+(dx<0?-6:6),-30,0,-38);g.stroke();}
const arm=-0.75+fire*2.0;
g.save();g.translate(0,-36);g.rotate(arm);
limb(g,-8,0,26,0,3.6,'#e6e0c8');
for(let i=0;i<4;i++)limb(g,-4+i*6,0,-4+i*6,3,1.4,'#e6e0c8');
skullS(g,29,0,5.4);
if(fire<0.5)glowDisc(g,29,-6,9,'150,255,110');
g.restore();
skullS(g,-24,-12,5);
flame(g,0,-38,1.1,'#7dff6a','#e8ffc8');
}else{
box(g,-22,-12,44,6,'#7a5636',1.8);
wheelS(g,-13,-5,8,kind,wp);wheelS(g,13,-5,8,kind,wp);
const ar=-0.9+fire*2.1;
g.strokeStyle=OUT;g.lineWidth=7;g.beginPath();g.moveTo(-16,-8);g.quadraticCurveTo(-10,-34,2,-44);g.stroke();g.strokeStyle='#6b4a2e';g.lineWidth=4.4;g.stroke();
g.strokeStyle=OUT;g.lineWidth=7;g.beginPath();g.moveTo(16,-8);g.quadraticCurveTo(10,-30,2,-40);g.stroke();g.strokeStyle='#6b4a2e';g.lineWidth=4.4;g.stroke();
g.save();g.translate(2,-42);g.rotate(ar);
limb(g,-8,0,24,0,3,'#8a6a40');
circ(g,27,0,6.4,'#ffe9a0',1.4);glowDisc(g,27,0,11,'255,230,150');
g.restore();
for(let i=0;i<4;i++){g.beginPath();g.ellipse(-16+i*4,-36-i*2,5,3,-0.6,0,7);P(g,'#5fc060',1);}
}
}else{
const ext=dir===0?1:-1,ar=-0.7+fire*1.9;
if(r===1){
box(g,-18,-14,36,9,'#5a3a22',1.8);
wheelS(g,-16,-4,8,kind,wp);wheelS(g,16,-4,8,kind,wp);
const rm=Math.sin(Math.min(1,fire*1.4)*3.14)*6;
if(dir===0){circ(g,0,-26+rm*0.4,10,'#7a5230',1.8);circ(g,0,-26+rm*0.4,6.5,'#8a8a92',1.6);for(let i=0;i<6;i++){const a=i*1.05;tri(g,Math.cos(a-0.25)*6.5,-26+Math.sin(a-0.25)*6.5,Math.cos(a)*13,-26+Math.sin(a)*13,Math.cos(a+0.25)*6.5,-26+Math.sin(a+0.25)*6.5,'#cfd4de',0.8);}skullS(g,0,-26,3.2);}
else{box(g,-9,-40,18,26,'#7a5230',1.6);g.strokeStyle='#c4412f';g.lineWidth=2;g.beginPath();g.moveTo(0,-40);g.lineTo(0,-56);g.stroke();tri(g,0,-56,10,-52,0,-48,'#c4412f',1.2);}
}else if(r===2){
box(g,-16,-14,32,8,'#3a3347',1.8);
wheelS(g,-15,-5,8,kind,wp);wheelS(g,15,-5,8,kind,wp);
g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();g.moveTo(-12,-14);g.quadraticCurveTo(-14,-40,0,-48);g.quadraticCurveTo(14,-40,12,-14);g.stroke();
g.strokeStyle='#e6e0c8';g.lineWidth=2.6;g.stroke();
g.save();g.translate(0,-38);g.scale(1,0.5+0.5*Math.cos(ar));limb(g,0,0,0,ext*20,3.4,'#e6e0c8');skullS(g,0,ext*22,5);g.restore();
if(dir===0)skullS(g,0,-10,5);
glowDisc(g,0,-46,10,'150,255,110');
}else{
box(g,-16,-12,32,6,'#7a5636',1.8);
wheelS(g,-15,-5,8,kind,wp);wheelS(g,15,-5,8,kind,wp);
for(const sd of [-1,1]){g.strokeStyle=OUT;g.lineWidth=7;g.beginPath();g.moveTo(sd*12,-8);g.quadraticCurveTo(sd*18,-34,sd*6,-48);g.stroke();g.strokeStyle='#6b4a2e';g.lineWidth=4.4;g.stroke();}
g.save();g.translate(0,-30);g.scale(1,0.5+0.5*Math.cos(ar));limb(g,0,0,0,ext*20,3,'#8a6a40');circ(g,0,ext*22,6,'#ffe9a0',1.4);g.restore();
for(let i=0;i<3;i++){g.beginPath();g.ellipse(-10+i*10,-46-(i%2)*3,5,3,0,0,7);P(g,'#5fc060',1);}
}
}
g.restore();
}

function flyerSide(g,r,dir,ph){
const fa=UA||{};
const fl=Math.sin(T*(fa.mv?14:9)+(ph||0))*(fa.sw>0?1.5:1);
g.save();g.translate(0,-16);
if(dir>2)g.transform(1,dir===3?0.18:-0.18,0,1,0,0);
const wing=(sx,sy,k,col,al)=>{g.save();g.translate(sx,sy);g.scale(k,k*0.72);g.globalAlpha=al;g.beginPath();g.moveTo(5,-2);g.lineTo(-5,-19-fl*14);g.lineTo(-16,-13-fl*12);g.lineTo(-23,-15-fl*12);g.lineTo(-17,-4-fl*5);g.lineTo(-9,0);g.closePath();P(g,col,1.4);g.restore();};
if(r===1){
wing(3,-2,0.8,'#4a1c1c',0.9);
limb(g,-8,2,-20,7,2.2,'#4a2a22');tri(g,-20,7,-25,3,-24,11,'#6a2a2a',0.8);
g.beginPath();g.ellipse(0,1,10,6.5,-0.1,0,7);P(g,'#4a2a22',1.5);
wing(0,-2,1,'#6a2a2a',1);
circ(g,10,-3,5.4,'#5a3228',1.6);
tri(g,7,-7,5,-15,11,-8,'#5a3228',1.1);tri(g,11,-7,13,-14,15,-6,'#5a3228',1.1);
tri(g,13,0,20,1,13,3,'#5a3228',1.1);tri(g,14,2,15,5.5,16.4,2,'#f3eedd',0.6);
g.fillStyle='#ff5a3a';g.fillRect(11.4,-5,2.2,2.2);
}else if(r===2){
glowDisc(g,0,0,26,'150,255,110');
wing(3,-2,0.8,'rgba(90,50,150,.6)',0.8);
g.strokeStyle=OUT;g.lineWidth=4.4;g.beginPath();g.moveTo(-6,2);g.quadraticCurveTo(-18,10,-26,6);g.stroke();g.strokeStyle='#e6e0c8';g.lineWidth=2.2;g.stroke();
tri(g,-26,6,-32,1,-30,11,'#9cff7a',0.8);
g.beginPath();g.ellipse(0,1,11,5.6,0,0,7);P(g,'#3a3347',1.5);
g.strokeStyle='#e6e0c8';g.lineWidth=1.4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-5+i*4,-3);g.quadraticCurveTo(-3+i*4,2,-5+i*4,6);g.stroke();}
wing(0,-2,1,'rgba(120,70,190,.55)',1);
g.strokeStyle=OUT;g.lineWidth=4.4;g.beginPath();g.moveTo(7,-1);g.quadraticCurveTo(12,-4,13,-8);g.stroke();g.strokeStyle='#e6e0c8';g.lineWidth=2.2;g.stroke();
skullS(g,14,-9,6);tri(g,17,-8,25,-6,17,-3,'#d8d4bc',1);
g.fillStyle='#9cff7a';g.fillRect(14.4,-11,2.2,2.2);
}else if(r===3){
wing(3,-2,0.8,'#a8c6a0',0.95);
tri(g,-9,2,-22,-2,-22,8,'#2f7a3a',1);tri(g,-9,2,-20,3,-17,10,'#38b0a0',1);
g.beginPath();g.ellipse(0,3,11,8,-0.15,0,7);P(g,'#e8e0c8',1.5);
g.strokeStyle='rgba(120,100,70,.55)';g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.arc(-2+i*4,4,4,3.3,5.8);g.stroke();}
wing(0,-2,1,'#cfe6c8',1);
circ(g,8,-5,7.4,'#f3ecd4',1.6);
tri(g,4,-10,3,-17,9,-11,'#d8cca4',1);tri(g,10,-11,13,-17,13,-9,'#d8cca4',1);
circ(g,10.5,-6,3.2,'#ffe066',1);circ(g,11.2,-6,1.2,'#111',0);
tri(g,14,-5,19,-3,14,-1,'#d8a040',0.8);
circ(g,-1,-9,3.6,'#e5bd94',1.2);g.beginPath();g.arc(-1,-10,4.2,Math.PI,0);P(g,'#2a5a36',1.1);
}else{
const col=RACES[r]?RACES[r].col:'#c9c9c9';
wing(3,-2,0.8,'#2a2d34',0.9);
tri(g,-9,2,-22,-3,-22,8,'#3a3d46',1);
g.beginPath();g.ellipse(0,2,12,7,-0.1,0,7);P(g,'#7a5a3a',1.5);
tri(g,-4,5,-6,13,0,8,'#a07a4a',1);tri(g,3,5,2,13,8,8,'#a07a4a',1);
wing(0,-2,1,'#3a3d46',1);
tri(g,-4,-1,-9,-9-fl*8,0,-3,col,0.8);
circ(g,11,-3,5.6,'#a07a4a',1.5);
tri(g,14.5,-4,22,-1,14.5,1,'#f2c14e',1);
circ(g,12.4,-4.4,1.3,'#111',0);
}
g.restore();
}
function flyerBack(g,r){
if(r===1){circ(g,0,-10,7,'#5a3228',1.6);tri(g,-6,-14,-9,-24,-2,-16,'#5a3228',1.2);tri(g,6,-14,9,-24,2,-16,'#5a3228',1.2);}
else if(r===2){circ(g,0,-12,7,'#d8d4bc',1.6);}
else if(r===3){circ(g,0,-10,8,'#f3ecd4',1.6);tri(g,-7,-14,-9,-22,-3,-16,'#d8cca4',1);tri(g,7,-14,9,-22,3,-16,'#d8cca4',1);}
else circ(g,0,-12,6,'#a07a4a',1.5);
}

function flyerRace(g,r,ph,dir){
if(dir===1||dir>2){flyerSide(g,r,dir,ph);return;}
const fa=UA||{};
const fl=Math.sin(T*(fa.mv?14:9)+(ph||0))*(fa.sw>0?1.5:1);
g.save();g.translate(0,-16);
if(r===1){
g.beginPath();g.moveTo(-3,-2);g.quadraticCurveTo(-18,-20-fl*12,-34,-10-fl*14);g.lineTo(-27,-6-fl*8);g.lineTo(-25,4);g.lineTo(-17,0);g.lineTo(-12,8);g.lineTo(-5,4);g.closePath();P(g,'#6a2a2a',1.6);
g.beginPath();g.moveTo(3,-2);g.quadraticCurveTo(18,-20-fl*12,34,-10-fl*14);g.lineTo(27,-6-fl*8);g.lineTo(25,4);g.lineTo(17,0);g.lineTo(12,8);g.lineTo(5,4);g.closePath();P(g,'#6a2a2a',1.6);
g.strokeStyle='#3a1414';g.lineWidth=1.2;for(const sd of [-1,1]){g.beginPath();g.moveTo(sd*3,-2);g.lineTo(sd*34,-10-fl*14);g.moveTo(sd*3,-2);g.lineTo(sd*25,4);g.moveTo(sd*3,-2);g.lineTo(sd*12,8);g.stroke();}
g.beginPath();g.ellipse(0,3,8,11,0,0,7);P(g,'#4a2a22',1.5);
circ(g,0,-10,7,'#5a3228',1.6);
tri(g,-6,-14,-9,-24,-2,-16,'#5a3228',1.2);tri(g,6,-14,9,-24,2,-16,'#5a3228',1.2);
g.fillStyle='#ff5a3a';g.fillRect(-4,-11,2.4,2.4);g.fillRect(1.6,-11,2.4,2.4);
tri(g,-2.4,-5,-1,-2,-0.4,-5,'#f3eedd',0.6);tri(g,2.4,-5,1,-2,0.4,-5,'#f3eedd',0.6);
box(g,-3,-8,6,7,'#7a3b2a',1.2);circ(g,0,-12,3.2,'#719d51',1);
}else if(r===2){
glowDisc(g,0,0,26,'150,255,110');
g.strokeStyle=OUT;g.lineWidth=4.6;for(const sd of [-1,1]){g.beginPath();g.moveTo(sd*4,-2);g.quadraticCurveTo(sd*20,-18-fl*12,sd*34,-8-fl*14);g.stroke();g.moveTo(sd*4,-2);g.lineTo(sd*30,4-fl*4);g.moveTo(sd*4,-2);g.lineTo(sd*22,10);g.stroke();}
g.strokeStyle='#e6e0c8';g.lineWidth=2.4;for(const sd of [-1,1]){g.beginPath();g.moveTo(sd*4,-2);g.quadraticCurveTo(sd*20,-18-fl*12,sd*34,-8-fl*14);g.stroke();g.moveTo(sd*4,-2);g.lineTo(sd*30,4-fl*4);g.moveTo(sd*4,-2);g.lineTo(sd*22,10);g.stroke();}
for(const sd of [-1,1]){g.beginPath();g.moveTo(sd*4,-2);g.quadraticCurveTo(sd*20,-18-fl*12,sd*34,-8-fl*14);g.lineTo(sd*30,4-fl*4);g.lineTo(sd*22,10);g.closePath();g.fillStyle='rgba(120,70,190,.35)';g.fill();}
box(g,-5,-4,10,18,'#3a3347',1.4);
g.strokeStyle='#e6e0c8';g.lineWidth=1.6;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-5,i*5);g.lineTo(5,i*5);g.stroke();}
skullS(g,0,-12,7);
g.fillStyle='#9cff7a';g.fillRect(-4.2,-13,2.4,2.4);g.fillRect(1.8,-13,2.4,2.4);
g.strokeStyle='#e6e0c8';g.lineWidth=2.2;g.beginPath();g.moveTo(0,14);g.quadraticCurveTo(-4+fl*3,20,0,26);g.stroke();
tri(g,-3,26,0,32,3,26,'#9cff7a',0.8);
}else{
g.beginPath();g.ellipse(-16,-6-fl*6,19,7,-0.35-fl*0.3,0,7);P(g,'#cfe6c8',1.4);g.beginPath();g.ellipse(16,-6-fl*6,19,7,0.35+fl*0.3,0,7);P(g,'#cfe6c8',1.4);
for(const sd of [-1,1])for(let i=0;i<4;i++){tri(g,sd*(10+i*7),-6-fl*5-i*0.8,sd*(14+i*7),-1-fl*4,sd*(18+i*7),-6-fl*5-i*0.8,i%2?'#38b0a0':'#2f7a3a',0.8);}
g.beginPath();g.ellipse(0,4,9,12,0,0,7);P(g,'#e8e0c8',1.5);
g.strokeStyle='rgba(120,100,70,.55)';g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.arc(0,2+i*4,5,0.3,2.8);g.stroke();}
circ(g,0,-10,8,'#f3ecd4',1.6);
tri(g,-7,-14,-9,-22,-3,-16,'#d8cca4',1);tri(g,7,-14,9,-22,3,-16,'#d8cca4',1);
circ(g,-3.2,-10,3.2,'#ffe066',1);circ(g,3.2,-10,3.2,'#ffe066',1);circ(g,-3.2,-10,1.2,'#111',0);circ(g,3.2,-10,1.2,'#111',0);
tri(g,-1.6,-8,1.6,-8,0,-4,'#d8a040',0.8);
circ(g,0,-20,4,'#e5bd94',1.2);g.beginPath();g.arc(0,-21,4.6,Math.PI,0);P(g,'#2a5a36',1.1);
}
if(dir===2)flyerBack(g,r);
g.restore();
}

function raceDeco(g,sp,dir){
const rc=sp.rc,bw=sp.bw;
if(rc===undefined||rc<0||sp.kk==='merc'||sp.kk==='ogre'||sp.kk==='creep')return;
const back=dir===2,rob=sp.robe;
if(rc===0){
if(!rob&&sp.kk!=='worker'&&dir===0){box(g,-1,-22,2,10,'#f0c850',0.6);box(g,-3.5,-19,7,2,'#f0c850',0.6);}
}else if(rc===1){
if(dir===0||back){tri(g,-bw/2-5,-23,-bw/2-3,-34,-bw/2+1,-24,'#d9ccaa',1);tri(g,bw/2+5,-23,bw/2+3,-34,bw/2-1,-24,'#d9ccaa',1);}
else tri(g,-2,-24,0,-35,3,-24,'#d9ccaa',1);
if(!rob&&dir!==2)skullS(g,dir===1?2:0,-12,2.6);
if(dir===0){g.fillStyle='#c4412f';g.fillRect(-5.4,-34,1.4,4.4);g.fillRect(4,-34,1.4,4.4);}
}else if(rc===2){
if(!rob){
g.strokeStyle='rgba(232,228,200,.95)';g.lineWidth=1.3;
if(dir===1){for(let i=0;i<3;i++){g.beginPath();g.moveTo(-bw*0.28,-22+i*3.6);g.quadraticCurveTo(0,-20+i*3.6,bw*0.28,-22+i*3.6);g.stroke();}}
else if(!back){for(let i=0;i<3;i++){g.beginPath();g.moveTo(-bw*0.34,-22+i*3.6);g.lineTo(bw*0.34,-22+i*3.6);g.stroke();}g.beginPath();g.moveTo(0,-23);g.lineTo(0,-11);g.stroke();}
for(let i=0;i<3;i++)tri(g,-bw*0.32+i*bw*0.22,-10,-bw*0.32+i*bw*0.22+3,-3,-bw*0.32+i*bw*0.22+6,-10,'#2a2238',0.9);
}else{
g.fillStyle='rgba(160,255,120,.9)';g.beginPath();g.arc(0,-16,1.6,0,7);g.fill();
}
}else if(rc===3){
if(dir===0){ell(g,-bw/2-1,-24,4.6,3,'#5fc060',1);ell(g,bw/2+1,-24,4.6,3,'#5fc060',1);
tri(g,-7,-33,-9,-22,-5,-30,'#e8e0b0',0.8);tri(g,7,-33,9,-22,5,-30,'#e8e0b0',0.8);}
else if(dir===1){limb(g,-5,-33,-10,-23,3,'#e8e0b0');ell(g,1,-24,4.4,3,'#5fc060',1);}
else{ell(g,0,-31,7,8,'#e8e0b0',1.2);ell(g,-bw/2-1,-24,4.6,3,'#5fc060',1);ell(g,bw/2+1,-24,4.6,3,'#5fc060',1);}
if(!rob){for(let i=0;i<3;i++)tri(g,-bw*0.32+i*bw*0.22,-11,-bw*0.32+i*bw*0.22+3,-3,-bw*0.32+i*bw*0.22+6,-11,'#5fc060',0.9);}
if(dir===0&&!rob){g.beginPath();g.arc(0,-18,3,0.6,5.7);g.arc(1.4,-18,2.4,5.5,0.8,true);g.closePath();g.fillStyle='#fff6c8';g.fill();}
}
}
