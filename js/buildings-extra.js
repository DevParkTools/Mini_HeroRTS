function efarmS(g,x,y){
box(g,x-80,y-30,62,30,'#6a5a30',1.8);
g.strokeStyle='#3e3418';g.lineWidth=2;
for(let i=0;i<5;i++){g.beginPath();g.moveTo(x-80+i*12+7,y-30);g.lineTo(x-80+i*12+7,y);g.stroke();}
for(let i=0;i<5;i++){tri(g,x-80+i*12+3,y-8,x-80+i*12+7,y-26,x-80+i*12+11,y-8,'#d9ccaa',1);}
bldS(g,x+14,y,44,28,'#5e4130','#7c2a21','#c4412f',2.1);
}

function tavernS(g,x,y,race){
shadow(g,x+6,y,56);
const wc=race===1?'#6b4a36':race===2?'#4a4660':race===3?'#7a6a46':'#a67a4a',rc=race===1?'#7a2a1a':race===2?'#3a3250':race===3?'#3a6a3a':'#b23a2a';
box(g,x-38,y-44,76,44,wc,2.2);
poly(g,[x-46,y-42,x,y-76,x+46,y-42],rc,2.4);
box(g,x-8,y-26,16,26,'#3a2210',1.8);
box(g,x-30,y-34,14,12,'#f2d27a',1.6);box(g,x+16,y-34,14,12,'#f2d27a',1.6);
box(g,x+44,y-30,12,18,'#8a5a30',1.8);box(g,x+44,y-24,12,3,'#d8b45a',1);
g.fillStyle='#e8c850';g.beginPath();g.rect(x-4,y-60,8,10);g.fill();
box(g,x+22,y-62,24,4,'#5a3a1a',1.4);box(g,x+30,y-58,8,12,'#d8a040',1.4);
}
function altarS(g,x,y,e){
shadow(g,x+6,y,52);
box(g,x-36,y-14,72,14,e?'#4a3a30':'#a9afc4',2.2);
box(g,x-28,y-28,56,14,e?'#5a4638':'#bcc3d8',2.2);
box(g,x-24,y-62,10,34,e?'#6b4a36':'#d0d6e8',2);box(g,x+14,y-62,10,34,e?'#6b4a36':'#d0d6e8',2);
const f=0.8+0.2*Math.sin(T*3);
g.fillStyle=e?'rgba(255,90,60,'+(0.35*f).toFixed(2)+')':'rgba(110,210,255,'+(0.35*f).toFixed(2)+')';
g.beginPath();g.arc(x,y-62,26*f,0,7);g.fill();
circ(g,x,y-62,10,e?'#ff5a3a':'#6fd0ff',2);
g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(x-3,y-65,3,0,7);g.fill();
}
