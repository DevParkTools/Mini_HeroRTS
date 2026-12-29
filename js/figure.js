let UA=null,WTOOL=null;
const FSK=['#e5bd94','#719d51','#eef0dc','#f0d3b0'];
const FSPEC={};
function figSpec(k,r){
if(k==='mage')k='priest';
const key=k+'_'+r;
if(FSPEC[key])return FSPEC[key];
let s;
if(r===undefined||k==='merc'){
if(k==='ogre')s={sc:2.0,bw:18,skin:'#8d93a0',armor:'#5a5f6c',trim:'#b8bcc8',pants:'#3a3d46',boot:'#22242a',helm:'brow',helmCol:'#5a5f6c',weapon:'club',wcol:'#7b5230'};
else if(k==='merc')s={sc:1.7,bw:17,skin:'#a07a4a',armor:'#6b4a2e',trim:'#d8b050',pants:'#3a2a1e',boot:'#22160e',helm:'horn',helmCol:'#d7d2c0',weapon:'axe',wcol:'#aeb4c0'};
else s={sc:1.05,bw:13,skin:'#b38a58',armor:'#6a4a2a',trim:'#8a6a3a',pants:'#3a2a1e',boot:'#22160e',helm:'horn',helmCol:'#d7d2c0',weapon:'club',wcol:'#7b5230',tusk:1};
s.rc=(r===undefined?-1:r);FSPEC[key]=s;return s;
}
const A=[
{armor:'#3b6fd8',trim:'#f0c850',pants:'#4a3a30',boot:'#2c2018',helm:'knight',helmCol:'#d7dcec',plume:'#d83a3a',shield:'#2a4fa8',wcol:'#f4f6ff',weapon:'sword',cape:'#2a4fa8'},
{armor:'#7a3b2a',trim:'#c9a24a',pants:'#3f3027',boot:'#2a1a10',helm:'horn',helmCol:'#efe9d6',wcol:'#aeb4c0',weapon:'axe',tusk:1},
{armor:'#4a3a5a',trim:'#b07cff',pants:'#2a2238',boot:'#1a1424',helm:'skull',helmCol:'#eef0dc',wcol:'#9aa09a',weapon:'sword',cape:'#3a2a4a'},
{armor:'#3f7a4a',trim:'#d8f08a',pants:'#2d4a2a',boot:'#2a1a10',helm:'elf',helmCol:'#3f7a4a',wcol:'#8a6038',weapon:'spear',cape:'#2f5a38'}
][r];
s={sc:1,bw:15,skin:FSK[r],armor:A.armor,trim:A.trim,pants:A.pants,boot:A.boot,helm:A.helm,helmCol:A.helmCol,plume:A.plume,shield:null,wcol:A.wcol,weapon:A.weapon,cape:A.cape,tusk:A.tusk};
if(k==='foot'){if(r===0||r===3)s.shield=r===0?A.shield:'#3a6a3a';if(r===2)s.shield='#6a6a62';}
else if(k==='archer'){
s.sc=0.93;s.bw=13;s.shield=null;s.weapon=r===1?'spear':'bow';s.wcol=r===1?'#7b5230':'#8a5a30';
s.armor=['#5f8a3a','#8a5a30','#3a2a4a','#2f6a3a'][r];
if(r===0){s.helm='hood';s.helmCol='#4a6a2a';}
if(r===2){s.helm='hood';s.helmCol='#2a2038';}
}
else if(k==='knight'){s.sc=1.28;s.bw=18;s.armor=['#2a4fa8','#5a2a1e','#34283f','#2a5a36'][r];if(r===0||r===3)s.shield=r===0?A.shield:'#3a6a3a';s.weapon=r===0?'sword':(r===1?'axe':(r===2?'bone':'spear'));}
else if(k==='priest'){s.robe=true;s.helm=['hood','horn','skull','antler'][r];s.stf=[null,'totem','bone','moon'][r];s.tusk=r===1?1:0;s.helmCol=r===2?'#2a2038':(r===1?'#efe9d6':(r===3?'#8a5a30':'#f3ead0'));s.armor=r===2?'#34283f':(r===1?'#7a3b2a':(r===3?'#3f7a4a':'#f3ead0'));s.weapon='staff';s.wcol='#6b4627';s.orb=r===2?'#b07cff':'#9fe3ff';s.shield=null;s.sc=0.95;}
else if(k==='worker'){const WC=[['#b8905c','#e5bd94'],['#7a3b2a','#8aa860'],['#3a3347','#e6e0c8'],['#3f7a4a','#f0d3b0']][r];s.sc=0.95;s.bw=13;s.armor=WC[0];s.skin=WC[1];s.pants=['#5a4632','#4a3422','#2a2238','#2d4a2a'][r];s.helm=['hat','band','skull','leaf'][r];s.helmCol=['#c9a24a','#c4412f','#3a3347','#5fc060'][r];s.tusk=r===1?1:0;s.weapon='pick';s.wcol='#8a6038';s.shield=null;s.cape=null;}
else if(k==='hero'){
s.sc=1.55;s.bw=17;s.cape=A.cape||'#6a2a2a';s.crown=1;
if(r===0){s.armor='#b9c9f2';s.helmCol='#e8ecf8';s.weapon='hammer';s.wcol='#f0c850';s.shield='#2a4fa8';s.glow='140,200,255';}
else if(r===1){s.sc=1.8;s.weapon='axe';s.wcol='#cfd4de';s.glow='255,120,90';s.armor='#8a3a26';}
else if(r===2){s.sc=1.7;s.weapon='staff';s.wcol='#6b4627';s.orb='#b07cff';s.glow='190,130,255';s.armor='#2a2036';s.robe=true;}
else{s.weapon='bow';s.wcol='#8a5a30';s.glow='120,255,160';s.armor='#2f6a3a';s.sc=1.5;}
}
if(r===1){s.bw+=3;s.sc*=1.04;}else if(r===3){s.bw-=2;s.sc*=1.07;}else if(r===2){s.sc*=0.98;}
s.kk=k;s.rc=(r===undefined?-1:r);FSPEC[key]=s;return s;
}

