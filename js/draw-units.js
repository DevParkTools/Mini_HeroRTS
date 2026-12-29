const bCache={};
function bldRaw(k,team,g,x,y,ph,race){
const bn=BLB[k]&&BLB[k][race];
if(BLS[bn]){shadow(g,x+8,y,BLSH[k]);blDraw(g,bn,0,x,y,1);return;}
if(k==='altar'){if(race===1)orcAltar(g,x,y);else if(race===2)undeadAltar(g,x,y);else if(race===3)elfAltar(g,x,y);else altarS(g,x,y,0);return;}
if(k==='tavern'){if(race===1)orcTavern(g,x,y);else if(race===2)undeadTavern(g,x,y);else if(race===3)elfTavern(g,x,y);else tavernS(g,x,y,race);return;}
if(k==='tower'){
if(race===0)towerS(g,x,y,34,74,'#b8a88a','#3a6fc2','#3a8aff',ph,false);
else if(race===1)orcTower(g,x,y,ph);
else if(race===2)undeadTower(g,x,y,ph);
else elfTower(g,x,y,ph);
return;
}
if(race===2){if(k==='hall')undeadHall(g,x,y);else if(k==='rax')undeadRax(g,x,y);else undeadFarm(g,x,y);return;}
if(race===3){if(k==='hall')elfHall(g,x,y);else if(k==='rax')elfRax(g,x,y);else elfFarm(g,x,y);return;}
if(race===1){
if(k==='hall')orcHall(g,x,y);else if(k==='rax')orcRax(g,x,y);else orcFarm(g,x,y);
}else{
if(k==='hall')hallS(g,x,y);else if(k==='rax')raxS(g,x,y);else farmS(g,x,y);
}
}
function drawBldSprite(b,g){
const race=b.race===undefined?G.race[b.team]:b.race;
bldRaw(b.k,b.team,g,b.x,b.y,b.ph||0,race);
}

function priestBody(g,r,ph){
const c=RACES[r].col,sk=r===2?'#eef0dc':'#e5bd94',bob=Math.sin(ph*2)*0.8;
g.translate(0,bob);
poly(g,[-9,0,9,0,6,-26,-6,-26],c,1.6);
box(g,-6,-28,12,4,'#f3ead0',1.2);
circ(g,0,-34,6,sk,1.3);
poly(g,[-7,-36,0,-48,7,-36],c,1.3);
g.strokeStyle='#6b4627';g.lineWidth=3;g.beginPath();g.moveTo(13,0);g.lineTo(13,-42);g.stroke();
circ(g,13,-45,4,r===2?'#b07cff':'#9fe3ff',1.2);
g.translate(0,-bob);
}
function siegeBody(g,r,ph){
const c=RACES[r].col;
g.strokeStyle='#2a1a0a';
box(g,-18,-14,36,8,'#7a5636',1.6);
circ(g,-13,-3,8,'#4a3320',1.6);circ(g,13,-3,8,'#4a3320',1.6);
circ(g,-13,-3,2.5,'#8a6a40',0);circ(g,13,-3,2.5,'#8a6a40',0);
const a=-0.75+Math.sin(ph)*0.04;
g.save();g.translate(-4,-14);g.rotate(a);
g.strokeStyle='#5a3a1a';g.lineWidth=5;g.beginPath();g.moveTo(0,0);g.lineTo(26,0);g.stroke();
circ(g,28,0,6,'#6b6b72',1.6);
g.restore();
tri(g,-22,-14,-14,-30,-6,-14,c,1.4);
}
function unitBody(g,k,team,ph,wk,ro){
unitBodyR(g,k,G.race[team],ph,wk,ro);
}
function unitBodyRace(g,k,r,ph){unitBodyR(g,k,r,ph,false,12);}
function unitBodyR(g,k,r,ph,wk,ro){
if(r===undefined){
g.strokeStyle='rgba(230,200,90,.7)';g.lineWidth=2;g.beginPath();g.ellipse(0,2,ro*1.3,ro*0.55,0,0,7);g.stroke();
}
if(k==='merc'){g.strokeStyle='rgba(230,200,90,.7)';g.lineWidth=2;g.beginPath();g.ellipse(0,2,ro*1.3,ro*0.55,0,0,7);g.stroke();}
figUnit(g,k,r,ph,wk,ro);
}

