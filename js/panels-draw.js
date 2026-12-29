function hpBar(g,x,y,w,p,col){
g.fillStyle='#000';g.fillRect(x-w/2-1.5,y-1.5,w+3,7);
g.fillStyle='#3a1010';g.fillRect(x-w/2,y,w,4);
g.fillStyle=col;g.fillRect(x-w/2,y,w*p,4);
g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x-w/2,y,w*p,1.5);
}

function stone(g,x,y,w,h){
g.fillStyle='#38342f';g.fillRect(x,y,w,h);
for(let ry=y;ry<y+h;ry+=18){
let bx=x-(((ry-y)/18|0)%2)*20;
while(bx<x+w){
const bw=30+((R()*26)|0);
const s=(R()*20-10)|0;
g.fillStyle='rgb('+(58+s)+','+(53+s)+','+(47+s)+')';
g.fillRect(bx+1,ry+1,bw-2,16);
g.fillStyle='rgba(255,255,255,.06)';g.fillRect(bx+1,ry+1,bw-2,2);
g.fillStyle='rgba(0,0,0,.25)';g.fillRect(bx+1,ry+15,bw-2,2);
bx+=bw;
}
}
}

function panel(g,x,y,w,h){
rr(g,x,y,w,h,5);g.fillStyle='#1f4a3a';g.fill();
g.lineWidth=3;g.strokeStyle='#2b1d1a';g.stroke();
rr(g,x+3,y+3,w-6,h-6,3);g.lineWidth=1;g.strokeStyle='#2a1f0c';g.stroke();
}