function limb(g,x1,y1,x2,y2,w,col){
g.lineCap='round';
g.strokeStyle=OUT;g.lineWidth=w+2.4;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
g.strokeStyle=col;g.lineWidth=w;g.stroke();
}

function wpn(g,sp,hx,hy,ang,pull){
g.save();g.translate(hx,hy);g.rotate(ang);
const w=WTOOL||sp.weapon,c=WTOOL?(WTOOL==='hammer'?'#7d828e':'#c4c9d4'):(sp.wcol||'#ccc');
switch(w){
case 'sword':limb(g,0,2,0,-17,3,c);limb(g,-3.5,-1,3.5,-1,2.2,sp.trim);break;
case 'axe':limb(g,0,5,0,-20,2.6,'#7b5230');g.beginPath();g.moveTo(1,-20);g.lineTo(10,-23);g.lineTo(9,-9);g.lineTo(1,-12);g.closePath();P(g,c,1.4);break;
case 'spear':limb(g,0,8,0,-27,2.2,'#7b5230');tri(g,-2.6,-26,0,-35,2.6,-26,c==='#8a6038'?'#cfd4de':c,1.2);break;
case 'bow':{g.strokeStyle=OUT;g.lineWidth=4.4;g.beginPath();g.arc(-2,-4,13,-1.25,1.25);g.stroke();g.strokeStyle=c;g.lineWidth=2.4;g.stroke();
g.strokeStyle='rgba(240,240,230,.9)';g.lineWidth=1;g.beginPath();g.moveTo(-2+Math.cos(-1.25)*13,-4+Math.sin(-1.25)*13);g.lineTo(-2-(pull||0)*11,-4);g.lineTo(-2+Math.cos(1.25)*13,-4+Math.sin(1.25)*13);g.stroke();
if(pull>0.08){const ax=-2-pull*11;g.strokeStyle='#e8dcc0';g.lineWidth=1.8;g.beginPath();g.moveTo(ax,-4);g.lineTo(15,-4);g.stroke();tri(g,15,-6.5,21,-4,15,-1.5,'#cfd4de',1);}
break;}
case 'staff':
if(sp.stf==='totem'){limb(g,0,8,0,-25,2.8,'#5a3a1e');tri(g,-3,-30,-10,-41,-1,-33,'#c4412f',1);tri(g,3,-30,10,-39,1,-33,'#e8c850',1);skullS(g,0,-29,4.6);circ(g,0,-29,1.6,sp.orb||'#ff9a5a',0);}
else if(sp.stf==='bone'){limb(g,0,8,0,-25,2.8,'#e6e0c8');glowDisc(g,0,-29,9,'176,124,255');skullS(g,0,-29,4.6);circ(g,0,-36,2.2,sp.orb||'#b07cff',1);}
else if(sp.stf==='moon'){limb(g,0,8,0,-25,2.6,'#8a5a30');glowDisc(g,0,-31,10,'200,235,255');g.beginPath();g.arc(0,-31,6,0.6,5.7);g.arc(2.8,-31,4.8,5.5,0.8,true);g.closePath();P(g,'#fff6c8',1.2);}
else{limb(g,0,8,0,-25,2.6,c);circ(g,0,-28,4,sp.orb||'#9fe3ff',1.2);g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(-1.2,-29.2,1.4,0,7);g.fill();}
break;
case 'hammer':limb(g,0,6,0,-20,2.8,'#8a6038');box(g,-6,-28,12,9,c,1.5);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-5,-27,3,7);break;
case 'bone':limb(g,0,3,0,-18,3.2,'#e8e4cf');circ(g,0,-19,3.4,'#e8e4cf',1.2);break;
case 'club':limb(g,0,5,0,-16,3.4,c);circ(g,0,-18,5,c,1.4);break;
case 'pick':limb(g,0,5,0,-17,2.4,c);limb(g,-6,-16,6,-16,2.6,'#c4c9d4');break;
}
g.restore();
}

