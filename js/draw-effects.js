const arrowRib=new DPGfx.Ribbon(7),ARC=['','#ff9a5a','#96ff8c','#aaffbe'];
function drawFx(f){
if(f.t<0)return;
const g=X,p=f.t/f.d;
switch(f.k){
case 'pillar':{
const hh=240*Math.min(1,p*3.5),w=22*(1-p*0.55);
const gr=g.createLinearGradient(0,f.y-hh,0,f.y);
gr.addColorStop(0,'rgba('+f.c+',0)');gr.addColorStop(1,'rgba('+f.c+','+(0.85*(1-p)).toFixed(2)+')');
g.fillStyle=gr;g.fillRect(f.x-w,f.y-hh,w*2,hh);
g.strokeStyle='rgba('+f.c+','+(1-p).toFixed(2)+')';g.lineWidth=3;
g.beginPath();g.ellipse(f.x,f.y,w*1.8+p*26,(w*1.8+p*26)*0.45,0,0,7);g.stroke();
g.fillStyle='rgba(255,255,255,'+(0.9*(1-p)).toFixed(2)+')';
for(let i=0;i<6;i++){const ph=i*1.05;g.beginPath();g.arc(f.x+Math.sin(ph*3+f.t*5)*w,f.y-((f.t*140+i*38)%hh),2,0,7);g.fill();}
break;}
case 'spawn':{
const r=10+p*34;
g.strokeStyle='rgba('+f.c+','+(1-p).toFixed(2)+')';g.lineWidth=3;
g.beginPath();g.ellipse(f.x,f.y+4,r,r*0.45,0,0,7);g.stroke();
g.fillStyle='rgba(255,255,255,'+(0.5*(1-p)).toFixed(2)+')';
for(let i=0;i<5;i++){g.beginPath();g.arc(f.x+Math.cos(i*1.26)*r*0.8,f.y-p*26+Math.sin(i*1.26)*r*0.3,2.2,0,7);g.fill();}
break;}
case 'corpse':{
const fd=f.fd||1,sg=f.kk==='siege';
const rt=Math.min(1,f.t*(f.hv?2:(f.fly?2.4:4)));
const ca=(f.rc===2||f.rc===3)?Math.max(0,1-Math.max(0,f.t-0.5)/0.6):(p<0.7?1:Math.max(0,1-(p-0.7)/0.3));
if(ca<=0)break;
g.save();g.translate(f.x,f.y);
g.globalAlpha=0.28*ca;g.fillStyle='#2a0a0a';g.beginPath();g.ellipse(0,4,f.r*(sg?2:1.5),f.r*0.6,0,0,7);g.fill();
g.globalAlpha=ca;
if(f.fly){g.translate(0,-34*(1-rt*rt));g.rotate(fd*(rt*1.5+Math.sin(f.t*16)*0.35*(1-rt)));}
else if(sg){g.rotate(fd*Math.min(1,f.t*3)*0.28);g.translate(0,Math.min(1,f.t*3)*3);}
else{
const hop=f.t<0.18&&!f.hv?-Math.sin(f.t/0.18*3.14)*7:0;
const dip=f.hv?Math.sin(Math.min(1,f.t*2)*3.14)*5:0;
g.translate(0,hop+dip);g.rotate(fd*rt*1.5);
}
if(f.face<0)g.scale(-1,1);
unitBody(g,f.kk,f.team,f.ph,false,f.r);
g.restore();g.globalAlpha=1;
break;}
case 'bones':{
g.fillStyle='rgba(236,232,208,'+Math.max(0,1-p*p).toFixed(2)+')';
for(let i=0;i<8;i++){
const a=i*0.785+(f.s%5)*0.4,sp=26+((i*29+f.s)%22),tt=Math.min(f.t,0.55);
const bx=f.x+Math.cos(a)*sp*tt,by=Math.min(f.y+3,f.y-16-Math.sin(a)*sp*0.5*tt+330*tt*tt);
g.save();g.translate(bx,by);g.rotate(i*1.3+tt*6);g.fillRect(-4,-1.2,8,2.4);g.fillRect(-4,-2.2,2.6,4.4);g.restore();
}
break;}
case 'leaves':{
for(let i=0;i<9;i++){
const lx=f.x+(i-4)*4+Math.sin(f.t*4+i*1.7)*9,ly=f.y-8-f.t*(34+(i%3)*8);
g.fillStyle=(i%2?'rgba(125,255,138,':'rgba(63,154,74,')+Math.max(0,1-p).toFixed(2)+')';
g.beginPath();g.ellipse(lx,ly,4.2,2,Math.sin(f.t*5+i),0,7);g.fill();
}
break;}
case 'shards':{
g.fillStyle='rgba('+f.c+','+(1-p).toFixed(2)+')';
for(let i=0;i<8;i++){const a=i*0.785+(f.s%7)*0.3,sp=40+((i*37+f.s)%30),tt=f.t;g.fillRect(f.x+Math.cos(a)*sp*tt,f.y-12-Math.sin(a)*sp*0.7*tt+260*tt*tt,3,3);}
break;}
case 'dust':{
g.globalAlpha=Math.max(0,0.55*(1-p));g.fillStyle='#b9ab94';
for(let i=0;i<10;i++){const a=i*0.63,rr=f.rad*(0.4+p*1.4);g.beginPath();g.arc(f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr*0.45-10-p*28,8+p*16,0,7);g.fill();}
g.globalAlpha=1;
break;}
case 'rubble':{
g.globalAlpha=Math.max(0,0.8*(1-p));
for(let i=0;i<9;i++){
const a=i*0.7,rr=f.rad*(0.3+p*1.1);
g.fillStyle=i%3?'#8a7a64':'#5a5048';
g.beginPath();g.arc(f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr*0.5-8,5+((i*7)%6)*(1-p*0.5),0,7);g.fill();
}
g.fillStyle='rgba(120,110,100,.35)';
g.beginPath();g.ellipse(f.x,f.y-10-p*20,f.rad*(0.8+p*0.8),f.rad*0.5,0,0,7);g.fill();
g.globalAlpha=1;
break;}
case 'arrow':{
const px=f.x+(f.x2-f.x)*p,py=f.y+(f.y2-f.y)*p-Math.sin(p*3.14)*10;
const x=px,y=py;
if(DPGfx.on){arrowRib.clear();for(let i=6;i>=0;i--){const q=Math.max(0,p-i*0.045);arrowRib.push(f.x+(f.x2-f.x)*q,f.y+(f.y2-f.y)*q-Math.sin(q*3.14)*10);}arrowRib.draw(g,f.pr?5:3,ARC[f.rc]||f.c,0.6,'#ffffff');}
const an=Math.atan2(f.y2-f.y,f.x2-f.x),ca=Math.cos(an),sa=Math.sin(an),rc=f.rc;
if(rc===1&&!f.pr){
g.save();g.translate(x,y);g.rotate(f.t*24);
g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(-6,0);g.lineTo(6,0);g.stroke();g.strokeStyle='#7a5230';g.lineWidth=2;g.stroke();
g.beginPath();g.moveTo(3,-1);g.lineTo(8,-6);g.lineTo(9,5);g.lineTo(3,1);g.closePath();g.fillStyle='#b8bcc6';g.fill();g.strokeStyle=OUT;g.lineWidth=1.1;g.stroke();
g.restore();
}else if(rc===1){g.strokeStyle='#ff9a5a';g.lineWidth=2.4;g.beginPath();g.moveTo(x-ca*10,y-sa*10);g.lineTo(x,y);g.stroke();g.fillStyle='rgba(255,140,60,.8)';g.beginPath();g.arc(x,y,3,0,7);g.fill();}
else if(rc===2){
if(f.pr){for(let i=3;i>=1;i--){const q=Math.max(0,p-i*0.05);g.fillStyle='rgba(150,255,140,'+(0.5-i*0.12).toFixed(2)+')';g.beginPath();g.arc(f.x+(f.x2-f.x)*q,f.y+(f.y2-f.y)*q-Math.sin(q*3.14)*10,5-i,0,7);g.fill();}g.fillStyle='rgba(190,255,180,.95)';g.beginPath();g.arc(x,y,4.6,0,7);g.fill();g.fillStyle='#2a5a30';g.fillRect(x-2,y-1.4,1.4,1.4);g.fillRect(x+0.8,y-1.4,1.4,1.4);}
else{g.strokeStyle='rgba(150,255,110,.5)';g.lineWidth=5;g.beginPath();g.moveTo(x-ca*16,y-sa*16);g.lineTo(x,y);g.stroke();g.strokeStyle='#ece8d0';g.lineWidth=2.6;g.beginPath();g.moveTo(x-ca*11,y-sa*11);g.lineTo(x,y);g.stroke();g.fillStyle='#ece8d0';g.beginPath();g.arc(x+ca*1,y+sa*1,2.6,0,7);g.fill();}
}else if(rc===3){
if(f.pr){for(let i=3;i>=1;i--){const q=Math.max(0,p-i*0.05);g.fillStyle='rgba(255,246,190,'+(0.5-i*0.12).toFixed(2)+')';g.beginPath();g.arc(f.x+(f.x2-f.x)*q,f.y+(f.y2-f.y)*q-Math.sin(q*3.14)*10,5-i,0,7);g.fill();}g.fillStyle='rgba(255,250,210,.95)';g.beginPath();g.arc(x,y,4.4,0,7);g.fill();g.strokeStyle='rgba(255,230,120,.7)';g.lineWidth=1.4;g.beginPath();g.arc(x,y,7+Math.sin(f.t*20),0,7);g.stroke();}
else{g.strokeStyle='rgba(120,255,170,.45)';g.lineWidth=4;g.beginPath();g.moveTo(x-ca*18,y-sa*18);g.lineTo(x,y);g.stroke();g.strokeStyle='#e4f4e4';g.lineWidth=1.8;g.beginPath();g.moveTo(x-ca*13,y-sa*13);g.lineTo(x,y);g.stroke();g.fillStyle='#4fd060';g.beginPath();g.ellipse(x-ca*11,y-sa*11,3.2,1.6,an,0,7);g.fill();}
}else{
g.strokeStyle=f.c;g.lineWidth=2;g.beginPath();g.moveTo(x-ca*12,y-sa*12);g.lineTo(x,y);g.stroke();
}
break;}
case 'souls':{
const n=f.big?5:3;
for(let i=0;i<n;i++){const wx=f.x+Math.sin(f.t*3+i*2.1+(f.s%5))*(8+i*2),wy=f.y-6-f.t*(30+i*9);const al=Math.max(0,1-p).toFixed(2);
g.fillStyle='rgba(150,255,140,'+(0.28*al).toFixed(2)+')';g.beginPath();g.arc(wx,wy,8,0,7);g.fill();
g.fillStyle='rgba(210,255,200,'+al+')';g.beginPath();g.ellipse(wx,wy,2.6,4,0,0,7);g.fill();g.beginPath();g.moveTo(wx-2,wy+3);g.quadraticCurveTo(wx-1,wy+9,wx+1,wy+12);g.lineTo(wx+2,wy+3);g.fill();}
break;}
case 'motes':{
for(let i=0;i<10;i++){const a=i*0.628+(f.s%4)*0.5,rr=6+f.t*20+(i%3)*4;const mx=f.x+Math.cos(a+f.t*2)*rr,my=f.y-10-f.t*20+Math.sin(a+f.t*2)*rr*0.5;
g.fillStyle=(i%2?'rgba(255,240,150,':'rgba(160,255,190,')+Math.max(0,1-p).toFixed(2)+')';g.beginPath();g.arc(mx,my,1.6+(i%2),0,7);g.fill();}
break;}
case 'blood':{
const st=Math.min(1,f.t*5),al=Math.max(0,p<0.6?1:1-(p-0.6)/0.4);
g.globalAlpha=0.55*al;g.fillStyle='#6a1410';
g.beginPath();g.ellipse(f.x,f.y+4,f.rad*(0.9+st*0.9),f.rad*(0.35+st*0.3),0,0,7);g.fill();
for(let i=0;i<5;i++){const a=i*1.26+(f.s%6)*0.5;g.beginPath();g.ellipse(f.x+Math.cos(a)*f.rad*1.6*st,f.y+4+Math.sin(a)*f.rad*0.7*st,2.4,1.4,a,0,7);g.fill();}
g.globalAlpha=al*Math.max(0,1-f.t*3);g.fillStyle='#c01c18';
for(let i=0;i<7;i++){const a=i*0.9+(f.s%5)*0.4,sp=30+((i*23+f.s)%24),tt=Math.min(f.t,0.4);g.fillRect(f.x+Math.cos(a)*sp*tt,f.y-10-Math.sin(a)*sp*0.5*tt+300*tt*tt,2.4,2.4);}
g.globalAlpha=1;
break;}
case 'rock':{
const x=f.x+(f.x2-f.x)*p,gy=f.y+(f.y2-f.y)*p,y=gy-Math.sin(p*3.14)*90,rc=f.rc;
g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,gy+4,7,3,0,0,7);g.fill();
if(rc===1){
for(let i=3;i>=1;i--){const q=Math.max(0,p-i*0.04),qy=f.y+(f.y2-f.y)*q-Math.sin(q*3.14)*90;g.fillStyle='rgba(255,'+(120+i*20)+',50,'+(0.55-i*0.14).toFixed(2)+')';g.beginPath();g.arc(f.x+(f.x2-f.x)*q,qy,7-i*1.4,0,7);g.fill();}
g.save();g.translate(x,y);g.rotate(f.t*10);circ(g,0,0,6.5,'#3a3a40',1.6);for(let i=0;i<6;i++){const a=i*1.047;tri(g,Math.cos(a-0.3)*6,Math.sin(a-0.3)*6,Math.cos(a)*11,Math.sin(a)*11,Math.cos(a+0.3)*6,Math.sin(a+0.3)*6,'#b8bcc6',0.8);}g.restore();
}else if(rc===2){
for(let i=3;i>=1;i--){const q=Math.max(0,p-i*0.045),qy=f.y+(f.y2-f.y)*q-Math.sin(q*3.14)*90;g.fillStyle='rgba(150,255,110,'+(0.5-i*0.12).toFixed(2)+')';g.beginPath();g.arc(f.x+(f.x2-f.x)*q,qy,7-i*1.4,0,7);g.fill();}
glowDisc(g,x,y,13,'150,255,110');skullS(g,x,y,6.2);
}else if(rc===3){
for(let i=3;i>=1;i--){const q=Math.max(0,p-i*0.045),qy=f.y+(f.y2-f.y)*q-Math.sin(q*3.14)*90;g.fillStyle='rgba(140,255,170,'+(0.5-i*0.12).toFixed(2)+')';g.beginPath();g.ellipse(f.x+(f.x2-f.x)*q,qy,6-i,2.4,f.t*6+i,0,7);g.fill();}
glowDisc(g,x,y,14,'255,240,150');circ(g,x,y,5.6,'#6ac060',1.5);circ(g,x-1.6,y-1.6,2,'#e4ffd0',0);
}else circ(g,x,y,6.5,'#6e6a64',1.5);
break;}
case 'spark':{
g.strokeStyle='rgba('+f.c+','+(1-p).toFixed(2)+')';g.lineWidth=2;
for(let i=0;i<6;i++){const a=i*1.05+f.x*0.1,r1=3+p*11,r2=r1+5;g.beginPath();g.moveTo(f.x+Math.cos(a)*r1,f.y+Math.sin(a)*r1);g.lineTo(f.x+Math.cos(a)*r2,f.y+Math.sin(a)*r2);g.stroke();}
break;}
case 'heal':{
g.strokeStyle='rgba(120,255,150,'+(0.9*(1-p)).toFixed(2)+')';g.lineWidth=3;
g.beginPath();g.moveTo(f.x,f.y);g.quadraticCurveTo((f.x+f.x2)/2,Math.min(f.y,f.y2)-30,f.x2,f.y2);g.stroke();
g.fillStyle='rgba(150,255,170,'+(1-p).toFixed(2)+')';
for(let i=0;i<3;i++){const q=(p*1.3+i*0.3)%1;g.fillRect(f.x2-3+Math.sin(i*2+f.t*6)*10,f.y2+8-q*34,6,2);g.fillRect(f.x2-1+Math.sin(i*2+f.t*6)*10,f.y2+6-q*34,2,6);}
const r=8+p*22;g.strokeStyle='rgba(120,255,150,'+(0.8*(1-p)).toFixed(2)+')';g.beginPath();g.ellipse(f.x2,f.y2+14,r,r*0.45,0,0,7);g.stroke();
break;}
case 'text':
g.globalAlpha=1-p;g.font='400 '+(f.z||18)+'px '+FONT;g.textAlign='center';g.lineWidth=4;g.strokeStyle='#2a1200';g.lineJoin='round';
g.strokeText(f.s,f.x,f.y-f.t*40);g.fillStyle=f.c;g.fillText(f.s,f.x,f.y-f.t*40);
g.globalAlpha=1;g.textAlign='left';
break;
case 'beam':
g.save();g.translate(f.x,f.y);
if(f.rc>0){
const rd=f.rad||95,cc=f.rc===1?'255,120,50':(f.rc===2?'150,255,120':'170,255,205');
if(f.t<0.4){
const s=0.9+0.1*Math.sin(T*20);
g.save();g.scale(s,s*0.5);g.globalAlpha=0.38;g.fillStyle='rgba('+cc+',.8)';g.beginPath();g.arc(0,0,rd,0,7);g.fill();g.restore();
g.strokeStyle='rgba('+cc+',.95)';g.lineWidth=2.5;g.beginPath();g.ellipse(0,0,rd*0.95*s,rd*0.47*s,0,0,7);g.stroke();
if(f.rc===2){g.strokeStyle='rgba('+cc+',.7)';g.lineWidth=1.6;g.beginPath();g.ellipse(0,0,rd*0.6*s,rd*0.3*s,0,0,7);g.stroke();}
}else{
const a=Math.max(0,1-(f.t-0.4)/0.3),q=(f.t-0.4);
g.globalAlpha=a;
if(f.rc===1){
g.save();g.scale(1,0.5);g.fillStyle='rgba(255,90,40,.55)';g.beginPath();g.arc(0,0,rd*1.15,0,7);g.fill();g.restore();
g.strokeStyle='rgba(60,20,10,.9)';g.lineWidth=2.2;for(let i=0;i<7;i++){const an=i*0.9+f.x*0.01;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(an)*rd*0.5,Math.sin(an)*rd*0.25);g.lineTo(Math.cos(an+0.3)*rd*1.0,Math.sin(an+0.3)*rd*0.5);g.stroke();}
for(let i=0;i<9;i++){const an=i*0.7+f.x*0.02,rr=rd*(0.15+(i%4)*0.22),fh=60+((i*37)%70)*(1-q*1.5),fx=Math.cos(an)*rr,fy=Math.sin(an)*rr*0.5;
const gr=g.createLinearGradient(0,fy-fh,0,fy);gr.addColorStop(0,'rgba(255,200,80,0)');gr.addColorStop(0.5,'rgba(255,130,40,.85)');gr.addColorStop(1,'rgba(200,40,20,.9)');
g.fillStyle=gr;g.beginPath();g.moveTo(fx-9,fy);g.quadraticCurveTo(fx-3,fy-fh*0.6,fx+Math.sin(T*18+i)*4,fy-fh);g.quadraticCurveTo(fx+3,fy-fh*0.6,fx+9,fy);g.closePath();g.fill();}
g.fillStyle='rgba(255,220,120,.9)';for(let i=0;i<10;i++){g.fillRect(Math.cos(i*1.3)*rd*0.7*(0.3+q),-((q*140+i*17)%110)+Math.sin(i)*8,2.4,2.4);}
}else if(f.rc===2){
g.save();g.scale(1,0.5);g.fillStyle='rgba(80,30,120,.55)';g.beginPath();g.arc(0,0,rd*1.1,0,7);g.fill();g.fillStyle='rgba(150,255,120,.35)';g.beginPath();g.arc(0,0,rd*0.7,0,7);g.fill();g.restore();
const gr=g.createLinearGradient(0,-300,0,0);gr.addColorStop(0,'rgba(150,255,120,0)');gr.addColorStop(1,'rgba(120,255,100,.5)');g.fillStyle=gr;g.fillRect(-rd*0.4,-300,rd*0.8,300);
for(let i=0;i<7;i++){const hx=Math.cos(i*0.9)*rd*0.8*(0.3+(i%3)*0.3),hy=Math.sin(i*0.9)*rd*0.4,rise=Math.min(1,q*4)*34;
g.strokeStyle='#e6e0c8';g.lineWidth=2.2;g.beginPath();g.moveTo(hx,hy);g.lineTo(hx+Math.sin(i)*3,hy-rise);g.stroke();
for(let fgr=-1;fgr<=1;fgr++){g.beginPath();g.moveTo(hx+Math.sin(i)*3,hy-rise);g.lineTo(hx+Math.sin(i)*3+fgr*3,hy-rise-6);g.stroke();}}
for(let i=0;i<5;i++){const wx=Math.sin(i*2+T*3)*rd*0.6,wy=-((q*120+i*30)%130);skullS(g,wx,wy,4);}
}else{
g.save();g.scale(1,0.5);g.fillStyle='rgba(150,255,200,.3)';g.beginPath();g.arc(0,0,rd*1.1,0,7);g.fill();g.restore();
const gr=g.createLinearGradient(0,-380,0,0);gr.addColorStop(0,'rgba(220,255,240,0)');gr.addColorStop(1,'rgba(200,255,230,.5)');g.fillStyle=gr;g.fillRect(-rd*0.28,-380,rd*0.56,380);
g.strokeStyle='rgba(235,255,245,.95)';g.lineWidth=2;for(let i=0;i<12;i++){const ax=((i*53)%100-50)/50*rd*0.9,ay=-(((q*600+i*90)%380));g.beginPath();g.moveTo(ax,ay);g.lineTo(ax,ay-16);g.stroke();g.fillStyle='#e4ffe4';g.fillRect(ax-1,ay-1,2,3);}
g.fillStyle='rgba(120,255,160,.9)';for(let i=0;i<8;i++){g.beginPath();g.ellipse(Math.sin(i*1.9+T*3)*rd*0.8,-((q*60+i*20)%110),3.4,1.6,i,0,7);g.fill();}
}
}
}else{
if(f.t<0.4){
const s=0.9+0.1*Math.sin(T*20);
g.save();g.scale(s,s*0.5);g.globalAlpha=0.5;g.fillStyle=spellG;g.beginPath();g.arc(0,0,95,0,7);g.fill();g.restore();
g.strokeStyle='rgba(255,225,120,.9)';g.lineWidth=2.5;g.beginPath();g.ellipse(0,0,90*s,45*s,0,0,7);g.stroke();
}else{
const a=1-(f.t-0.4)/0.3;
g.globalAlpha=Math.max(0,a);g.fillStyle=beamG;g.fillRect(-38,-420,76,420);
g.save();g.scale(1,0.5);g.fillStyle=spellG;g.beginPath();g.arc(0,0,110,0,7);g.fill();g.restore();
}
}
g.restore();g.globalAlpha=1;
break;
case 'bolt':
g.strokeStyle='rgba(255,240,170,'+(1-p)+')';g.lineWidth=3;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x2,f.y2);g.stroke();
break;
case 'ring':{
const r=f.rad*Math.min(1,p*1.3+0.1);
g.strokeStyle='rgba('+f.c+','+(1-p).toFixed(2)+')';g.lineWidth=4;
g.beginPath();g.ellipse(f.x,f.y,r,r*0.5,0,0,7);g.stroke();
g.fillStyle='rgba('+f.c+','+(0.18*(1-p)).toFixed(2)+')';g.fill();
break;}
case 'boom':
for(let k=0;k<6;k++){
g.globalAlpha=Math.max(0,1-p);
g.fillStyle=k%2?'#ff9a2a':'#5a5a5a';
g.beginPath();g.arc(f.x+Math.sin(k*2.1)*f.rad*0.7,f.y-f.t*50-k*7,f.rad*0.32*(1-p*0.6),0,7);g.fill();
}
g.globalAlpha=1;
break;
case 'puff':
g.globalAlpha=Math.max(0,0.7*(1-p));g.fillStyle='#cfc8b8';
for(let k=0;k<3;k++){g.beginPath();g.arc(f.x+(k-1)*8,f.y-8-f.t*20,6+p*14,0,7);g.fill();}
g.globalAlpha=1;
break;
case 'mark':
g.strokeStyle=(f.red?'rgba(255,90,70,':'rgba(120,255,140,')+(1-p).toFixed(2)+')';g.lineWidth=2.5;
g.beginPath();g.ellipse(f.x,f.y,22*(1-p)+4,(22*(1-p)+4)*0.5,0,0,7);g.stroke();
break;
}
}
