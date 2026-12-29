const ATK_T={mage:'magic',merc:'normal',priest:'normal',siege:'siege',flyer:'normal',worker:'normal',foot:'normal',hero:'hero',archer:'pierce',knight:'normal',creep:'normal',ogre:'normal'};
const ARM_T={mage:'light',merc:'heavy',priest:'light',siege:'heavy',flyer:'light',worker:'light',foot:'medium',hero:'hero',archer:'light',knight:'heavy',creep:'medium',ogre:'heavy'};
const TYPE_MUL={siege:{light:1,medium:0.7,heavy:1,fort:1.7,hero:0.6},normal:{light:1,medium:1.25,heavy:1,fort:0.7,hero:1},pierce:{light:1.8,medium:0.8,heavy:1,fort:0.4,hero:0.6},magic:{light:1,medium:1,heavy:1.5,fort:0.5,hero:0.7},hero:{light:1,medium:1,heavy:1,fort:0.6,hero:1}};
const TYPE_KR={normal:'일반',pierce:'관통',magic:'마법',siege:'대포',hero:'대장',light:'경장',medium:'중장',heavy:'중갑',fort:'건물'};
function upg(team){if(!G.up)G.up=[{w:0,a:0},{w:0,a:0}];return G.up[team]||G.up[0];}
function atkTypeOf(s){if(!s)return 'normal';if(s.isB)return 'pierce';return ATK_T[s.k]||'normal';}
function armTypeOf(t){if(t.isB)return 'fort';return ARM_T[t.k]||'medium';}
function hurt(t,amt,src,type){
if(t.hp<=0||t.hidden)return;
if(t.isU){t.rv=3;t.veil=false;}
const ty=type||atkTypeOf(src);
if(!type&&src&&src.isU&&!src.fly&&src.rng>=100&&inHG(t.x,t.y)&&!inHG(src.x,src.y)&&simR()<0.25){addText(t.x,t.y-(t.isB?t.r*0.9:t.r*2)-6,'빗나감','#c8d2e6',13);return;}
const trc=t.isU&&t.team<2?G.race[t.team]:-1;
if(trc===3&&ty!=='magic'&&simR()<0.15){addText(t.x,t.y-t.r*2-6,'회피','#9fffc8',13);return;}
let df=t.def+(t.isU&&t.team<2&&t.k!=='creep'?upg(t.team).a:0);
let a=amt*TYPE_MUL[ty][armTypeOf(t)];
if(ty!=='magic')a*=1-0.06*df/(1+0.06*df);
a=Math.max(1,a);
if(trc===0&&t.hp<t.mhp*0.4)a*=0.8;
if(t.shield>0)a*=t.smul;
if(t.ad>0)a*=1-t.ad;
t.hp-=a;t.flash=0.12;
if(t.isU&&src&&src.x!==undefined){const rx=t.x-src.x,ry=t.y-src.y,rl=Math.sqrt(rx*rx+ry*ry)||1;t.rc=0.14;t.rdx=rx/rl;t.rdy=ry/rl;}
if(G.fx.length<230&&((src&&src.team===meT)||t.team===meT)){const tk=t.team===meT;addText(t.x+rnd(-10,10),t.y-(t.isB?t.r*0.9:t.r*2)-4,Math.round(a),tk?'#ff7a6a':'#ffd24a',a>=40?22:(a>=15?18:14));}
if(t.team===meT&&src&&src.team!==meT&&src.team!==undefined){
const pl=G.pings||(G.pings=[]);
let near=false;
for(let i=0;i<pl.length;i++){if(G.time-pl[i].t<3&&d2(pl[i].x,pl[i].y,t.x,t.y)<300*300){near=true;break;}}
if(!near){pl.push({x:t.x,y:t.y,t:G.time});if(pl.length>8)pl.shift();G.lastAlert={x:t.x,y:t.y,t:G.time};}
}
if(t.team===meT&&G.alertT<=0){G.alertT=10;sfx('alert');say('우리 반이 공격받고 있습니다! (Space: 위치로 이동)');}
if(t.isU&&src&&src.team!==t.team&&t.ord==='idle'&&t.k!=='worker'){t.ord='attack';t.tgt=src;t.am=false;t.hx=t.x;t.hy=t.y;}
if(t.hp<=0)kill(t,src);
}

function canHit(u,e){return !e.fly||(u.rng>=100&&u.k!=='siege');}

function findEnemy(u,range,bRange){
let best=null,bd=range*range,bs=1e18;
for(let i=0;i<G.units.length;i++){
const e=G.units[i];
if(e.team===u.team||e.hp<=0||e.hidden||e.veil||!canHit(u,e))continue;
const d=d2(u.x,u.y,e.x,e.y);
if(d>=bd)continue;
const k=e.k;
const sc=d*(e.tgt===u?0.6:1)*(k==='worker'?1.5:(k==='priest'||k==='mage'||k==='siege'||k==='archer'?0.75:(k==='hero'?0.85:1)));
if(sc<bs){bs=sc;best=e;}
}
if(best)return best;
bd=bRange*bRange;
for(let i=0;i<G.blds.length;i++){
const e=G.blds[i];
if(e.team===u.team||e.hp<=0)continue;
const d=d2(u.x,u.y,e.x,e.y);
if(d<bd){bd=d;best=e;}
}
return best;
}