function helmDraw(g,sp,dir,hy,r0){
const hc=sp.helmCol,h=sp.helm;
if(h==='knight'){
g.beginPath();g.arc(0,hy-0.5,r0+0.8,Math.PI,0);g.lineTo(r0+0.8,hy+(dir===2?4:1));g.lineTo(-r0-0.8,hy+(dir===2?4:1));g.closePath();P(g,hc,1.5);
if(dir===0){box(g,-4.5,hy-1,9,2.6,'#1f1826',1);}
else if(dir===1){box(g,0.5,hy-1,6.5,2.6,'#1f1826',1);}
if(sp.plume){tri(g,dir===1?-3:-2.4,hy-r0,dir===1?-5:0,hy-r0-10,dir===1?1:2.4,hy-r0,sp.plume,1);}
}else if(h==='horn'){
if(dir===0){g.strokeStyle=OUT;g.lineWidth=4.8;g.beginPath();g.moveTo(-5.5,hy-4);g.quadraticCurveTo(-13,hy-7,-10,hy-17);g.moveTo(5.5,hy-4);g.quadraticCurveTo(13,hy-7,10,hy-17);g.stroke();g.strokeStyle=hc;g.lineWidth=2.8;g.stroke();}
else if(dir===1){g.strokeStyle=OUT;g.lineWidth=4.8;g.beginPath();g.moveTo(-1,hy-5);g.quadraticCurveTo(-6,hy-9,-1,hy-17);g.stroke();g.strokeStyle=hc;g.lineWidth=2.8;g.stroke();}
else{g.strokeStyle=OUT;g.lineWidth=4.8;g.beginPath();g.moveTo(-5.5,hy-4);g.quadraticCurveTo(-13,hy-7,-10,hy-17);g.moveTo(5.5,hy-4);g.quadraticCurveTo(13,hy-7,10,hy-17);g.stroke();g.strokeStyle=hc;g.lineWidth=2.8;g.stroke();}
}else if(h==='hood'){
g.beginPath();g.arc(0,hy-0.5,r0+1.8,Math.PI*0.95,Math.PI*0.05);g.lineTo(0,hy-r0-8);g.closePath();P(g,hc,1.5);
if(dir===2){circ(g,0,hy,r0+1.6,hc,1.5);}
}else if(h==='hat'){
g.beginPath();g.ellipse(0,hy-4.5,r0+4,3,0,0,7);P(g,hc,1.3);g.beginPath();g.arc(0,hy-5,r0-1.5,Math.PI,0);P(g,hc,1.3);
}else if(h==='elf'){
g.beginPath();g.arc(0,hy-0.5,r0+0.6,Math.PI*1.02,-0.02);P(g,sp.helmCol,1.3);
if(dir!==1){tri(g,-r0-0.5,hy-1,-r0-7,hy-5,-r0,hy+3,sp.skin,1);tri(g,r0+0.5,hy-1,r0+7,hy-5,r0,hy+3,sp.skin,1);}
else tri(g,-1,hy-1,-6,hy-6,-3,hy+3,sp.skin,1);
}else if(h==='band'){
if(dir===0){box(g,-r0-0.4,hy-4.2,r0*2+0.8,3.2,hc,1);}else if(dir===1){box(g,-r0-0.4,hy-4.2,r0*2+0.8,3.2,hc,1);tri(g,-r0,hy-3,-r0-6,hy-1,-r0,hy,hc,1);}else box(g,-r0-0.4,hy-4.2,r0*2+0.8,3.2,hc,1);
}else if(h==='leaf'){
g.beginPath();g.arc(0,hy-0.5,r0+0.6,Math.PI*1.02,-0.02);P(g,'#2f7a3a',1.3);
tri(g,-5,hy-6,-9,hy-16,-1,hy-7,hc,1);tri(g,5,hy-6,9,hy-15,1,hy-7,'#3f9a4a',1);
if(dir!==1){tri(g,-r0-0.5,hy-1,-r0-7,hy-5,-r0,hy+3,sp.skin,1);tri(g,r0+0.5,hy-1,r0+7,hy-5,r0,hy+3,sp.skin,1);}
else tri(g,-1,hy-1,-6,hy-6,-3,hy+3,sp.skin,1);
}else if(h==='antler'){
g.beginPath();g.arc(0,hy-0.5,r0+1.8,Math.PI*0.95,Math.PI*0.05);g.lineTo(0,hy-r0-6);g.closePath();P(g,'#2f6a3a',1.5);
g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(-3,hy-r0-1);g.quadraticCurveTo(-9,hy-r0-6,-8,hy-r0-14);g.moveTo(-7,hy-r0-6);g.lineTo(-12,hy-r0-8);g.moveTo(3,hy-r0-1);g.quadraticCurveTo(9,hy-r0-6,8,hy-r0-14);g.moveTo(7,hy-r0-6);g.lineTo(12,hy-r0-8);g.stroke();
g.strokeStyle='#c8b070';g.lineWidth=2;g.stroke();
if(dir!==1){tri(g,-r0-0.5,hy,-r0-7,hy-4,-r0,hy+4,sp.skin,1);tri(g,r0+0.5,hy,r0+7,hy-4,r0,hy+4,sp.skin,1);}
}else if(h==='brow'){
box(g,-r0,hy-4,r0*2,3,hc,1.2);
}
if(sp.crown){
g.beginPath();g.moveTo(-6,hy-r0+0.5);g.lineTo(-6,hy-r0-5);g.lineTo(-3,hy-r0-1.5);g.lineTo(0,hy-r0-6);g.lineTo(3,hy-r0-1.5);g.lineTo(6,hy-r0-5);g.lineTo(6,hy-r0+0.5);g.closePath();P(g,'#f0c850',1.2);
}
}