function icon(g,i,x,y,s){
const cx=x+s/2,cy=y+s/2;
rr(g,x,y,s,s,5);g.fillStyle='#fff3d0';g.fill();
g.strokeStyle='#2b1d1a';g.lineWidth=2;g.stroke();
g.lineCap='round';g.lineJoin='round';
switch(i){
case 0:
g.fillStyle='#ffd24a';
g.beginPath();g.moveTo(cx+4,cy-18);g.lineTo(cx-10,cy+2);g.lineTo(cx-1,cy+2);g.lineTo(cx-5,cy+18);g.lineTo(cx+11,cy-5);g.lineTo(cx+1,cy-5);g.closePath();g.fill();
break;
case 1:
g.fillStyle='#4f86e8';g.strokeStyle='#e8d27a';g.lineWidth=2;
g.beginPath();g.moveTo(cx-13,cy-14);g.lineTo(cx+13,cy-14);g.lineTo(cx+13,cy+2);g.quadraticCurveTo(cx+13,cy+14,cx,cy+19);g.quadraticCurveTo(cx-13,cy+14,cx-13,cy+2);g.closePath();g.fill();g.stroke();
break;
case 2:
g.strokeStyle='#ffb347';g.lineWidth=3;
for(let k=1;k<=3;k++){g.beginPath();g.arc(cx-8,cy,k*7,-0.9,0.9);g.stroke();}
g.fillStyle='#ffb347';g.beginPath();g.arc(cx-10,cy,4,0,7);g.fill();
break;
case 3:
g.fillStyle='#6b6b75';g.fillRect(cx-9,cy-2,18,14);
g.strokeStyle='#6b6b75';g.lineWidth=3;g.beginPath();g.arc(cx,cy-2,6,Math.PI,0);g.stroke();
break;
case 4:
g.fillStyle='#7be08a';
g.beginPath();g.moveTo(cx-14,cy-5);g.lineTo(cx+2,cy-5);g.lineTo(cx+2,cy-13);g.lineTo(cx+16,cy);g.lineTo(cx+2,cy+13);g.lineTo(cx+2,cy+5);g.lineTo(cx-14,cy+5);g.closePath();g.fill();
break;
case 5:
rr(g,cx-10,cy-10,20,20,3);g.fillStyle='#e07b7b';g.fill();
break;
case 6:
g.strokeStyle='#e6e6ee';g.lineWidth=3;
g.beginPath();g.moveTo(cx-13,cy-13);g.lineTo(cx+13,cy+13);g.moveTo(cx+13,cy-13);g.lineTo(cx-13,cy+13);g.stroke();
g.strokeStyle='#e8d27a';
g.beginPath();g.moveTo(cx-14,cy+7);g.lineTo(cx-6,cy+15);g.moveTo(cx+14,cy+7);g.lineTo(cx+6,cy+15);g.stroke();
break;
case 7:
g.strokeStyle='#b08a5a';g.lineWidth=4;
g.beginPath();g.moveTo(cx-10,cy+13);g.lineTo(cx+5,cy-5);g.stroke();
g.fillStyle='#9aa0ae';g.fillRect(cx-1,cy-15,16,9);
break;
case 8:
g.fillStyle='#9aa0ae';
g.beginPath();g.moveTo(cx-11,cy-13);g.lineTo(cx+11,cy-13);g.lineTo(cx+11,cy+4);g.quadraticCurveTo(cx+11,cy+14,cx,cy+17);g.quadraticCurveTo(cx-11,cy+14,cx-11,cy+4);g.closePath();g.fill();
g.fillStyle='#2a3550';g.fillRect(cx-6,cy-8,12,3);
break;
case 9:
g.strokeStyle='#7be08a';g.lineWidth=3;
g.beginPath();g.moveTo(cx-14,cy-6);g.lineTo(cx+12,cy-6);g.moveTo(cx+6,cy-12);g.lineTo(cx+13,cy-6);g.lineTo(cx+6,cy);g.stroke();
g.beginPath();g.moveTo(cx+14,cy+8);g.lineTo(cx-12,cy+8);g.moveTo(cx-6,cy+2);g.lineTo(cx-13,cy+8);g.lineTo(cx-6,cy+14);g.stroke();
break;
case 10:
g.fillStyle='#d84a4a';g.beginPath();g.arc(cx,cy+5,10,0,7);g.fill();
g.fillStyle='#9aa0ae';g.fillRect(cx-3,cy-12,6,8);
g.fillStyle='#e8c98a';g.fillRect(cx-4,cy-14,8,3);
break;
default:
g.fillStyle='#f5c542';
g.beginPath();
for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?6:15;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}
g.closePath();g.fill();
}
}

function portrait(g,x,y,w,h){
g.save();rr(g,x,y,w,h,4);g.clip();
const cx=x+w/2,hy=y+h*0.42;
const gr=g.createRadialGradient(cx,hy,6,cx,hy,h*0.85);
gr.addColorStop(0,'#5b7fd0');gr.addColorStop(1,'#10152e');
g.fillStyle=gr;g.fillRect(x,y,w,h);
poly(g,[x-6,y+h,x+10,y+h-36,x+w-10,y+h-36,x+w+6,y+h],'#b9c9f2',2.5);
circ(g,x+16,y+h-28,16,'#f0c850',2.5);circ(g,x+w-16,y+h-28,16,'#f0c850',2.5);
box(g,cx-14,y+h-62,28,28,'#8c93a8',2);
tri(g,cx-26,hy-22,cx-54,hy-62,cx-8,hy-34,'#f0c850',2.5);
tri(g,cx+26,hy-22,cx+54,hy-62,cx+8,hy-34,'#f0c850',2.5);
circ(g,cx,hy,34,'#e8ecf8',3);
tri(g,cx-9,hy-32,cx,hy-68,cx+9,hy-32,'#f0c850',2.5);
box(g,cx-25,hy-7,50,13,'#1c2038',2);
g.fillStyle='#7ad4ff';g.fillRect(cx-19,hy-3,13,5);g.fillRect(cx+6,hy-3,13,5);
box(g,cx-3.5,hy+6,7,24,'#cfd6ea',1.5);
g.restore();
}