function lakeWay(u,tx,ty){
const ex=LAKE.rx+u.r+14,ey=LAKE.ry+u.r+14;
const ax=(u.x-LAKE.x)/ex,ay=(u.y-LAKE.y)/ey,bx=(tx-LAKE.x)/ex,by=(ty-LAKE.y)/ey;
const sx=bx-ax,sy=by-ay,sl=sx*sx+sy*sy;
if(sl<1e-6)return null;
let t=-(ax*sx+ay*sy)/sl;
if(t<=0||t>=1)return null;
const cx=ax+sx*t,cy=ay+sy*t,cd=Math.hypot(cx,cy);
if(cd>=1)return null;
let nx,ny;
if(cd<0.08){const sg=u.id%2?1:-1;nx=-sy/Math.sqrt(sl)*sg;ny=sx/Math.sqrt(sl)*sg;}else{nx=cx/cd;ny=cy/cd;}
return {x:LAKE.x+nx*1.35*ex,y:LAKE.y+ny*1.35*ey};
}

function stepTo(u,tx,ty,dt,stop){
const ox0=tx,oy0=ty;
if(!u.fly&&u.team<2&&d2(u.x,u.y,tx,ty)>(stop+90)*(stop+90)){
if(navDirty)navBuild();
u.pathCd=(u.pathCd||0)-dt;
if(u.path&&(Math.abs(u.pkx-ox0)>60||Math.abs(u.pky-oy0)>60||u.stuck>1.2)){u.path=null;if(u.stuck>1.2)u.stuck=0;}
if(!u.path&&u.pathCd<=0&&!navClear(u.x,u.y,tx,ty,28,stop+60)){
u.pathCd=0.7;
u.path=navFind(u.x,u.y,tx,ty);u.pi=0;u.pkx=ox0;u.pky=oy0;
}
if(u.path){
while(u.pi<u.path.length&&d2(u.x,u.y,u.path[u.pi].x,u.path[u.pi].y)<26*26)u.pi++;
if(u.pi>=u.path.length)u.path=null;
else{
if(navClear(u.x,u.y,tx,ty,28,stop+60)){u.path=null;}
else{const wp=u.path[u.pi];tx=wp.x;ty=wp.y;stop=0;}
}
}
}
if(!u.fly&&tx===ox0&&ty===oy0&&d2(u.x,u.y,tx,ty)>stop*stop){const wp=lakeWay(u,tx,ty);if(wp){tx=wp.x;ty=wp.y;stop=0;}}
let dx=tx-u.x,dy=ty-u.y,d=Math.hypot(dx,dy);
if(tx!==ox0||ty!==oy0){if(d<8){tx=ox0;ty=oy0;dx=tx-u.x;dy=ty-u.y;d=Math.hypot(dx,dy);}}
if(d<=stop)return true;
const sp=(u.gs&&(u.ord==='move'||u.ord==='amove')&&u.gs<u.spd?u.gs:u.spd)*(u.buff>0?1.2:1)*(u.slow>0?0.5:1)*dt;
const m=Math.min(sp,d-stop+0.5);
const ox=u.x,oy=u.y;
let mx=dx/d*m,my=dy/d*m;
if(u.stuck>0.35){const sg=u.ph>3?1:-1;mx+=-dy/d*sp*0.9*sg;my+=dx/d*sp*0.9*sg;}
u.x+=mx;u.y+=my;
pushOut(u);
if(Math.abs(dx)>1)u.face=dx>0?1:-1;
u.moving=true;
const prog=Math.hypot(u.x-ox,u.y-oy);
u.fx=dx/d;u.fy=dy/d;u.wp=(u.wp||0)+prog*0.3;
if(prog<m*0.25)u.stuck+=dt;else u.stuck=Math.max(0,u.stuck-dt*2);
return false;
}