let HTN=false;
function headDraw(g,sp,dir,hy){
const r0=7;
const sk=sp.helm==='skull'?'#eef0dc':sp.skin;
if(sp.helm==='hood'&&dir!==2){
circ(g,0,hy,r0,sk,1.5);
}else circ(g,0,hy,r0,dir===2&&sp.helm!=='skull'&&sp.helm!=='horn'?sp.skin:sk,1.6);
if(HTN&&dir===0){g.save();g.translate(1.9,0);}
if(dir===0){
if(sp.helm==='skull'){circ(g,-2.6,hy,1.9,'#1a1424',0);circ(g,2.6,hy,1.9,'#1a1424',0);g.fillStyle='#b07cff';g.fillRect(-3,hy-0.5,1.2,1.2);g.fillRect(1.8,hy-0.5,1.2,1.2);box(g,-3.2,hy+3.6,6.4,2.2,'#d8dcc4',1);}
else{
g.fillStyle='#1a1008';g.fillRect(-3.8,hy-0.6,2,2);g.fillRect(1.8,hy-0.6,2,2);
if(sp.helm==='elf'||sp.helm==='hood'){g.fillStyle='#7ad4ff';g.fillRect(-3.4,hy-0.4,1.4,1.2);g.fillRect(2,hy-0.4,1.4,1.2);}
g.fillStyle='rgba(120,50,30,.6)';g.fillRect(-2,hy+3,4,1.3);
if(sp.tusk){tri(g,-4.6,hy+3.2,-3.4,hy-1,-2,hy+3.2,'#f3eedd',1);tri(g,4.6,hy+3.2,3.4,hy-1,2,hy+3.2,'#f3eedd',1);}
}
}else if(dir===1){
if(sp.helm==='skull'){circ(g,2.6,hy,2,'#1a1424',0);g.fillStyle='#b07cff';g.fillRect(2.6,hy-0.6,1.3,1.3);box(g,2,hy+3.6,5.8,2.2,'#d8dcc4',1);}
else{g.fillStyle='#1a1008';g.fillRect(2.4,hy-0.8,2,2);tri(g,r0-0.5,hy+0.5,r0+3,hy+2.5,r0-0.5,hy+3.5,sp.skin,1);if(sp.tusk)tri(g,4.5,hy+3.6,5.6,hy-0.4,7,hy+3.6,'#f3eedd',1);}
}
if(HTN&&dir===0){g.restore();tri(g,r0-1.6,hy+0.6,r0+1.2,hy+2.4,r0-1.6,hy+3.6,sp.skin,1);}
if(HTN&&dir===2)circ(g,r0-1.2,hy+0.8,1.8,sp.skin,1);
helmDraw(g,sp,dir,hy,r0);
}

