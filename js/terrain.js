let G=null;
let nid=1;
const grid=new Map();

function buildRaceGround(){
G.rg=[];
const hs=[PH,EH];
for(let t=0;t<2;t++){
const r=G.race[t],c=mk(640,440),g=c.g;
let sd=777+t*131+r*17;const q=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
const cx=320,cy=220;
const blob=(x,y,rx,ry,col,al)=>{g.globalAlpha=al;g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();};
const soft=(x,y,rr,rgb,a0)=>{const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,'rgba('+rgb+','+a0+')');gr.addColorStop(1,'rgba('+rgb+',0)');g.globalAlpha=1;g.fillStyle=gr;g.fillRect(x-rr,y-rr,rr*2,rr*2);};
soft(cx,cy,300,['120,170,240','240,130,110','170,130,240','110,210,140'][r],0.42);
g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=7;g.setLineDash(r===2?[26,14]:[]);g.beginPath();g.ellipse(cx,cy,290,176,0,0,7);g.stroke();g.setLineDash([]);
if(r===3){g.lineWidth=4;g.beginPath();for(let i=0;i<6;i++){const a=-1.571+i*2.513;g.lineTo(cx+Math.cos(a)*280,cy+Math.sin(a)*168);}g.stroke();}
g.save();g.translate(cx+170,cy+112);g.rotate(-0.12);g.font='400 34px '+TITLEF;g.textAlign='center';g.fillStyle='rgba(255,255,255,.92)';g.fillText((r+1)+'반 땅',0,0);g.restore();
for(let i=0;i<18;i++){const a=q()*6.283,d=130+q()*120;blob(cx+Math.cos(a)*d,cy+Math.sin(a)*d*0.6,4,2.4,'#fff',0.6);}
g.globalAlpha=1;
G.rg.push({c:c.c,x:hs[t].x-cx,y:hs[t].y-cy+10});
}
}
function buildTerrain(){
const MP=MAPS[opt.map]||MAPS[0];
terrS=RS>1.15?1.4:1;
terr=mk(Math.round(WW*terrS),Math.round(WH*terrS));
const g=terr.g;
g.scale(terrS,terrS);
g.fillStyle=MP.base;g.fillRect(0,0,WW,WH);
const bl=MP.bc.map(function(c){
const m=mk(96,96),gr=m.g.createRadialGradient(48,48,0,48,48,48);
gr.addColorStop(0,c);gr.addColorStop(1,MP.fade);
m.g.fillStyle=gr;m.g.fillRect(0,0,96,96);
return m.c;
});
for(let i=0;i<Math.round(460*MS*MS);i++){
const x=R()*WW,y=R()*WH,r=50+R()*110;
g.drawImage(bl[i%4],x-r,y-r,r*2,r*2);
}
g.globalAlpha=0.3;g.drawImage(DPGfx.relief(480,Math.round(480*WH/WW),17,34,1.1),0,0,WW,WH);g.globalAlpha=1;
g.lineCap='round';g.lineWidth=1.5;
for(let i=0;i<Math.round(3600*MS*MS);i++){
const x=R()*WW,y=R()*WH;
g.strokeStyle=i%2?MP.s1:MP.s2;
g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-0.5)*5,y-4-R()*5);g.stroke();
}
g.fillStyle='rgba(200,154,94,.75)';
const pt=[[PH.x,PH.y,170,90],[EH.x,EH.y,170,90],[M0.x,M0.y,100,60],[M1.x,M1.y,100,60],[1000*MS,540*MS,100,60]];
for(let i=0;i<pt.length;i++){g.beginPath();g.ellipse(pt[i][0],pt[i][1],pt[i][2],pt[i][3],0,0,7);g.fill();}
g.globalAlpha=0.95;
g.strokeStyle='#fff8e8';g.lineWidth=74;
g.beginPath();g.moveTo(PH.x,PH.y);g.bezierCurveTo(700*MS,1010*MS,1100*MS,420*MS,EH.x,EH.y);g.stroke();
g.strokeStyle='#d8a868';g.lineWidth=62;g.stroke();
g.globalAlpha=1;
if(blReady){
const Q=mb(7),dk=MP.tile==='흙'?BLD2:(MP.tile==='눈밭'?BLF:BLG),n=Math.round((MP.tile==='잔디'?520:260)*MS*MS);
for(let i=0;i<n;i++)blDraw(g,dk[i%3],0,Q()*WW,Q()*WH,0.7+Q()*0.5);
if(MP.tile==='잔디')for(let i=0;i<Math.round(70*MS*MS);i++)blDraw(g,BLW[i%3],0,Q()*WW,Q()*WH,1);
}
const fc=MP.fc;
for(let i=0;i<Math.round(260*MS*MS);i++){g.fillStyle=fc[i%4];g.beginPath();g.arc(R()*WW,R()*WH,1.8,0,7);g.fill();}
for(let i=0;i<Math.round(60*MS*MS);i++){
const x=R()*WW,y=R()*WH,r=3+R()*6;
if(blDraw(g,BLP[i%3],0,x,y,0.45+r*0.09))continue;
g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+2,y+2,r*1.4,r*0.7,0,0,7);g.fill();
ell(g,x,y,r*1.4,r,'#8f8c94',1.2);
g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.ellipse(x-1,y-r*0.3,r*0.8,r*0.4,0,0,7);g.fill();
}
g.save();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=7;for(let i=0;i<4;i++){g.beginPath();g.ellipse(WW/2,WH/2,WW*0.36+i*52,WH*0.33+i*46,0,0,7);g.stroke();}g.beginPath();g.moveTo(WW/2,0);g.lineTo(WW/2,WH);g.stroke();g.strokeRect(60,60,WW-120,WH-120);g.restore();
for(let i=0;i<MP.hg.length;i++){
const p=MP.hg[i];
g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(p[0]+6,p[1]+22,p[2]+10,p[3]+8,0,0,7);g.fill();
g.fillStyle=MP.cliff;g.beginPath();g.ellipse(p[0],p[1]+16,p[2],p[3],0,0,7);g.fill();
g.fillStyle=MP.cliff;g.fillRect(p[0]-p[2],p[1],p[2]*2,16);
g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=2;g.beginPath();g.ellipse(p[0],p[1]+16,p[2],p[3],0,0,Math.PI);g.stroke();
g.fillStyle=MP.top;g.beginPath();g.ellipse(p[0],p[1],p[2],p[3],0,0,7);g.fill();
g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2.5;g.stroke();
g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(p[0]-12,p[1]-10,p[2]*0.6,p[3]*0.4,0,0,7);g.fill();
}
ell(g,LAKE.x,LAKE.y,LAKE.rx+16,LAKE.ry+14,MP.bank,2.5);
const wg=g.createRadialGradient(LAKE.x,LAKE.y,10,LAKE.x,LAKE.y,LAKE.rx);
wg.addColorStop(0,MP.w0);wg.addColorStop(1,MP.w1);
g.beginPath();g.ellipse(LAKE.x,LAKE.y,LAKE.rx,LAKE.ry,0,0,7);g.fillStyle=wg;g.fill();
g.lineWidth=2;g.strokeStyle='#17406f';g.stroke();
g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(LAKE.x-30,LAKE.y-14,60,16,0,0,7);g.fill();
mmImg=mk(MM.w,MM.h);
const m=mmImg.g;
m.drawImage(terr.c,0,0,terr.c.width,terr.c.height,0,0,MM.w,MM.h);
}

let vig=mk(1280,VH);
function rebuildVig(){
vig=mk(Math.ceil(W/4),Math.ceil(VH/4));
const g=vig.g;
g.scale(0.25,0.25);
const gr=g.createRadialGradient(W/2,VH/2,Math.min(W,VH)*0.5,W/2,VH/2,Math.max(W,VH)*0.62);
gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.45)');
g.fillStyle=gr;g.fillRect(0,0,W,VH);
}
rebuildVig(); window.__vigReady=true;