const SPC=new Map(),SPS=RS>1.25?2:1.6,SPW=96,SPH=112,SPOX=48,SPOY=86,KIX={worker:0,foot:1,archer:2,knight:3,priest:4,siege:5,flyer:6,merc:7,creep:8,ogre:9,hero:10,mage:11};
let spCount=0;
function spriteClear(){SPC.clear();spCount=0;}
function bodyCached(g,u,wk,dirI,sw){
if(blReady)return false;
const r=G.race[u.team],ki=KIX[u.k];
if(ki===undefined||u.k==='hero'||u.k==='flyer'||wk)return false;
const TWO=6.2832;
const wq=u.moving?Math.floor((((u.wp||0)%TWO)+TWO)%TWO/TWO*8):0;
const swq=sw>0?1+Math.min(5,Math.floor(sw/0.25*6)):0;
const qi=Math.floor((((T*3+u.ph)%TWO)+TWO)%TWO/TWO*10);
const key=((((((((ki*6+(r===undefined?0:r+1))*5+dirI)*8+wq)*7+swq)*10+qi)*2+(wk?1:0))*2+(u.moving?1:0))*2+(u.pc>0?1:0))*3+(WTOOL==='axe'?1:(WTOOL==='hammer'?2:0));
let c=SPC.get(key);
if(c===undefined){
if(spCount>=360)spriteClear();
c=document.createElement('canvas');c.width=Math.round(SPW*SPS);c.height=Math.round(SPH*SPS);
const cg=c.getContext('2d');
cg.scale(SPS,SPS);cg.translate(SPOX,SPOY);
const sT=T,sUA=UA;
T=qi/10*TWO/3;
UA={dir:dirI,wp:u.moving?wq/8*TWO:0,mv:u.moving,sw:swq>0?(swq-0.5)/6*0.25:0,cs:u.pc>0?1:0};
unitBody(cg,u.k,u.team,0,wk,u.r);
T=sT;UA=sUA;
SPC.set(key,c);spCount++;
}
g.drawImage(c,-SPOX,-SPOY,SPW,SPH);
return true;
}
function drawUnit(u){
if(u.veil&&u.team!==0)return;
const g=X;
if(u.team===2&&u.ord==='idle'&&nightAmt()>0.5){g.fillStyle='#cfe3ff';g.font='bold 15px sans-serif';g.fillText('z',u.x+8,u.y-u.r*2-2+Math.sin(T*2+u.id)*2);}
g.save();
if(u.veil)g.globalAlpha=0.45;
let ox=0;
const sn=u.swing>0?Math.min(1,u.swing/((u.k!=='worker'&&u.sd)||0.25)):0;
if(sn>0)ox=u.face*Math.sin(sn*3.14)*(u.wpn==='spear'?9:(u.wpn==='axe'||u.wpn==='club'||u.wpn==='hammer'||u.wpn==='bone'?7:5));
if(u.fly){g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(u.x,u.y+4,u.r*1.3,u.r*0.5,0,0,7);g.fill();}
const rcv=u.rc>0?u.rc*28:0;
g.translate(u.x+ox+(rcv?u.rdx*rcv:0),u.y-(u.fly?34+Math.sin(T*3+u.ph)*3:(u.moving?Math.abs(Math.sin(u.wp||0))*-2.2:0))+(rcv?u.rdy*rcv*0.5:0)+(u.fly&&sn>0?Math.sin(sn*3.14)*10:0));
const tvx=u.fx||0,tvy=u.fy===undefined?1:u.fy;
if(u.sfx===undefined){u.sfx=tvx;u.sfy=tvy;u.stt=T;}
const tk=Math.min(1,Math.max(0,T-u.stt)*16);u.stt=T;
u.sfx+=(tvx-u.sfx)*tk;u.sfy+=(tvy-u.sfy)*tk;
const fvx=u.sfx,fvy=u.sfy;
const ax=Math.abs(fvx),ay=Math.abs(fvy);
const dirI=ay>ax*2.1?(fvy>0?0:2):(ay<ax*0.47?1:(fvy>0?3:4));
const dirO=dirI>2?1:dirI;
if(dirI===1||dirI>2){const fl=Math.max(-1,Math.min(1,fvx*3));g.scale((fl<0?-1:1)*Math.max(0.3,Math.abs(fl)),1);}
if(!u.fly&&u.hp>0){if(sn>0){const sq=Math.sin(sn*3.14);g.scale(1+0.07*sq,1-0.06*sq);}else if(!u.moving)g.scale(1,1+Math.sin(T*2+u.ph)*0.014);}
UA={dir:dirI,wp:u.wp||0,mv:u.moving,sw:sn*0.25,cs:(u.cast>0||u.pc>0)?1:0};
const lean=u.moving?Math.max(-1,Math.min(1,fvx))*0.07:0;
if(lean)g.rotate(lean);
if(u.sil>0){g.fillStyle='#c9a0ff';g.font='400 14px sans-serif';g.textAlign='center';g.fillText('침묵',0,-u.r*2-8+Math.sin(T*6)*2);g.textAlign='left';}
if(u.cast>0){g.save();g.strokeStyle='rgba(255,240,170,'+Math.min(1,u.cast*2).toFixed(2)+')';g.lineWidth=3;g.beginPath();g.ellipse(0,3,u.r*(1.2+(0.5-u.cast)*3),u.r*(0.5+(0.5-u.cast)*1.4),0,0,7);g.stroke();g.restore();}
if(u.stun>0){g.fillStyle='#ffe066';g.font='400 16px sans-serif';g.textAlign='center';g.fillText('✦ ✦',0,-u.r*2-8+Math.sin(T*8)*2);g.textAlign='left';}
if(u.slow>0){g.strokeStyle='rgba(150,220,255,.9)';g.lineWidth=2.5;g.beginPath();g.ellipse(0,3,u.r*1.4,u.r*0.6,0,0,7);g.stroke();}
if(u.buff>0){g.strokeStyle='rgba(255,170,60,.85)';g.lineWidth=3;g.beginPath();g.ellipse(0,2,u.r*1.5,u.r*0.65,0,0,7);g.stroke();}
if(u.k==='hero'&&u.hp>0){g.save();g.globalAlpha=0.16+0.05*Math.sin(T*2);g.strokeStyle=u.ht===0?'#ffb347':u.ht===1?'#8fc4ff':'#7dff8a';g.lineWidth=1.5;g.setLineDash([6,6]);g.beginPath();g.ellipse(0,3,330,330*0.55,0,0,7);g.stroke();g.restore();}
if(u.k==='hero'&&u.ht){g.save();g.strokeStyle=u.ht===1?'#8fc4ff':'#d09bff';g.lineWidth=2;g.globalAlpha=0.9;g.beginPath();g.ellipse(0,3,u.r*1.55,u.r*0.68,0,0,7);g.stroke();g.restore();}
if(u.team<2){g.globalAlpha=0.85;g.strokeStyle=G.col[u.team];g.lineWidth=2;g.beginPath();g.ellipse(0,3,u.r*1.2,u.r*0.5,0,0,7);g.stroke();g.globalAlpha=1;}
const wk=u.k==='worker'&&(u.swing>0||(u.ord==='gather'&&u.gph===1)||(u.ord==='build'&&!u.moving));
WTOOL=u.k==='worker'?(u.ord==='build'?'hammer':(u.ord==='gather'&&u.ctype==='wood'&&!(u.carry>0)?'axe':null)):null;
if(wk&&u.hp>0&&!u.hidden){const e=0.5+0.5*Math.sin(T*9+u.ph);g.translate(0,e*2.6);if(dirO===1)g.rotate(0.14*e);g.scale(1+0.05*e,1-0.08*e);}
UHT=u.ht||0;
if(!(G.units.length>50&&bodyCached(g,u,wk,dirI,sn*0.25)))unitBody(g,u.k,u.team,u.ph,wk,u.r);
UHT=0;WTOOL=null;
if(u.k==='worker'&&u.carry>0){
const bb=Math.sin((u.wp||0)*2)*(u.moving?1.2:0);
if(u.ctype==='gold'){
const sx=dirO===1?-9:(dirO===0?-11:0),sy=(dirO===0?-12:-22)+bb;
const sc=dirO===2?1.25:1;
g.save();g.translate(sx,sy);g.scale(sc,sc);
g.beginPath();g.ellipse(0,0,6.5,7.5,0,0,7);g.fillStyle='#9a7a42';g.fill();g.strokeStyle='#3a2810';g.lineWidth=1.4;g.stroke();
tri(g,-3,-6,0,-11,3,-6,'#7a5a2a',1.2);
g.fillStyle='#ffd84a';g.beginPath();g.arc(-1.5,-1,2.3,0,7);g.fill();g.beginPath();g.arc(2,2,1.8,0,7);g.fill();
g.fillStyle='rgba(255,255,255,'+(0.5+0.4*Math.sin(T*6+u.ph)).toFixed(2)+')';g.fillRect(-2.5,-2,1.6,1.6);
g.restore();
}else{
g.save();g.translate(dirO===1?-3:0,(dirO===0?-27:-28)+bb);g.rotate(dirO===1?-0.55:-0.3);
box(g,-11,-3,22,5,'#8a5a30',1.3);box(g,-10,2,20,4.5,'#7a4e28',1.3);
g.fillStyle='#d9b27a';g.beginPath();g.ellipse(11,-0.5,1.8,2.5,0,0,7);g.fill();g.beginPath();g.ellipse(10,4.2,1.8,2.2,0,0,7);g.fill();
g.restore();
}
}
if(u.shield>0){
g.fillStyle='rgba(120,190,255,.22)';g.strokeStyle='rgba(190,230,255,.85)';g.lineWidth=2;
g.beginPath();g.ellipse(0,-20,u.r*1.8,u.r*2.1,0,0,7);g.fill();g.stroke();
}
if(sn>0&&u.k!=='worker'&&u.k!=='archer'&&u.k!=='priest'&&u.k!=='mage'&&u.k!=='siege'){
g.strokeStyle='rgba(255,255,255,'+sn.toFixed(2)+')';g.lineWidth=3;
g.beginPath();
if(dirO===1)g.arc(14,-18,15,-1.1,1.1);else if(dirO===0)g.arc(0,-8,16,0.5,2.64);else g.arc(0,-30,16,3.64,5.78);
g.stroke();
}
UA=null;
if(u.flash>0){g.globalAlpha=0.5;g.fillStyle='#fff';g.beginPath();g.ellipse(0,-18,u.r+4,u.r+12,0,0,7);g.fill();}
g.restore();
}