function lrp(a,b,t){return a+(b-a)*t;}
function eo(x){return x*x*(3-2*x);}
const APO={a:0,e:0};
function atkPose(w,a){
if(w==='sword'){
if(a<0.3){const q=eo(a/0.3);APO.a=lrp(0.15,-1.5,q);APO.e=lrp(0,-1,q);}
else if(a<0.5){const q=eo((a-0.3)/0.2);APO.a=lrp(-1.5,1.6,q);APO.e=lrp(-1,4,q);}
else{const q=eo((a-0.5)/0.5);APO.a=lrp(1.6,0.3,q);APO.e=lrp(4,0,q);}
return APO;}
if(w==='axe'||w==='club'||w==='bone'||w==='hammer'){
if(a<0.4){const q=eo(a/0.4);APO.a=lrp(0.2,-2.3,q);APO.e=lrp(0,-2,q);}
else if(a<0.55){const q=eo((a-0.4)/0.15);APO.a=lrp(-2.3,1.3,q);APO.e=lrp(-2,5,q);}
else{const q=eo((a-0.55)/0.45);APO.a=lrp(1.3,0.6,q);APO.e=lrp(5,1,q);}
return APO;}
if(w==='spear'){
if(a<0.3){const q=eo(a/0.3);APO.a=lrp(0.1,0,q);APO.e=lrp(0,-4,q);}
else if(a<0.45){const q=eo((a-0.3)/0.15);APO.a=lrp(0,1.35,q);APO.e=lrp(-4,9,q);}
else{const q=eo((a-0.45)/0.55);APO.a=lrp(1.35,0.1,q);APO.e=lrp(9,0,q);}
return APO;}
return null;
}
function bpull(a){return a<0?0:(a<0.7?a/0.7:Math.max(0,1-(a-0.7)/0.1));}
function fig(g,sp,dir,wp,mv,sw,work,ph,ang0){
const t=T;
const s1=Math.sin(wp),bw=sp.bw;
const atk=sw>0?1-sw/0.25:-1;
const ap=(atk>=0&&!(UA&&UA.cs))?atkPose(sp.weapon,atk):null;
const ex3=ap?ap.e:(atk>=0?atk*3:0),ex2=ap?ap.e*0.6:(atk>=0?atk*2:0);
const swing=(UA&&UA.cs)?-0.5+Math.sin(t*12)*0.12:ap?ap.a-0.5:atk>=0?-1.3+atk*2.8:(work?Math.sin(t*9+ph)*1.0-0.3:0.15+Math.sin(t*2+ph)*0.05);
const rc=sp.rc,gait=rc===1?1.45:(rc===3?0.6:1);
const bob=mv?-Math.abs(s1)*2.4*gait:Math.sin(t*2.6+ph)*(rc===3?0.9:0.6);
const sc=sp.sc;
g.save();g.scale(sc,sc);
if(rc===2)g.rotate((mv?0.13:0.05)+Math.sin(mv?wp:t*1.5+ph)*(mv?0.05:0.035));
else if(rc===1&&ap)g.rotate(ap.e*0.016);
else if(rc===3&&mv)g.rotate(Math.sin(wp)*0.025);
if(sp.glow){g.fillStyle='rgba('+sp.glow+',.22)';g.beginPath();g.ellipse(0,-20,24,30,0,0,7);g.fill();}
shadow(g,0,0,11);
const hipY=-10;
if(dir===1){
if(sp.cape){g.beginPath();g.moveTo(-bw*0.3,-23);g.lineTo(-bw*0.3-4+s1*1.2,-5);g.lineTo(-1,-6);g.lineTo(0,-22);g.closePath();P(g,sp.cape,1.3);}
if(sp.robe){
g.translate(0,bob);
g.beginPath();g.moveTo(-5,-24);g.lineTo(5,-24);g.lineTo(8+s1*2,-1);g.lineTo(-8+s1*2,-1);g.closePath();P(g,sp.armor,1.6);
}else{
const a1=s1*6.5,a2=-s1*6.5;
limb(g,0,hipY,a2,-1.2-Math.max(0,s1)*2.2,5,sp.pants);box(g,a2-1.5,-3-Math.max(0,s1)*2.2,6.5,3.2,sp.boot,1);
limb(g,0,hipY,a1,-1.2-Math.max(0,-s1)*2.2,5,sp.pants);box(g,a1-1.5,-3-Math.max(0,-s1)*2.2,6.5,3.2,sp.boot,1);
g.translate(0,bob);
}
if(sp.robe===undefined||!sp.robe){box(g,-bw*0.32,-24,bw*0.64,14,sp.armor,1.6);box(g,-bw*0.32,-13,bw*0.64,3,'#6b4a22',1);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(-bw*0.3,-23,3,11);}
limb(g,-1,-22,-3-swing*-2,-14,4,sp.armor);
circ(g,1,-23,3.6,sp.trim,1.2);
if(sp.shield){g.beginPath();g.ellipse(-1,-16,3.6*(sp.bs||1),8.5*(sp.bs||1),0,0,7);P(g,sp.shield,1.7);circ(g,-1,-16,1.6,sp.trim,1);}
headDraw(g,sp,1,-31);
const hx=bw*0.32+4,hy=(UA&&UA.cs)?-31:-17;
if(sp.weapon==='bow'){
const bp=bpull(atk);
if(bp>0)limb(g,-1,-22,hx+2-bp*10,-21,4,sp.armor);
limb(g,2,-22,hx+2,-19,4,sp.armor);wpn(g,sp,hx+4,-19,0.05,bp);
}else{
limb(g,2,-22,hx+ex3,hy,4,sp.armor);
wpn(g,sp,hx+ex3,hy,swing+0.5,0);
}
}else{
const dg=dir>2,back=dir===2||dir===4;
const tw=dg?0.78:1,ts=dg?1.6:0,c0=ts+(dg?(back?-1:1)*bw*0.14:0);
HTN=dg;
if(sp.robe){
g.translate(0,bob);
g.beginPath();g.moveTo(-bw*0.42*tw+ts,-24);g.lineTo(bw*0.42*tw+ts,-24);g.lineTo(bw*0.72*tw+ts+s1*1.5,-1);g.lineTo(-bw*0.72*tw+ts+s1*1.5,-1);g.closePath();P(g,sp.armor,1.6);
g.fillStyle='rgba(0,0,0,.18)';g.fillRect(c0-1,-23,2,21);
}else{
const l1=Math.max(0,s1),l2=Math.max(0,-s1),lw=dg?s1*3.4:0,lz=dg?0.82:1;
box(g,-bw*0.27*lz-2.5+ts+lw,-10-l1*3,5,10,sp.pants,1.3);box(g,-bw*0.27*lz-3+ts+lw,-3-l1*3,6,3.2,sp.boot,1);
box(g,bw*0.27*lz-2.5+ts-lw,-10-l2*3,5,10,sp.pants,1.3);box(g,bw*0.27*lz-3+ts-lw,-3-l2*3,6,3.2,sp.boot,1);
g.translate(0,bob);
}
const bl=-bw*tw/2+ts,br=bw*tw/2+ts;
if(!sp.robe){
box(g,bl,-24,bw*tw,14,sp.armor,1.7);
if(back){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(bl+1,-23,bw*tw-2,12);g.fillStyle=sp.trim;g.fillRect(c0-1,-23,2,12);}
else{g.fillStyle='rgba(255,255,255,.22)';g.fillRect(bl+1,-23,dg?3:5,12);g.fillStyle=sp.trim;g.fillRect(c0-1,-23,2,10);}
box(g,bl,-13,bw*tw,3,'#6b4a22',1.2);
}
if(back&&sp.cape){g.beginPath();g.moveTo(bl,-24);g.lineTo(br,-24);g.lineTo(br+bw*0.12+s1,-3);g.lineTo(bl-bw*0.12+s1,-3);g.closePath();P(g,sp.cape,1.5);}
const la=-s1*2.5;
if(dg){
circ(g,bl-0.6,-23,3.4,sp.trim,1.3);
limb(g,bl,-21,bl-1.4,-11+la,4,sp.armor);circ(g,bl-1.4,-10+la,2.2,sp.skin,1);
if(sp.shield){g.beginPath();g.ellipse(bl-2.4,-15,back?3.4:2.6,8,0,0,7);P(g,sp.shield,1.8);}
}else{
circ(g,-bw/2-1,-23,4.2,sp.trim,1.3);circ(g,bw/2+1,-23,4.2,sp.trim,1.3);
limb(g,-bw/2-1,-21,-bw/2-2,-11+la,4.2,sp.armor);circ(g,-bw/2-2,-10+la,2.4,sp.skin,1);
if(sp.shield&&!back){g.beginPath();g.ellipse(-bw/2-3.5,-14,6*(sp.bs||1),8.5*(sp.bs||1),0,0,7);P(g,sp.shield,1.8);circ(g,-bw/2-3.5,-14,2.4,sp.trim,1);}
else if(sp.shield&&back){g.beginPath();g.ellipse(-bw/2-3,-15,5,8,0,0,7);P(g,sp.shield,1.8);}
}
const rx=br+3,ry=(UA&&UA.cs)?-30:-12;
if(dg){circ(g,br+0.6,-23,4.4,sp.trim,1.3);}
g.save();g.translate(dg?ts+(back?1.2:1.6):0,0);
if(!back)headDraw(g,sp,0,-31);else headDraw(g,sp,2,-31);
g.restore();
if(!back){
limb(g,br+1,-21,rx+ex2,ry+(atk>=0?atk*6:s1*2.5),4.2,sp.armor);
wpn(g,sp,rx+ex2,ry+(atk>=0?atk*6:0),dir===0?(sp.weapon==='bow'?0:swing*0.6):swing*0.6,bpull(atk));
}else{
limb(g,br+1,-21,rx,ry,4.2,sp.armor);
wpn(g,sp,rx,ry,swing*0.6,0);
}
HTN=false;
}
g.save();if(dir>2)g.translate(1.6,0);raceDeco(g,sp,dir>2?(dir===3?0:2):dir);g.restore();
g.restore();
}