const SDUR={sword:0.28,axe:0.38,club:0.38,bone:0.38,hammer:0.4,spear:0.24,bow:0.3,staff:0.28,pick:0.25};
const SHIT={sword:0.5,axe:0.55,club:0.55,bone:0.55,hammer:0.55,spear:0.45,staff:0.5,pick:0.5};
function weaponOf(u){
if(u.wpn===undefined){
const r=G.race[u.team];
const sp=u.k==='hero'&&u.ht?figSpecH(u.k,r,u.ht):figSpec(u.k,r);
u.wpn=sp.weapon||'';
}
return u.wpn;
}
function applyHit(u){
const h=u.hit;u.hit=null;
const t=h.t;
if(!alive(t)||u.hp<=0)return;
const near=u.team===meT||d2(u.x,u.y,G.cam.x+W/ZM/2,G.cam.y+VH/ZM/2)<700*700;
if(!h.r&&near&&G.fx.length<260){
G.fx.push({k:'spark',x:t.x,y:t.y-t.r,t:0,d:0.22,c:t.isB?'255,200,110':'255,255,255'});
if(u.k==='ogre')G.fx.push({k:'puff',x:t.x,y:t.y,t:0,d:0.5});
else if(u.k==='hero'&&u.wpn==='hammer')G.fx.push({k:'ring',x:t.x,y:t.y,t:0,d:0.35,c:'255,230,150',rad:46});
}
hurt(t,h.a,u);
if(near)sfx(t.isB?'bhit':'hit');
}
function strike(u,t){
const wp=weaponOf(u);
const sd=(SDUR[wp]||0.25)*(u.k==='ogre'?1.2:1);
u.acd=u.cd*(u.buff>0?0.75:1);u.swing=sd;u.sd=sd;u.rv=3;u.veil=false;
let a=u.atk*(u.aa||1)*(u.buff>0?u.batk:1)*(u.team<2?1+0.15*upg(u.team).w:1)*(0.9+simR()*0.2);
{const ddx=t.x-u.x,ddy=t.y-u.y,dl=Math.hypot(ddx,ddy)||1;u.fx=ddx/dl;u.fy=ddy/dl;}
if(Math.abs(t.x-u.x)>1)u.face=t.x>u.x?1:-1;
const vis=u.team===meT||d2(u.x,u.y,G.cam.x+W/ZM/2,G.cam.y+VH/ZM/2)<700*700;
if(u.k==='siege'){
G.fx.push({k:'rock',x:u.x,y:u.y-14,x2:t.x,y2:t.y,t:0,d:Math.max(0.45,Math.hypot(t.x-u.x,t.y-u.y)/420),src:u,tgt:t,dmg:a,hit:false,rc:G.race[u.team]});
}else{
const ranged=u.k==='archer'||u.k==='priest'||u.k==='mage'||u.k==='flyer';
const rel=sd*(wp==='bow'?0.7:(SHIT[wp]||0.5));
if(u.k==='hero'&&simR()<0.08+0.01*u.lv){a*=2;addText(t.x,t.y-t.r*2-14,'치명타!','#ff6a3a');}
if(t.isU&&t.k==='hero'&&t.ht===2&&simR()<0.1){addText(t.x,t.y-t.r*2,'회피','#9fd8ff');if(u.team===meT||t.team===meT)sfx('swing');return;}
if(ranged){
const fl=Math.max(0.08,Math.hypot(t.x-u.x,t.y-u.y)/620);
if(vis&&G.fx.length<260)G.fx.push({k:'arrow',x:u.x,y:u.y-(u.fly?48:20),x2:t.x,y2:t.y-(t.fly?46:12),t:-rel,d:fl,c:u.k==='priest'||u.k==='mage'?'#c9a6ff':'#f0e6c8',rc:G.race[u.team],pr:u.k==='priest'||u.k==='mage'?1:0,s:u.id});
u.hit={t:t,a:a,d:rel+fl,r:1};
}else u.hit={t:t,a:a,d:rel,r:0};
}
if(u.k==='siege'&&(u.team===meT||d2(u.x,u.y,G.cam.x+W/ZM/2,G.cam.y+VH/ZM/2)<640*640))sfx('hit');
}

function doGround(u,dt){
const dx=u.gx-u.x,dy=u.gy-u.y,d=Math.hypot(dx,dy);
if(d>u.rng+u.r){
stepTo(u,u.gx,u.gy,dt,u.rng);
if(u.stuck>2.5){u.ord='idle';u.stuck=0;}
return;
}
u.face=dx>0?1:-1;
if(u.acd>0)return;
u.acd=u.cd*(u.buff>0?0.75:1);u.sd=u.swing=SDUR[weaponOf(u)]||0.25;
u.fx=dx/(d||1);u.fy=dy/(d||1);
const a=u.atk*(u.buff>0?u.batk:1)*(u.team<2?1+0.15*upg(u.team).w:1)*(0.9+simR()*0.2);
G.fx.push({k:'rock',x:u.x,y:u.y-14,x2:u.gx,y2:u.gy,t:0,d:Math.max(0.45,d/420),src:u,tgt:null,area:true,dmg:a,hit:false,rc:G.race[u.team]});
}

function doAttack(u,dt){
const t=u.tgt;
if(!alive(t)||t.hidden||(t.veil&&t.team!==u.team)||!canHit(u,t)){u.tgt=null;u.ord=u.am?'amove':'idle';return;}
const reach=u.rng+u.r+t.r*(t.isB?0.85:0.9);
const d=Math.hypot(t.x-u.x,t.y-u.y);
if(d<=reach){
if(Math.abs(t.x-u.x)>1)u.face=t.x>u.x?1:-1;
if(u.acd<=0)strike(u,t);
}else{
if(stepTo(u,t.x,t.y,dt,reach-6)&&u.stuck>2)u.tgt=null;
if(u.stuck>2.5){u.tgt=null;u.ord=u.am?'amove':'idle';u.stuck=0;}
}
}
