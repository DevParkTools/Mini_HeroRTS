const starG=X.createRadialGradient(330,118,0,330,118,90);
starG.addColorStop(0,'rgba(255,255,255,.9)'); starG.addColorStop(1,'rgba(255,255,255,0)');
const glow=X.createRadialGradient(0,0,0,0,0,70);
glow.addColorStop(0,'rgba(255,150,50,.7)'); glow.addColorStop(1,'rgba(255,150,50,0)');
const tfires=[];
const tb=mk(1280,720),tb0=mk(1280,720);
(function(){
const g=tb.g;
let gr=g.createLinearGradient(0,0,0,720);
gr.addColorStop(0,'#16294a');gr.addColorStop(0.35,'#4b7aa8');gr.addColorStop(0.7,'#a9cbe3');gr.addColorStop(1,'#d9ebf5');
g.fillStyle=gr;g.fillRect(0,0,1280,720);
for(let i=0;i<9;i++){
const cx=R()*900,cy=40+R()*200;
gr=g.createRadialGradient(cx,cy,5,cx,cy,120+R()*90);
gr.addColorStop(0,'rgba(235,245,255,.5)');gr.addColorStop(1,'rgba(235,245,255,0)');
g.fillStyle=gr;g.fillRect(cx-260,cy-220,520,440);
}
g.fillStyle='rgba(255,255,255,.1)';
g.beginPath();g.moveTo(330,120);g.lineTo(60,0);g.lineTo(240,0);g.closePath();g.fill();
g.beginPath();g.moveTo(330,120);g.lineTo(300,0);g.lineTo(380,0);g.closePath();g.fill();
g.beginPath();g.moveTo(330,120);g.lineTo(450,0);g.lineTo(560,0);g.closePath();g.fill();
const ridges=[[470,60,'#8fb2cf'],[520,70,'#c7dded'],[565,50,'#e8f2f8']];
for(let r=0;r<ridges.length;r++){
const rg=ridges[r];
g.fillStyle=rg[2];
g.beginPath();g.moveTo(0,720);
for(let x=0;x<=1280;x+=32)g.lineTo(x,rg[0]-R()*rg[1]-Math.sin(x*0.005+r*2)*26);
g.lineTo(1280,720);g.closePath();g.fill();
}
gr=g.createLinearGradient(0,600,0,720);
gr.addColorStop(0,'#9fc3dc');gr.addColorStop(1,'#35597d');
g.fillStyle=gr;g.fillRect(0,600,1280,120);
g.fillStyle='rgba(255,255,255,.25)';
for(let i=0;i<30;i++)g.fillRect(R()*1280,610+R()*100,30+R()*90,2);
const tiers=[[560,150,300,'#7fc4ee'],[490,120,190,'#6fb4e6'],[420,96,150,'#62a6dc'],[350,76,112,'#5598d0'],[280,58,82,'#4a8cc4'],[215,42,60,'#6fb4e6'],[160,28,36,'#9fd8ff']];
for(let i=0;i<tiers.length;i++){
const T0=tiers[i],y0=T0[0],hw=T0[1]/2,top=tiers[i+1]?tiers[i+1][1]/2:6;
const yt=y0-70-(i<3?10:0);
gr=g.createLinearGradient(330-hw,y0,330+hw,y0);
gr.addColorStop(0,'#2d6a9e');gr.addColorStop(0.45,T0[3]);gr.addColorStop(1,'#bfe9ff');
g.fillStyle=gr;
g.beginPath();g.moveTo(330-hw,y0);g.lineTo(330-top,yt);g.lineTo(330+top,yt);g.lineTo(330+hw,y0);g.closePath();g.fill();
g.strokeStyle='#1d4a74';g.lineWidth=2;g.stroke();
g.strokeStyle='rgba(220,245,255,.45)';g.lineWidth=2;
for(let k=0;k<5;k++){const x=330-hw*0.7+k*hw*0.35,xt=330-top*0.7+k*top*0.35;g.beginPath();g.moveTo(x,y0-6);g.lineTo(xt,yt+4);g.stroke();}
g.fillStyle='rgba(255,255,255,.55)';
for(let k=0;k<4;k++){const x=330-hw+R()*hw*2;g.beginPath();g.moveTo(x,yt+2);g.lineTo(x+3,yt+22+R()*10);g.lineTo(x+7,yt+2);g.closePath();g.fill();}
}
for(let i=0;i<14;i++){
const x=300+R()*60,y=190+R()*320;
gr=g.createRadialGradient(x,y,0,x,y,26);
gr.addColorStop(0,'rgba(90,230,255,.85)');gr.addColorStop(1,'rgba(90,230,255,0)');
g.fillStyle=gr;g.fillRect(x-26,y-26,52,52);
}
g.fillStyle='#e8fbff';
g.beginPath();g.moveTo(330,118);g.lineTo(322,170);g.lineTo(338,170);g.closePath();g.fill();
gr=g.createRadialGradient(330,118,0,330,118,90);
gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(0.2,'rgba(210,240,255,.6)');gr.addColorStop(1,'rgba(210,240,255,0)');
g.fillStyle=gr;g.fillRect(230,18,200,200);
g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;
for(let k=0;k<8;k++){const a=k*Math.PI/4;g.beginPath();g.moveTo(330+Math.cos(a)*10,118+Math.sin(a)*10);g.lineTo(330+Math.cos(a)*(k%2?50:80),118+Math.sin(a)*(k%2?50:80));g.stroke();}
g.strokeStyle='#2a3340';g.lineWidth=6;
function chain(x0,y0,x1,y1){
g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+30,x1,y1);g.stroke();
}
chain(262,420,60,640);chain(398,410,590,630);chain(300,300,150,560);
g.strokeStyle='#5a6a80';g.lineWidth=2;
chain(262,420,60,640);chain(398,410,590,630);chain(300,300,150,560);
function shard(x,y,w,h){
gr=g.createLinearGradient(x-w,y,x+w,y);gr.addColorStop(0,'#2d6a9e');gr.addColorStop(1,'#bfe9ff');
g.fillStyle=gr;g.beginPath();g.moveTo(x-w,y);g.lineTo(x+w*0.1,y-h);g.lineTo(x+w,y);g.closePath();g.fill();
g.strokeStyle='#1d4a74';g.lineWidth=2;g.stroke();
}
shard(70,620,26,150);shard(130,630,18,90);shard(200,640,22,110);shard(560,640,22,100);shard(640,636,16,80);shard(710,640,20,130);
shard(30,650,18,70);
g.fillStyle='#35597d';
g.beginPath();g.moveTo(0,720);g.lineTo(0,690);g.quadraticCurveTo(300,670,640,700);g.lineTo(780,720);g.closePath();g.fill();
tb0.g.drawImage(tb.c,0,0);
const px=770,py=44,pw=440,ph=630;
g.strokeStyle='#202a38';g.lineWidth=10;
g.beginPath();g.moveTo(px+110,0);g.lineTo(px+110,py+8);g.moveTo(px+pw-110,0);g.lineTo(px+pw-110,py+8);g.stroke();
g.strokeStyle='#6f84a0';g.lineWidth=3;g.setLineDash([12,10]);
g.beginPath();g.moveTo(px+110,0);g.lineTo(px+110,py+8);g.moveTo(px+pw-110,0);g.lineTo(px+pw-110,py+8);g.stroke();g.setLineDash([]);
rr(g,px,py,pw,ph,16);
gr=g.createLinearGradient(px,py,px+pw,py);
gr.addColorStop(0,'#2a1d12');gr.addColorStop(0.5,'#4a3321');gr.addColorStop(1,'#2a1d12');
g.fillStyle=gr;g.fill();
g.strokeStyle='#3a4658';g.lineWidth=14;g.stroke();
g.strokeStyle='#8fb4d8';g.lineWidth=3;
rr(g,px-6,py-6,pw+12,ph+12,18);g.stroke();
g.save();rr(g,px+8,py+8,pw-16,ph-16,12);g.clip();
g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;
for(let y=py+70;y<py+ph;y+=82){g.beginPath();g.moveTo(px,y);g.lineTo(px+pw,y);g.stroke();}
g.strokeStyle='rgba(255,220,170,.08)';
for(let k=0;k<40;k++){const y=py+R()*ph;g.beginPath();g.moveTo(px,y);g.lineTo(px+pw,y+R()*8);g.stroke();}
g.restore();
g.fillStyle='#9fb4cc';
const rv=[[px+22,py+22],[px+pw-22,py+22],[px+22,py+ph-22],[px+pw-22,py+ph-22]];
for(let i=0;i<4;i++){g.beginPath();g.arc(rv[i][0],rv[i][1],7,0,7);g.fill();}
g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';
g.font='400 76px '+FONT;
g.strokeStyle='#0c1a2e';g.lineWidth=12;g.strokeText('운동장 찜 전쟁',px+pw/2,py+120);
gr=g.createLinearGradient(0,py+60,0,py+130);
gr.addColorStop(0,'#fff0b0');gr.addColorStop(0.5,'#f5c542');gr.addColorStop(1,'#a8701a');
g.fillStyle=gr;g.fillText('운동장 찜 전쟁',px+pw/2,py+120);
g.font='400 22px '+FONT;
g.strokeStyle='#0c1a2e';g.lineWidth=6;g.strokeText('',px+pw/2,py+160);
g.fillStyle='#9fd8ff';g.fillText('',px+pw/2,py+160);
g.font='400 18px '+FONT;
g.fillStyle='#d8c79a';g.fillText('— 네 반의 전쟁 —',px+pw/2,py+196);
g.fillStyle='#bfa77a';g.font='400 13px '+FONT;
g.fillText('v1.6',px+pw/2,py+ph-44);
g.textAlign='left';
})();