function drawBld(b){
const g=X;
{const rcb=G.race[b.team];if(rcb===2||rcb===3){g.fillStyle=rcb===2?'rgba(34,16,52,.4)':'rgba(90,170,80,.24)';g.beginPath();g.ellipse(b.x,b.y+8,b.r*2.2,b.r*1.05,0,0,7);g.fill();}}
g.globalAlpha=0.7;g.strokeStyle=G.col[b.team];g.lineWidth=3;g.beginPath();g.ellipse(b.x,b.y+4,b.r*1.15,b.r*0.55,0,0,7);g.stroke();g.globalAlpha=1;
if(!b.done)g.globalAlpha=0.45+0.4*b.prog;
drawBldSprite(b,g);
g.globalAlpha=1;
if(!b.done){
g.strokeStyle='#6b4627';g.lineWidth=3;
for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(b.x+i*b.r*0.7,b.y);g.lineTo(b.x+i*b.r*0.7,b.y-b.r*1.1);g.stroke();}
g.beginPath();g.moveTo(b.x-b.r*0.9,b.y-b.r*0.5);g.lineTo(b.x+b.r*0.9,b.y-b.r*0.5);g.stroke();
}
if(b.done&&b.hp<b.mhp*0.4){
for(let i=0;i<2;i++){
const f=0.7+0.3*Math.sin(T*13+i*2),fx=b.x+(i?b.r*0.35:-b.r*0.35),fy=b.y-b.r*0.9;
g.fillStyle='rgba(255,140,40,.9)';
g.beginPath();g.moveTo(fx-7,fy);g.quadraticCurveTo(fx,fy-30*f,fx+7,fy);g.closePath();g.fill();
g.fillStyle='rgba(90,90,90,.45)';g.beginPath();g.arc(fx+Math.sin(T*2+i)*4,fy-34-(T*30%20),9,0,7);g.fill();
}
}
}
