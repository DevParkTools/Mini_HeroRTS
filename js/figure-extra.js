function catapult(g,r,dir,wp,mv,sw){
if(r===1||r===2||r===3){siegeRace(g,r,dir,wp,mv,sw);return;}
const c=RACES[r].col,fire=sw>0?1-sw/0.25:0;
g.save();g.scale(1.08,1.08);
shadow(g,0,0,18);
const arm=-0.7+fire*1.9;
if(dir===1){
box(g,-20,-14,40,8,'#7a5636',1.6);
circ(g,-12,-4,8,'#4a3320',1.6);circ(g,12,-4,8,'#4a3320',1.6);
g.strokeStyle='#8a6a40';g.lineWidth=1.6;for(let i=0;i<4;i++){const a=wp*1.2+i*1.57;g.beginPath();g.moveTo(-12,-4);g.lineTo(-12+Math.cos(a)*7,-4+Math.sin(a)*7);g.moveTo(12,-4);g.lineTo(12+Math.cos(a)*7,-4+Math.sin(a)*7);g.stroke();}
box(g,-3,-26,6,14,'#5a3a1a',1.4);
g.save();g.translate(0,-22);g.rotate(arm);
limb(g,-6,0,26,0,4.5,'#5a3a1a');circ(g,28,0,6,fire>0.55?'#2a2a30':'#6e6a64',1.5);
g.restore();
tri(g,-24,-14,-17,-30,-10,-14,c,1.4);
}else{
box(g,-16,-14,32,9,'#7a5636',1.6);
circ(g,-15,-4,8,'#4a3320',1.6);circ(g,15,-4,8,'#4a3320',1.6);
box(g,-5,-34,10,22,'#5a3a1a',1.4);
const ext=dir===0?1:-1;
g.save();g.translate(0,-28);g.scale(1,0.5+0.5*Math.cos(arm));
limb(g,0,0,0,ext*22,4.5,'#5a3a1a');circ(g,0,ext*24,6,'#6e6a64',1.5);
g.restore();
tri(g,-8,-34,0,-46,8,-34,c,1.4);
}
g.restore();
}