const EN=70;
const ex=new Float32Array(EN),ey=new Float32Array(EN),ev=new Float32Array(EN),ep=new Float32Array(EN);
for(let i=0;i<EN;i++){ex[i]=R()*1280;ey[i]=R()*720;ev[i]=0.4+R()*1.2;ep[i]=R()*6;}

function drawTitle(np){
X.drawImage(np?tb0.c:tb.c,0,0);
for(let i=0;i<tfires.length;i++){
const f=0.6+0.4*Math.sin(T*9+i*2);
X.save();X.translate(tfires[i][0],tfires[i][1]);X.globalAlpha=f;X.fillStyle=glow;X.fillRect(-70,-70,140,140);X.restore();
}
X.fillStyle='#ffffff';
for(let i=0;i<EN;i++){
ey[i]+=ev[i]*1.3;ex[i]+=Math.sin(T*1.5+ep[i])*0.6-0.4;
if(ey[i]>726){ey[i]=-6;ex[i]=R()*1280;}
if(ex[i]<-6)ex[i]=1286;
X.globalAlpha=0.5+0.4*Math.abs(Math.sin(T*2+ep[i]));
X.fillRect(ex[i],ey[i],2.4,2.4);
}
const pu=0.6+0.4*Math.sin(T*2.2);X.globalAlpha=0.5*pu;X.fillStyle=starG;X.fillRect(230,18,200,200);
X.globalAlpha=1;X.textAlign='left';
}
