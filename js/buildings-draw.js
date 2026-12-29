function bldS(g,x,y,w,h,wall,roof,flag,ph){
shadow(g,x+10,y+3,w*0.7);
box(g,x-w/2,y-h,w,h,wall,2.5);
wallBricks(g,x-w/2,y-h,w,h);
g.fillStyle='rgba(0,0,0,.26)';g.fillRect(x+w/2-w*0.2,y-h+1,w*0.2-1,h-2);
const top=y-h-h*0.8;
poly(g,[x-w/2-10,y-h,x-w*0.3,top,x+w*0.3,top,x+w/2+10,y-h],roof,2.5);
g.fillStyle='rgba(0,0,0,.3)';
g.beginPath();g.moveTo(x+w*0.3,top);g.lineTo(x+w/2+10,y-h);g.lineTo(x+w*0.05,y-h);g.lineTo(x+w*0.05,top);g.closePath();g.fill();
g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1.2;
for(let i=1;i<4;i++){
const yy=top+(y-h-top)*i/4;
const inset=w*0.3-(w*0.3+w/2+10-w*0.3)*0;
g.beginPath();g.moveTo(x-w*0.3-(w/2+10-w*0.3)*i/4,yy);g.lineTo(x+w*0.3+(w/2+10-w*0.3)*i/4,yy);g.stroke();
}
g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=2;
g.beginPath();g.moveTo(x-w*0.3,top+1);g.lineTo(x+w*0.3,top+1);g.stroke();
g.beginPath();g.moveTo(x-w*0.14,y);g.lineTo(x-w*0.14,y-h*0.36);g.arc(x,y-h*0.36,w*0.14,Math.PI,0);g.lineTo(x+w*0.14,y);g.closePath();
P(g,'#2a170b',2);
g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=1;
g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h*0.5);g.stroke();
box(g,x-w*0.39,y-h*0.72,w*0.1,h*0.22,'#ffd66b',1.5);
box(g,x+w*0.24,y-h*0.72,w*0.1,h*0.22,'#ffd66b',1.5);
flagDraw(g,x,top,flag,ph);
}

function hallS(g,x,y){
towerS(g,x-74,y-2,32,66,'#aeb0bd','#2f5db8','#3a6fd8',0.5,false);
towerS(g,x+74,y-2,32,66,'#aeb0bd','#2f5db8','#3a6fd8',1.4,false);
bldS(g,x,y,112,68,'#c0c2ce','#2f5db8','#3a6fd8',0);
poly(g,[x-34,y-60,x-20,y-60,x-20,y-34,x-27,y-41,x-34,y-34],'#3a6fd8',1.5);
poly(g,[x+20,y-60,x+34,y-60,x+34,y-34,x+27,y-41,x+20,y-34],'#3a6fd8',1.5);
circ(g,x,y-50,6,'#f5c542',1.5);
}

function raxS(g,x,y){
bldS(g,x,y,82,48,'#a6a5b3','#2a4fa8','#3a6fd8',1.3);
g.strokeStyle=OUT;g.lineWidth=5;
g.beginPath();g.moveTo(x-10,y-38);g.lineTo(x+10,y-18);g.moveTo(x+10,y-38);g.lineTo(x-10,y-18);g.stroke();
g.strokeStyle='#e8eaf4';g.lineWidth=3;g.stroke();
circ(g,x+58,y-12,9,'#2a4fa8',1.8);circ(g,x+58,y-12,3.5,'#f0c850',1);
circ(g,x+58,y-28,9,'#2a4fa8',1.8);circ(g,x+58,y-28,3.5,'#f0c850',1);
}

function farmS(g,x,y){
box(g,x-80,y-30,62,30,'#b99c38',1.8);
g.strokeStyle='#8d7424';g.lineWidth=2;
for(let i=0;i<5;i++){g.beginPath();g.moveTo(x-80+i*12+7,y-30);g.lineTo(x-80+i*12+7,y);g.stroke();}
for(let i=0;i<5;i++){circ(g,x-80+i*12+7,y-22,3.5,'#79b650',1);circ(g,x-80+i*12+7,y-8,3.5,'#79b650',1);}
bldS(g,x+14,y,44,28,'#b58a55','#d2b04f','#3a6fd8',2.1);
circ(g,x+52,y-6,7,'#e2c35a',1.5);
}

function ehallS(g,x,y){
towerS(g,x-76,y-2,32,70,'#5e4230','#7a2a22','#c4412f',0.7,true);
towerS(g,x+76,y-2,32,70,'#5e4230','#7a2a22','#c4412f',1.9,true);
bldS(g,x,y,116,70,'#6e4c36','#8a2d24','#c4412f',1.1);
tri(g,x-20,y-34,x-11,y-60,x-6,y-34,'#f3eedd',1.5);
tri(g,x+20,y-34,x+11,y-60,x+6,y-34,'#f3eedd',1.5);
for(let i=-2;i<=2;i++)tri(g,x+i*20-5,y-70,x+i*20,y-82,x+i*20+5,y-70,'#d9ccaa',1.2);
}

function eraxS(g,x,y){
bldS(g,x,y,80,48,'#60432f','#7c2a21','#c4412f',2.4);
tri(g,x-9,y-18,x,y-40,x+9,y-18,'#f3eedd',1.5);
}

function spikeS(g,x,y){
shadow(g,x,y,10);
box(g,x-3.5,y-28,7,28,'#6b4627',1.5);
tri(g,x-4.5,y-28,x,y-44,x+4.5,y-28,'#d9ccaa',1.5);
}
