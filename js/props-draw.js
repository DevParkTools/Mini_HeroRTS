function treeS(g,x,y,s,v){
const tn=BLT[(v?3:0)+(((x*7+y*13)|0)%3+3)%3];
if(BLS[tn]){shadow(g,x+6*s,y,17*s);blDraw(g,tn,0,x,y,s);return;}
shadow(g,x+6*s,y,20*s);
if(v===0){
box(g,x-3.5*s,y-15*s,7*s,15*s,'#6b4627',1.5);
circ(g,x-10*s,y-26*s,12*s,'#2b5e2e',1.5);
circ(g,x+10*s,y-27*s,12*s,'#2f6a31',1.5);
circ(g,x,y-39*s,15*s,'#3f8a3a',1.5);
g.fillStyle='rgba(160,225,105,.5)';g.beginPath();g.arc(x-5*s,y-44*s,7*s,0,7);g.fill();
}else{
box(g,x-3*s,y-12*s,6*s,12*s,'#6b4627',1.5);
const c=['#245428','#2e6a32','#3d8540'];
for(let i=0;i<3;i++){
const w=(23-i*5)*s,by=y-(8+i*13)*s;
tri(g,x-w,by,x,by-23*s,x+w,by,c[i],1.5);
g.fillStyle='rgba(170,235,115,.28)';
g.beginPath();g.moveTo(x-w+1,by-1);g.lineTo(x,by-22*s);g.lineTo(x,by-1);g.closePath();g.fill();
}
}
}

const goldPts=[[-24,-14],[-8,-34],[14,-24],[30,-10],[2,-14],[-34,-4]];
function mineS(g,x,y){
if(BLS.mine){shadow(g,x+8,y,64);blDraw(g,'mine',0,x,y,1);return;}
shadow(g,x+8,y,64);
g.beginPath();g.moveTo(x-54,y);g.quadraticCurveTo(x-50,y-60,x-6,y-68);g.quadraticCurveTo(x+42,y-72,x+58,y);g.closePath();
P(g,'#6a6572',2.5);
g.fillStyle='#8f8a99';
g.beginPath();g.moveTo(x-40,y-10);g.quadraticCurveTo(x-32,y-50,x-4,y-58);g.quadraticCurveTo(x+22,y-60,x+24,y-34);g.quadraticCurveTo(x-6,y-38,x-40,y-10);g.fill();
g.fillStyle='rgba(0,0,0,.22)';
g.beginPath();g.moveTo(x+24,y-34);g.quadraticCurveTo(x+22,y-60,x+42,y-70);g.quadraticCurveTo(x+58,y-30,x+58,y);g.lineTo(x+30,y);g.closePath();g.fill();
g.beginPath();g.moveTo(x-16,y);g.lineTo(x-16,y-20);g.arc(x,y-20,16,Math.PI,0);g.lineTo(x+16,y);g.closePath();
P(g,'#0f0a06',2);
g.fillStyle='rgba(255,200,80,.3)';g.beginPath();g.ellipse(x,y-10,10,14,0,0,7);g.fill();
box(g,x-21,y-26,6,26,'#6b4627',1.5);box(g,x+15,y-26,6,26,'#6b4627',1.5);box(g,x-24,y-31,48,6,'#7b5230',1.5);
for(let i=0;i<goldPts.length;i++){
const p=goldPts[i];
poly(g,[x+p[0],y+p[1]-6,x+p[0]+5,y+p[1],x+p[0],y+p[1]+5,x+p[0]-5,y+p[1]],'#f7c948',1.3);
g.fillStyle='#fffbe0';g.globalAlpha=0.5+0.5*Math.sin(T*3+i*1.7);g.fillRect(x+p[0]-1,y+p[1]-3,2.5,2.5);g.globalAlpha=1;
}
}

function wallBricks(g,x,y,w,h){
g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;
for(let r=1;r*8<h;r++){
g.beginPath();g.moveTo(x,y+r*8);g.lineTo(x+w,y+r*8);g.stroke();
for(let c=(r%2)*7;c<w;c+=14){g.beginPath();g.moveTo(x+c,y+(r-1)*8);g.lineTo(x+c,y+r*8);g.stroke();}
}
}

function towerS(g,x,y,w,h,wall,roof,flag,ph,spiky){
shadow(g,x+6,y,w);
box(g,x-w/2,y-h,w,h,wall,2.2);
wallBricks(g,x-w/2,y-h,w,h);
g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x+w/2-w*0.28,y-h+1,w*0.28-1,h-2);
tri(g,x-w/2-5,y-h,x,y-h-w*1.15,x+w/2+5,y-h,roof,2.2);
g.fillStyle='rgba(0,0,0,.28)';
g.beginPath();g.moveTo(x,y-h-w*1.15);g.lineTo(x+w/2+5,y-h);g.lineTo(x,y-h);g.closePath();g.fill();
box(g,x-2.5,y-h*0.7,5,9,'#ffd66b',1.2);
if(spiky){
tri(g,x-w/2,y-h,x-w/2-3,y-h-12,x-w/2+4,y-h,'#d9ccaa',1.2);
tri(g,x+w/2-4,y-h,x+w/2+3,y-h-12,x+w/2,y-h,'#d9ccaa',1.2);
}
flagDraw(g,x,y-h-w*1.15,flag,ph);
}