let UHT=0;
const HSV={};
function figSpecH(k,r,ht){
if(k!=='hero'||!ht)return figSpec(k,r);
const key=r+'_'+ht;
if(HSV[key])return HSV[key];
const s=Object.assign({},figSpec('hero',r));
if(ht===1){
s.armor=['#7a8494','#5a4a44','#3a3a48','#46603f'][r];s.helm='knight';s.helmCol=['#aab4c4','#8a8078','#6a6a7a','#6a8a5a'][r];s.plume=['#d83a3a','#c8a040','#8a5ad8','#d8d860'][r];
s.shield=['#3a4a6a','#5a3a2a','#2a2a3a','#3a5a3a'][r];s.weapon=['sword','club','bone','spear'][r];s.wcol=['#dfe4ee','#9a9a9a','#cfc9b0','#c8b070'][r];
s.robe=false;s.sc=s.sc*1.08;s.bw=s.bw+2;s.glow=null;
if(r===0){s.sc=s.sc*1.2;s.bw=s.bw+6;s.bs=1.7;s.helmCol='#8a94a8';s.plume='#3a5ab0';s.shield='#5a6a90';}
}else{
s.robe=true;s.helm='hood';s.helmCol=['#3a4a8a','#5a2a3a','#2a2a48','#2a5a50'][r];s.armor=['#4a5ab0','#7a3a4a','#3a3060','#2f7a64'][r];
s.weapon='staff';s.wcol=['#6b4627','#4a3020','#5a4a38','#7a5a30'][r];s.orb=['#7fe0ff','#ff9a5a','#d08cff','#7affb0'][r];s.shield=null;s.plume=null;
s.glow=['120,210,255','255,170,90','210,140,255','120,255,190'][r];s.sc=s.sc*0.95;
}
HSV[key]=s;return s;
}
function figUnit(g,k,r,ph,wk,ro){
const n=k==='merc'?'alum':k==='creep'||k==='ogre'?k:(k==='hero'?BLN.hero[r*3+(UHT||0)]:(BLN[k]&&BLN[k][r]));
const sp=BLS[n];
if(!sp){figUnit2d(g,k,r,ph,wk,ro);return;}
const a=UA||BLUA,d=a.dir*15;
let f=0;
if(wk){const e=Math.sin(T*9+ph);f=(WTOOL==='axe'?9:(WTOOL==='hammer'?12:5))+(e<-0.3?0:(e<0.5?1:2));}
else if(a.sw>0)f=5+Math.max(0,Math.min(2,((1-a.sw/0.25)*3)|0));
else if(a.cs&&sp.f[d+8])f=8;
else if(a.mv)f=1+(((a.wp*0.6366)|0)&3);
else if(k==='flyer'||(r===3&&k==='worker')||(r===2&&k==='priest'))f=1+(((T*6+ph)|0)&3);
if(k!=='flyer'){const w=k==='siege'?22:(k==='knight'||k==='ogre'?18:12);g.fillStyle='rgba(0,0,0,.26)';g.beginPath();g.ellipse(2,1,w,w*0.42,0,0,7);g.fill();}
if(!blDraw(g,n,d+f,0,0,1))blDraw(g,n,d,0,0,1);
}
function figUnit2d(g,k,r,ph,wk,ro){
const a=UA||{dir:0,wp:0,mv:false,sw:0};
if(k==='siege'){const dg=a.dir>2;if(dg){g.save();g.transform(0.82,a.dir===3?0.28:-0.28,0,1,0,0);}catapult(g,r,dg?1:a.dir,a.wp,a.mv,a.sw);if(dg)g.restore();return;}
if(k==='flyer'){flyerBody(g,r,ph,a.dir);return;}
if(k==='hero'&&heroRace(g,r,UHT||0,a,ph))return;
if(r===1&&k==='knight'){wolfRider(g,a.dir,a.wp,a.mv,a.sw,ph);return;}
if(r===2&&k==='foot'){ghoulS(g,a.dir,a.wp,a.mv,a.sw,ph);return;}
if(r===2&&k==='knight'){abomS(g,a.dir,a.wp,a.mv,a.sw,ph);return;}
if(r===2&&k==='priest'){banshS(g,a.dir,a.wp,a.mv,a.sw,ph);return;}
if(r===3&&k==='worker'){wispS(g,a.dir,a.wp,a.mv,a.sw,ph);return;}
if(r===3&&k==='foot'){treantS(g,a.dir,a.wp,a.mv,a.sw,ph);return;}
if(r===3&&k==='knight'){stagRider(g,a.dir,a.wp,a.mv,a.sw,ph);return;}
if(r===3&&k==='priest'){dryadS(g,a.dir,a.wp,a.mv,a.sw,ph);return;}
fig(g,k==='hero'&&UHT?figSpecH(k,r,UHT):figSpec(k,r),a.dir,a.wp,a.mv,a.sw,wk,ph,0);
}

function flyerBody(g,r,ph,dir){
if(r===1||r===2||r===3||dir===1||dir>2){if(r===0&&(dir===1||dir>2)){flyerSide(g,0,dir,ph);return;}flyerRace(g,r,ph,dir);return;}
const col=RACES[r]?RACES[r].col:'#c9c9c9';
const fa=UA||{};
const fl=Math.sin(T*(fa.mv?14:9)+(ph||0))*(fa.sw>0?1.5:1);
g.save();
g.translate(0,-16);
tri(g,-4,-2,-30,-14-fl*10,-8,8,'#3a3d46',1.4);
tri(g,4,-2,30,-14-fl*10,8,8,'#3a3d46',1.4);
tri(g,-6,0,-24,-8-fl*8,-8,6,col,1);
tri(g,6,0,24,-8-fl*8,8,6,col,1);
g.beginPath();g.ellipse(0,2,8,12,0,0,7);P(g,'#7a5a3a',1.5);
circ(g,0,-12,6,'#a07a4a',1.5);
tri(g,-2,-12,2,-12,0,-6,'#f2c14e',1);
circ(g,-2.5,-13,1.2,'#111',0);
circ(g,2.5,-13,1.2,'#111',0);
if(dir===2)flyerBack(g,0);
tri(g,-4,12,4,12,0,22,col,1.2);
g.restore();
}
